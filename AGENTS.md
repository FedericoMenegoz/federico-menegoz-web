# Istruzioni per il sito Techno Advent

Non creare né proporre archivi ZIP del sito come consegna automatica. L'utente non ne ha bisogno; prepara uno ZIP soltanto se lo richiede esplicitamente.

Negli artwork del calendario centra il soggetto visibile e adegua la sua scala a quella degli altri giorni. Verifica la resa della card anche se il file sorgente contiene molto spazio nero o il soggetto è decentrato.

## Copertine SoundCloud

Per ogni nuovo set e a ogni revisione dell’artwork o della sua inquadratura, prepara anche la copertina SoundCloud appena l’immagine è pronta, anche se manca ancora il link. Quando aggiungi solo il link controlla che la copertina esista e sia aggiornata.

Dalla radice del progetto esegui `node site/scripts/soundcloud.cjs NN` sostituendo NN con il giorno. Dalla cartella `site` usa `node scripts/soundcloud.cjs NN`. Senza numero esporti tutti i giorni con artwork. Serve `rsvg-convert`.

Salva in `exports/techno-advent/SoundCloud/SoundCloud-NN.png` nella radice del progetto. Mantieni PNG 2000 × 2000, stessa composizione della card da 226 px come per il #21, con sfondo e riflessi originali, senza data, testo o controlli aggiunti. Verifica il risultato in `exports/techno-advent/SoundCloud-anteprima.png` e confrontalo con il sito. Se la struttura CSS cambia adegua anche lo script. Le versioni sostituite restano in `SoundCloud-archivio`, fuori dalla cartella dei file da caricare. Consegna il percorso della copertina. Non pubblicare su SoundCloud senza richiesta esplicita.
