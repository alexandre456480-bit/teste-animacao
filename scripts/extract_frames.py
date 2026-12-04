"""Extract all decoded frames from a local, authorized video (requires ffmpeg/ffprobe)."""
import argparse, json, subprocess
from pathlib import Path

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("video",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    if not args.video.is_file():
        parser.error("Video local não encontrado")
    args.output.mkdir(parents=True,exist_ok=True)
    if any(args.output.iterdir()):
        parser.error("Escolha um diretório de saída vazio")
    metadata=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_streams","-show_frames","-show_entries","stream=width,height,avg_frame_rate:frame=best_effort_timestamp_time,pkt_duration_time","-of","json",str(args.video)]))
    subprocess.run(["ffmpeg","-v","error","-i",str(args.video),"-map","0:v:0","-fps_mode","passthrough","-start_number","1",str(args.output/"frame_%06d.png")],check=True)
    images=sorted(args.output.glob("frame_*.png"))
    frames=metadata.get("frames",[])
    if len(images)!=len(frames):
        raise RuntimeError(f"Frame count mismatch: {len(images)} != {len(frames)}")
    manifest={"source":args.video.name,"stream":metadata.get("streams",[]),"count":len(images),"frames":[{"file":im.name,"index":i+1,"timestamp_seconds":float(f["best_effort_timestamp_time"]) if "best_effort_timestamp_time" in f else None} for i,(im,f) in enumerate(zip(images,frames))]}
    (args.output/"manifest.json").write_text(json.dumps(manifest,indent=2),encoding="utf-8")
    print(f"{len(images)} frames extraídos em {args.output}")
if __name__=="__main__":
    main()
