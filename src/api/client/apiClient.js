const BASE=import.meta.env.VITE_API_BASE_URL,KEY=import.meta.env.VITE_WEBSITE_API_KEY;
export const live=!!(BASE&&KEY);
export async function api(path,{body,signal}={}){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);signal?.addEventListener('abort',()=>c.abort());
 try{const r=await fetch(BASE+path,{method:body?'POST':'GET',headers:{'X-API-KEY':KEY,Accept:'application/json',...(body&&{'Content-Type':'application/json'})},body:body&&JSON.stringify(body),signal:c.signal});
  if(!r.ok)throw new Error({400:'Please check the details entered.',401:'The website key was rejected.',403:'Access denied.',404:'Not found.'}[r.status]||'The booking service had a problem.');
  return await r.json();
 }catch(e){throw e.name==='AbortError'||e instanceof TypeError?new Error('Could not reach the booking service.'):e}finally{clearTimeout(t)}
}
