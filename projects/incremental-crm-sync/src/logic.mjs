function run(input) {
 const byEmail=new Map(),errors=[]; let candidate=input.cursor??null;
 const sorted=[...input.responses].sort((a,b)=>a.modified.localeCompare(b.modified)||a.id.localeCompare(b.id));
 for(const r of sorted){
  if(!r.email||!r.email.includes('@')){errors.push({id:r.id,reason:'missing email'});continue;}
  const email=r.email.trim().toLowerCase();const old=byEmail.get(email)??{};
  const match=String(r.birthYear??'').match(/\b(?:19|20)\d{2}\b/); const year=match?Number(match[0]):undefined;
  if(r.birthYear&&!match)errors.push({id:r.id,reason:'invalid year'});
  byEmail.set(email,{...old,email,status:old.status==='complete'||r.status==='complete'?'complete':'partial',...(year!==undefined?{birthYear:year}:{}),...(r.segment?{segment:r.segment}:{})});
  if(!candidate||r.modified>candidate)candidate=r.modified;
 }
 return {records:[...byEmail.values()],errors,checkpoint:input.accepted===true&&errors.length===0?candidate:input.cursor??null,checkpointCandidate:candidate};
}
export {run};
