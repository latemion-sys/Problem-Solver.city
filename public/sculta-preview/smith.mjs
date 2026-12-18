// GPL-3.0-or-later. Unmodified Sculta engine and wrapper, corresponding source
// https://github.com/wrong-nebula/sculta/tree/bdf85539a2b458ba50e2acd92ec8a15d3bbc048b
// License and build scripts in LICENSE and source.tar.gz in this directory.
import {exportMesh} from "./edge.mjs";
const wasm=WebAssembly.compileStreaming(fetch("./sculta.wasm"));
onmessage=async({data:{id,code}})=>{
  try{
    const bytes=await exportMesh(code,"stl",{wasm:await wasm});
    postMessage({id,bytes},[bytes.buffer]);
  }catch(error){postMessage({id,error:String(error)})}
};
