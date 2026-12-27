import {useEffect,useState} from 'react';import content from '../business/content.json';
import {getQuote,validateQuote} from '../api/modules/quotes/quote.service';import {money,EnquiryForm} from './ui';import {api,live} from '../api/client/apiClient';import {useAddons} from '../api/modules/catalog';
export default function BookingPanel({stay}){
 const [f,setF]=useState({checkIn:'',checkOut:'',guests:1});const [qty,setQty]=useState({});const [state,setState]=useState({});const [retry,setRetry]=useState(0);const [ask,setAsk]=useState(false);
 const {data:addons}=useAddons();const [month,setMonth]=useState('');const [days,setDays]=useState([]);
 useEffect(()=>{if(!live||!month)return;const [y,m]=month.split('-');api(`/api/public/stays/${stay.stayId}/calendar?from=${month}-01&to=${month}-${new Date(y,m,0).getDate()}`).then(d=>setDays(d.days)).catch(()=>setDays([]))},[month,stay]);
 const picked=addons.map(a=>({...a,quantity:qty[a.name]||0})).filter(a=>a.quantity);
 useEffect(()=>{
  const error=validateQuote(f,stay.guests);if(error){setState({hint:error});return}
  const c=new AbortController();if(!live){const nights=(new Date(f.checkOut)-new Date(f.checkIn))/864e5,a=nights*stay.price,x=picked.reduce((t,i)=>t+i.price*i.quantity,0);setState({q:{nights,guests:f.guests,accommodationAmount:a,addonAmount:x,totalAmount:a+x}});return}
  setState({loading:true});
  const t=setTimeout(()=>getQuote(stay.stayId,{...f,addons:picked.map(({addonId,quantity})=>({addonId,quantity}))},c.signal)
   .then(q=>!c.signal.aborted&&setState({q})).catch(e=>!c.signal.aborted&&setState({error:e.message})),400);
  return()=>{clearTimeout(t);c.abort()};
 },[f,qty,retry,stay,addons.length]);
 const {q}=state;const set=e=>setF({...f,[e.target.name]:e.target.name==='guests'?Number(e.target.value):e.target.value});
 return <aside className="panel" id="book"><div className="panelhead"><span>From / night</span><b>{money(stay.price)}</b></div><div className="form pad">
  <label>Check-in<input type="date" name="checkIn" onChange={set}/></label><label>Check-out<input type="date" name="checkOut" min={f.checkIn} onChange={set}/></label>
  <label>Guests<input type="number" name="guests" min="1" max={stay.guests} value={f.guests} onChange={set}/></label>
  {live&&<><label>Calendar month<input type="month" onChange={e=>setMonth(e.target.value)}/></label><div className="cal">{days.map(d=><span key={d.date} className={d.status==='AVAILABLE'?'':'off'} title={`${d.status} ${money(d.pricePerNight)}`}>{Number(d.date.slice(8))}</span>)}</div></>}
  {addons.map(a=><label className="row" key={a.name}>{a.name} ({money(a.price)})<input className="qty" type="number" min="0" max="10" value={qty[a.name]||0} onChange={e=>setQty({...qty,[a.name]:Math.max(0,parseInt(e.target.value)||0)})}/></label>)}
  <div aria-live="polite">{state.hint&&<p>{state.hint}</p>}{state.loading&&<p>Calculating…</p>}
  {state.error&&<p className="err">{state.error} {<button onClick={()=>setRetry(retry+1)}>Retry</button>}</p>}
  {q&&<>{!live&&<p><b>Demo estimate</b>, not from a booking system.</p>}<p>{f.checkIn} to {f.checkOut}, {q.nights} nights, {q.guests} guests</p><p>Accommodation: {money(q.accommodationAmount,q.currency)}</p><p>Add-ons: {money(q.addonAmount,q.currency)}</p><p><b>Total: {money(q.totalAmount,q.currency)}</b></p></>}</div>
  <button className="btn" onClick={()=>setAsk(true)}>Enquire about these dates</button><small>A quote or enquiry does not confirm a booking.</small>
  {ask&&<EnquiryForm extra={{...(live&&{stayId:stay.stayId}),...(f.checkIn&&{checkIn:f.checkIn}),...(f.checkOut&&{checkOut:f.checkOut}),numberOfGuests:f.guests}} key={JSON.stringify([f,qty])} subject={`Enquiry: ${stay.name}`} message={`Dates: ${f.checkIn} to ${f.checkOut}\nGuests: ${f.guests}\nExtras: ${picked.map(a=>`${a.name} x${a.quantity}`).join(', ')||'none'}`}/>}</div></aside>;
}
