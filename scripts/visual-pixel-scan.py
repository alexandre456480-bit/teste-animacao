#!/usr/bin/env python3
"""Decode every video frame at reduced resolution; flag near-uniform pixels for review.
Requires ffmpeg on PATH. No AI inference or proof of visual correctness.
"""
import argparse
import json
import subprocess
from pathlib import Path

def inspect(path, expected, threshold):
    width, height = 64, 112
    size = width * height * 3
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(path),
           "-map", "0:v:0", "-an", "-vf", f"scale={width}:{height},format=rgb24",
           "-fps_mode", "passthrough", "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1"]
    frames, uniform, truncated = 0, [], False
    with subprocess.Popen(cmd, stdout=subprocess.PIPE) as proc:
        while True:
            data = proc.stdout.read(size)
            if not data:
                break
            if len(data) != size:
                truncated = True
                break
            # Per-channel range: catches solid colored frames as well as black/white.
            if all(max(data[c::3]) - min(data[c::3]) <= threshold for c in range(3)):
                uniform.append(frames)
            frames += 1
        proc.stdout.close()
        status = proc.wait()
    return {"version": 1, "scope": "decoded-pixels-low-resolution",
            "expectedFrames": expected, "decodedFrames": frames,
            "decodeOK": status == 0 and not truncated and frames == expected,
            "uniformFrameCandidates": uniform, "threshold": threshold,
            "finalApproved": False,
            "limitations": ["Uniform frames may be intentional; nonuniform frames may still be defective.",
                            "Does not validate timing, audio, exact resolution, or semantic content."]}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("video", type=Path)
    p.add_argument("report", type=Path)
    p.add_argument("--expected-frames", type=int, required=True)
    p.add_argument("--threshold", type=int, default=8)
    a = p.parse_args()
    if a.expected_frames < 1 or not 0 <= a.threshold <= 255:
        p.error("invalid expected frames or threshold")
    if a.report.exists():
        p.error("report already exists; preserve previous evidence")
    report = inspect(a.video, a.expected_frames, a.threshold)
    with a.report.open("x", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    print(json.dumps({"decodedFrames": report["decodedFrames"], "decodeOK": report["decodeOK"],
                      "uniformCandidates": len(report["uniformFrameCandidates"])}))
    return 0 if report["decodeOK"] else 1

if __name__ == "__main__":
    raise SystemExit(main())
