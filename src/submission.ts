export const ENQUIRY_ENDPOINT='https://formsubmit.co/ajax/sylvanorigin@gmail.com';

export function assertSubmissionAccepted(data:unknown):void {
 const response=data&&typeof data==='object'?data as Record<string,unknown>:{};
 const message=typeof response.message==='string'?response.message:'';
 // A 200 response and the non-empty string "false" both occur on provider errors.
 if(/activat|confirm.*(?:email|form)|verify.*email/i.test(message)){
  throw new Error('查詢未能送出，請稍後重試。');
 }
 if(response.success!==true&&response.success!=='true'){
  throw new Error('查詢未能送出，請稍後重試。');
 }
}

export async function sendEnquiry(payload:Record<string,string>,request:typeof fetch=fetch):Promise<unknown>{
 try{
  const response=await request(ENQUIRY_ENDPOINT,{
   method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
   referrerPolicy:'strict-origin-when-cross-origin',
   body:JSON.stringify(payload),signal:AbortSignal.timeout(25000),
  });
  if(!response.ok)throw new Error('delivery-http-error');
  return await response.json();
 }catch{
  throw new Error('未能確認查詢是否已送出。請檢查網絡連線後重試。');
 }
}
