#!/usr/bin/env python3
"""Validate a cloud job or check its rendered MP4. Never approves artistic quality."""
import argparse
import json
import re
import subprocess
from fractions import Fraction
from pathlib import Path

def load_job(path):
    j=json.loads(Path(path).read_text(encoding="utf-8"))
    if not isinstance(j,dict) or set(j)!={"version","id","composition","frames","fps","width","height","audio"}:
        raise ValueError("Invalid request fields")
    if type(j["version"]) is not int or j["version"]!=1:
        raise ValueError("Invalid version")
    for k in ("id","composition"):
        if not isinstance(j[k],str) or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_-]{0,79}",j[k]):
            raise ValueError("Invalid identifier: "+k)
    for k,low,high in (("frames",1,18000),("fps",1,60),("width",2,3840),("height",2,3840)):
        if type(j[k]) is not int or not low<=j[k]<=high:
            raise ValueError("Invalid integer: "+k)
    if j["width"]%2 or j["height"]%2 or type(j["audio"]) is not bool:
        raise ValueError("Invalid dimensions/audio flag")
    return j

def probe(j,video):
    raw=subprocess.check_output(["ffprobe","-v","error","-count_frames","-show_streams","-show_format","-of","json",str(video)])
    meta=json.loads(raw)
    videos=[s for s in meta["streams"] if s["codec_type"]=="video"]
    audios=[s for s in meta["streams"] if s["codec_type"]=="audio"]
    if len(videos)!=1: raise ValueError("Expected exactly one video stream")
    s=videos[0]
    checks={"codec":s.get("codec_name")=="h264","width":s.get("width")==j["width"],"height":s.get("height")==j["height"],"fps":Fraction(s["avg_frame_rate"])==j["fps"],"frames":int(s.get("nb_read_frames",0))==j["frames"],"audio":bool(audios)==j["audio"]}
    report={"request":j,"checks":checks,"technicalClear":all(checks.values()),"finalApproved":False,"duration":meta.get("format",{}).get("duration")}
    return report

def main():
    p=argparse.ArgumentParser()
    p.add_argument("request")
    p.add_argument("--video")
    p.add_argument("--report")
    p.add_argument("--github-output")
    args=p.parse_args()
    j=load_job(args.request)
    if args.github_output:
        with open(args.github_output,"a",encoding="utf-8") as f:
            for k,v in j.items(): f.write(f"{k}={str(v).lower() if isinstance(v,bool) else v}\n")
    if args.video:
        report=probe(j,args.video)
        if args.report: Path(args.report).write_text(json.dumps(report,indent=2),encoding="utf-8")
        print(json.dumps(report))
        if not report["technicalClear"]: raise SystemExit(1)
    else: print(json.dumps(j))

if __name__=="__main__": main()
