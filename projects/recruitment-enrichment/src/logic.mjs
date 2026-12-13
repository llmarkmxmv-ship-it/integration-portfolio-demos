function run(input) {
 const review=[],rejected=[];for(const r of input.records){
  const a=r.modelOutput; if(!a||typeof a.company!=='string'||typeof a.role!=='string'||typeof a.source!=='string'||!a.source.startsWith('https://example.com/')){rejected.push({id:r.id,reason:'invalid structured result or unapproved source'});continue;}
  review.push({id:r.id,company:a.company,role:a.role,source:a.source,status:'awaiting_review'});
 }return {review,rejected,writes:0};
}
export {run};
