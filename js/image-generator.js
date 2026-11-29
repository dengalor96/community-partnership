window.createResultImage = async function(result, lang) {
  const canvas = document.getElementById("resultCanvas");
  const ctx = canvas.getContext("2d");
  const ar = lang === "ar";
  const W=1080,H=1350;
  ctx.clearRect(0,0,W,H);
  const bg=ctx.createLinearGradient(0,0,W,H); bg.addColorStop(0,"#18243f");bg.addColorStop(.58,"#354168");bg.addColorStop(1,"#8064a2");
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(230,183,192,.10)";ctx.beginPath();ctx.arc(970,130,260,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.06)";ctx.beginPath();ctx.arc(80,1200,300,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.15)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(540,620,350,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle="#e6b7c0";ctx.font="700 28px Alexandria, sans-serif";ctx.textAlign="center";ctx.fillText("C O N N E C T",540,110);
  ctx.fillStyle="#fff";ctx.font="600 37px Alexandria, sans-serif";ctx.fillText(ar?"ورشة الشراكة والتشبيك المجتمعي":"Community Partnership & Networking",540,190);
  ctx.font="500 27px Alexandria, sans-serif";ctx.fillStyle="#ddd5e9";ctx.fillText(ar?"تقرير التقييم":"WORKSHOP ASSESSMENT REPORT",540,238);
  // Main white card
  roundRect(ctx,80,300,920,830,36,"#ffffff");
  ctx.fillStyle="#8064a2";ctx.font="700 24px Alexandria, sans-serif";ctx.textAlign="center";ctx.fillText(ar?(result.type==="pre"?"التقييم القبلي":"التقييم البعدي"):(result.type==="pre"?"PRE-WORKSHOP ASSESSMENT":"POST-WORKSHOP ASSESSMENT"),540,375);
  ctx.fillStyle="#8a8998";ctx.font="500 21px Alexandria, sans-serif";ctx.fillText(ar?"اسم المتدرب":"PARTICIPANT",540,445);
  ctx.fillStyle="#18243f";ctx.font="700 40px Alexandria, sans-serif";ctx.fillText(result.name,540,505);
  // score circle
  ctx.beginPath();ctx.arc(540,700,125,0,Math.PI*2);ctx.fillStyle="#f2edf7";ctx.fill();
  ctx.beginPath();ctx.arc(540,700,125,-Math.PI/2,-Math.PI/2+Math.PI*2*result.score/100);ctx.strokeStyle="#c98291";ctx.lineWidth=17;ctx.lineCap="round";ctx.stroke();
  ctx.fillStyle="#18243f";ctx.font="700 67px Alexandria, sans-serif";ctx.fillText(result.score+"%",540,720);
  ctx.fillStyle="#9993a4";ctx.font="500 17px Alexandria, sans-serif";ctx.fillText(ar?"النتيجة النهائية":"FINAL SCORE",540,760);
  const stats=[{n:result.correct,l:ar?"إجابات صحيحة":"CORRECT ANSWERS",c:"#31866d"},{n:result.incorrect,l:ar?"إجابات خاطئة":"INCORRECT ANSWERS",c:"#c66c78"},{n:result.total,l:ar?"إجمالي الأسئلة":"TOTAL QUESTIONS",c:"#8064a2"}];
  stats.forEach((s,i)=>{const x=190+i*350;roundRect(ctx,x,865,300,110,20,"#f7f5fa");ctx.fillStyle=s.c;ctx.font="700 39px Alexandria, sans-serif";ctx.fillText(String(s.n),x+150,915);ctx.fillStyle="#777b8c";ctx.font="500 14px Alexandria, sans-serif";ctx.fillText(s.l,x+150,948)});
  const msg=result.score>50?(ar?"أداء رائع! استمر في بناء العلاقات والتعاون وصناعة التغيير الإيجابي.":"Excellent progress! Keep connecting, collaborating, and creating positive change."):(ar?"كل خطوة فرصة للتعلم. واصل تطوير معرفتك، فخطوتك القادمة تبدأ هنا!":"Every step is an opportunity to learn. Keep building your knowledge!");
  ctx.fillStyle="#4d5367";ctx.font="500 20px Alexandria, sans-serif";wrapText(ctx,msg,540,1035,760,34);
  ctx.fillStyle="#b7b1c2";ctx.font="500 15px Alexandria, sans-serif";ctx.fillText(new Date(result.date).toLocaleDateString(ar?"ar-EG":"en-GB"),540,1180);
  ctx.fillStyle="#e6b7c0";ctx.font="600 18px Alexandria, sans-serif";ctx.fillText(ar?"تواصل • تعاون • اصنع التغيير":"CONNECT • COLLABORATE • CREATE CHANGE",540,1260);
  return new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
};
function roundRect(ctx,x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){const words=text.split(" ");let line="",lines=[];for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);lines.forEach((l,i)=>ctx.fillText(l,x,y+i*lineHeight))}
