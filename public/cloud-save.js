"use strict";

const saveFiles = (() => {
  const limit = 128 * 1024 * 1024;
  async function encode(text, fallbackType){
    const plain = new Blob([text],{type:fallbackType});
    if(typeof CompressionStream !== "function" || typeof DecompressionStream !== "function")return plain;
    const stream = plain.stream().pipeThrough(new CompressionStream("gzip"));
    return new Blob([await new Response(stream).arrayBuffer()],{type:"application/gzip"});
  }
  async function read(file){
    if(file.size>limit)throw new Error("파일이 너무 큽니다.");
    const header = new Uint8Array(await file.slice(0,2).arrayBuffer());
    if(header[0]!==0x1f || header[1]!==0x8b)return JSON.parse(await file.text());
    if(typeof DecompressionStream !== "function")throw new Error("이 브라우저에서는 압축 저장 파일을 열 수 없습니다.");
    const reader = file.stream().pipeThrough(new DecompressionStream("gzip")).getReader();
    const decoder = new TextDecoder();
    let size = 0, text = "";
    for(;;){
      const {done,value} = await reader.read();
      if(done)break;
      size += value.byteLength;
      if(size>limit){await reader.cancel();throw new Error("압축을 푼 저장 파일이 너무 큽니다.");}
      text += decoder.decode(value,{stream:true});
    }
    return JSON.parse(text+decoder.decode());
  }
  return {encode,read};
})();

const cloudSave = (() => {
  let busy = false;
  const scope = () => SAVE_KEY.endsWith("-preview") ? "preview" : "main";
  const key = () => SAVE_KEY + "-cloud";
  const session = () => {
    try{return JSON.parse(localStorage.getItem(key()));}catch{return null;}
  };
  const link = value => value ? localStorage.setItem(key(), JSON.stringify(value)) : localStorage.removeItem(key());
  const snapshot = () => S && !S.over ? {...S,ending:undefined} : load();

  async function send(action, params){
    const payload = JSON.stringify({action,scope:scope(),...params});
    const body = action === "read" ? new Blob([payload],{type:"application/json"})
      : await saveFiles.encode(payload,"application/json");
    const response = await fetch("/api/cloud-save",{
      method:"POST",headers:{"Content-Type":body.type},body
    });
    if(response.ok)return response.json();
    const errors = {
      400:"코드와 저장 파일을 확인해 주세요.",
      413:"서버에 올릴 수 있는 저장 용량을 넘었습니다. 저장 파일을 먼저 내려받아 주세요.",
      404:"이 사이트에서 해당 코드를 찾을 수 없습니다. 대소문자를 확인해 주세요.",
      409:"다른 기기에 더 최근 저장이 있습니다. 로그인으로 먼저 불러오거나 이 진행에 새 코드를 발급하세요.",
      429:"요청이 많습니다. 잠시 뒤 다시 시도해 주세요."
    };
    throw new Error(errors[response.status] || "서버 저장에 접속하지 못했습니다.");
  }
  async function open(){
    if(FXTEST || busy)return;
    busy = true;
    try{
      const current = session(), local = snapshot();
      await modal("기기 간 저장",`
        <p>이 기기에서 진행을 올린 뒤 다른 기기에서 같은 8자리 코드로 로그인하세요. 코드를 아는 사람은 이 저장에 접근할 수 있습니다.</p>
        <label for="cloud-code">영문·숫자 코드 (대소문자 구분)</label>
        <input id="cloud-code" maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false">
        <p><button type="button" data-cloud="read">코드로 로그인</button>
        ${local ? '<button type="button" data-cloud="create">새 코드 발급</button>' : ""}
        ${current && local ? '<button type="button" data-cloud="write">이 기기의 진행 올리기</button>' : ""}
        ${current ? '<button type="button" data-cloud="logout">이 기기에서 로그아웃</button>' : ""}</p>
        <p role="status" data-cloud-status></p>`,[{t:"닫기"}],false,root=>{
        const input = root.querySelector("#cloud-code");
        const status = root.querySelector("[data-cloud-status]");
        const controls = [...root.querySelectorAll("button")];
        const setDisabled = disabled => controls.forEach(button=>button.disabled=disabled);
        input.value = current?.code || "";
        root.addEventListener("click",async event=>{
          const action = event.target.dataset.cloud;
          if(!action || event.target.disabled)return;
          setDisabled(true);
          try{
            const active = session(), code = input.value.trim();
            if(action === "logout"){
              link(null);
              input.value = "";
              root.querySelector('[data-cloud="write"]')?.remove();
              event.target.remove();
              status.textContent = "이 기기에서 로그아웃했습니다. 로컬 진행은 보관됩니다.";
            }else if(action === "read"){
              if(!/^[A-Za-z0-9]{8}$/.test(code))throw new Error("영문과 숫자로 된 8자리 코드를 입력하세요.");
              const remote = await send("read",{code});
              const data = prepareSavedGame(remote.data);
              if(!data)throw new Error("서버 저장을 읽을 수 없습니다.");
              if(snapshot() && !await confirmBox("서버 진행 불러오기","이 기기의 사무소 저장을 교체합니다. 현재 진행을 보관하려면 먼저 저장 파일을 내려받으세요."))return;
              await deviceSave.write(JSON.stringify(data));
              link({code,revision:remote.revision,runKey:data.runKey});
              if(S){
                S = data;
                openQ = null;
                for(const id of Object.keys(teamSel))delete teamSel[id];
                render();
                achCheck();
                closeAll();
                if(typeof resumeOfficeChoices==="function")await resumeOfficeChoices();
              }else{
                closeAll();
                renderStart();
                toast("로그인했습니다. 이어하기를 누르면 복원한 사무소가 열립니다.");
              }
            }else{
              const data = snapshot();
              if(!data)throw new Error("올릴 사무소 저장이 없습니다.");
              if(action === "write" && (!active || active.runKey !== data.runKey))
                throw new Error("이 사무소에는 새 코드를 발급하세요.");
              const result = await send(action,{data,code:active?.code,revision:active?.revision});
              const nextCode = result.code || active.code;
              link({code:nextCode,revision:result.revision,runKey:data.runKey});
              input.value = nextCode;
              status.textContent = "서버에 올렸습니다. 다른 기기에서 이 코드로 로그인하세요.";
              if(action === "create"){
                for(const [value,label] of [["write","이 기기의 진행 올리기"],["logout","이 기기에서 로그아웃"]]){
                  if(root.querySelector('[data-cloud="'+value+'"]'))continue;
                  const button = document.createElement("button");
                  button.type = "button";
                  button.dataset.cloud = value;
                  button.textContent = label;
                  event.target.parentElement.append(button);
                  controls.push(button);
                }
              }
            }
          }catch(error){status.textContent = error.message || "기기 간 저장에 실패했습니다.";}
          finally{setDisabled(false);}
        });
      });
    }finally{busy = false;}
  }
  return {open};
})();

// Keep existing local saves readable. Larger saves use IndexedDB on this device.
const deviceSave = (() => {
  let database, stored, useDatabase = false, queue = Promise.resolve();

  function open(){
    return new Promise((resolve,reject)=>{
      const request = indexedDB.open("problem-solver-device-saves",1);
      request.onupgradeneeded = () => request.result.createObjectStore("saves");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function access(mode, action){
    return new Promise((resolve,reject)=>{
      const transaction = database.transaction("saves",mode);
      const request = action(transaction.objectStore("saves"));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  async function init(){
    try{
      database = await open();
      stored = await access("readonly",store=>store.get(SAVE_KEY));
      useDatabase = stored !== undefined;
    }catch{ /* Local storage remains available if IndexedDB is blocked. */ }
  }

  function read(){
    return useDatabase ? stored : localStorage.getItem(SAVE_KEY);
  }

  function write(text){
    const operation = queue.then(async ()=>{
      if(!useDatabase){
        try{
          if(text===null)localStorage.removeItem(SAVE_KEY);
          else localStorage.setItem(SAVE_KEY,text);
          return;
        }catch(error){
          if(!database)throw error;
        }
      }
      await access("readwrite",store=>store.put(text,SAVE_KEY));
      stored = text;
      useDatabase = true;
      try{localStorage.removeItem(SAVE_KEY);}catch{}
    });
    queue = operation.catch(()=>{});
    return operation;
  }

  return {init,read,write};
})();

function openingDraft(key){
  const storageKey = key+"-opening-draft";
  let profile;
  try{profile = JSON.parse(localStorage.getItem(storageKey));}catch{}
  let enabled = Boolean(profile);
  const fields = 'input[id]:not([readonly]), select[id], select[data-kw]';

  function restoreFields(root){
    const values = profile?.fields;
    if(!values)return;
    for(const input of root.querySelectorAll(fields)){
      const value = values[input.id || input.dataset.kw];
      if(typeof value==="string" && (input.tagName!=="SELECT" || [...input.options].some(o=>o.value===value))){
        input.value = value;
      }
    }
  }

  function store(root, draft){
    if(!enabled)return;
    const controls = [...root.querySelectorAll(fields)];
    if(controls.length)profile = {
      draft,
      fields:Object.fromEntries(controls.map(input=>[input.id || input.dataset.kw,input.value]))
    };
    try{localStorage.setItem(storageKey,JSON.stringify(profile || {}));}catch{}
  }

  function toggle(root,draft){
    enabled = !enabled;
    if(enabled)store(root,draft);
    else{
      profile = undefined;
      try{localStorage.removeItem(storageKey);}catch{}
    }
  }

  return {get enabled(){return enabled;},draft:profile?.draft,restoreFields,store,toggle};
}
