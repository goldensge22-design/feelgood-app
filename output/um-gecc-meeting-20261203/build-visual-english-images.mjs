import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {Presentation,PresentationFile} from 'file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {finalizePresentation} from 'file:///C:/Users/golde/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations/container_tools/artifact_tool_utils.mjs';
const root=path.dirname(new URL(import.meta.url).pathname).replace(/^\/(\w:)/,'$1');
const skill='C:/Users/golde/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations';
const python='C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/python/python.exe';
const build=path.join(root,'.visual-build'),output=path.join(root,'download-files');
await fs.mkdir(build,{recursive:true});await fs.mkdir(output,{recursive:true});
const {revise}=await import(pathToFileURL(path.join(root,'visual-upgrade-slides.mjs')).href);
for(const lang of ['ko','en']){
 const p=Presentation.create({slideSize:{width:1280,height:720}});
 for(let i=0;i<17;i++)p.slides.add({width:1280,height:720});
 await revise({presentation:p,input:{lang,start:0,end:17}});
 const candidate=path.join(build,`UM_GECC_${lang}_reframe_candidate.pptx`);
 await (await PresentationFile.exportPptx(p)).save(candidate);
 const nativeFont=lang==='ko'?'Malgun Gothic':'Arial',corrected=path.join(build,`UM_GECC_${lang}_fonts.pptx`);
 const fontRepair=spawnSync(python,[path.join(root,'repair-pptx-fonts.py'),candidate,corrected,nativeFont],{encoding:'utf8'});
 if(fontRepair.status!==0)throw new Error(fontRepair.stderr);
 const result=await finalizePresentation({workspaceDir:root,candidatePath:corrected,finalPath:path.join(output,`UM_GECC_${lang==='ko'?'Korean':'English'}_Visual_EnglishImages.pptx`),pythonExecutable:python,integrityValidatorPath:path.join(skill,'container_tools/inspect_presentation_package_integrity.py'),layoutValidatorPath:path.join(skill,'container_tools/inspect_presentation_layout_geometry.py'),layoutArgs:['--expected-slide-size-emu','12192000,6858000'],explicitTotalSlideCount:17,requiredNativeTableOwnerSlides:[],requiredNativeChartOwnerSlides:[],fontPolicy:{basis:'design',families:[nativeFont]},verifyArtifactToolImport:true,receiptPath:path.join(build,`${lang}-visual-english-images-validation.json`)});
 console.log(JSON.stringify({lang,path:result.finalPath,bytes:result.byteCount,sha256:result.finalSha256}));
}
