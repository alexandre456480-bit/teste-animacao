"""Compare a local MP4 with previously registered SHA-256 values."""
import argparse, hashlib, json
from pathlib import Path

def sha256(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()

if __name__ == '__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('video', type=Path)
    p.add_argument('--references', type=Path, default=Path(__file__).resolve().parents[1]/'references')
    args=p.parse_args()
    digest=sha256(args.video)
    matches=[]
    for path in sorted(args.references.glob('*.json')):
        data=json.loads(path.read_text(encoding='utf-8'))
        if data.get('sha256')==digest:
            matches.append({'record':path.name,'original':data.get('duplicateOf',{}).get('source',data.get('source'))})
    print(json.dumps({'sha256':digest,'duplicate':bool(matches),'matches':matches},ensure_ascii=False,indent=2))
