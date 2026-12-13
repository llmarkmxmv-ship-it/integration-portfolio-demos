function run(input) {
 const seen=new Set(),latest=new Map(),payments=[],warnings=[];
 for(const e of input.events){
  if(seen.has(e.id))continue;seen.add(e.id);
  if(e.type==='invoice.paid'){payments.push({id:e.id,amount:e.amount,currency:e.currency});continue;}
  const prev=latest.get(e.subscription); if(prev&&prev.created>=e.created){warnings.push({id:e.id,reason:'out_of_order_or_tie'});continue;}
  const mrr={}; for(const i of e.items??[]){const units={month:1,year:12}[i.interval]; if(!units||!Number.isFinite(i.amount)){warnings.push({id:e.id,reason:'unsupported recurring item'});continue;}const c=i.currency;mrr[c]=(mrr[c]??0)+i.amount*(i.quantity??1)/(units*(i.intervalCount??1));}
  latest.set(e.subscription,{created:e.created,status:e.status,mrr:e.status==='canceled'?{}:Object.fromEntries(Object.entries(mrr).map(([c,v])=>[c,Math.round(v*100)/100]))});
 }return {subscriptions:Object.fromEntries(latest),payments,warnings,uniqueEvents:seen.size};
}
export {run};
