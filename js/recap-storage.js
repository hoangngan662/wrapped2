const recapEndpoint="https://pigwxqjxssjpaqymvrxf.supabase.co/rest/v1/rpc/submit_bex_recap";
const recapAnonKey="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpZ3d4cWp4c3NqcGFxeW12cnhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NDIxMDcsImV4cCI6MjA5NDQxODEwN30.WmRSHObKgZdO0R58G7HuBkJwYvRAVMU2K9rS35xw96M";
let pendingRecap=null;
function saveRecap(result){
 const message=result.letter.trim();
 const payload={
  p_request_id:crypto.randomUUID(),
  p_events:result.events.map(key=>Number(key.slice(1))+1),
  p_stage:result.stage,
  p_look:result.look
 };
 if(message){
  payload.p_name=result.name.trim();
  payload.p_message=message;
 }
 pendingRecap=payload;
 sendRecap(payload);
}
async function sendRecap(payload){
 const note=document.getElementById("saveStatus");
 note.textContent=payload.p_message?"Đang gửi thư và ghi nhận lựa chọn…":"Đang ghi nhận lựa chọn…";
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),12000);
 try{
  const response=await fetch(recapEndpoint,{
   method:"POST",headers:{"Content-Type":"application/json",apikey:recapAnonKey,Authorization:"Bearer "+recapAnonKey},
   body:JSON.stringify(payload),signal:controller.signal,keepalive:true,credentials:"omit",redirect:"error"
  });
  if(!response.ok)throw Error("Save failed");
  if(pendingRecap!==payload)return;
  pendingRecap=null;
  note.textContent=payload.p_message?"Đã lưu thư và ghi nhận lựa chọn.":"Đã ghi nhận lựa chọn.";
 }catch{
  if(pendingRecap!==payload)return;
  note.textContent="Chưa xác nhận được việc lưu. Bạn vẫn có thể tải ảnh. ";
  const retry=document.createElement("button");
  retry.className="btn secondary";
  retry.textContent="Thử lưu lại";
  retry.onclick=()=>sendRecap(payload);
  note.append(retry);
 }finally{clearTimeout(timeout)}
}
