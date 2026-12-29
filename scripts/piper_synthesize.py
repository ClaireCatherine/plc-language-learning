"""Synthesize a JSON list of phrases (stdin) to numbered WAV files with Piper.

Usage: piper_synthesize.py pl|hu|lt OUTPUT_DIRECTORY
"""
import json
import os
import sys
import wave
from pathlib import Path

from piper import PiperVoice, SynthesisConfig

VOICES = {
    "pl": "pl_PL-gosia-medium",
    "hu": "hu_HU-anna-medium",
    "lt": "lt_LT-reginute1-medium",
}


def main():
    language, output = sys.argv[1], Path(sys.argv[2])
    texts = json.load(sys.stdin)
    model = Path(os.environ["PIPER_VOICES"]) / f"{VOICES[language]}.onnx"
    voice = PiperVoice.load(model, config_path=f"{model}.json")

    lithuanian = None
    if language == "lt":
        # This voice needs its own stress-aware phonemizer (GPL-3.0, not vendored).
        sys.path.insert(0, os.environ["REGINUTE_DIR"])
        import numpy as np
        from phonemize_lithuanian import LithuanianPhonemizer
        from skaiciu_pletiklis import isplesk
        from synth_reginute import ReginuteSynth, i_int16

        lithuanian = ReginuteSynth(voice, LithuanianPhonemizer(), length_scale=1.30, expand_text=isplesk)

    for index, text in enumerate(texts):
        with wave.open(str(output / f"{index}.wav"), "wb") as wav:
            if lithuanian:
                # Drop the sentence-level trailing silence; the sprite adds its own gap.
                audio = np.trim_zeros(lithuanian.synthesize(text), "b")
                wav.setnchannels(1)
                wav.setsampwidth(2)
                wav.setframerate(lithuanian.sr)
                wav.writeframes(i_int16(audio))
            else:
                voice.synthesize_wav(text, wav, syn_config=SynthesisConfig(length_scale=1.15))


if __name__ == "__main__":
    main()
