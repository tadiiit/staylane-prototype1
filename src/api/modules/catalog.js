import {useEffect,useState} from 'react';import {api,live} from '../client/apiClient';
import demo from '../../business/stays.json';import content from '../../business/content.json';import biz from '../../business/business.json';
function useData(path,sample,map){const [s,set]=useState(live?{data:[],msg:'Loading…'}:{data:sample});
 useEffect(()=>{if(live)api(path).then(d=>set({data:d.filter(x=>x.active).map(map)})).catch(e=>set({data:[],msg:e.message}))},[]);return s}
export const useStays=()=>useData('/api/public/stays',demo,x=>({slug:String(x.id),stayId:x.id,name:x.name,description:x.description,location:x.city,country:x.country,guests:x.maxGuests,price:x.pricePerNight,images:[biz.stayImages[x.id]].filter(Boolean),amenities:[]}));
export const useAddons=()=>useData('/api/public/addons',content.addons,x=>({...x,addonId:x.id}));
export const useServices=()=>useData('/api/public/services',content.services.map(([name,description])=>({name,description})),x=>x);
