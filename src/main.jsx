import {useEffect,useState} from 'react';import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Link,NavLink,useLocation} from 'react-router-dom';
import biz from './business/business.json';
import * as P from './pages/pages';import Help from './components/Help';import './styles.css';
function Shell(){
 const [menu,setMenu]=useState(false);const [help,setHelp]=useState(false);const {pathname,hash}=useLocation();
 useEffect(()=>{setMenu(false);setHelp(false);hash?document.querySelector(hash)?.scrollIntoView():scrollTo(0,0)},[pathname,hash]);
 const links=biz.nav.map(([n,to])=><NavLink key={to} to={to}>{n}</NavLink>);
 return <><header className="nav"><Link className="logo" to="/">⌂ {biz.name}</Link><button className="burger" aria-expanded={menu} onClick={()=>setMenu(!menu)}>Menu</button><nav className={menu?'open':''}>{links}</nav></header>
 <main><Routes>{[['/',P.Home],['/stays',P.Stays],['/stays/:slug',P.Stay],['/services',P.Services],['/addons',P.Addons],['/travel-guides',P.Guides],['/travel-guides/:slug',P.Guide],['/blog',P.Blog],['/blog/:slug',P.Post],['/about',P.About],['/contact',P.Contact],['/faq',P.FaqPage],['*',P.NotFound]].map(([path,C])=><Route key={path} path={path} element={<C/>}/>)}</Routes></main>
 <footer><b>{biz.name}</b><p>{biz.address} · {biz.email}</p><div className="row left">{links}</div><p>Demonstration website with sample content.</p></footer>
 {help&&<Help close={()=>setHelp(false)}/>}
 <button className="helpbtn" aria-label="Ask anything" title="Ask anything" aria-expanded={help} onClick={()=>setHelp(!help)}>💬</button></>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><Shell/></BrowserRouter>);
