"""German words with their Japanese translations, from a German Wiktionary dump.

Input for scripts/build-vocabulary-synonyms.cjs. The dump (about 300 MB) and the extract stay
out of the repository:

  python scripts/extract-wiktionary-japanese.py <dewiktionary-YYYYMMDD-pages-articles-multistream.xml.bz2>

writes .content-cache/dewiktionary-japanese.json: { source, words: [[German, [[Japanese, romaji or
kana], ...]], ...] }. Text: Wiktionary contributors, CC BY-SA 4.0 (https://dumps.wikimedia.org/).

A multistream dump is a row of independent bz2 streams, so the parts are read in parallel.
"""
import bz2
import hashlib
import html
import json
import mmap
import os
import re
import sys
from multiprocessing import Pool

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, '.content-cache', 'dewiktionary-japanese.json')
MAGIC = re.compile(rb'BZh91AY&SY')
PAGE = re.compile(r'<page>\s*<title>([^<]*)</title>\s*<ns>0</ns>.*?<text[^>]*>(.*?)</text>', re.S)
JAPANESE_LINE = re.compile(r'\{\{ja\}\}\s*:([^\n]*)')
# {{Ü|ja|word}}, {{Üt|ja|word|transcription}}; ?? marks a translation nobody has checked.
TRANSLATION = re.compile(r'\{\{Üt?\??\|ja\|([^|}]*)(?:\|([^|}]*))?[^}]*\}\}')


def german_sections(text):
    """The parts of a page that describe a German word ("== Titel ({{Sprache|Deutsch}}) ==")."""
    parts = re.split(r'^(==[^=].*?==)\s*$', text, flags=re.M)
    for heading, body in zip(parts[1::2], parts[2::2]):
        if '{{Sprache|Deutsch}}' in heading:
            yield body


def clean(value):
    value = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r'\1', value or '')
    return re.sub(r"<[^>]*>|''+", '', value).strip()


def extract(job):
    path, start, end = job
    with open(path, 'rb') as file:
        file.seek(start)
        data = file.read(end - start)
    xml, rest = [], data
    while rest:
        stream = bz2.BZ2Decompressor()
        try:
            xml.append(stream.decompress(rest))
        except OSError:
            break
        if not stream.eof:
            break
        rest = stream.unused_data
    words = []
    for title, text in PAGE.findall(b''.join(xml).decode('utf-8', 'replace')):
        text = html.unescape(text)
        found = []
        for section in german_sections(text):
            for line in JAPANESE_LINE.findall(section):
                for word, note in TRANSLATION.findall(line):
                    pair = [clean(word), clean(note)]
                    if pair[0] and pair not in found:
                        found.append(pair)
        if found:
            words.append([html.unescape(title), found])
    return words


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    path = sys.argv[1]
    size = os.path.getsize(path)
    with open(path, 'rb') as file, mmap.mmap(file.fileno(), 0, access=mmap.ACCESS_READ) as data:
        streams = [m.start() for m in MAGIC.finditer(data)]
        digest = hashlib.sha256(data).hexdigest()
    step = 60  # streams of 100 pages each per job
    starts = streams[::step]
    jobs = [(path, a, b) for a, b in zip(starts, starts[1:] + [size])]
    with Pool(max(1, min(8, (os.cpu_count() or 2) - 1))) as pool:
        words = [word for part in pool.imap(extract, jobs) for word in part]
    words.sort()
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    head = {'name': 'Deutsches Wiktionary', 'licence': 'CC BY-SA 4.0', 'url': 'https://de.wiktionary.org/',
            'file': os.path.basename(path), 'sha256': digest}
    with open(OUT, 'w', encoding='utf-8', newline='\n') as out:
        out.write('{"source": ' + json.dumps(head, ensure_ascii=False) + ',\n"words": [\n')
        out.write(',\n'.join(json.dumps(word, ensure_ascii=False) for word in words) + '\n]}\n')
    print(len(words), 'German words with a Japanese translation,', sum(len(w[1]) for w in words), 'pairs')


if __name__ == '__main__':
    main()
