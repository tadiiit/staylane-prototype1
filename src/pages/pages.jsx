import {useState} from 'react';import {Link,useNavigate,useParams,useSearchParams} from 'react-router-dom';
import {useStays,useServices,useAddons} from '../api/modules/catalog';import c from '../business/content.json';import biz from '../business/business.json';
import {StayCard,Photo,EnquiryForm,money} from '../components/ui';import BookingPanel from '../components/BookingPanel';
const uniq=(stays,k)=>[...new Set(stays.map(s=>s[k]))];
const Page=({title,children})=><section className="wrap"><title>{`${title} | ${biz.name}`}</title><h1>{title}</h1>{children}</section>;
const Cards=({items})=><div className="grid">{items.map(([h,p,to])=><article className="card" key={h}><Photo label={h}/><div className="pad"><h3>{to?<Link to={to}>{h}</Link>:h}</h3><p>{p}</p></div></article>)}</div>;
const Faq=()=>c.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>);
export function Home(){
 const go=useNavigate();const {data:stays,msg}=useStays();const h=c.home;
 return <><div className="hero"><h1>Better holidays by the <mark>sea</mark>, booked directly</h1><p>{h.intro}</p>
  <form className="search" onSubmit={e=>{e.preventDefault();go('/stays?'+new URLSearchParams(new FormData(e.target)))}}>
   <label>Where<select name="location"><option value="">All destinations</option>{uniq(stays,'location').filter(Boolean).map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Who<input name="guests" type="number" min="1" defaultValue="2"/></label><button className="btn">Search stays</button></form></div>
  <section className="wrap"><h2>Featured stays</h2><p>{msg}</p><div className="grid">{stays.map(s=><StayCard s={s} key={s.slug}/>)}</div>
  <h2>Stay your way</h2><div className="row left">{uniq(stays,'category').filter(Boolean).map(x=><Link className="btn" key={x} to={`/stays?category=${x}`}>{x}</Link>)}</div>
  <h2>Why stay with us</h2><div className="grid">{h.why.map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
  <h2>Guest reviews (samples)</h2><div className="grid">{h.reviews.map(([t,n])=><blockquote className="card pad" key={t}>★★★★★<p>{t}</p><b>{n}</b></blockquote>)}</div>
  <h2>Destinations and guides</h2><Cards items={c.guides.map(g=>[g.name,g.intro,`/travel-guides/${g.slug}`])}/>
  <h2>Extra services</h2><p><Link to="/services">See services</Link> and <Link to="/addons">add-ons</Link></p>
  <h2>Questions</h2><Faq/><h2>Get in touch</h2><Link className="btn" to="/contact">Contact us</Link></section></>;
}
export function Stays(){
 const {data:stays,msg}=useStays();const [p,setP]=useSearchParams();const g=k=>p.get(k)||'';
 const set=(k,v)=>{const n=new URLSearchParams(p);v?n.set(k,v):n.delete(k);setP(n,{replace:true})};
 const list=stays.filter(s=>s.name.toLowerCase().includes(g('q').toLowerCase())&&(!g('category')||s.category===g('category'))&&(!g('location')||s.location===g('location'))&&s.guests>=Number(g('guests')));
 if(g('sort'))list.sort((a,b)=>g('sort')==='low'?a.price-b.price:b.price-a.price);
 const sel=(k,label,o)=><select aria-label={label} value={g(k)} onChange={e=>set(k,e.target.value)}><option value="">{label}</option>{o.map(x=><option key={x}>{x}</option>)}</select>;
 return <Page title="Our stays"><p>{msg}</p><div className="filters"><input placeholder="Search by name" value={g('q')} onChange={e=>set('q',e.target.value)}/>{sel('category','All categories',uniq(stays,'category').filter(Boolean))}{sel('location','All locations',uniq(stays,'location').filter(Boolean))}<input type="number" min="1" placeholder="Guests" value={g('guests')} onChange={e=>set('guests',e.target.value)}/>{sel('sort','Sort by price',['low','high'])}</div>
  <div className="grid">{list.map(s=><StayCard s={s} key={s.slug}/>)}</div>{!list.length&&<p>No stays match. Try removing a filter.</p>}</Page>;
}
export function Stay(){
 const {data:stays,msg}=useStays();const {slug}=useParams();const s=stays.find(x=>x.slug===slug);const [open,setOpen]=useState(null);
 if(!s)return msg?<Page title="Stay"><p>{msg}</p></Page>:<NotFound/>;
 return <><div className="gallery">{(s.images.length?s.images:['']).map((_,i)=><button key={i} aria-label={`Enlarge photo ${i+1}`} onClick={()=>s.images[i]&&setOpen(s.images[i])}><Photo src={s.images[i]} label={s.name}/></button>)}</div>
  {open&&<button className="light" onClick={()=>setOpen(null)} aria-label="Close photo"><img src={open} alt={s.name}/></button>}
  <div className="facts">{s.guests} guests {s.baths&&<><span>{s.bedrooms} bedrooms</span><span>{s.baths} baths</span><span>Wi-Fi</span></>}</div>
  <div className="wrap detail"><div><title>{`${s.name} | ${biz.name}`}</title><h1>{s.name}</h1><p>{s.location}, {s.category}</p><p className="tabs"><a href="#about">Accommodation</a><a href="#conditions">Conditions</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.location+', '+(s.country||'Cyprus'))}`} target="_blank" rel="noreferrer">Map</a></p><h2 id="about">Accommodation</h2><p>{s.description}</p><h2>Amenities</h2><p>{s.amenities.join(', ')}</p><h2 id="conditions">Rules and check-in</h2><ul>{c.rules.map(r=><li key={r}>{r}</li>)}</ul></div><BookingPanel stay={s} key={s.slug}/></div>
  <section className="wrap"><h2>You may also like</h2><div className="grid">{stays.filter(x=>x!==s).slice(0,3).map(x=><StayCard s={x} key={x.slug}/>)}</div></section></>;
}
const ask=n=>`/contact?subject=${encodeURIComponent(n)}`;
export function Services(){const {data,msg}=useServices();return <Page title="Services"><p>{msg}</p><Cards items={data.map(x=>[x.name,`${x.description} ${x.price!=null?money(x.price):''} ${x.durationMinutes?`(${x.durationMinutes} min)`:''}`,ask(x.name)])}/></Page>}
export function Addons(){const {data,msg}=useAddons();return <Page title="Add-ons"><p>{msg} Choose extras in a stay’s booking panel.</p><Cards items={data.map(a=>[a.name,`${a.description} ${money(a.price)}`,'/stays'])}/></Page>}
export const Guides=()=><Page title="Travel guides"><Cards items={c.guides.map(g=>[g.name,g.intro,`/travel-guides/${g.slug}`])}/></Page>;
export function Guide(){const {data:stays}=useStays();const {slug}=useParams();const g=c.guides.find(x=>x.slug===slug);if(!g)return <NotFound/>;
 return <Page title={g.name}><Photo label={g.name}/><p>{g.intro}</p>{Object.entries(g.sections).map(([k,v])=><div key={k}><h2>{k}</h2><p>{v}</p></div>)}<h2>Stays nearby</h2><div className="grid">{stays.filter(s=>s.location===g.name).map(s=><StayCard s={s} key={s.slug}/>)}</div><p><Link to="/blog">Read related articles</Link></p></Page>}
export const Blog=()=>{const [cat,setCat]=useState('');return <Page title="Blog"><div className="row left">{['',...new Set(c.blog.map(b=>b.category))].map(x=><button className="btn" key={x} onClick={()=>setCat(x)}>{x||'All'}</button>)}</div><Cards items={c.blog.filter(b=>!cat||b.category===cat).map(b=>[b.title,`${b.category}, ${b.date}`,`/blog/${b.slug}`])}/></Page>};
export function Post(){const {slug}=useParams();const b=c.blog.find(x=>x.slug===slug);if(!b)return <NotFound/>;
 return <Page title={b.title}><meta name="description" content={b.intro}/><p>{b.category}, {b.date}</p><p>{b.intro}</p>{b.body.map(([h,t,img])=><div key={h}><h2>{h}</h2>{img&&<Photo label={img}/>}<p>{t}</p></div>)}<p><Link to="/stays">Explore our stays</Link></p><h2>Related</h2>{c.blog.filter(x=>x!==b).map(x=><p key={x.slug}><Link to={`/blog/${x.slug}`}>{x.title}</Link></p>)}</Page>}
export const About=()=><Page title="About us">{c.about.map(([h,t])=><div key={h}><h2>{h}</h2><p>{t}</p></div>)}<p><i>This is a demonstration prototype of the design and booking features that can be customised for your business.</i></p></Page>;
export const Contact=()=>{const [p]=useSearchParams();const s=p.get('subject');return <Page title={s?'Contact us':'Let’s build your accommodation website'}><div className="detail"><EnquiryForm key={s} subject={s||'Website project enquiry'} business={!s}/><div><p>We create custom websites that showcase your properties and support direct booking enquiries.</p><ul>{['Custom website development','Property listing and detail pages','Direct booking and enquiries','Calendar and quote integration','Services and add-ons','Redesign and modernisation','Booking system integration'].map(x=><li key={x}>{x}</li>)}</ul><p><b>About this website:</b> listings and booking features are a demonstration. Yours can have its own branding, photos, properties and content.</p><p>{biz.email}<br/>{biz.phone}</p></div></div></Page>};
export const FaqPage=()=><Page title="Questions and answers"><Faq/></Page>;
export const NotFound=()=><Page title="Page not found"><Link to="/">Go home</Link></Page>;
