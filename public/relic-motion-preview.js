/* Each beat records torso lean/drop/advance, wrist pitch/roll and contact engagement. */
const RelicMotion=(()=>{
  const swordRest=[.03,.01,0,-2.33,.24,0];
  const lanceRest=[-.04,.025,-.02,.28,.32,0];
  const tracks={
    laevateinn:{
      normal:[
        [0,...swordRest],
        [.65,-.18,.08,-.09,-3.68,.67,0],
        [1,.02,.18,-.07,-4.30,.57,0],
        [1.5,.51,.23,.14,-5.60,-.22,.37],
        [2,.69,.24,.22,-6.62,-.38,1],
        [2.4,.34,.14,.12,-6.91,.20,.52],
        [3,...swordRest.slice(0,3),-8.61,.24,0]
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
        [0,...lanceRest],
        [.56,-.20,.09,-.10,1.73,.86,0],
        [1,-.09,.17,-.08,2.87,.96,0],
        [1.43,.32,.19,.08,1.04,.68,.23],
        [2,.55,.20,.20,-.49,-.21,1],
        [2.45,.21,.12,.09,-.88,.21,.42],
        [3,...lanceRest]
      ],
      clash:[
        [0,...lanceRest],
        [.75,-.13,.10,-.08,-.56,-.4,0],
        [1.6,.20,.22,.10,1.22,.32,.48],
        [2,.31,.21,.12,1.00,.12,.85],
        [2.4,-.10,.17,-.07,1.37,.45,.25],
        [3,...lanceRest]
      ],
      special:[
        [0,...lanceRest],
        [.4,-.14,.05,-.065,.04,.14,0],
        [.78,-.12,.07,-.07,.015,.12,0],
        [1,-.15,.23,-.15,.01,.13,0],
        [1.38,.12,.23,-.03,.015,.13,.08],
        [1.75,.67,.18,.21,.03,.12,.77],
        [2,.74,.15,.34,.03,.12,1],
        [2.22,.67,.13,.43,.02,.12,1],
        [2.48,.29,.15,.28,.04,.18,.62],
        [2.73,-.08,.10,.10,.14,.31,.19],
        [3,...lanceRest]
      ]
    }
  };
  function sample(id,atk){
    const mode=atk?.clash?"clash":atk?.special?"special":"normal",rows=tracks[id]?.[mode];if(!rows)return null;
    const p=Math.max(0,Math.min(3,atk?.ph||0));
    let j=1;while(j<rows.length-1 && rows[j][0]<p)j++;
    const a=rows[j-1],b=rows[j],u=(p-a[0])/(b[0]-a[0]),s=u*u*(3-2*u);
    const [lean,drop,shift,angle,roll,pin]=a.slice(1).map((v,k)=>v+(b[k+1]-v)*s);
    const sword=id==="laevateinn", resting=p<=.001||p>=2.999;
    let rig="blade",style="horiz",phase=p<=2?p:2*(3-p);
    if(sword && resting){style="up";phase=2;}
    else if(mode==="special" && (!sword||p>.82 && p<2.8)){rig="rapier";style="thrust";phase=p<1?1:p<=2?1+(p-1):2*(3-p);}
    else if(sword){style=mode==="clash"?"up":"diag";phase=p<1?2*(1-p):p<=2?2*(p-1):2;}
    else if(mode==="clash")style="up";
    return {mode,p,rig,style,phase,lean:lean*.76,drop:drop*.26,shift:shift*.48,angle,roll,pin};
  }
  // Wind-up, drive, hold and recovery in milliseconds, shared by battle and the preview panel.
  const signatures={laevateinn:[410,105,140,235],gungnir:[325,76,95,295]};
  return {sample,timing:id=>signatures[id]};
})();
