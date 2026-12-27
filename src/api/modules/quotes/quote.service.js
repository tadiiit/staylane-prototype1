import {api} from '../../client/apiClient';
export function validateQuote({checkIn,checkOut,guests},max){
  const n=new Date();const today=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  if(!checkIn||!checkOut)return 'Choose check-in and check-out dates.';
  if(checkIn<today)return 'Check-in cannot be in the past.';
  if(checkOut<=checkIn)return 'Check-out must be after check-in.';
  if(!Number.isInteger(guests)||guests<1||guests>max)return `Guests must be between 1 and ${max}.`;
  return null;
}
export async function getQuote(stayId,req,signal){
  const ok=await api(`/api/public/stays/${stayId}/availability?checkIn=${req.checkIn}&checkOut=${req.checkOut}`,{signal});
  if(ok!==true)throw new Error('These dates are not available.');
  const addons=req.addons.filter(a=>a.addonId&&a.quantity>0);
  const d=await api(`/api/public/stays/${stayId}/quote`,{body:{...req,addons},signal});
  if(!['nights','accommodationAmount','addonAmount','totalAmount'].every(k=>typeof d[k]==='number')||!d.currency)throw new Error('The quote response was incomplete.');
  return d;
}
