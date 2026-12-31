const recapFont=(size,weight=400)=>weight+" "+size+"px Montserrat, sans-serif";
const montserratReady=document.fonts.load(recapFont(48,600),"Cường Bạch").catch(console.error);
