import math
import os
import shutil
import subprocess
import tempfile

from fastapi import FastAPI, UploadFile, File, Form
from fastapi.responses import StreamingResponse, JSONResponse

app = FastAPI(title="Voice MVP AI Service")


@app.get("/health")
def health():
    return {"ok": True}


def run(cmd: list[str]) -> None:
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if p.returncode != 0:
        raise RuntimeError(p.stderr.decode("utf-8", errors="ignore"))


@app.post("/convert")
async def convert_audio(
    file: UploadFile = File(...),
    pitch_semitones: float = Form(0.0),
):
    """
    Simple pitch shift using ffmpeg:
    - asetrate then compensate tempo using atempo chain
    This is a working MVP effect (not high-quality AI voice conversion).
    """
    with tempfile.TemporaryDirectory() as td:
        in_path = os.path.join(td, "input")
        out_path = os.path.join(td, "output.wav")

        with open(in_path, "wb") as f:
            shutil.copyfileobj(file.file, f)

        factor = math.pow(2.0, pitch_semitones / 12.0)
        atempo = 1.0 / factor

        atempo_filters = []
        remaining = atempo
        while remaining < 0.5:
            atempo_filters.append("atempo=0.5")
            remaining /= 0.5
        while remaining > 2.0:
            atempo_filters.append("atempo=2.0")
            remaining /= 2.0
        atempo_filters.append(f"atempo={remaining}")

        filter_chain = f"asetrate=44100*{factor},aresample=44100," + ",".join(atempo_filters)

        run([
            "ffmpeg", "-y",
            "-i", in_path,
            "-vn",
            "-af", filter_chain,
            "-ac", "1",
            "-ar", "44100",
            out_path
        ])

        def iterfile():
            with open(out_path, "rb") as f:
                yield from f

        return StreamingResponse(iterfile(), media_type="audio/wav")


@app.post("/tts")
async def tts(payload: dict):
    """
    Offline TTS using espeak.
    Input: {"text": "..."}
    Output: wav stream
    """
    text = (payload or {}).get("text", "").strip()
    if not text:
        return JSONResponse({"error": "text is required"}, status_code=400)

    with tempfile.TemporaryDirectory() as td:
        out_path = os.path.join(td, "tts.wav")
        run(["espeak", "-w", out_path, text])

        def iterfile():
            with open(out_path, "rb") as f:
                yield from f

        return StreamingResponse(iterfile(), media_type="audio/wav")
