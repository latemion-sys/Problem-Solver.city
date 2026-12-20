// Run after editing the preview renderer. Keep classic script global bindings.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../public/',import.meta.url);
const files=`relic-attack-fx.js
impact-material-preview.js
relic-motion-preview.js
relic-impact-preview.js
regalia-preview.js
ego-forms-preview.js
ego-motifs-preview.js
ego-atelier-preview.js
bloom-intent-preview.js
sprite-motion-preview.js
chain-life-preview.js
chain-mesh-preview.js
wing-shop-preview.js
bloom-sculpt-preview.js
ego-memory-preview.js
weapon-arts-preview.js
surt-preview.js
pursuit-mesh.js
pursuit-skills.js
araya-preview.js
araya-mesh.js
laevateinn-preview-mesh.js
mjolnir-mesh.js
dainsleif-mesh.js
magicbullet-mesh.js
workshop-meshes.js
guard-preview.js
gungnir-preview-mesh.js
relic-meshes.js`.split('\n');
export const bundle=files.map(f=>'// '+f+'\n'+fs.readFileSync(new URL(f,root),'utf8').trimEnd()).join('\n;\n')+'\n';
export const rev=createHash('sha256').update(bundle).digest('hex').slice(0,12);
if(process.argv[1]?.endsWith('pack-preview.mjs')){
  fs.writeFileSync(new URL('preview-render.js',root),bundle);
  const html=new URL('preview.html',root);
  fs.writeFileSync(html,fs.readFileSync(html,'utf8').replaceAll(/preview-render.js\?v=\w+/g,'preview-render.js?v='+rev));
}
