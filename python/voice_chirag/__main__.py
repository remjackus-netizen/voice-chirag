"""Offline helpers from the command line, no API key:
  python -m voice_chirag prep "₹1,500 का GST 10:30 बजे" --lang hi
  python -m voice_chirag prep --file script.txt --lang ur > ready.txt
  python -m voice_chirag srt --file script.txt --duration 63.5 > script.srt   (or --vtt)
"""
import argparse
import sys

from .text import prepare, to_srt, to_vtt


def main(argv=None):
    p = argparse.ArgumentParser(prog="python -m voice_chirag", description="Speakable text and subtitles for any TTS engine (offline).")
    p.add_argument("command", choices=["prep", "srt"])
    p.add_argument("text", nargs="*")
    p.add_argument("--file", "-f")
    p.add_argument("--lang", "-l", default="hi", choices=["hi", "ur", "en"])
    p.add_argument("--duration", "-d", type=float, help="length of your audio in seconds (srt)")
    p.add_argument("--vtt", action="store_true", help="WebVTT instead of SRT")
    a = p.parse_args(argv)
    text = open(a.file, encoding="utf-8").read() if a.file else " ".join(a.text) or sys.stdin.read()
    if a.command == "prep":
        print(prepare(text, a.lang))
    else:
        print((to_vtt if a.vtt else to_srt)(text, duration=a.duration))


if __name__ == "__main__":
    main()
