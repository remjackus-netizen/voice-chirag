"""Voice Chirag API client. Docs: https://aichirag.com/developers"""
import os
import requests

from .text import prepare, number_to_words, year_to_words, digits, split_cues, time_cues, to_srt, to_vtt, chunk_script  # offline, no key
from .urdu import hindi_to_urdu, URDU_WORDS

__all__ = ["VoiceChirag", "VoiceChiragError", "prepare", "number_to_words", "year_to_words", "digits", "split_cues", "time_cues", "to_srt", "to_vtt", "chunk_script", "hindi_to_urdu", "URDU_WORDS"]
BASE = "https://aichirag.com/api/v1"


class VoiceChiragError(Exception):
    def __init__(self, message, status=0, body=None):
        super().__init__(message)
        self.status, self.body = status, body


class VoiceChirag:
    def __init__(self, api_key=None, base_url=BASE, timeout=120):
        self.api_key = api_key or os.environ.get("AICHIRAG_KEY")
        if not self.api_key:
            raise VoiceChiragError("API key missing: pass api_key or set AICHIRAG_KEY. Make one at https://aichirag.com/account#api")
        self.base, self.timeout = base_url.rstrip("/"), timeout
        self.s = requests.Session()
        self.s.headers["Authorization"] = f"Bearer {self.api_key}"

    def _call(self, method, path, **kw):
        r = self.s.request(method, self.base + path, timeout=self.timeout, **kw)
        try:
            body = r.json()
        except ValueError:
            body = {}
        if not r.ok:
            raise VoiceChiragError(body.get("error", f"HTTP {r.status_code}"), r.status_code, body)
        return body

    def tts(self, text, lang="hi", voice=None, speed=None, emotion=None):
        """Make a voiceover; returns dict with id, url, srtUrl, certificateUrl, ext, seconds, remainingChars, paidFrom."""
        data = {k: v for k, v in dict(text=text, lang=lang, voice=voice, speed=speed, emotion=emotion).items() if v is not None}
        return self._call("POST", "/tts", json=data)

    def voices(self, lang="hi"):
        return self._call("GET", "/voices", params={"lang": lang})

    def usage(self):
        return self._call("GET", "/usage")

    def save(self, text, path, **kw):
        """Make a voiceover and save it (and its .srt subtitles, if any) next to `path`."""
        clip = self.tts(text, **kw)
        with open(path, "wb") as f:
            f.write(self.s.get(clip["url"], timeout=self.timeout).content)
        if clip.get("srtUrl"):
            with open(os.path.splitext(path)[0] + ".srt", "w", encoding="utf-8") as f:
                f.write(self.s.get(clip["srtUrl"], timeout=self.timeout).text)
        return clip
