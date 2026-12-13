function run(input) {
 const jobs = new Map(); const results=[];
 for (const e of input.events) {
  const key=String(e.id); const old=jobs.get(key);
  if(e.kind==='reserve') {
   if(old && !['retryable'].includes(old)) {results.push({id:key,action:'skip',state:old});continue;}
   jobs.set(key,'reserved');results.push({id:key,action:'reserve',state:'reserved'});
  } else if(e.kind==='outcome' && old==='reserved') {
   const state=e.status==='accepted'?'confirmed':e.status==='timeout'?'uncertain':e.status==='429'?'retryable':'review';
   jobs.set(key,state);results.push({id:key,action:'record',state});
  } else if(e.kind==='reconcile' && old==='uncertain') {
   const state=e.found===true?'confirmed':e.found===false?'retryable':'uncertain';jobs.set(key,state);results.push({id:key,action:'reconcile',state});
  } else results.push({id:key,action:'reject',state:old??'missing'});
 }
 return {results,states:Object.fromEntries(jobs)};
}
export {run};
