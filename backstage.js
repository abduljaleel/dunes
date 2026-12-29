'use strict';
// Hand-picked films, interviews and production diaries. Videos stay on the publishers’ channels.
const backstage = [
  {
    id:'7E6AcXUKSVA', part:2, craft:'Directing', source:'Vanity Fair',
    title:'Paul’s first sandworm ride',
    note:'How do you make a dune collapse on cue? Denis Villeneuve walks through the 44-day shoot, including the three trucks hidden behind one stunt.'
  },
  {
    id:'Gkf_rdROyWw', part:1, craft:'Sound design', source:'Warner Bros. Entertainment',
    title:'The sounds of Dune',
    note:'Listen for the low groan of a real dune. The team used recordings from microphones buried in sand to give the worm its sound.'
  },
  {
    id:'9XLiFdyejv8', part:3, craft:'Cinematography', source:'Panavision',
    title:'Why shoot on 65mm film?',
    note:'Director Denis Villeneuve and cinematographer Linus Sandgren explain why they chose the same format for sweeping landscapes and intimate close-ups.'
  },
  {
    id:'guIe_DtD2Wk', part:2, craft:'Locations', source:'Warner Bros. Entertainment',
    title:'Finding the worlds of Dune',
    note:'Join the cast and crew on location to see which landscapes on Earth could pass for another planet.'
  },
  {
    id:'vsCpqYQQ4lg', part:1, craft:'Costume design', source:'TheWrap',
    title:'Inside a Fremen stillsuit',
    note:'Jacqueline West and Bob Morgan take a stillsuit from sketch to fitting. Each suit took over 100 pattern pieces and two weeks to build.'
  },
  {
    id:'yeBx9D8SQw8', part:2, craft:'Performance', source:'Warner Bros. Entertainment',
    title:'Becoming Feyd-Rautha',
    note:'Austin Butler takes us through the fight training and physical transformation behind the Harkonnen heir.'
  },
  {
    id:'hfAICyq1UD0', part:3, craft:'On set', source:'Entertainment Tonight',
    title:'Between takes on Part Three',
    note:'Step onto the set with Zendaya, Timothée Chalamet and Robert Pattinson for a look at the cast between takes.'
  },
  {
    id:'UARrOsNPviA', part:1, craft:'Visual effects', source:'DNEG',
    title:'Beyond sand and spice',
    note:'VFX supervisor Paul Lambert joins the artists at DNEG to unpack where the live footage ends and the digital work begins.'
  },
  {
    id:'39p8wPkhmtM', part:2, craft:'Cinematography', source:'Dolby',
    title:'Behind the lens with Greig Fraser',
    note:'Look at the jump from the golden dunes to the black-and-white arena on Giedi Prime. Greig Fraser talks through the choices behind the sequel’s look.'
  },
  {
    id:'21B0Ki71JU0', part:3, craft:'Costume design', source:'InStyle',
    title:'Dressing an emperor',
    note:'Costume designer Jacqueline West traces Paul’s rise to power through his clothes and the history behind them.'
  }
];
const btsRoute='behind-the-scenes', partNames=['All films','Part One','Part Two','Part Three'];
const videoUrl=v=>`https://www.youtube.com/watch?v=${v.id}`;
const videoKey=v=>`video/${v.id}`;
const videoThumb=(v,large=false)=>`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" width="480" height="270" data-still="${v.part}" src="https://i.ytimg.com/vi/${v.id}/${large?'maxresdefault':'hqdefault'}.jpg">`;
// Keep the cards legible in browsers that block third-party thumbnails.
document.addEventListener('error',e=>{
  const image=e.target;
  if(!image.matches?.('img[data-still]'))return;
  const part=image.dataset.still;
  delete image.dataset.still;
  image.src=`art/hero${part}.webp`;
},true);
function videoSave(v){
  const on=saved.includes(videoKey(v));
  return `<button type="button" class="clipSave" data-act="save-video" data-id="${v.id}" aria-pressed="${on}" aria-label="Save ${v.title}" title="${on?'Remove from saved':'Save video'}">${icon('save')}</button>`;
}
function videoLink(v){return `href="${videoUrl(v)}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${v.title} · ${v.source} on YouTube (new tab)"`}
function videoCard(v,mode='grid'){
  const lead=mode==='lead',compact=mode==='preview',heading=compact?'h3':'h2';
  return `<article class="clip ${lead?'spotlight':compact?'preview':''}">
    <a ${videoLink(v)}>
      <div class="clipFrame">${videoThumb(v,lead)}<span>${icon('play')}</span></div>
      <div class="clipText">
        <div class="clipLabel">${partNames[v.part]} <i></i> ${v.craft}</div>
        <${heading}>${v.title}</${heading}>
        ${compact?'':`<p>${v.note}</p>`}
        <div class="byline">${v.source} ${lead?'':'<span>'+icon('ext')+'</span>'}</div>
        ${lead?`<span class="btn primary">Watch on YouTube ${icon('ext')}</span>`:''}
      </div>
    </a>
    ${videoSave(v)}
  </article>`;
}
function videoPreview(part=0){
  const picks=(part?backstage.filter(v=>v.part===part):backstage).slice(0,3);
  const link=part?btsRoute+'/'+films[part].id:btsRoute;
  return `<section class="reel secondary" aria-label="Behind the scenes">
    ${head('Behind the scenes',link,part?'Browse videos':'View all '+backstage.length)}
    <div class="clips">${picks.map(v=>videoCard(v,'preview')).join('')}</div>
  </section>`;
}
function backstagePage(part){
  const tabs=partNames.map((name,i)=>`<a href="#${btsRoute}${i?'/'+films[i].id:''}" ${part===i?'aria-current="page"':''}>${name}</a>`).join('');
  const videos=backstage.filter(v=>!part||part===v.part);
  const count=videos.length, feature=videos[0]===backstage[0]?videos.shift():null;
  return `<div class="wrap inner backstage">
    <div class="eyebrow line">Making Dune</div>
    <h1>Behind the scenes</h1>
    <p class="lead">${count} videos from the sets and studios of ${part?films[part].title:'Denis Villeneuve’s Dune trilogy'}. Watch on YouTube or save for later. Some clips contain spoilers.</p>
    <div role="group" class="reelTabs" aria-label="Filter videos by film">${tabs}</div>
    ${feature?videoCard(feature,'lead'):''}
    <div class="clips">${videos.map(v=>videoCard(v)).join('')}</div>
  </div>`;
}
function videoItem(v){return `<div class="clipItem"><a class="item" ${videoLink(v)}>${videoThumb(v)}<div><h3>${v.title}</h3><small>${partNames[v.part]} · ${v.source} · YouTube</small></div>${icon('ext')}</a>${videoSave(v)}</div>`}
function findVideos(q){return backstage.filter(v=>['behind the scenes','behind-the-scenes','bts','video','Dune',partNames[v.part],films[v.part].year,v.title,v.craft,v.source,v.note].join(' ').toLowerCase().includes(q))}
