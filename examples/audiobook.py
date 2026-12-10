"""Turn a long Hindi/Urdu text file into chapter MP3s with subtitles.
Chapters start with a line beginning '#' or 'अध्याय'. Usage: AICHIRAG_KEY=... python audiobook.py book.txt hi"""
import re, sys
from voice_chirag import VoiceChirag

path, lang = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else "hi")
text = open(path, encoding="utf-8").read()
parts = [p.strip() for p in re.split(r"(?m)^(?=#|अध्याय)", text) if p.strip()]
vc = VoiceChirag()
for i, part in enumerate(parts, 1):
    chunks = [part[j:j + 18000] for j in range(0, len(part), 18000)]  # stay under the 20,000-character limit
    for k, c in enumerate(chunks, 1):
        clip = vc.save(c, f"chapter-{i:02d}-{k}.mp3", lang=lang)
        print(f"chapter {i} part {k}: {clip['seconds']}s, licence {clip['id']}, left {clip['remainingChars']}")
