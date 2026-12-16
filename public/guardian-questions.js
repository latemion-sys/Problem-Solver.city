// Recognize a single predicate after spacing and punctuation have been normalized.
function guardianPredicate(q){
  const text=q.replace(/^(?:이것|그것|이장비|이물건|정답)(?:은|는|이|가)/,"");
  const extraction=text.match(/^(?:원본)?환상체(?:에게서|한테서|에서|로부터|에게|한테|의)(?:ego|에고|장비)?(?:을|를)?추출(?:하|되|했|됐|된|한|하는|되는|가능한|가능|할수있|할수|할수없|하지않|되지않)?(?:ego|에고|장비|것|건|거)?(?:입니까|인가요|인가|이야|예요|에요|합니까|하나요|했나요|했습니까|되는건가요|되나요|됩니까|됐나요|가능한가요|수있나요|습니까|나요|있나요|있습니까|없나요|없습니까|가능합니까|죠|해요|해)?$/);
  if(extraction)return {key:"ego",negative:/없|않/.test(text)};
  const types={
    red:["red","r","레드","적색","물리","체력"],
    white:["white","w","화이트","백색","정신","정신력"],
    black:["black","b","블랙","흑색","복합"],
    pale:["pale","p","페일","창백","영혼"]
  };
  const scope=text.match(/^(작업중|작업시|작업할때|작업피해는|(?:에고|ego)?무기(?:가|는|의|로)?|공격시|명중시)/)?.[0]||"";
  const predicate=text.slice(scope.length).replace(/^(?:공격|피해|데미지|대미지)(?:유형|종류|속성|타입)?(?:이|가|은|는)/,"");
  const match=predicate.match(/^([a-z]+|레드|화이트|블랙|페일|적색|백색|흑색|창백|물리|체력|정신력?|복합|영혼)(?:색|종류|계열|유형|타입|속성)?(?:의)?(?:피해|대미지|데미지|공격|딜)?(?:를|을)?(가|주|입히|끼치|받|넣|가하지않|주지않|입히지않|가하는|주는|입히는)?(?:편|건|것)?(?:합니까|하나요|하는가|하죠|해요|해|줍니까|주나요|줘요|줘|입힙니까|입히나요|끼칩니까|받습니까|넣나요|입니까|인가요|인가|이야|예요|에요|나요|습니까|죠)?$/);
  if(!match)return null;
  const type=Object.keys(types).find(k=>types[k].includes(match[1]));
  if(!type||predicate===match[1]&&predicate===text)return null;
  const key=scope.startsWith("작업")?"workDamage":scope.includes("무기")?"damage":"genericDamage";
  return {key:key+":"+type,negative:match[2]?.endsWith("않")||false};
}
