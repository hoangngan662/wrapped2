document.documentElement.style.setProperty("--photos","url("+defaultPhoto+")");
// Numbers match the filenames in image-event and the chronological Journey list.
const stages=[4,5,7,11,12,13,14,15,19,20,22,23,24,28,29,32,33,40,41,42,43,45,47,50,51,52,53,55,56,57].map(id=>{
 const event=events[id-1];
 return {id,name:event.name,detail:eventDetail(event),src:eventPhotoSrc(id)};
});
const looks=[
 "First Look",
 "Bạch Gia Thần",
 "Gala Nhạc Việt",
 "Đấu Trường Sấm",
 "OMO Thế Hệ Giặt Dễ",
 "Jollibee Hà Nội",
 "FORESTIVAL Ninh Bình",
 "OCB Osunfest",
 "APL 2026",
 "CHANEL x Tạp chí Đẹp",
 "V-Show Quang Phổ",
 "KOL SUMMIT",
 "The New Era",
 "Sao Concert",
 "Running Man",
 "MEMA Collection",
 "So What EP",
 "Hiện Diện Concert",
 "S-FIN",
 "ShopeeFood Mega Fest"
].map((name,i)=>({id:i+1,name,src:"image-look/"+(i+1)+".png"}));

const steps=[
 {name:"YOUR NAME",title:"Tên của bạn là gì?",desc:"Tên hoặc nickname sẽ xuất hiện trên bộ ảnh recap. Tên này sẽ được lưu cùng lời nhắn.",type:"name"},
 {name:"YOUR JOURNEY",title:"Bạn đã đồng hành với Cường qua các sự kiện nào?",desc:"Chọn tất cả sự kiện bạn đã tham gia trong năm 2026.",type:"events"},
 {name:"STAGE OF THE YEAR",title:"\"SÂN KHẤU CỦA NĂM\" VỚI BẠN LÀ?",desc:"Chọn một sân khấu yêu thích nhất năm.",type:"stage"},
 {name:"LOOK OF THE YEAR",title:"CHIẾC LOOK MÀ BẠN YÊU THÍCH NHẤT?",desc:"Chọn một tạo hình bạn yêu thích nhất.",type:"look"},
 {name:"LETTER FOR BEX",title:"LÁ THƯ GỬI ĐẾN BEX 2027",desc:"Hãy để lại một lời nhắn dành cho Cường.",type:"letter"}
];
let index=0;
const data={name:"",events:[],stage:null,look:null,letter:""};
const $=id=>document.getElementById(id);
function show(which){["landing","wizard","result"].forEach(x=>$(x).classList.toggle("hidden",x!==which));window.scrollTo({top:0,behavior:"smooth"})}
function start(){index=0;show("wizard");renderStep()}
async function revealChoices(content,grid){
 const status=document.createElement("div");
 status.className="choice-loading";
 status.setAttribute("role","status");
 const images=Array.from(grid.querySelectorAll("img"));
 let count=0;
 status.textContent="Đang tải ảnh… 0 / "+images.length;
 content.replaceChildren(status);
 $("nextBtn").disabled=true;
 try{
  await Promise.all(images.map(async img=>{
   await img.decode();
   status.textContent="Đang tải ảnh… "+(++count)+" / "+images.length;
  }));
  if(status.parentNode!==content)return;
  content.replaceChildren(grid);
  $("nextBtn").disabled=false;
 }catch{
  if(status.parentNode!==content)return;
  const retry=document.createElement("button");
  retry.className="btn secondary";
  retry.textContent="Tải lại ảnh";
  retry.onclick=()=>renderStep(false);
  content.replaceChildren("Chưa tải đủ ảnh. ",retry);
 }
}
function renderStep(animate=true){
 $("nextBtn").disabled=false;
 const s=steps[index];$("stepLabel").textContent=String(index+1).padStart(2,"0")+" / "+String(steps.length).padStart(2,"0");$("stepName").textContent=s.name;$("progressBar").style.width=((index+1)/steps.length*100)+"%";$("question").textContent=s.title;$("description").textContent=s.desc;$("backBtn").disabled=index===0;$("nextBtn").textContent=index===steps.length-1?"CREATE MY RECAP →":"CONTINUE →";
 const panel=document.querySelector(".panel");panel.classList.remove("changing");void panel.offsetWidth;if(animate)panel.classList.add("changing");else panel.classList.remove("changing");const c=$("content");c.innerHTML="";
 if(s.type==="name"){const input=document.createElement("input");input.className="field";input.placeholder="Tên / nickname của bạn";input.maxLength=28;input.value=data.name;input.oninput=e=>data.name=e.target.value;c.append(input);input.focus()}
 if(s.type==="events")revealChoices(c,renderEventChoices());
 if(s.type==="stage"||s.type==="look"){
  const grid=makeGrid();
  grid.classList.add("stage-grid");
  for(const option of s.type==="stage"?stages:looks){
   const btn=choiceCard(option.name,option.detail||"",null,data[s.type]===option.id,()=>{
    data[s.type]=option.id;
    for(const item of grid.children){
     item.classList.toggle("selected",item===btn);
     item.setAttribute("aria-pressed",item===btn);
    }
   });
   if(!option.detail)btn.querySelector(".sub").remove();
   btn.querySelector(".check")?.remove();
   btn.setAttribute("aria-pressed",data[s.type]===option.id);
   const img=new Image();
   img.alt="";img.decoding="async";img.src=option.src;
   btn.querySelector(".thumb").replaceWith(img);
   grid.append(btn);
  }
  revealChoices(c,grid);
 }
 if(s.type==="letter"){
  const t=document.createElement("textarea"),n=document.createElement("div");
  t.className="field";t.placeholder="Dear BEX,...";t.required=true;t.maxLength=500;t.value=data.letter;
  n.className="note";
  function updateLetter(){
   data.letter=t.value;
   n.textContent=t.value.length+" / "+t.maxLength+" ký tự · Bắt buộc";
  }
  t.oninput=updateLetter;updateLetter();c.append(t,n);
 }
 if(animate){
  if(index>0){
   const heading=$("question");
   heading.tabIndex=-1;
   heading.focus({preventScroll:true});
  }
  window.scrollTo({top:0,behavior:"instant"});
 }
}
function makeGrid(){const g=document.createElement("div");g.className="grid";return g}
function choiceCard(title,sub,emoji,selected,fn){const b=document.createElement("button");b.className="choice"+(selected?" selected":"");b.innerHTML='<span class="thumb"></span><span class="label"></span><span class="sub"></span>'+(selected?'<span class="check">✓</span>':'');b.querySelector(".label").textContent=title;b.querySelector(".sub").textContent=sub;b.onclick=fn;return b}
function valid(){
 if(steps[index].type==="letter"&&!data.letter.trim()){
  alert("Bạn hãy nhập lời nhắn dành cho Cường trước khi tạo recap nhé!");
  document.querySelector("#wizard textarea")?.focus();
  return false;
 }
 if($("nextBtn").disabled)return false;if(index===0&&!data.name.trim()){alert("Bạn nhập tên hoặc nickname trước nhé!");return false}if(index===2&&!data.stage){alert("Hãy chọn sân khấu yêu thích.");return false}if(index===3&&!data.look){alert("Hãy chọn tạo hình yêu thích.");return false}return true}

let touchStartX=0;
document.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
document.addEventListener("touchend",e=>{if(generating||$("wizard").classList.contains("hidden"))return;const dx=e.changedTouches[0].screenX-touchStartX;if(dx < -90 && valid()){if(index<steps.length-1){index++;renderStep()}else generateRecap()}else if(dx>90 && index>0){index--;renderStep()}},{passive:true});
$("startBtn").onclick=start;$("backBtn").onclick=()=>{if(index>0){index--;renderStep()}};$("nextBtn").onclick=()=>{if(!valid())return;if(index<steps.length-1){index++;renderStep()}else generateRecap()};
let generating=false;
async function generateRecap(){
 if(generating)return;
 const stage=stages.find(x=>x.id===data.stage);
 const look=looks.find(x=>x.id===data.look);
 if(!stage||!look)return;
 generating=true;
 const next=$("nextBtn");
 next.disabled=$("backBtn").disabled=true;
 next.textContent="Đang tạo ảnh…";
 const loading=$("recapLoading");
 loading.hidden=false;
 $("wizard").inert=true;
 const visible=new Promise(resolve=>setTimeout(resolve,900));
 try{
  const labels=["2026 WITH BEX RECAP","JOURNEY · 01–06","JOURNEY · 07–12","STAGE OF THE YEAR","LOOK OF THE YEAR","LETTER FOR BEX"];
  const cards=labels.map((label,i)=>{
   const el=document.createElement("div");
   el.className="recap-card";
   el.id="recap-"+i;
   el.dataset.label=label;
   return el;
  });
  $("recapCards").replaceChildren(...cards);
  renderCover(data.name.trim().normalize("NFC"));
  renderJourney(new Set(data.events));
  renderFavorite(3,stage.name,stageArt,"Stage",stage);
  renderFavorite(4,look.name,lookArt,"Look",look);
  renderLetter(data.letter,data.name);
  const images=await Promise.all(cards.map(card=>card.artReady));
  const failed=images.findIndex(image=>!image);
  if(failed>=0)throw new Error(labels[failed]);
  await visible;
  show("result");
  setupViewer();
  saveRecap(data);
 }catch(error){
  console.error(error);
  alert("Không tạo được ảnh recap. Vui lòng tải lại trang và thử lại.");
 }finally{
  loading.hidden=true;
  $("wizard").inert=false;
  generating=false;
  next.disabled=$("backBtn").disabled=false;
  next.textContent="CREATE MY RECAP →";
 }
}
const defaultImageReady=new Promise((resolve,reject)=>{
 const photo=new Image();
 photo.onload=()=>resolve(photo);
 photo.onerror=reject;
 photo.src=defaultPhoto;
});
async function favoritePhoto(option,category){
 let src=option.src;
 // A local file URL would prevent PNG export from canvas in Chromium.
 if(location.protocol==="file:"){
  src=await new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   script.src="assets/offline/"+category.toLowerCase()+"-offline/"+option.id+".js?v=2";
   script.onload=()=>{resolve(script.photo);script.remove()};
   script.onerror=()=>{reject(new Error("Missing favorite photo"));script.remove()};
   document.head.append(script);
  });
 }
 const img=new Image();
 img.src=src;
 await img.decode();
 return img;
}
function renderFavorite(index,name,art,category,option){
 const card=$("recap-"+index),bg=new Image();
 card.artReady=Promise.all([option?favoritePhoto(option,category):defaultImageReady,new Promise((resolve,reject)=>{
  bg.onload=resolve;
  bg.onerror=reject;
  bg.src=art;
 }),montserratReady]).then(([photo])=>{
  const canvas=document.createElement("canvas");
  canvas.width=1080;canvas.height=1920;
  canvas.setAttribute("role","img");
  canvas.setAttribute("aria-label",category+" of the Year · "+name);
  const ctx=canvas.getContext("2d");
  ctx.drawImage(bg,0,0);
  ctx.drawImage(photo,120,597,840,840);
  ctx.fillStyle="white";ctx.textAlign="center";
  if(option){
   const words=name.split(" ");
   let lines=[name],size=86;
   ctx.font=recapFont(size,600);
   const width=s=>ctx.measureText(s).width;
   if(width(name)>940){
    let best=Infinity;
    for(let i=1;i<words.length;i++){
     const pair=[words.slice(0,i).join(" "),words.slice(i).join(" ")];
     const max=Math.max(...pair.map(width));
     if(max<best){best=max;lines=pair}
    }
    size=Math.min(76,Math.floor(86*940/best));
   }
   ctx.font=recapFont(size,600);
   lines.forEach((line,i)=>ctx.fillText(line,540,1585+(i-(lines.length-1)/2)*size*1.2,940));
   ctx.font=recapFont(42);
   if(option.detail)ctx.fillText(option.detail,540,1730);
  }else{
   ctx.font=recapFont(118,700);
   ctx.fillText(name,540,1600,940);
   ctx.font=recapFont(52);

  }
  card.replaceChildren(canvas);
  return canvas;
 }).catch(error=>{console.error(error);return null});
}
function renderCover(name){
 const card=$("recap-0");
 const canvas=document.createElement("canvas");
 canvas.width=1080;canvas.height=1920;
 const label=/['’]s$/i.test(name)?name:name+"’s";
 canvas.setAttribute("role","img");
 canvas.setAttribute("aria-label",label+" 2026 Recap with BEX");
 const image=new Image();
 image.src=coverArt;
 card.artReady=Promise.all([image.decode(),montserratReady]).then(()=>{
  const ctx=canvas.getContext("2d");
  ctx.drawImage(image,0,0);
  ctx.fillStyle="#fff";
  ctx.textAlign="center";
  let size=154;
  const setFont=()=>{ctx.font=recapFont(size,600)};
  setFont();
  size=Math.min(size,Math.floor(size*740/ctx.measureText(label).width));
  setFont();
  const m=ctx.measureText(label);
  ctx.fillText(label,540,410+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
  card.replaceChildren(canvas);
  return canvas;
 }).catch(()=>null);
}
async function artPNG(card){
 const canvas=await card.artReady;
 if(!canvas)throw new Error("Recap unavailable");
 return new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
}
const viewer=$("viewer"), track=$("recapCards"), dots=$("slideDots");
const wideViewer=matchMedia("(min-width:768px)");
let currentSlide=0, drag=null;
function setupViewer(){
 dots.replaceChildren();
 Array.from(track.children).forEach((card,i)=>{
  const frame=document.createElement("div");
  frame.className="slide-frame";
  card.replaceWith(frame);
  frame.append(card);
  const dot=document.createElement("button");
  dot.setAttribute("aria-label","Ảnh "+(i+1)+" · "+card.dataset.label);
  dot.onclick=()=>goToSlide(i);
  dots.append(dot);
 });
 goToSlide(0);
 viewer.focus({preventScroll:true});
}
function moveTrack(offset=0){
 const step=track.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap);
 track.style.transform="translateX("+(offset-(wideViewer.matches?0:currentSlide*step))+"px)";
 const count=track.children.length;
 Array.from(track.children).forEach((frame,k)=>{
  if(!wideViewer.matches){frame.style.transform="";return}
  const half=Math.floor(count/2);
  const pos=(k-currentSlide+count+half)%count-half;
  frame.classList.toggle("wrap",frame.dataset.pos===undefined || Math.abs(pos-Number(frame.dataset.pos))>half);
  frame.dataset.pos=pos;
  frame.dataset.distance=Math.abs(pos);
  frame.style.transform="translateX("+((pos-k)*step)+"px) scale("+(1-.08*Math.abs(pos))+")";
 });
}
function goToSlide(i){
 const count=track.children.length;
 currentSlide=wideViewer.matches?(i+count)%count:Math.max(0,Math.min(count-1,i));
 moveTrack();
 Array.from(track.children).forEach((card,k)=>{
  card.firstElementChild.setAttribute("aria-hidden",k!==currentSlide);
  dots.children[k].setAttribute("aria-current",k===currentSlide);
 });

 $("prevSlide").disabled=!wideViewer.matches && currentSlide===0;
 $("nextSlide").disabled=!wideViewer.matches && currentSlide===count-1;
}
$("prevSlide").onclick=()=>goToSlide(currentSlide-1);
$("nextSlide").onclick=()=>goToSlide(currentSlide+1);
$("result").addEventListener("keydown",e=>{
 if(e.key!=="ArrowLeft" && e.key!=="ArrowRight")return;
 e.preventDefault();
 goToSlide(currentSlide+(e.key==="ArrowLeft"?-1:1));
});
viewer.onpointerdown=e=>{
 if(!e.isPrimary || e.button!==0)return;
 drag={id:e.pointerId,x:e.clientX,frame:e.target.closest(".slide-frame")};
 viewer.setPointerCapture(e.pointerId);
 viewer.classList.add("dragging");
};
viewer.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x;
 const edge=(currentSlide===0 && dx>0)||(currentSlide===track.children.length-1 && dx<0);
 moveTrack(edge&&!wideViewer.matches?dx*.2:dx);
};
viewer.onpointerup=viewer.onlostpointercapture=viewer.onpointercancel=e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.type==="pointerup"?e.clientX-drag.x:0;
 const clicked=wideViewer.matches && e.type==="pointerup" && Math.abs(dx)<8 && drag.frame;
 drag=null;
 viewer.classList.remove("dragging");
 if(clicked)return goToSlide(Array.from(track.children).indexOf(clicked));
 goToSlide(currentSlide-(Math.abs(dx)>35?Math.sign(dx):0));
};
window.addEventListener("resize",()=>{
 if(!$("result").classList.contains("hidden")){goToSlide(currentSlide)}
});
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("downloadCurrent").onclick=async()=>{
 const slide=currentSlide;
 const card=$("recap-"+slide);
 const btn=$("downloadCurrent");

 btn.disabled=true;
 btn.textContent="PREPARING...";
 try{
  const blob=await artPNG(card);
  if(!blob)throw new Error("PNG export failed");
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download="MY_YEAR_WITH_BEX_2026_"+String(slide+1).padStart(2,"0")+".png";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
 }catch(error){
  console.error(error);
  alert("Chưa xuất được ảnh. Bạn thử lại nhé.");
 }finally{
  btn.disabled=false;
  btn.textContent="DOWNLOAD PNG";
 }
};
$("restartBtn").onclick=()=>{pendingRecap=null;$("saveStatus").replaceChildren();Object.assign(data,{name:"",events:[],stage:null,look:null,letter:""});show("landing")};
