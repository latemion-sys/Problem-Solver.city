/* Each beat records torso lean/drop/advance, wrist pitch/roll and contact engagement. */
const RelicMotion=(()=>{
  const swordRest=[.03,.01,0,-2.33,.24,0];
  const lanceRest=[-.04,.025,-.02,.28,.32,0];
  const tracks={
    laevateinn:{
      // Wind up behind the shoulder, cross the target quickly, then return by the shortest route.
      normal:[
        [0,...swordRest],
        [.42,-.15,.06,-.08,-2.94,.46,0],
        [1,-.29,.11,-.15,-3.65,.65,0],
        [1.38,.13,.12,.04,-2.28,.15,.30],
        [1.78,.53,.19,.16,-.72,-.32,.82],
        [2,.60,.20,.19,-.22,-.24,1],
        [2.22,.43,.16,.12,-.05,.10,.56],
        [2.65,.13,.06,.03,-1.44,.28,.10],
        [3,...swordRest]
      ],
      vertical:[
        [0,...swordRest],
        [.55,-.19,.06,-.10,-3.79,.42,0],
        [1,-.26,.09,-.13,-4.62,.54,0],
        [1.35,.11,.12,.05,-5.38,.19,.32],
        [1.80,.55,.22,.16,-6.72,-.21,.88],
        [2,.63,.24,.19,-7.21,-.25,1],
        [2.23,.39,.18,.10,-7.38,-.05,.54],
        [2.65,.12,.06,.02,-8.08,.25,.08],
        [3,...swordRest.slice(0,3),swordRest[3]-Math.PI*2,.24,0]
      ],
      clash:[
        [0,...swordRest],
        [.8,-.12,.12,-.06,-3.71,.53,0],
        [1.65,.28,.22,.08,-4.85,.25,.55],
        [2,.36,.23,.08,-5.21,-.27,.86],
        [2.35,-.12,.20,-.03,-4.76,.28,.35],
        [3,...swordRest]
      ],
      special:[
        [0,...swordRest],
        [.33,-.14,.09,-.10,-3.59,.76,0],
        [.65,.31,.17,.08,-6.01,-.20,.20],
        [.86,-.16,.26,-.14,-3.19,.42,0],
        [1,.06,.32,-.14,-.14,.30,0],
        [1.30,.39,.30,.00,-.09,.27,.10],
        [1.80,.94,.29,.26,.03,-.08,.86],
        [2,1.00,.27,.31,.035,-.13,1],
        [2.38,.83,.25,.24,.04,-.13,1],
        [2.68,.23,.14,.04,-.65,.35,.27],
        [3,...swordRest]
      ]
    },
    gungnir:{
      normal:[
        [0,...lanceRest],[.58,-.12,.06,-.07,.16,.31,0],[1,-.20,.11,-.11,.10,.27,0],
        [1.60,.18,.12,.08,.02,.11,.58],[2,.35,.16,.15,-.03,.06,1],[2.28,.23,.11,.08,-.03,.12,.75],[3,...lanceRest]
      ],
      plant:[
        [0,...lanceRest],[.55,-.14,.08,-.07,-.62,.42,0],[1,-.22,.12,-.12,-.46,.35,0],
        [1.7,.29,.19,.12,.06,.09,.70],[2,.52,.23,.20,.13,.05,1],[2.43,.42,.19,.15,.12,.08,.95],[3,...lanceRest]
      ],
      clash:[
        [0,...lanceRest],
        [.75,-.13,.10,-.08,-.56,-.4,0],
        [1.6,.20,.22,.10,1.22,.32,.48],
        [2,.31,.21,.12,1.00,.12,.85],
        [2.4,-.10,.17,-.07,1.37,.45,.25],
        [3,...lanceRest]
      ],
      // Only the throwing arm animates; the root and torso remain at their guard.
      special:[
        [0,...lanceRest],
        [.42,...lanceRest.slice(0,3),-1.12,.23,0],
        [.82,...lanceRest.slice(0,3),-.62,.12,0],
        [1,...lanceRest.slice(0,3),-.18,.10,0],
        [1.42,...lanceRest.slice(0,3),-.06,.08,.35],
        [2,...lanceRest.slice(0,3),.02,.08,1],
        [2.36,...lanceRest.slice(0,3),.02,.08,1],
        [2.76,...lanceRest.slice(0,3),.16,.20,.25],
        [3,...lanceRest]
      ]
    }
  };
  function sample(id,atk){
    const mode=atk?.clash?"clash":(atk?.special || id==="gungnir"&&atk?.gungnirMove==="throw")?"special":id==="gungnir"&&atk?.gungnirMove==="plant"?"plant":"normal";
    const vertical=id==="laevateinn" && mode==="normal" && ["down","smash","diag","up"].includes(atk?.style);
    const rows=tracks[id]?.[vertical?"vertical":mode];if(!rows)return null;
    const p=Math.max(0,Math.min(3,atk?.ph||0));
    let j=1;while(j<rows.length-1 && rows[j][0]<p)j++;
    const a=rows[j-1],b=rows[j],u=(p-a[0])/(b[0]-a[0]),s=u*u*(3-2*u);
    const [lean,drop,shift,angle,roll,pin]=a.slice(1).map((v,k)=>v+(b[k+1]-v)*s);
    const sword=id==="laevateinn", resting=p<=.001||p>=2.999;
    let rig="blade",style="horiz",phase=p<=2?p:2*(3-p);
    if(sword && resting){style="up";phase=2;}
    else if(mode==="special" && (!sword||p>.82 && p<2.8)){rig="rapier";style="thrust";phase=!sword?(p<1?p:p<=2?p:2*(3-p)):(p<1?1:p<=2?1+(p-1):2*(3-p));}
    else if(sword && mode==="normal"){style=vertical?"down":"horiz";phase=p<=2?p:2*(3-p);}
    else if(sword){style=mode==="clash"?"up":"diag";phase=p<1?2*(1-p):p<=2?2*(p-1):2;}
    else if(mode==="clash")style="up";
    else {rig="rapier";style="thrust";phase=p<=2?p:2*(3-p);}
    return {mode,p,rig,style,phase,lean:lean*.76,drop:drop*.26,shift:shift*.48,angle,roll,pin};
  }
  // Wind-up, drive, hold and recovery in milliseconds, shared by battle and the preview panel.
  const signatures={laevateinn:[410,105,140,235],gungnir:[325,76,95,295]};
  // Launch during the drive, embed at contact, then return to the moving grip.
  function flight(age){if(!Number.isFinite(age)||age<=-76||age>=285)return 0;
    if(age<0)return (age+76)/76;if(age<95)return 1;
    return 1-(age-95)/190;
  }
  const isThrow=atk=>!!atk&&(atk.special||["throw","signature"].includes(atk.gungnirMove));
  const timing=(id,move)=>id==="gungnir"&&move==="pierce"?[160,85,70,275]:id==="gungnir"&&move==="plant"?[220,95,155,300]:id==="gungnir"&&move==="throw"?[145,76,95,295]:signatures[id];
  return {sample,flight,timing,isThrow};
})();
