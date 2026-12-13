function run(input) {
 const accepted=[],review=[];for(const r of input.documents){
  if(r.type!=='application/pdf'){review.push({id:r.id,reason:'unsupported format'});continue;}
  const d=r.extracted??{}; const email=typeof d.email==='string'?d.email.trim().toLowerCase():'';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||d.source!=='applicant'){review.push({id:r.id,reason:'unverified applicant email'});continue;}
  accepted.push({id:r.id,email,firstName:String(d.firstName??'').trim(),action:'proposed_contact_upsert'});
 }return {accepted,review,writes:0};
}
export {run};
