from pathlib import Path
import json,hashlib
R=Path(__file__).resolve().parent
receipt=json.loads((R/'GITHUB_PRESERVATION.json').read_text(encoding='utf-8-sig'))
assert receipt['remoteVerified'] is True
verified={x['path']:x for x in receipt['verifiedFiles']}
paths=list((R/'rendered').glob('*-page-*.png'))
paths += [R/'assets'/x for x in ['university-video-contact.jpg','adult-video-contact.jpg','keyword-check.jpg','university-evidence-en.jpg','university-evidence-ko.jpg','university-match-en.jpg','university-match-ko.jpg']]
paths += [R/'qa-final'/x for x in ['debug-title.png','debug-word.png','faq-13.png']]
removed=[]
for p in paths:
    p=p.resolve()
    assert R in p.parents, f'Outside intended task directory: {p}'
    if not p.exists():continue
    rel='output/um-gecc-meeting-20261203/'+p.relative_to(R).as_posix()
    proof=verified[rel]
    actual=hashlib.sha256(p.read_bytes()).hexdigest()
    assert proof['sha256']==actual, f'Changed since preservation: {p}'
    removed.append(dict(path=str(p),gitPath=rel,sha256=actual,gitBlob=proof['gitBlob'],reason='Superseded initial render or diagnostic crop/contact sheet. Current QA and deliverables retained.'))
    p.unlink()
(R/'CLEANUP_RECEIPT.json').write_text(json.dumps(dict(remoteCommit=receipt['commit'],branch=receipt['branch'],deletedLocalFiles=removed,retained='Latest two DOCX, PDFs, canonical copy, selected assets, Claude evidence, current slide and Word page QA'),ensure_ascii=False,indent=2),encoding='utf-8')
outputs={}
for p in [*R.glob('*.docx'),*(R/'rendered').glob('*.pdf')]:
    outputs[p.relative_to(R).as_posix()]=dict(bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest())
manifest=dict(outputs=outputs,slides=[dict(language='ko',page_id='page_6c648f4d6da0819196008ac47894dd3b',slides=14,version=8),dict(language='en',page_id='page_b0ef88399ec88191a3cdc9b8a5668c2e',slides=14,version=11)],wordPages=dict(faq=12,script=14),visualReview='All 28 slides and 26 final Word pages inspected; changed slides re-rendered and checked.',claudeFinalSession='922fd0e9-3928-4efd-895c-c445f6c128ec',rulesChange='규칙 변경 없음',deployment=False)
(R/'FINAL_DELIVERABLE_MANIFEST.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Removed {len(removed)} remotely preserved diagnostic/old render files. Latest deliverables and QA retained.')
