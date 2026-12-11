"""python tests/test_text.py — checks voice_chirag/text.py against tests/cases.json (the JS tests use the same file)."""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "python"))
from voice_chirag.text import chunk_script, number_to_words, prepare, to_srt, year_to_words  # noqa: E402
from voice_chirag.urdu import hindi_to_urdu  # noqa: E402

c = json.load(open(os.path.join(os.path.dirname(__file__), "cases.json"), encoding="utf-8"))
OPT = {"system": "system", "dict": "dict", "dateOrder": "date_order"}
fail = n = 0


def eq(got, want, what):
    global fail, n
    n += 1
    if got != want:
        fail += 1
        print(f"✗ {what}\n  want: {want}\n  got:  {got}")


for x in c["prepare"]:
    eq(prepare(x["input"], x["lang"], **{OPT[k]: v for k, v in x.get("opts", {}).items()}), x["output"], f"prepare {x['lang']}: {x['input']}")
for x in c["numbers"]:
    eq(number_to_words(x["n"], x["lang"]), x["output"], f"number {x['lang']} {x['n']}")
for x in c["years"]:
    eq(year_to_words(x["y"], x["lang"]), x["output"], f"year {x['lang']} {x['y']}")
for x in c["srt"]:
    eq(to_srt(x["input"], **x["opts"]), x["output"], "srt")
for x in c["urdu"]:
    eq(hindi_to_urdu(x["input"], **x.get("opts", {})), x["output"], f"urdu: {x['input']}")
for x in c["chunk"]:
    eq(chunk_script(x["input"], max_chars=x["opts"]["maxChars"]), x["output"], f"chunk {x['opts']['maxChars']}")
print(f"{n - fail}/{n} passed (Python)")
sys.exit(1 if fail else 0)
