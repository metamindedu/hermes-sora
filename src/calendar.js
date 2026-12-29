// Korean seasons & celebrations are decorative, independent of forecast location.
const SORA_SEASONS={auto:'자동',spring:'봄',summer:'여름',autumn:'가을',winter:'겨울',off:'끄기'}
const SORA_OCCASIONS={fireworks:'새해 불꽃',kite:'설날 방패연',balloons:'어린이날 풍선',harvest:'추석 달토끼',star:'성탄의 별',meteor:'유성우',cranes:'두루미 떼',fireflies:'반딧불 군무'}
function koreaDate(now){
  const d=new Date(now+9*3600000)
  return {month:d.getUTCMonth()+1,date:d.getUTCDate(),hour:d.getUTCHours(),index:Math.floor(+d/86400000)}
}
function soraSeason(mode,now){
  if(mode&&mode!=='auto'&&Object.hasOwn(SORA_SEASONS,mode))return mode
  const {month}=koreaDate(now)
  return month<3||month===12?'winter':month<6?'spring':month<9?'summer':'autumn'
}
function soraFestival(now){
  const {month,date,hour}=koreaDate(now)
  if(month===12&&date===31&&hour>=18||month===1&&date===1&&(hour<2||hour>=18))return 'fireworks'
  if(month===5&&date===5)return 'balloons'
  if(month===12&&(date===24&&hour>=17||date===25))return 'star'
  // Reject a silent Gregorian fallback and leap months. Never guess a lunar date.
  if([1,2,9,10].includes(month))try{
    const f=new Intl.DateTimeFormat('ko-KR-u-ca-dangi',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric'})
    if(f.resolvedOptions().calendar!=='dangi')return null
    const fields=Object.fromEntries(f.formatToParts(now).map(p=>[p.type,p.value]))
    if(fields.month==='1'&&fields.day==='1')return 'kite'
    if(fields.month==='8'&&fields.day==='15')return 'harvest'
  }catch{} // The fixed-date calendar remains usable without ICU lunar support.
  return null
}
function soraVisitor(view,roll){
  if(!view.rare||roll>=.10||view.storm)return null
  if(view.day)return ['autumn','spring'].includes(view.season)?'cranes':null
  if(view.season==='summer'&&['village','mill','lake','forest','plum','palace'].includes(view.kind))return 'fireflies'
  return view.clear?'meteor':null
}
