function run(input) {
 const old=input.previous; const r=input.refresh; const s=input.login;
 if(!r||r.status!==200||typeof r.access_token!=='string'||!r.access_token||typeof r.refresh_token!=='string'||!r.refresh_token) return {state:'refresh_failed',persist:false,priorRetained:true};
 if(!s||s.status!==200||typeof s.session_token!=='string'||!s.session_token) return {state:'session_failed',persist:true,refreshPersisted:true};
 return {state:'ready',persist:true,refreshPersisted:true};
}
export {run};
