const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const maxUploadBytes = 1024 * 1024;
const maxSaveBytes = 15 * 1024 * 1024;
const json = (body, status = 200) => Response.json(body, {status, headers:{"Cache-Control":"no-store"}});
function makeCode(){
  let code = "";
  while(code.length < 8){
    const value = crypto.getRandomValues(new Uint8Array(1))[0];
    if(value < 248) code += alphabet[value % alphabet.length];
  }
  return /[0-9]/.test(code) && /[a-z]/i.test(code) ? code : makeCode();
}
async function readBytes(stream, limit){
  const reader = stream?.getReader();
  if(!reader) throw new Error("body");
  const chunks = [];
  let size = 0;
  for(;;){
    const {done,value} = await reader.read();
    if(done) break;
    size += value.byteLength;
    if(size > limit){await reader.cancel();throw new Error("size");}
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset += chunk.byteLength;}
  return bytes;
}
async function readJSON(request){
  const bytes = await readBytes(request.body,maxUploadBytes);
  const encoding = request.headers.get("Content-Type")?.split(";")[0];
  const stream = new Blob([bytes]).stream();
  const decoded = encoding === "application/gzip"
    ? await readBytes(stream.pipeThrough(new DecompressionStream("gzip")),maxSaveBytes)
    : bytes;
  return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(decoded));
}
async function packSave(data){
  const stream = new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream("gzip"));
  const bytes = await readBytes(stream,maxUploadBytes);
  let binary = "";
  for(let i=0;i<bytes.length;i+=8192) binary += String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(binary);
}
async function unpackSave(packed){
  const bytes = Uint8Array.from(atob(packed), c=>c.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return JSON.parse(new TextDecoder().decode(await readBytes(stream,maxSaveBytes)));
}
function validSave(data){
  return typeof data?.officeName === "string" && Number.isInteger(data.day) && data.day > 0 &&
    Array.isArray(data.fixers) && data.fixers.some(f=>f?.isLeader) && Array.isArray(data.requests) && !data.over;
}
export class CloudSave {
  constructor(ctx){
    this.storage = ctx.storage;
    this.storage.sql.exec("CREATE TABLE IF NOT EXISTS cloud_state (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
  }
  async fetch(request){
    const action = new URL(request.url).pathname.slice(1);
    const body = await request.json();
    return this.storage.transactionSync(()=>{
      const sql = this.storage.sql;
      const get = key => {
        const row = sql.exec("SELECT value FROM cloud_state WHERE key = ?",key).toArray()[0];
        return row ? JSON.parse(row.value) : null;
      };
      const put = (key,value) => sql.exec("INSERT OR REPLACE INTO cloud_state VALUES (?, ?)",key,JSON.stringify(value));
      if(action === "limit"){
        const now = Date.now();
        const previous = (get("attempts") || []).filter(t=>now-t<60000);
        if(previous.length >= 20) return json({error:"rate"},429);
        put("attempts",[...previous,now]);
        return json({});
      }
      const current = get("save");
      if(action === "create" && current) return json({error:"exists"},409);
      if(action !== "create" && !current) return json({error:"missing"},404);
      if(action === "read") return json(current);
      if(current && body.revision !== current.revision) return json({error:"conflict"},409);
      const revision = (current?.revision || 0) + 1;
      put("save",{packed:body.packed,revision});
      return json({revision});
    });
  }
}
export default {
  async fetch(request,env){
    const url = new URL(request.url);
    if(url.pathname !== "/api/cloud-save") return env.ASSETS.fetch(request);
    if(request.method !== "POST" || request.headers.get("Origin") && request.headers.get("Origin") !== url.origin)
      return json({error:"method"},405);
    const invoke = (name,action,body) => env.SAVES.getByName(name).fetch("https://save/"+action,{method:"POST",body:JSON.stringify(body)});
    const ip = request.headers.get("CF-Connecting-IP") || "local";
    const limit = await invoke("limit:"+ip,"limit",{});
    if(!limit.ok)return limit;
    let input;
    try{input = await readJSON(request);}catch(error){return error.message==="size" ? json({error:"size"},413) : json({error:"body"},400);}
    const {action,code,data,revision,scope} = input || {};
    if(!["create","read","write"].includes(action) || !["main","preview"].includes(scope) || (action !== "read" && !validSave(data)))
      return json({error:"body"},400);
    let packed;
    if(action !== "read"){
      try{packed = await packSave(data);}catch(error){
        if(error.message==="size")return json({error:"size"},413);
        throw error;
      }
    }
    if(action !== "create"){
      if(typeof code !== "string" || !/^[A-Za-z0-9]{8}$/.test(code))return json({error:"code"},400);
      const result = await invoke(scope+":"+code,action,{packed,revision});
      if(action !== "read" || !result.ok)return result;
      const current = await result.json();
      if(!current.packed)return json(current);
      return json({data:await unpackSave(current.packed),revision:current.revision});
    }
    for(let i=0;i<5;i++){
      const code = makeCode();
      const result = await invoke(scope+":"+code,"create",{packed});
      if(result.ok)return json({code,...await result.json()},201);
      if(result.status!==409)return result;
    }
    return json({error:"retry"},503);
  }
};
