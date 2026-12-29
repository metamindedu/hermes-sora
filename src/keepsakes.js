// All times below are display time (Korea). The calendar still selects the
// active episode; only the vegetation is cross-painted at season boundaries.
const SORA_RETURNS={lake:'물새와 작은 물길',forest:'다시 만난 사슴 가족',plum:'둥지로 돌아온 새',mill:'무리에 합류한 기러기',jeju:'다시 만난 돌고래',palace:'두 왜가리의 인사'}
function keepsakeTitle(kind,event){
  if(event==='leaves')return '바람 따라 구르는 낙엽'
  if(event==='return'&&Object.hasOwn(SORA_RETURNS,kind))return SORA_RETURNS[kind]
  return null
}
function keepsakeChoices(kind){return Object.hasOwn(SORA_RETURNS,kind)?['return','leaves']:['leaves']}
function seasonBlend(mode,now){
  if((mode&&mode!=='auto')||!Number.isFinite(now))return null
  const local=now+32400000,year=new Date(local).getUTCFullYear(),day=86400000
  for(const [month,from,to] of [[2,'winter','spring'],[5,'spring','summer'],[8,'summer','autumn'],[11,'autumn','winter']]){
    const t=((local-Date.UTC(year,month,1))/day+7)/14
    if(t>0&&t<1)return {from,to,amount:t*t*(3-2*t)}
  }
  return null
}
const SORA_MARKS={snow:'새 눈',tomorrow:'눈 온 다음 날',wet:'비 갠 뒤',drying:'마르는 땅',leaves:'낙엽 쌓임',turn:'계절 사이'}
function trialMark(id,season){
  const n=['spring','summer','autumn','winter'],at=Math.max(0,n.indexOf(season))
  if(id==='turn')return {blend:{from:n[at],to:n[(at+1)%4],amount:.5}}
  const snow=id==='snow'?1:id==='tomorrow'?.46:0,wet=id==='wet'?.94:id==='drying'?.28:0,leaves=id==='leaves'?.93:0
  return {mark:snow||wet||leaves?{snow,wet,leaves,shift:leaves?.34:0}:null}
}
function paintKeepsakeVisit(c,args,u){
  if(args.event==='return'&&keepsakeTitle(args.kind,args.event))paintReturn(c,args,u)
  if(args.event==='leaves')paintLeafWind(c,args,u)
}
