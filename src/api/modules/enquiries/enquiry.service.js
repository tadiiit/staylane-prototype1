import {api,live} from '../../client/apiClient';
export async function sendEnquiry(body){
 if(!live)return 'Demo mode: this enquiry was not sent.';
 const r=await api('/api/public/enquiries',{body});
 return `Thank you. Your enquiry was submitted (reference ${r.id}). This is not a confirmed booking.`;
}
