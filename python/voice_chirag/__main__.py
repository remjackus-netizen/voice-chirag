"""Offline helpers from the command line, no API key:
  python -m voice_chirag prep "₹1,500 का GST 10:30 बजे" --lang hi
  python -m voice_chirag prep --file script.txt --lang ur > ready.txt
  python -m voice_chirag srt --file script.txt --duration 63.5 > script.srt   (or --vtt)
  python -m voice_chirag chunk --file book.txt --max 4000 --out parts/        (parts/001.txt, 002.txt ...)
  python -m voice_chirag urdu --file hindi.txt > urdu.txt                      (Hindi script to Urdu script)
"""
import argparse
import os
import sys

from .text import chunk_script, prepare, to_srt, to_vtt
from .urdu import hindi_to_urdu


def main(argv=None):
    p = argparse.ArgumentParser(prog="python -m voice_chirag", description="Speakable text, subtitles, long-script parts and Hindi to Urdu script, offline.")
    p.add_argument("command", choices=["prep", "srt", "chunk", "urdu"])
    p.add_argument("text", nargs="*")
    p.add_argument("--file", "-f")
    p.add_argument("--lang", "-l", default="hi", choices=["hi", "ur", "en"])
    p.add_argument("--duration", "-d", type=float, help="length of your audio in seconds (srt)")
    p.add_argument("--vtt", action="store_true", help="WebVTT instead of SRT")
    p.add_argument("--max", type=int, default=4000, help="most characters per part (chunk)")
    p.add_argument("--out", "-o", help="folder for the parts (chunk); without it the parts are printed")
    a = p.parse_args(argv)
    text = open(a.file, encoding="utf-8").read() if a.file else " ".join(a.text) or sys.stdin.read()
    if a.command == "prep":
        print(prepare(text, a.lang))
    elif a.command == "srt":
        print((to_vtt if a.vtt else to_srt)(text, duration=a.duration))
    elif a.command == "urdu":
        print(hindi_to_urdu(text))
    else:
        parts = chunk_script(text, max_chars=a.max)
        if a.out:
            os.makedirs(a.out, exist_ok=True)
            for n, c in enumerate(parts, 1):
                with open(os.path.join(a.out, f"{n:03d}.txt"), "w", encoding="utf-8") as f:
                    f.write(c["text"] + "\n")
            print(f"{len(parts)} parts in {a.out}")
        else:
            for c in parts:
                print(f"----- chapter {c['chapter']}, part {c['part']} ({len(c['text'])} characters)\n{c['text']}\n")


if __name__ == "__main__":
    main()
