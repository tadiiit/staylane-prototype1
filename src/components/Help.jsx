import {useState} from 'react';import {Link} from 'react-router-dom';import c from '../business/content.json';import biz from '../business/business.json';import {EnquiryForm} from './ui';
export default function Help({close}){const [tab,setTab]=useState('Home');
 return <div className="help" role="dialog" aria-label="Ask anything"><div className="helptop"><b>Ask anything</b><button onClick={close} aria-label="Close">✕</button></div><div className="helpbody">
 {tab==='Home'&&<>{[['Contact us','Contact'],['Message us','Message'],['Why choose us','Why'],['Raise an enquiry','Message']].map(([l,t])=><button className="q" key={l} onClick={()=>setTab(t)}>{l} ›</button>)}</>}
 {tab==='Why'&&c.home.why.map(([h,t])=><p key={h}><b>{h}</b><br/>{t}</p>)}
 {tab==='FAQ'&&c.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
 {tab==='Contact'&&<><p><a href={`mailto:${biz.email}`}>{biz.email}</a><br/>{biz.phone}</p><button className="btn" onClick={()=>setTab('Message')}>Message us</button> <Link to="/contact">Contact page</Link></>}
 {tab==='Message'&&<EnquiryForm subject="Website question"/>}</div>
 <div className="tabs">{['Home','FAQ','Contact'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div></div>}
