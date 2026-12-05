#!/usr/bin/env python3
"""Preview dist/ locally with byte-range support for audio seeking."""

import argparse
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import re


class PreviewHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        # Local previews should always pick up changes to HTML, scripts and art.
        self.send_header("Cache-Control", "no-store")
        if getattr(self, "_regular_file", False):
            self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def send_head(self):
        self._remaining = None
        path = self.translate_path(self.path)
        self._regular_file = os.path.isfile(path) and not path.endswith("/")
        value = self.headers.get("Range", "")
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", value.strip(), re.IGNORECASE)
        # HEAD ignores Range. Unsupported/multiple ranges and If-Range requests
        # receive the complete current file rather than an incorrect fragment.
        if (self.command != "GET" or not self._regular_file or not match
                or not any(match.groups()) or "If-Range" in self.headers):
            return super().send_head()

        try:
            source = open(path, "rb")
        except OSError:
            return super().send_head()
        try:
            stat = os.fstat(source.fileno())
            size = stat.st_size
            first, last = match.groups()
            if first:
                start = int(first)
                end = min(int(last), size - 1) if last else size - 1
            else:
                suffix = int(last)
                start, end = max(0, size - suffix), size - 1
            if size == 0 or start >= size or end < start:
                source.close()
                self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
                self.send_header("Content-Range", f"bytes */{size}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None

            source.seek(start)
            self._remaining = end - start + 1
            self.send_response(HTTPStatus.PARTIAL_CONTENT)
            self.send_header("Content-Type", self.guess_type(path))
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.send_header("Content-Length", str(self._remaining))
            self.send_header("Last-Modified", self.date_time_string(stat.st_mtime))
            self.end_headers()
            return source
        except BaseException:
            source.close()
            raise

    def copyfile(self, source, outputfile):
        if self._remaining is None:
            return super().copyfile(source, outputfile)
        while self._remaining:
            chunk = source.read(min(self._remaining, 64 * 1024))
            if not chunk:
                break
            outputfile.write(chunk)
            self._remaining -= len(chunk)

    def handle(self):
        # Browsers cancel pending media requests when seeking or stopping.
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError):
            pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--bind", default="127.0.0.1")
    parser.add_argument("--directory", type=Path, default=Path(__file__).parent / "dist")
    args = parser.parse_args()
    root = args.directory.resolve()
    if not root.is_dir():
        parser.error(f"Directory does not exist: {root}")
    handler = partial(PreviewHandler, directory=str(root))
    with ThreadingHTTPServer((args.bind, args.port), handler) as server:
        print(f"Serving {root} at http://{args.bind}:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
