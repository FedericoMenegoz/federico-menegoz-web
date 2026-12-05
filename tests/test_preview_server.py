"""Exercise real HTTP request handling without opening a listening socket."""

from io import BytesIO
from pathlib import Path
import tempfile
import unittest

from serve import PreviewHandler


class SocketStub:
    def __init__(self, request):
        self.input = BytesIO(request)
        self.output = bytearray()

    def makefile(self, *args, **kwargs):
        return self.input

    def sendall(self, data):
        self.output.extend(data)


class QuietHandler(PreviewHandler):
    def log_message(self, *args):
        pass


class PreviewServerTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.audio = bytes(range(256)) * 32
        (self.root / "track.mp3").write_bytes(self.audio)
        (self.root / "empty.mp3").touch()
        (self.root / "index.html").write_text("<h1>Preview</h1>")

    def request(self, path="/track.mp3", method="GET", headers=None, directory=None):
        lines = [f"{method} {path} HTTP/1.1", "Host: localhost", "Connection: close"]
        lines.extend(f"{key}: {value}" for key, value in (headers or {}).items())
        socket = SocketStub(("\r\n".join(lines) + "\r\n\r\n").encode("ascii"))
        QuietHandler(socket, ("127.0.0.1", 8000), object(), directory=str(directory or self.root))
        head, body = bytes(socket.output).split(b"\r\n\r\n", 1)
        status, *fields = head.decode("latin1").split("\r\n")
        return int(status.split()[1]), dict(line.lower().split(": ", 1) for line in fields), body

    def test_whole_file_advertises_seeking_and_disables_cache(self):
        status, headers, body = self.request()
        self.assertEqual(status, 200)
        self.assertEqual(body, self.audio)
        self.assertEqual(headers["accept-ranges"], "bytes")
        self.assertEqual(headers["cache-control"], "no-store")
        self.assertEqual(headers["content-type"], "audio/mpeg")
        self.assertEqual(int(headers["content-length"]), len(body))

    def test_seek_requests_return_exact_bytes_and_lengths(self):
        for value, start, end in [
            ("bytes=0-0", 0, 0), ("bytes=512-1023", 512, 1023),
            ("bytes=2048-", 2048, 8191), ("bytes=-128", 8064, 8191),
            ("bytes=8000-9000", 8000, 8191), ("bytes=-99999", 0, 8191),
        ]:
            with self.subTest(value=value):
                status, headers, body = self.request(headers={"Range": value})
                self.assertEqual(status, 206)
                self.assertEqual(headers["content-range"], f"bytes {start}-{end}/8192")
                self.assertEqual(body, self.audio[start:end + 1])
                self.assertEqual(int(headers["content-length"]), len(body))

    def test_unsatisfiable_ranges(self):
        for value in ["bytes=8192-", "bytes=9000-9999", "bytes=20-10", "bytes=-0"]:
            with self.subTest(value=value):
                status, headers, body = self.request(headers={"Range": value})
                self.assertEqual(status, 416)
                self.assertEqual(headers["content-range"], "bytes */8192")
                self.assertEqual(body, b"")

    def test_unsupported_ranges_fall_back_to_complete_response(self):
        for value in ["items=0-10", "bytes=", "bytes=-", "bytes=0-9,20-29", "bytes=bad"]:
            with self.subTest(value=value):
                status, headers, body = self.request(headers={"Range": value})
                self.assertEqual(status, 200)
                self.assertEqual(body, self.audio)
                self.assertNotIn("content-range", headers)

    def test_head_ignores_range_and_sends_no_body(self):
        status, headers, body = self.request(method="HEAD", headers={"Range": "bytes=0-9"})
        self.assertEqual(status, 200)
        self.assertEqual(headers["content-length"], "8192")
        self.assertEqual(headers["accept-ranges"], "bytes")
        self.assertEqual(body, b"")

    def test_empty_file_and_missing_file(self):
        status, headers, body = self.request("/empty.mp3", headers={"Range": "bytes=0-"})
        self.assertEqual(status, 416)
        self.assertEqual(headers["content-range"], "bytes */0")
        self.assertEqual(body, b"")
        self.assertEqual(self.request("/missing.mp3")[0], 404)

    def test_if_range_returns_complete_current_file(self):
        status, headers, body = self.request(headers={"Range": "bytes=0-9", "If-Range": '"old"'})
        self.assertEqual(status, 200)
        self.assertEqual(body, self.audio)
        self.assertNotIn("content-range", headers)

    def test_html_index_and_query_strings(self):
        self.assertEqual(self.request("/")[2], b"<h1>Preview</h1>")
        self.assertEqual(self.request("/track.mp3?v=2", headers={"Range": "bytes=0-9"})[2], self.audio[:10])

    def test_published_mp3_seek_fragments(self):
        root = Path(__file__).resolve().parents[1] / "dist"
        for name in ["erh_shh.mp3", "uncomfy_05.mp3"]:
            with self.subTest(name=name):
                path = root / "audio" / name
                status, headers, body = self.request(f"/audio/{name}", headers={"Range": "bytes=100000-100255"}, directory=root)
                self.assertEqual(status, 206)
                self.assertEqual(headers["content-range"], f"bytes 100000-100255/{path.stat().st_size}")
                with path.open("rb") as source:
                    source.seek(100000)
                    self.assertEqual(body, source.read(256))


if __name__ == "__main__":
    unittest.main()
