import {useState} from 'react';import {Link} from 'react-router-dom';
import biz from '../business/business.json';import {sendEnquiry} from '../api/modules/enquiries/enquiry.service';
export const money=(n,c=biz.currency)=>new Intl.NumberFormat('en-IE',{style:'currency',currency:c}).format(n);
export function Photo({src,label}){const [bad,setBad]=useState(false);return src&&!bad?<img className="photo" src={src} alt={label} loading="lazy" onError={()=>setBad(true)}/>:<div className="photo ph">{label}</div>}
export const StayCard=({s})=><article className="card"><Link to={`/stays/${s.slug}`}><Photo src={s.images[0]} label={s.name}/></Link>
 <div className="pad"><h3>{s.name}</h3><p>{s.location}{s.category&&`, ${s.category}`}</p><p>{s.description}</p>
 <div className="chips"><span>{s.guests} guests</span>{s.baths&&<><span>{s.bedrooms?`${s.bedrooms} bedrooms`:'Studio'}</span><span>{s.baths} baths</span></>}</div>
 <p>{s.amenities.join(', ')}</p><div className="row"><span>From <b>{money(s.price)}</b> /night</span></div>
 <div className="row"><Link to={`/stays/${s.slug}`}>View details</Link><Link to={`/stays/${s.slug}#book`}>Book now</Link><Link to={`/contact?subject=${encodeURIComponent('Enquiry: '+s.name)}`}>Enquire</Link></div></div></article>;
export function EnquiryForm({subject='',message='',extra,business}){
 const [state,setState]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();const f=Object.fromEntries(new FormData(e.target));setBusy(true);
  const more=business?`\nBusiness: ${f.biz}\nWebsite: ${f.site}\nType: ${f.type}`:'';
  try{setState(await sendEnquiry({customerName:f.name,customerEmail:f.email,customerPhone:f.phone,subject:f.subject.slice(0,150),message:(f.message+more).slice(0,5000),...extra}))}catch(x){setState(x.message)}setBusy(false)}
 const I=(n,l,p={})=><input name={n} placeholder={l} aria-label={l} {...p}/>;
 return <form className="form" onSubmit={submit}>{I('name','Full name',{required:true,maxLength:100})}{business&&I('biz','Business name',{required:true})}{I('email','Email address',{type:'email',required:true,maxLength:150})}{I('phone','Phone (optional)',{maxLength:25})}{business&&<>{I('site','Business website (optional)')}{I('type','Type of accommodation',{required:true})}</>}{I('subject','Subject',{defaultValue:subject,required:true})}
  <textarea name="message" rows="4" placeholder={business?'Tell us about your project':'Message'} aria-label="Message" defaultValue={message} required/><button className="btn" disabled={busy}>{busy?'Sending…':'Send enquiry'}</button><p role="status">{state}</p></form>;
}
