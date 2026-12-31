function renderLetter(letter,name){
 function load(src){
  return new Promise((resolve,reject)=>{
   const img=new Image();
   img.onload=()=>resolve(img);
   img.onerror=reject;
   img.src=src;
  });
 }
 function page(index,label,images,paint){
  const card=$("recap-"+index);
  card.artReady=Promise.all([...images.map(load),montserratReady]).then(([bg])=>{
   const canvas=document.createElement("canvas");
   canvas.width=1080;canvas.height=1920;
   canvas.setAttribute("role","img");
   canvas.setAttribute("aria-label",label);
   const ctx=canvas.getContext("2d");
   ctx.drawImage(bg,0,0);
   ctx.fillStyle="white";
   paint(ctx);
   card.replaceChildren(canvas);
   return canvas;
  }).catch(error=>{console.error(error);return null});
 }
 const message=letter.trim().normalize("NFC")||"Thank you for being part of my year.";
 page(5,"Letter for BEX · "+message,[letterArt],ctx=>{
  ctx.font=recapFont(64,600);ctx.fillText("Dear BEX,",104,649);
  function wrap(text,size){
   ctx.font=recapFont(size);
   const lines=[];
   for(const paragraph of text.split(/\r?\n/)){
    let line="";
    for(const word of paragraph.trim().split(/\s+/)){
     const next=line?line+" "+word:word;
     if(ctx.measureText(next).width<=872){line=next;continue}
     if(line)lines.push(line);
     line="";
     for(const char of word){
      if(ctx.measureText(line+char).width>872){lines.push(line);line=""}
      line+=char;
     }
    }
    lines.push(line);
   }
   return lines;
  }
  let size=56,text=message,lines=wrap(text,size);
  while(lines.length*size*1.36>665 && size>16){
   if(size===32)text=message.replace(/\s+/g," ");
   lines=wrap(text,--size);
  }
  lines.forEach((line,i)=>ctx.fillText(line,104,740+i*size*1.36));
  ctx.font=recapFont(52,600);ctx.textAlign="right";
  ctx.fillText("— "+name.trim().normalize("NFC"),976,1650,735);
 });
}
