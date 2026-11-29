window.buildWhatsAppText = function(r, lang) {
  const t=I18N[lang], ar=lang==="ar";
  return ar
    ? `🎓 ${t.workshopName}\n\n${t.participant}: ${r.name}\n${t.assessment}: ${r.type==="pre"?t.assessmentPre:t.assessmentPost}\n${t.score}: ${r.score}%\n${t.correct}: ${r.correct}/${r.total}\n${t.incorrect}: ${r.incorrect}/${r.total}\n\n${r.score>50?t.excellent:t.encourage}\n\n${t.shareEnding}`
    : `🎓 ${t.workshopName}\n\n${t.participant}: ${r.name}\n${t.assessment}: ${r.type==="pre"?"Pre-Test":"Post-Test"}\n${t.score}: ${r.score}%\n${t.correct}: ${r.correct}/${r.total}\n${t.incorrect}: ${r.incorrect}/${r.total}\n\n${r.score>50?t.excellent:t.encourage}\n\n${t.shareEnding}`;
};
window.shareResult = async function(result, lang) {
  const blob=await createResultImage(result,lang);
  const file=new File([blob],`workshop-result-${result.type}.png`,{type:"image/png"});
  const text=buildWhatsAppText(result,lang);
  if(navigator.canShare && navigator.canShare({files:[file]})){
    try { await navigator.share({files:[file],text,title:I18N[lang].workshopName}); return "shared"; } catch(e) { if(e.name==="AbortError") return "cancelled"; }
  }
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download=`workshop-result-${result.type}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
  return "fallback";
};