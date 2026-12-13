function run(input) {
 const email=String(input.body?.email??'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return {status:400,error:'valid email required'};
 return {status:200,action:'proposed_upsert',properties:{email,firstname:String(input.body.firstName??'').trim()},writes:0};
}
export {run};
