const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const maxBytes = 1024 * 1024;
const json = (body, status = 200) => Response.json(body, {status, headers:{"Cache-Control":"no-store"}});
function makeCode(){
  let code = "";
  while(code.length < 8){
    const value = crypto.getRandomValues(new Uint8Array(1))[0];
    if(value < 248) code += alphabet[value % alphabet.length];
  }
  return /[0-9]/.test(code) && /[a-z]/i.test(code) ? code : makeCode();
}
async function readJSON(request){
  const reader = request.body?.getReader();
  if(!reader) throw new Error("body");
  const decoder = new TextDecoder();
  let size = 0, text = "";
  for(;;){
    const {done,value} = await reader.read();
    if(done) break;
    size += value.byteLength;
    if(size > maxBytes){await reader.cancel();throw new Error("size");}
    text += decoder.decode(value,{stream:true});
  }
  return JSON.parse(text + decoder.decode());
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
      put("save",{data:body.data,revision});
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
    try{input = await readJSON(request);}catch{return json({error:"body"},400);}
    const {action,code,data,revision,scope} = input || {};
    if(!["create","read","write"].includes(action) || !["main","preview"].includes(scope) || (action !== "read" && !validSave(data)))
      return json({error:"body"},400);
    if(action !== "create"){
      if(typeof code !== "string" || !/^[A-Za-z0-9]{8}$/.test(code))return json({error:"code"},400);
      return invoke(scope+":"+code,action,{data,revision});
    }
    for(let i=0;i<5;i++){
      const code = makeCode();
      const result = await invoke(scope+":"+code,"create",{data});
      if(result.ok)return json({code,...await result.json()},201);
      if(result.status!==409)return result;
    }
    return json({error:"retry"},503);
  }
};
