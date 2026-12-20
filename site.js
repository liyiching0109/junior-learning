(function(){
var H=document.documentElement,S={};
try{S=JSON.parse(localStorage.getItem('jl')||'{}')}catch(e){}
function save(){try{localStorage.setItem('jl',JSON.stringify(S))}catch(e){}}
function $(i){return document.getElementById(i)}
function on(id,v){var b=$(id);if(b)b.setAttribute('aria-pressed',v?'true':'false')}
function apply(){H.style.fontSize=(S.fs||100)+'%';H.classList.toggle('sp',!!S.sp);H.classList.toggle('hc',!!S.hc);on('sp',S.sp);on('hc',S.hc);on('rd',S.rd!==false)}
function click(id,f){var b=$(id);if(b)b.onclick=function(){f();save();apply()}}
click('fm',function(){S.fs=Math.max(80,(S.fs||100)-10)});click('fp',function(){S.fs=Math.min(180,(S.fs||100)+10)});
click('sp',function(){S.sp=!S.sp});click('hc',function(){S.hc=!S.hc});
click('rd',function(){S.rd=!(S.rd!==false);if(window.speechSynthesis)speechSynthesis.cancel()});
function say(e){if(S.rd===false||!window.speechSynthesis)return;var el=e.target.closest&&e.target.closest('a,summary,button');if(!el||el.closest('.tools'))return;
 var t=(el.getAttribute('aria-label')||el.innerText||'').replace(/\s+/g,' ').trim();if(!t)return;
 speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';speechSynthesis.speak(u)}
document.addEventListener('focusin',say);document.addEventListener('mouseover',say);
apply();
function count(s){var n=0,c=CONTENT[s]||{};for(var k in c)n+=c[k].length;return n+((EXTRA[s]||[]).length)}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
window.renderHome=function(){var h='';for(var k in SUBJECTS){var s=SUBJECTS[k],n=count(k);
 h+='<a class="card" href="subject.html?s='+k+'"><span class="ic" aria-hidden="true">'+s.icon+'</span><b>'+s.name+'</b><small>'+s.desc+'・'+(n?n+' 項內容':'內容建置中')+'</small></a>'}
 $('subjects').innerHTML=h};
window.renderSubject=function(){var k=(location.search.match(/[?&]s=(\w+)/)||[])[1],s=SUBJECTS[k];
 if(!s){$('list').innerHTML='<p>找不到這個科目，請<a href="index.html">回首頁</a>。</p>';return}
 document.title=s.name+'｜國中特殊需求支持學習網';$('title').textContent=s.name;
 var c=CONTENT[k]||{},h='';
 TERMS.forEach(function(t){var it=c[t.id]||[];
  h+='<details class="term"'+(it.length?' open':'')+'><summary>'+esc(t.label)+'<span class="badge">'+(it.length?it.length+' 項':'尚無內容')+'</span></summary>'+
  (it.length?'<ul>'+it.map(function(x){return '<li><a href="'+esc(x.u)+'"><b>'+esc(x.t)+'</b>'+(x.d?'<small>'+esc(x.d)+'</small>':'')+'</a></li>'}).join('')+'</ul>':'<p class="empty">之後再加入。</p>')+'</details>'});
 (EXTRA[k]||[]).forEach(function(x){h+='<a class="card wide" href="'+esc(x.u)+'"><b>'+esc(x.label)+'</b><small>'+esc(x.t)+(x.d?'・'+esc(x.d):'')+'</small></a>'});
 $('list').innerHTML=h}
})();
