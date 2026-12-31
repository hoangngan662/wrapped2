function eventPhotoSrc(id){return "image-event/"+id+".png"+(id===4?"?v=2":"")}
function renderEventChoices(){
 const grid=document.createElement("div");
 grid.className="event-grid";
 let lastMonth;
 events.forEach(({name,date,location},i)=>{
  const month=Number(date.slice(3));
  if(month!==lastMonth){
   const title=document.createElement("h3");
   title.textContent="Tháng "+month;
   grid.append(title);
   lastMonth=month;
  }
  const btn=document.createElement("button"),key="e"+i;
  btn.type="button";
  btn.innerHTML='<span><small>'+escapeHtml(eventDetail({date,location}))+'</small>'+escapeHtml(name)+'</span>';
  const thumb=new Image(44,44);
  thumb.alt="";

  thumb.decoding="async";

  thumb.src=eventPhotoSrc(i+1);
  btn.prepend(thumb);
  btn.setAttribute("aria-pressed",data.events.includes(key));
  btn.onclick=()=>{
   const had=data.events.includes(key);
   if(had)data.events=data.events.filter(k=>k!==key);
   else data.events.push(key);
   btn.setAttribute("aria-pressed",!had);
  };
  grid.append(btn);
 });
 // Use equal-height tracks for events, keeping month headings compact.
 const counts=Array.from(grid.querySelectorAll("h3"),(_,m)=>events.filter(e=>Number(e.date.slice(3))===m+1).length);
 for(const cols of [1,2]){
  grid.style.setProperty("--rows-"+cols,counts.map(n=>"auto repeat("+Math.ceil(n/cols)+",1fr)").join(" "));
 }
 return grid;
}

// Row positions in the two 1080 x 1920 Journey templates, in calendar order.
const eventRows=[
 [86,470,559,648,737],[87,876,966,1056,1146,1236],[86,1376,1466,1556,1646],
 [607,470,559,648,737,826],[607,966,1056],[607,1196,1286,1376,1466,1556,1646],
 [73,395,482,568,654,741,827],[73,982,1066,1150],[74,1315,1399,1483,1567,1651],
 [613,395,479,563,647,731,815,899],[613,982,1066,1150],[613,1234,1318,1402,1486,1570,1654,1738]
].flatMap(([x,...ys],month)=>ys.map(y=>({x,y,page:month<6?0:1})));

function renderJourney(selected){
 journeyArt.forEach((src,page)=>{
  const card=$("recap-"+(page+1));
  const bg=new Image();
  card.artReady=new Promise((resolve,reject)=>{
   bg.onload=resolve;bg.onerror=reject;bg.src=src;
  }).then(()=>{
   const canvas=document.createElement("canvas");
   canvas.width=1080;canvas.height=1920;
   canvas.setAttribute("role","img");
   canvas.setAttribute("aria-label",page?"Journey tháng 7 đến 12":"Journey tháng 1 đến 6");
   const ctx=canvas.getContext("2d");
   ctx.drawImage(bg,0,0);
   eventRows.forEach(({x,y,page:half},i)=>{
    if(half!==page||!selected.has("e"+i))return;
    ctx.save();
    // 25 px fits the narrowest rows (events 19 and 26) on both templates.
    const size=25;
    ctx.translate(x+433-size/2,y+41);
    ctx.scale(size/34,size/34);
    ctx.fillStyle="white";
    for(const [a,b,angle] of [[-13,-2,-.35],[-5,-11,-.1],[6,-10,.21],[13,0,.34]]){
     ctx.beginPath();ctx.ellipse(a,b,4,5.4,angle,0,Math.PI*2);ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(-10,10);
    ctx.bezierCurveTo(-9,-9,10,-7,9,12);
    ctx.bezierCurveTo(9,18,-11,17,-10,10);
    ctx.fill();
    ctx.restore();
   });
   card.replaceChildren(canvas);
   return canvas;
  }).catch(error=>{console.error(error);return null});
 });
}
