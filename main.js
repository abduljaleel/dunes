'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const glyph={search:'<circle cx="10.75" cy="10.75" r="7.55"/><path d="m16.5 16.5 5 5"/>',save:'<path d="M5.5 4a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 18.5 4v17L12 16.6 5.5 21Z"/>',menu:'<path d="M2 7h20M2 17h20"/>',next:'<path d="M3 12h17M14 5.5 20.5 12 14 18.5"/>',prev:'<path d="M21 12H4M10 5.5 3.5 12 10 18.5"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',ext:'<path d="M5 19 19 5M6 5h13v13"/>',download:'<path d="M12 3v12M6 10l6 6 6-6M3 16v5h18v-5"/>',expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',link:'<path d="m10 13.5 4-4M7.5 10 5 12.5a4.6 4.6 0 0 0 6.5 6.5l2.5-2.5M10 7.5 12.5 5a4.6 4.6 0 0 1 6.5 6.5L16.5 14"/>'};
function icon(k){return `<svg class="i" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph[k]}</svg>`}
function word(s){return `<svg aria-hidden="true" viewBox="0 0 ${s?382:298} 60" stroke="currentColor" stroke-linecap="round" stroke-width="${s?4:3.1}" fill="none"><path d="M3 3h26a27 27 0 0 1 0 54H3 M82 3v27a27 27 0 0 0 54 0V3 M163 57V30a27 27 0 0 1 54 0v27 M244 3h51 M244 57h51"/><circle cx="269.5" cy="30" r="${s?3.5:3}" stroke="none" fill="currentColor"/>${s?'<path d="M376 3h-38a13.5 13.5 0 0 0 0 27h25a13.5 13.5 0 0 1 0 27h-39"/>':''}</svg>`}
$$('.brand').forEach(e=>e.innerHTML=word(true));$('.tools a').innerHTML=icon('save');$('.tools button').innerHTML=$('.searchbar span').innerHTML=icon('search');$('[data-act=menu]').innerHTML=icon('menu');
const main=$('main'),finder=$('#finder'),viewer=$('#viewer'),input=$('#finder input');
const feature=films.slice(0,4).reverse(),extras=[films[6],films[5],films[4],films[7]];
const book=id=>books.find(b=>b.id===id), author=b=>b.year<1990?'Frank Herbert':'Brian Herbert & Kevin J. Anderson';
const adapted=b=>films.filter(f=>f.books.includes(b.id)), status=b=>['dune','messiah'].includes(b.id)?'Film & TV':b.id==='children'?'TV only':b.id==='sisterhood'?'TV inspiration':'Unadapted';
const concepts=[...books.slice(3,6),books[2],...books.slice(6)].map(b=>({...b,img:b.id,concept:true}));
const short={id:'the-breaker',img:'the-breaker',title:'The Breaker',kind:'Original short',series:'Playback Films',
  teaser:'He came to switch off the last machine. It asked only to be allowed to remember.',
  alt:'The Breaker poster. Soren stands before an amber flame in the Obsidian Vault. Two hands almost touch inside the flame.'};
const catalog=[...feature,...extras,...books,...concepts,short];
const category=o=>o===short?'shorts':o.concept?'imagined':o.kind?'films':'books',route=o=>category(o)+'/'+o.id, lookup=r=>catalog.find(o=>route(o)===r), art=o=>'art/'+o.img+'.webp',num=i=>String(i).padStart(2,'0');
const meta=o=>o===short?'Original short · Playback Films':o.concept?'Fan concept · '+o.series:o.kind?o.year+' · '+o.kind:o.year+' · Novel';
const savedVideo=k=>backstage.find(v=>videoKey(v)===k);
let saved=[];try{saved=JSON.parse(localStorage.getItem('dunes.shelf')||'[]').filter(k=>lookup(k)||savedVideo(k))}catch{}
let slide=0,sortBy='year',timer,filter='All novels',series='All series';
const slides=[short,...concepts];
const pitches={
  emperor:'For 3,500 years, Leto II has seen every threat to his throne. Then a rebel named Siona slips out of his future.',
  heretics:'On Rakis, a girl steps into the path of a sandworm and gives it an order. The Sisterhood wants to know why it obeys.',
  chapterhouse:'The Bene Gesserit have one sanctuary left. To save it, Mother Superior Odrade must turn its orchards into desert.',
  children:'At nine, the Atreides twins remember lives that ended centuries ago. To escape their aunt, they turn to the desert.',
  atreides:'Young Leto goes to Ix to study its machines. An invasion forces him to choose between his safety and his new friends.',
  harkonnen:'While the Baron tightens his grip on Arrakis, a boy on Giedi Prime learns what it costs to owe a Harkonnen.',
  corrino:'The Emperor’s scientists are trying to make spice in secret. On Caladan, Jessica faces an order that could end a dynasty.',
  jihad:'Thinking machines rule a thousand worlds. On Earth, a grieving mother named Serena Butler gives humanity a reason to fight.',
  crusade:'The machines have learned how humanity fights. Far from the front, Norma Cenva is learning how to fold space.',
  corrin:'Only a fleet of captive humans stands between the army and the last machine stronghold. Two commanders must decide their fate.',
  hunters:'Duncan Idaho takes a stolen ship beyond the empire. As a net closes around it, his crew begins bringing the dead back to life.',
  sandworms:'The hunters have found the wandering ship. Its passengers carry a living piece of Arrakis into the last battle.',
  paul:'As war spreads in his name, Emperor Paul remembers his first campaign, fighting at his father’s side on Caladan.',
  winds:'Paul has vanished into the desert. Jessica returns to Arrakis to find her daughter on the throne and Paul’s friend facing death.',
  sisterhood:'On Rossak, a school teaches women to control every nerve. Valya Harkonnen sees a way to avenge her family.',
  mentats:'At a school for human computers, the headmaster is hiding the one thing his enemies fear most: his first teacher.',
  navigators:'Spice has changed the pilots who connect the stars. Now a fanatic threatens the routes that only they can see.',
  duke:'An imperial celebration comes under attack. To protect Caladan, Duke Leto must win the trust of the man behind it.',
  lady:'The Sisterhood calls Jessica away from Caladan. Far from Leto and Paul, she faces the life she once refused.',
  heir:'His father is undercover. His mother is gone. On a rain-soaked world he will soon leave forever, Paul takes command.',
  princess:'Two years before the Atreides arrive, Irulan at court and Chani in the desert begin to question their fathers’ plans.'
};
function trailer(o){return `<a class="btn primary" href="https://www.youtube.com/watch?v=${o.trailer}" target="_blank" rel="noopener" aria-label="Watch trailer on YouTube (new tab)">${icon('play')} Watch trailer</a>`}
function hero(){
  const o=slides[slide], original=o===short;
  return `<div class="heroScene${original?' vault':''}" style="--art:url('${art(o)}')">
    <img fetchpriority="high" class="heroArt" src="${art(o)}" alt="${original?short.alt:''}">
  </div>
  <div class="wrap heroWrap">
    <div class="heroText" aria-live="polite" aria-atomic="true">
      ${original?`<div class="eyebrow line">Playback Films presents</div>
      <h1 class="breakerTitle"><span>The</span> Breaker</h1>
      <div class="facts">Original short <i></i> 90 seconds <i></i> No dialogue</div>
      <p>${o.teaser}</p>
      <div class="actions">
        <button data-act="show-poster" class="btn primary" aria-haspopup="dialog">${icon('expand')}View poster</button>
        <a href="#${route(o)}" class="btn">About the film ${icon('next')}</a>
      </div>`:`<div class="eyebrow line">Imagined film · Fan concept</div>
      <h1 class="long${o.id==='chapterhouse'?' wide':''}">${o.title}</h1>
      <div class="facts">${o.year} novel <i></i> ${author(o)}</div>
      <p>${pitches[o.id]||o.tag}</p>
      <div class="actions">
        <a href="#${route(o)}" class="btn primary">Explore concept ${icon('next')}</a>
        <a href="#books/${o.id}" class="btn">The novel</a>
      </div>`}
    </div>
    <div class="carousel">
      <div class="counter"><b>${num(slide+1)}</b>
        <input aria-label="Choose a spotlight" type="range" min="1" max="${slides.length}" value="${slide+1}" aria-valuetext="${o.title}" style="--pos:${slide*100/(slides.length-1)}%">
        ${num(slides.length)}
      </div>
      <button class="circle" aria-label="Previous spotlight" data-act="prev">${icon('left')}</button>
      <button class="circle" aria-label="Next spotlight" data-act="next">${icon('right')}</button>
    </div>
  </div>`
}
function card(o){return `<a class="card" href="#${route(o)}"><div class="frame"><img loading="lazy" src="${art(o)}" alt="" width="300" height="450"><span>${icon('ext')}</span></div><h3>${o.title}</h3><div class="caption">${o.concept?`Novel · ${o.year}`:`${o.year} <i></i> ${o.kind==='Film'?o.who:o.kind}`}</div></a>`}
function grid(list,klass=''){return `<div class="grid ${klass}">${list.map(card).join('')}</div>`}
function head(title,link,go){return `<div class="sectionHead"><h2>${title}</h2><a href="#${link}">${go} ${icon('next')}</a></div>`}
function homepage(){return `<section id="hero" aria-label="Original short and imagined films" aria-roledescription="carousel">${hero()}</section><div class="wrap shelves">${explore.home()}<section>${head('The films','films','View all on screen')}${grid(feature)}</section>${videoPreview()}<section>${head('Imagined films','imagined','View all 21')}<p class="lead">Original fan posters and campaigns for novels yet to reach the big screen.</p>${grid(concepts.slice(0,4))}</section><section>${head('The original novels','books','All 23 books')}${books.slice(0,6).map(b=>row(b,true)).join('')}</section></div>`}
function row(b,original=false){return `<a href="#books/${b.id}" class="row"><span class="num">${num(sortBy==='order'&&original!==true?b.order:books.indexOf(b)+1)}</span><div><h3>${b.title}</h3><small>${b.series}</small></div><span class="year">${b.year}</span><span class="state ${status(b)==='Unadapted'?'gold':''}">${status(b)}</span>${icon('next')}</a>`}
function start(k,t,p){return `<div class="wrap inner"><div class="eyebrow line">${k}</div><h1>${t}</h1><p class="lead">${p}</p>`}
function screenPage(){return `${start('Screen archive','The films','Four theatrical adaptations, from David Lynch’s 1984 film to Denis Villeneuve’s trilogy.')}${grid(feature)}${videoPreview()}<section class="secondary"><h2>Television & documentary</h2>${grid(extras)}</section></div>`}
function options(values,sel){return values.map(a=>`<option${a===sel?' selected':''}>${a}</option>`).join('')}
function bookList(){return books.filter(b=>filter==='All novels'||(filter==='On screen'?status(b)!=='Unadapted':status(b)==='Unadapted')).sort((a,b)=>a[sortBy]-b[sortBy]).map(b=>row(b)).join('')}
function booksPage(){return `${start('Reading guide','The books','All 23 novels in publication or story order. “Unadapted” excludes television adaptations and the novel that inspired Dune: Prophecy.')}<div class="filters"><select aria-label="Screen status" id="status">${options(['All novels','Unadapted','On screen'],filter)}</select><select id="sort" aria-label="Reading order"><option value="year">Publication order</option><option value="order" ${sortBy==='order'?'selected':''}>Story order</option></select></div><div id="results">${bookList()}</div></div>`}
function imaginedPage(){return `${start('Poster gallery','Imagined films','What if every Dune novel became a feature film? Explore 21 fictional campaigns. These are fan creations, not announced productions.')}<div class="relatedGuides"><a href="#greenlight">Greenlight a Film · Vote now ${icon('next')}</a></div><div class="filters"><select id="series" aria-label="Filter by series">${options(['All series',...new Set(concepts.map(o=>o.series))],series)}</select></div><div id="results">${conceptGrid()}</div></div>`}
function conceptGrid(){return grid(concepts.filter(o=>series==='All series'||o.series===series))}
const saveBtn=o=>`<button data-act="save" class="btn" aria-pressed="${saved.includes(route(o))}">${icon('save')} ${saved.includes(route(o))?'Saved':'Save'}</button>`;
const linkBtn=`<button class="circle" data-act="copy" title="Copy page link" aria-label="Copy page link">${icon('link')}</button>`;
function originalFilm(){
  return `<article class="detail original">
    <div class="wash" style="background-image:url('${art(short)}')"></div>
    <div class="wrap">
      <a href="#home" class="back">${icon('prev')} Home</a>
      <div class="pair">
        <div class="poster"><button data-act="show-poster" aria-label="Enlarge The Breaker poster" aria-haspopup="dialog">
          <img src="${art(short)}" alt="${short.alt}" width="1024" height="1536"><span>${icon('expand')}</span>
        </button></div>
        <div class="pitch">
          <div class="eyebrow line">Playback Films · Original short</div>
          <h1>${short.title}</h1>
          <p class="tag">Let me remember for you.</p>
          <p class="story">Soren carries a brass key across a wind-scoured canyon. Inside the Obsidian Vault, the last thinking machine waits for him to cut the power. As he reaches for the lever, two hands appear in the amber glass, their fingertips almost touching.</p>
          <dl><dt>Runtime</dt><dd>90 seconds</dd><dt>Dialogue</dt><dd>None · Image and sound only</dd></dl>
          <div class="actions">
            <a class="btn primary" href="${art(short)}" download="The-Breaker.webp">${icon('download')}Download poster</a>
            ${saveBtn(short)}${linkBtn}
          </div><a class="source" href="#visions/breaker">2027 · Explore the imagined scene ${icon('next')}</a>
        </div>
      </div>
    </div>
  </article>`
}
function detail(o){if(o===short)return originalFilm();let c=o.concept,f=o.kind,r=category(o),p=films.indexOf(o),b=c?book(o.id):o;
let cover=o.img?o:['dune','messiah'].includes(o.id)?feature[o.id==='dune'?2:0]:lookup('imagined/'+o.id);
let related=f?o.books.map(book):c?[b,...adapted(b)]:[...adapted(o),lookup('imagined/'+o.id)].filter(Boolean);
let siblings=c?concepts:f?[...feature,...extras]:books,next=siblings[(siblings.indexOf(o)+1)%siblings.length];
let image=c?art(o):p>0&&p<4?`art/hero${p}.webp`:art(cover);
return `<article class="detail ${c?'campaign':''}"><div class="wash" style="background-image:url('${image}')"></div><div class="wrap"><a href="#${r}" class="back">${icon('prev')} ${c?'Imagined films':f?'On screen':'Books'}</a><div class="pair"><div class="poster"><button data-act="expand" aria-label="Enlarge poster"><img src="${art(cover)}" alt="${cover.title} ${cover.concept?'fan concept':'screen'} poster"><span>${icon('expand')}</span></button>${!c&&!f?`<small>${cover.concept?'Imagined film poster':'Screen poster · '+cover.year}</small>`:''}</div><div class="pitch"><div class="eyebrow line">${c?'Imagined film · Fan concept':f?`${o.kind} · ${o.year}`:`Novel · ${o.year} · ${status(o)}`}</div><h1>${o.title}</h1>${!f?`<p class="tag">${o.tag}</p>`:''}<p class="story">${o.story}</p><dl>${f?`<dt>${p===6?'Showrunner':'Director'}</dt><dd>${o.who}</dd><dt>${p===7?'Featuring':'Cast'}</dt><dd>${o.cast}</dd>`:`<dt>${c?'From the novel':'Author'}</dt><dd>${author(b)}${c?' · '+b.year:''}</dd><dt>Series</dt><dd>${o.series}</dd>`}</dl><div class="actions">${c?`<a class="btn primary" href="${art(o)}" download="Dunes-${o.id}.webp">${icon('download')}Download poster</a>`:f?(o.trailer?trailer(o):`<a class="btn primary" href="${o.url}" target="_blank" rel="noopener">${p===4||p===5?'SYFY feature':'Official site'} ${icon('ext')}</a>`):`<a class="btn primary" href="https://dunenovels.com/${o.path}/" target="_blank" rel="noopener">Book details ${icon('ext')}</a>`}${saveBtn(o)}${linkBtn}</div>${c?`<div class="relatedGuides"><a href="#greenlight/${o.id}">Vote for this film ${icon('next')}</a></div>`:f&&[0,1,4].includes(p)?`<div class="relatedGuides"><a href="#visions">Compare three adaptations ${icon('next')}</a></div>`:!f?`<div class="relatedGuides"><a href="#timeline">Explore the timeline ${icon('next')}</a></div>`:''}${c?'<p class="fine">A fictional campaign. No production or release is implied.</p>':f&&o.trailer?`<a class="source" href="${o.url}" target="_blank" rel="noopener">Official site ${icon('ext')}</a>`:''}</div></div>${p>=1&&p<=3?videoPreview(p):''}${related.length?`<section class="related"><h2>${c?'Behind the concept':f?p===6?'Inspired by':'Based on':'On screen & imagined'}</h2>${related.map(itemLink).join('')}</section>`:''}<a class="more" href="#${route(next)}"><span>Next ${c?'concept':f?'on screen':'novel'}</span>${next.title} ${icon('next')}</a></div></article>`}
function itemLink(o){return `<a class="item" href="#${route(o)}">${o.img?`<img alt="" src="${art(o)}">`:'<div class="spine">'+num(books.indexOf(o)+1)+'</div>'}<div><h3>${o.title}</h3><small>${meta(o)}</small></div>${icon('next')}</a>`}
function shelf(){return `${start('Your collection','Saved titles','Your saved films, novels, concepts and videos stay in this browser.')}<div id="saved">${saved.length?saved.map(r=>savedVideo(r)?videoItem(savedVideo(r)):itemLink(lookup(r))).join(''):'<p>No saved titles yet. Save a video or select Save on a film, book or concept to add it here.</p><a href="#films" class="btn">Browse films '+icon('next')+'</a>'}</div></div>`}
function about(){return `${start('About the archive','Dunes','An independent fan project about the different lives of Frank Herbert’s Dune on paper and on screen.')}<section class="prose"><h2>What counts as an adaptation?</h2><p>The four feature films adapt the first two novels. The 2003 miniseries covers both <em>Dune Messiah</em> and <em>Children of Dune</em>. <em>Dune: Prophecy</em> takes inspiration from <em>Sisterhood of Dune</em>. That leaves 19 novels with no listed screen treatment and 21 without a theatrical adaptation.</p><p>The reading guide covers the novels by Frank Herbert, Brian Herbert and Kevin J. Anderson, not collections or comics. Dates are first publication or first public screening years.</p><h2>Field guide</h2><p>The <a href="#explore">five interactive guides</a> include original interpretive illustrations, not film frames. The 2027 study is an imagined scene for The Breaker, not a release announcement. The Atlas shows political connections rather than true astronomical positions. Reading and production sources are linked within the guides.</p><p><a href="#greenlight">Greenlight a Film</a> reads the public GitHub ballot to tally votes. Votes are public comments on GitHub, not stored in your browser. The display counts the most recent valid comment per GitHub account.</p><h2>Sources & artwork</h2><p>Reading order: <a href="https://dunenovels.com/chronological-order-of-dune-books/">Dune Novels</a>. Screen references: <a href="https://www.uphe.com/movies/dune">Universal</a>, <a href="https://www.dunemovie.com/">Warner Bros.</a>, <a href="${films[4].url}">SYFY</a>, <a href="${films[6].url}">HBO</a> and <a href="${films[7].url}">Sony Pictures Classics</a>.</p><p>The illustrated Dune posters and fictional campaigns were made for this archive. <a href="#shorts/the-breaker">The Breaker</a> is a separate original short by Playback Films. Studio stills from Warner Bros. and the low-resolution screen posters identify the released works. All rights remain with their owners. See <a href="credits.txt">image sources</a> and the <a href="OFL.txt">Manrope licence</a>.</p><p><a href="#behind-the-scenes">Behind the scenes</a> links to videos on the original publishers’ YouTube channels. Video thumbnails load from YouTube; videos play there, not on this site. Further reading: interviews with the <a href="https://www.motionpictures.org/2022/03/dune-oscar-nominated-sound-team-on-sandworms-ornithopters-more/">sound team</a> and <a href="https://www.arrirental.com/en/about/overview/news/interview-on-dune-part-two-with-greig-fraser-acs-asc">Greig Fraser</a>.</p><p>Dunes is not affiliated with the Herbert estate, publishers, studios or filmmakers.</p></section></div>`}
const pages={home:homepage,films:screenPage,imagined:imaginedPage,books:booksPage,saved:shelf,about,[btsRoute]:backstagePage};
function current(){return location.hash.slice(1)||'home'}
function menu(open){$('#nav').classList.toggle('open',open);$('[data-act=menu]').setAttribute('aria-expanded',open)}
function render(){
  const r=current(),o=lookup(r), part=films.findIndex((f,i)=>i>0&&i<=3&&r===btsRoute+'/'+f.id);
  const k=explore.handles(r)?'explore':part>0?btsRoute:o?category(o):Object.hasOwn(pages,r)?r:'home';
  menu(false);$$('dialog[open]').forEach(el=>el.close());document.body.className=k==='home'?'home':'';
  main.innerHTML=k==='explore'?explore.page(r):o?detail(o):pages[k](Math.max(part,0));
  const labels={explore:explore.title(r),home:'Film & book archive',films:'Films',imagined:'Imagined films',books:'Books',saved:'Saved titles',about:'About',[btsRoute]:'Behind the scenes'+(part>0?' · '+partNames[part]:'')};
  document.title=(o?o.title+' · '+(o===short?o.kind:o.concept?'Imagined film':o.year):labels[k])+' — Dunes';
  $$('header a').forEach(a=>a.getAttribute('href')==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  window.scrollTo(0,0);main.focus({preventScroll:true});if(k==='explore')explore.mount(r)
}
function matches(){
  const q=input.value.trim().toLowerCase(),list=q?catalog.filter(o=>[o.title,o.series,o.cast,o.who,o.year,o.kind||author(o)].join(' ').toLowerCase().includes(q)):[short,...feature,concepts[0],book('dune')];
  const videos=q?findVideos(q):[], guides=explore.find(q), count=list.length+videos.length+guides.length;
  $('#matches').innerHTML=`<small>${q?count+' matches':'Explore the archive'}</small>`+guides.join('')+list.map(itemLink).join('')+videos.map(videoItem).join('')+(!count?'<p>Try a different title, author, craft or year.</p>':'');
  $('#matches').scrollTop=0
}
function search(){menu(false);input.value='';matches();finder.showModal();input.focus()}
function move(i){
  slide=(i+slides.length)%slides.length;
  const o=slides[slide], range=$('.counter input');
  const fresh=document.createElement('template');
  fresh.innerHTML=hero();
  const refocus=$('.heroText').contains(document.activeElement);
  $('.heroScene').replaceWith(fresh.content.querySelector('.heroScene'));
  $('.heroText').innerHTML=fresh.content.querySelector('.heroText').innerHTML;
  if(refocus)$('.heroText .btn').focus({preventScroll:true});
  $('.counter b').textContent=num(slide+1);
  range.value=slide+1;
  range.setAttribute('aria-valuetext',o.title);
  range.style.setProperty('--pos',slide*100/(slides.length-1)+'%');
}
main.addEventListener('input',e=>{if(e.target.matches('.counter input'))move(+e.target.value-1)});
let swipeStart;
main.addEventListener('touchstart',e=>{swipeStart=e.touches.length===1&&e.target.closest('#hero')&&!e.target.closest('input,button,a')?e.touches[0]:null},{passive:true});
main.addEventListener('touchend',e=>{
  if(!swipeStart||!$('#hero'))return;
  const dx=e.changedTouches[0].clientX-swipeStart.clientX, dy=e.changedTouches[0].clientY-swipeStart.clientY;
  swipeStart=null;
  if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.6))move(slide-Math.sign(dx));
},{passive:true});
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',2500)}
function toggleSaved(k){
  saved=saved.includes(k)?saved.filter(r=>r!==k):[k,...saved];
  try{localStorage.setItem('dunes.shelf',JSON.stringify(saved));toast(saved.includes(k)?'Added to saved titles':'Removed from saved titles')}
  catch{toast('Change applies to this session only')}
}
function toggleVideo(button){
  const v=backstage.find(v=>v.id===button.dataset.id);
  if(!v)return;
  const fromSearch=finder.contains(button), index=$$('#saved .clipSave').indexOf(button);
  toggleSaved(videoKey(v));
  if(current()==='saved')main.innerHTML=shelf();
  const selector=`.clipSave[data-id="${v.id}"]`;
  $$(selector).forEach(b=>b.outerHTML=videoSave(v));
  const target=fromSearch?finder.querySelector(selector):main.querySelector(selector)||$$('#saved .clipSave')[index]||$('#saved a')||main;
  target.focus({preventScroll:true});
}
input.oninput=matches;
document.addEventListener('change',e=>{switch(e.target.id){case 'sort':sortBy=e.target.value;$('#results').innerHTML=bookList();break;case 'status':filter=e.target.value;$('#results').innerHTML=bookList();break;case 'series':series=e.target.value;$('#results').innerHTML=conceptGrid()}});
document.addEventListener('click',async e=>{const el=e.target.closest('[data-act]'),a=e.target.closest('a');if(e.target.matches('dialog'))e.target.close();if(a){menu(false);finder.close();if(a.getAttribute('href')==='#'+current())window.scrollTo(0,0)}if(!el)return;const act=el.dataset.act;switch(act){case 'menu':menu(!$('#nav').classList.contains('open'));break;case 'search':search();break;case 'close':el.closest('dialog').close();break;case 'show-poster':$('#viewer img').src=art(short);$('#viewer img').alt=short.alt;viewer.showModal();break;case 'expand':$('#viewer img').src=$('.poster img').src;$('#viewer img').alt=$('.poster img').alt;viewer.showModal();break;case 'copy':try{await navigator.clipboard.writeText(location.href);toast('Page link copied')}catch{prompt('Copy page link',location.href)}break;case 'save':toggleSaved(current());el.outerHTML=saveBtn(lookup(current()));$('[data-act=save]').focus({preventScroll:true});break;case 'save-video':toggleVideo(el);break;case 'prev':case 'next':move(slide+(act==='prev'?-1:1));break}});
window.addEventListener('keydown',e=>{if($('dialog[open]'))return;if(e.key==='Escape')menu(false);if(e.key==='/'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();search()}if($('#hero')&&!e.target.matches('input')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&['ArrowLeft','ArrowRight'].includes(e.key))move(slide+(e.key==='ArrowRight'?1:-1))});
window.addEventListener('hashchange',render);render();
