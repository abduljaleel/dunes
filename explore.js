'use strict';
// Editorial material & controls for the five paths through the archive.
const explore = (()=>{
const paths = [
 ['visions','One Scene, Three Visions','Scenes','o84','1984 · 2000 · 2021 · The Breaker 2027','compare scenes adaptation Irulan Paul test gom jabbar prologue worm spice harvester rescue Soren key vault'],
 ['greenlight','Greenlight a Film','Vote','r21','21 imagined films · One vote','ballot poll vote greenlight posters campaigns'],
 ['notebook','The Filmmaker’s Notebook','Notebook','vault','Light, lenses and colour','filmmaker cinematography production technique behind the scenes filmmaking lens Lightflex Freddie Francis Storaro Greig Fraser palettes colour color sound camera infrared framing'],
 ['timeline','The Dune Timeline','Timeline','r84','From the Jihad to the Scattering','chronology history time jihad god emperor scattering guild'],
 ['atlas','The Dune Atlas','Atlas','orbs','Seven worlds of the Imperium','map houses territories politics geography']
];
const ids=paths.map(p=>p[0]);
const pic=id=>`plates/${id}.webp`;
const ext=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ${icon('ext')}</a>`;
const inline=(url,title)=>`<a href="#${url}">${title} ${icon('next')}</a>`;
const plate=(id,alt='')=>`<img src="${pic(id)}" alt="${alt}" width="1080" height="540">`;
const text=(title,body)=>`<h3>${title}</h3><p>${body}</p>`;
const label=t=>`<div class="folioLabel">${t}</div>`;
const planet=(i)=>`<span aria-hidden="true" class="globe" style="--pos:${i*100/6}%"></span>`;
const topics=(n)=>`<div class="fieldNav" aria-label="Explore">${paths.map(([id,,name],i)=>`<a href="#${id}" ${i===n?'aria-current="page"':''}>${name}</a>`).join('')}</div>`;
function tiles(){
 return `<div class="fieldTiles">${paths.map(([id,t,,img,sub],i)=>`<a href="#${id}" class="tile-${id}">
  <div class="tileImage" aria-hidden="true">${i===4?planet(0):i===1?['heretics','emperor','children'].map(k=>`<img loading="lazy" src="art/${k}.webp" alt="">`).join(''):`<img loading="lazy" src="${pic(img)}" alt="">`}</div>
  <div class="tileCaption"><span>${sub}</span><h3>${t}</h3></div>${icon('next')}</a>`).join('')}</div>`
}
function home(){return `<section class="homeField">${head('Explore Dunes','explore','Open guide')}${tiles()}</section>`}
function hub(){return `${start('The field guide','Explore Dunes','Compare the adaptations, vote for the next film or follow the spice trade across seven worlds.')}${tiles()}</div>`}
function find(q){
 if(!q)return [];
 const row=(id,t,sub)=>`<a class="item" href="#${id}"><span class="guideMark">✧</span><div><h3>${t}</h3><small>${sub}</small></div>${icon('next')}</a>`;
 return [...paths.filter(p=>p.join(' ').toLowerCase().includes(q)).map(p=>row(p[0],p[1],p[4])),...worlds.filter(p=>[p[1],p[2],...p[7].map(a=>a[0])].join(' ').toLowerCase().includes(q)).map(p=>row('atlas/'+p[0],p[1],'The Dune Atlas · '+p[2]))]
}
const scenes=[
 ['test','Gom jabbar','Whose fear do we feel?',[
  ['g84','Inside the box','We hear Paul recite the litany in his head while Lynch shows the skin of his hand burning away. When Paul pulls it out intact, the film has fooled our eyes as thoroughly as the box has fooled his nerves.'],
  ['g00','An argument with authority','Alec Newman’s Paul chants the litany aloud. Mohiam taunts him. Afterwards he confronts Jessica for not warning him, and a test of self-control becomes a question of trust between mother and son.'],
  ['g21','Behind the door','Villeneuve cuts away from Paul to Jessica in the corridor. She speaks the litany while he struggles in silence. A closed door turns one person’s ordeal into two simultaneous acts of self-control.']]],
 ['opening','The opening','Who gets to tell the story of Arrakis?',[
  ['o84','The imperial historian','Princess Irulan looks straight at us from a field of stars. She even comes back to add a detail. Before we meet anyone on Arrakis, we know how the court explains its value.'],
  ['o00','History as a lesson','Irulan introduces the world, then we enter Paul’s dreams and wake to a holographic lesson from Dr Yueh. The heir has to study the politics we have just been taught.'],
  ['o21','The view from the sand','Chani describes her home as spice rises in the morning light. By the time the Atreides arrive, she has already given us a question to ask of them: what kind of occupiers will they be?']]],
 ['rescue','Harvester rescue','What matters more than the spice?',[
  ['r84','A judgement','Leto abandons a fortune to save the crew. Lynch lets us hear Kynes reassess the Duke. A worm devours a machine, but the important change happens inside a witness.'],
  ['r00','Count the seats','Leto orders seats removed to fit the crew aboard. At the banquet, Kynes reveals that Harkonnen agents hijacked the missing carryall. A rescue has become evidence of sabotage.'],
  ['r21','Time slips','This time the carryall arrives, but an anchor fails. The faster the workers run, the stranger Paul’s stillness becomes. Kneeling in spice, he seems to enter another time altogether until Gurney gets him out.']]]
];
const echo=[
 ['vault','The last aisle','Hold the frame still. Soren crosses the floor of the Obsidian Vault. His footsteps stop before his reflection does.'],
 ['brass','A trick of the brass','Cut to the key in his hand. Two hands, reflected in the brass, reach towards each other. Soren turns the key a fraction until their fingers meet.'],
 ['match','Afterimage','In the dark, the curve of a single flame occupies the exact spot where the hands touched. Leave room for one breath before the cut.']
];
function buttons(key,rows,choice){return `<div class="studyTabs">${rows.map(([id,t])=>`<button data-guide="${key}" data-key="${id}" aria-pressed="${id===choice}">${t}</button>`).join('')}</div>`}
function compare(s){
 const d=scenes.find(v=>v[0]===s)||scenes[0];
 return `<div class="studyPicker">${buttons('scene',scenes,d[0])}<a href="#visions/breaker" class="jumpEcho">The Breaker · 2027 ↓</a></div><div class="sceneIntro"><h2>${d[2]}</h2><small>Original illustrations · Not film stills</small></div>
 <div class="triptych">${d[3].map(([img,head,copy],i)=>{const f=films[[0,4,1][i]];return `<article>${plate(img)}<div class="byline"><b>${f.year}</b>${f.who}${i===1?' · TV':''}</div>${text(head,copy)}<div class="readOn">${inline(route(f),'View '+f.year+' entry')}</div></article>`}).join('')}</div>
 <div class="noteSources">Further reading ${d[0]==='test'?ext('https://www.vanityfair.com/video/watch/notes-on-a-scene-dune-director-denis-villenueve-breaks-down-the-gom-jabbar-scene','Villeneuve · Scene commentary'):d[0]==='rescue'?ext('https://scrapsfromtheloft.com/tv-series/frank-herberts-dune-s01e01-transcript/','2000 · Episode transcript'):''}${ext('https://reactormag.com/adapting-dune-to-the-screen-three-different-interpretations-of-herberts-vision/','Reactor · Comparing the adaptations')}</div>`
}
function breaker(n=0){const e=echo[n];return `<div class="folioSpread breakerStudy">${plate(e[0],e[1]+' · The Breaker concept illustration')}<div>${label('Imagined shot '+num(n+1)+' / 03')}${text(e[1],e[2])}${buttons('echo',echo.map(([k,t],i)=>[String(i),['Vault','Key','Flame'][i]]),String(n))}<div class="readOn">${inline(route(short),'The original short')}</div></div></div>`}
function visions(sub){return `<div id="compare">${compare(sub)}</div><section class="echoStudy"><div>${label('2027 · Playback Films · Imagined scene')}<h2>The Breaker</h2><p>Paul must keep his hand still. What if Soren’s smallest movement were the whole story? A three-shot study for a separate, dialogue-free short, not a Dune adaptation or finished footage.</p></div><div id="echo">${breaker()}</div></section>`}
const sourceARRI='https://www.arrirental.com/en/about/overview/news/interview-on-dune-part-two-with-greig-fraser-acs-asc';
const notes=[
 ['frame','Framing','Dune · 2021','How small can Paul look?','art/hero1.webp','233138 596364 94978c bbad94 e9d4b8',
 'Greig Fraser paired anamorphic lenses for 2.39:1 sequences with spherical lenses for images that could fill a 1.43:1 IMAX screen. The extra height gives a figure more space to disappear into.',
 'Compare the two crops on this reference image. Watch the space above the horizon rather than the centre. This is a framing exercise, not a reconstruction of either theatrical print.',sourceARRI,'Greig Fraser · ARRI Rental',8],
 ['glass','Lenses','Dune: Part Two · 2024','Old glass on a large sensor','art/hero2.webp','241511 74432a bd7541 e9aa64 ffe4ac',
 'Part Two went entirely spherical. Fraser paired ALEXA 65 and Mini LF cameras with a mix of lenses, including rehoused 1980s Moviecams and Soviet-era glass from IronGlass. He wanted texture on exceptionally clean sensors.',
 'Keep the camera position fixed and compare two lenses of the same focal length at matching stops. Put a tiny light near the edge of frame. Look at its shape, then at the contrast on the face.',sourceARRI,'Greig Fraser · ARRI Rental',8],
 ['infrared','Infrared','Giedi Prime · 2024','When black cloth turns white','plates/g21.webp','0b0b0c 383839 787876 bdbcb8 f3f2ef',
 'For the arena exteriors the team removed infrared-blocking filters and excluded nearly all visible light in front of the lens. Two outfits that looked equally dark to the eye could come out opposite shades. Some costumes needed a second version.',
 'Test wardrobe under the actual capture setup before the fitting. A monochrome preview alone cannot predict infrared reflectance. The drawing here illustrates tonal separation, not the camera response.',sourceARRI,'Greig Fraser · ARRI Rental',8],
 ['stunt','Practical effects','The worm ride · 2024','Build the ground that gives way','plates/r21.webp','302117 825233 c89058 eac894 fdeccb',
 'The effects team buried three huge cylinders in a purpose-built dune. Trucks pulled them out in sequence to take the ground out from under the stunt performer. Reset time and the angle of the sun allowed just one attempt per day.',
 'For a tabletop previs, slide three cards out from beneath a thin layer of sand. Shoot once from the side and once almost level with the surface. Which angle gives the collapse a direction?', 'https://www.vanityfair.com/video/watch/notes-on-a-scene-dune-part-two-director-denis-villenueve-breaks-down-a-scene','Denis Villeneuve · Vanity Fair',0],
 ['sound','Sound','Ornithopters · 2021','An aircraft with a heartbeat','plates/o21.webp','332620 795038 a3764d d49e5b fce7b8',
 'The sound team layered beetle wings, a cat’s purr and a canvas strap in strong wind. The insect gives the wingbeat detail, the purr suggests a motor and the strap adds the weight of an aircraft.',
 'Mute an aircraft shot. Try building the sound from a flutter, a low continuous hum and a slower irregular thump. Drop one layer at a time to hear what gives the machine its size.', 'https://www.motionpictures.org/2022/03/dune-oscar-nominated-sound-team-on-sandworms-ornithopters-more/','Sound team · The Credits',1],
 ['shadows','Shadows','Dune · 1984','Seeing into the blacks','plates/o84.webp','150e19 2e1b2b 513040 9b645c d5937b',
 'Freddie Francis photographed Dune in Todd-AO 35 anamorphic. His Lightflex device added a controlled wash of light at the lens, bringing background detail out of shadow and taking some saturation out of the image.',
 'Shoot a dark interior with one bright window. In the grade, lift the darkest tones gently while keeping the whites fixed. How far can you go before the silhouette stops feeling mysterious?', 'https://theasc.com/article/cinematic-glory-freddie-francis-bsc/','Freddie Francis · American Cinematographer',null],
 ['stage','Set lighting','Frank Herbert’s Dune · 2000','A desert inside a studio','plates/r00.webp','151328 30223e 784b59 d98e61 ffd48e',
 'Vittorio Storaro framed the miniseries in 2:1 Univisium. Huge illuminated backdrops gave the desert a theatrical horizon. The crew could change the colour of the sky on cue instead of racing the sunset.',
 'Put translucent paper behind a model dune. Light the dune from the side, then move a second lamp behind the paper until the horizon glows. Keep the foreground light fixed while you shift the sky from amber to blue.', 'https://theasc.com/article/novel-approach-to-dune-storaro/','Vittorio Storaro · American Cinematographer',null],
 ['flame','Matchlight','The Breaker · 2027 study','Give the light a pulse','plates/match.webp','131111 4f3222 c7986f d28c31 f6b855',
 'A lighting proposal for the original short. Keep the amber in the vault absolutely steady. When the source becomes a match, let a small change in brightness travel across Soren’s cheek. The audience should feel the difference before they identify it.',
 'Try one pass with a fixed warm LED and one dimmed by hand. Keep the framing and exposure locked. Test the cut on the movement of the light, not on the appearance of the flame.',null,null,null]
];
function notebook(sub){
 const [id,,film,t,img,colours,copy,exercise,url,by,video]=notes.find(n=>n[0]===sub)||notes[0];
 return `${buttons('note',notes,id)}<div class="folioSpread notePlate"><div><div class="noteImage note-${id}" id="noteImage"><img src="${img}" alt="${film} · ${id==='frame'||id==='glass'?'publicity still':'illustration'}"></div>
 ${id==='frame'?buttons('aspect',[['wide','2.39 : 1'],['tall','1.43 : 1']],'wide'):''}
 <div class="swatches">${colours.split(' ').map(h=>`<button data-guide="swatch" data-key="#${h}" title="Copy #${h}" aria-label="Copy colour #${h}"><i style="background:#${h}"></i>#${h}</button>`).join('')}</div><small>Interpretive palette · Tap a colour to copy its hex code.</small></div>
 <article>${label(film)}<h2>${t}</h2><p>${copy}</p><div class="exercise">${label('Try the shot')}<p>${exercise}</p></div>
 <div class="readOn">${url?ext(url,by)+(video===null?inline('visions/opening','Compare openings'):ext(videoUrl(backstage[video]),backstage[video].title)):inline('visions/breaker','The Breaker · Imagined scene')}</div></article></div>`
}
// Narrative stops, not uniformly spaced years. A book may cross an era boundary.
const eras=[
 ['revolt','201–108 BG','The Great Revolt','Humanity turns against thinking machines. The ban that follows changes which skills have value: memory, calculation and judgement must reside in people again.','jihad crusade','jihad'],
 ['corrin','88 BG','A dynasty takes its name','The Battle of Corrin gives a ruling house its name. The expanded novels also trace the long feud between the Atreides and Harkonnens back to this campaign.','corrin','corrin','salusa'],
 ['guild','The Guild era begins','The roads between stars','The Spacing Guild’s monopoly on interstellar travel becomes the hinge of the calendar. A House might rule a planet, but it still needs passage on someone else’s ship.','sisterhood mentats navigators','navigators','wallach'],
 ['houses','Before 10,191 AG','The young Duke','Leto learns to govern on Caladan while the Harkonnens profit from Arrakis. On Ix, a struggle for control of its factories reaches into the lives of the future Duke and his allies.','atreides harkonnen corrino','atreides','ix'],
 ['heir','Eve of the transfer','Two children of power','Paul learns the obligations of an Atreides heir. Far from Caladan, Irulan studies the politics of her father’s court. Chani encounters the cost of the spice trade at ground level.','princess duke lady heir','duke','caladan'],
 ['arrakis','10,191 AG','The Atreides arrive','Shaddam IV gives House Atreides control of spice production. The move takes Leto away from his ocean home and places his household within reach of its oldest enemy.','dune','f1','arrakis'],
 ['throne','Rise of Muad’Dib','The price of victory','Paul and the Fremen break the Emperor’s hold on Arrakis. The struggle spills onto other worlds as armies fight in Paul’s name.','paul','paul','kaitain'],
 ['messiah','Twelve years into Paul’s reign','A trap for a prophet','A coalition tries to bring down an emperor who can see the future. His family and his former enemies must reckon with what he leaves behind.','messiah winds','winds','arrakis'],
 ['twins','The regency','Children with old memories','Alia governs while the twins grow up. As the desert begins to turn green, Leto and Ghanima inherit a question no adult around them has solved: what will happen to the worms?','children','children','arrakis'],
 ['golden-path','3,500 years of rule','The long peace','Leto II’s transformation has let him outlive generations of opponents. He keeps a last stretch of desert on a green world and holds humanity still, preparing it for an age of flight.','emperor','emperor','arrakis'],
 ['scattering','1,500 years after Leto II','The Scattering and the return','After the Tyrant dies, famine and migration scatter humanity beyond the old Empire. Now the descendants of those who left are returning. Arrakis is desert again, and its name has shortened to Rakis.','heretics','heretics','giedi'],
 ['chapterhouse','After the return','A desert in hiding','The Bene Gesserit hide their headquarters from the Honored Matres. A new desert is growing on Chapterhouse. If it can sustain worms, spice might have a future away from Rakis.','chapterhouse','chapterhouse'],
 ['beyond','Expanded conclusion','Beyond the charts','The later novels follow a fleeing no-ship beyond familiar space. People on board carry memories and genetic histories reaching back to the earliest stops on this line.','hunters sandworms','sandworms']
];
function stop(n){
 const [id,date,t,p,related,img,world]=eras[n];
 return `<div class="epoch"><div class="epochArt"><img src="art/${img}.webp" alt=""></div><article>${label(date)}<h2>${t}</h2><p>${p}</p><div class="readOn">${related.split(' ').map(k=>inline('books/'+k,book(k).title)).join('')}</div>${world?`<div class="readOn locate">${inline('atlas/'+world,'Atlas · '+worlds.find(a=>a[0]===world)[1])}</div>`:''}</article></div>`
}
function timeline(sub){
 const n=Math.max(0,eras.findIndex(a=>a[0]===sub));
 return `<div class="chronControls"><div class="chronoTop"><small>BG · Before Guild &nbsp; / &nbsp; AG · After Guild</small><span class="folioLabel" id="distance">Stop ${num(n+1)} / ${eras.length}</span></div>
 <div class="scrub"><button data-guide="step" data-key="-1" class="circle" aria-label="Previous era" ${!n?'disabled':''}>${icon('prev')}</button><div><input id="chron" type="range" aria-label="Move through Dune history" min="0" max="${eras.length-1}" value="${n}" aria-valuetext="${eras[n][1]}: ${eras[n][2]}" style="--place:${n*100/(eras.length-1)}%"><div><span>201 BG</span><span>10,191 AG</span><span>Beyond</span></div></div><button data-guide="step" data-key="1" class="circle" aria-label="Next era" ${n===eras.length-1?'disabled':''}>${icon('next')}</button></div>
 </div><div id="moment" aria-live="polite">${stop(n)}</div>
 <div class="eraIndex">${eras.map((e,i)=>`<button data-guide="era" data-key="${i}" aria-pressed="${i===n}"><span>${num(i+1)}</span><div><small>${e[1]}</small>${e[2]}</div></button>`).join('')}</div>
 <div class="noteSources">Stops follow story order, not a linear year scale. The expanded novels fill gaps around Frank Herbert’s six. ${ext('https://dunenovels.com/chronological-order-of-dune-books/','Dune Novels · Chronology')}${ext('https://dune.fandom.com/wiki/Timeline_(Original_Dune)','Dune Wiki · Dates')}</div>`
}
function travel(i,jump=false){
 const range=$('#chron'),n=Math.max(0,Math.min(i,eras.length-1));
 range.value=n;range.style.setProperty('--place',n*100/(eras.length-1)+'%');range.setAttribute('aria-valuetext',eras[n][1]+': '+eras[n][2]);
 $('#distance').textContent=`Stop ${num(n+1)} / ${eras.length}`;
 $$('[data-guide=step]').forEach(b=>b.disabled=(+b.dataset.key<0?n===0:n===eras.length-1));
 $$('[data-guide=era]').forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
 $('#moment').innerHTML=stop(n);deep('timeline',eras[n][0]);
 if(jump){$('.chronControls').scrollIntoView({block:'start'});range.focus({preventScroll:true})}
}
// x,y define a diagram of relationships, not astronomical coordinates.
const worlds=[
 ['arrakis','Arrakis','Fremen · Contested fief',50,44,41,'Spice makes this desert the centre of imperial power. The decree changes who runs the harvest, not who knows the desert.',[
 ['Arrakeen','The Atreides choose this city beneath the Shield Wall as their seat. Rock protects the basin from the open sand.'],['Carthag','The Harkonnens administered the spice industry from this city. Leto’s choice to live elsewhere is a political signal.'],['Sietch Tabr','Stilgar’s Fremen community lives behind rock and sealed entrances. Water belongs to the tribe.'],['Deep desert','Worm territory. Harvesters draw the very creatures whose life cycle makes the spice possible.']],'arrakis'],
 ['caladan','Caladan','House Atreides',19,14,10,'Oceans and storms surround the ancestral seat of House Atreides. Here Paul can take water for granted. On Arrakis the moisture in his breath will matter.',[
 ['Castle Caladan','The family stronghold where Paul faces the Reverend Mother before leaving for Arrakis.'],['Rice lands','Pundi rice sustains an agricultural economy a galaxy away from the spice fields.']],'heir'],
 ['giedi','Giedi Prime','House Harkonnen',81,14,10,'A centre of heavy industry and the home of the Baron. Eight decades of spice profits give the House enough money to move an army.',[
 ['Harko','The Harkonnens rule from an industrial city where the Baron cultivates rivals even within his own family.'],['Arena','A public contest lets Feyd-Rautha present himself as an heir. The spectacle is also a weapon against his uncle.']],'houses'],
 ['kaitain','Kaitain','House Corrino',13,44,9,'The imperial capital. Shaddam IV rules through audiences, marriages and decrees. The order to transfer Arrakis looks like a promotion from this distance.',[
 ['Imperial court','Representatives of the Great Houses watch for signs that the Emperor is taking sides.'],['Palace','Irulan grows up here at the intersection of family loyalty and the designs of the Sisterhood.']],'heir'],
 ['salusa','Salusa Secundus','House Corrino',19,73,8,'Once the Corrino seat, now an imperial prison world. Its harsh conditions help explain the fighting power behind the splendour of Kaitain.',[
 ['Prison planet','The Emperor conceals a source of military strength in a place his rivals think of as a punishment.'],['Sardaukar training grounds','Survival and intense conditioning produce the elite soldiers who enforce the Emperor’s will.']],'corrin'],
 ['ix','Ix','House Vernius · Expanded novels',87,44,9,'A centre of precision engineering. Ixian workshops test the boundary between a sophisticated tool and a forbidden thinking machine.',[
 ['Underground works','Vast production spaces lie beneath the surface. The Great Houses rely on what those workshops can build.'],['Vernius domain','In the prequels, the interruption of Vernius rule sends heirs into exile and draws Caladan into the conflict.']],'houses'],
 ['wallach','Wallach IX','Bene Gesserit',81,73,8,'The Sisterhood’s school trains women whose influence crosses the borders of the Great Houses. Jessica carries that training to Caladan.',[
 ['Mother School','Observation, precise control of the voice and mastery of the body are taught together.']],'guild']
];
const powers=[['All worlds',0,1,2,3,4,5,6],['Atreides',1,0],['Harkonnen',2,0],['Corrino',3,4,0],['Vernius',5],['Fremen',0],['Bene Gesserit',6,1,0]];
const relations=['Choose another world to explore its territories.','From their ancestral home to the new fief.','Homeworld and former spice concession.','The imperial court, its military base and the fief it awards.','The prequels tie the Vernius family to the workshops of Ix.','Fremen territory extends far beyond the cities the Houses govern.','Follow Jessica’s training from the Mother School to the two Atreides homes.'];
function dossier(i,r=0){
 const [,t,h,,,,p,regions,when]=worlds[i];
 return `${label(h)}<h2>${t}</h2><p>${p}</p><div class="regionList">${label('Territories & landmarks')}${buttons('region',regions.map(([k],j)=>[String(j),k]),String(r))}<p>${regions[r][1]}</p></div><div class="readOn">${inline('timeline/'+when,'Timeline · '+eras.find(e=>e[0]===when)[2])}</div>`
}
let orbit;
function position(i,selected){return worlds[i===selected?0:i===0?selected:i].slice(3,6)}
function placement(i,selected){
 const [x,y,size]=position(i,selected);
 return `--x:${x}%;--y:${y}%;--size:${size};--delay:${-1.6*i}s`;
}
function pathTo(i,selected){
 const [x,y]=position(i,selected);
 return `M50,44 Q${(x+50)/2},${y<44?y:44} ${x},${y}`;
}
function atlas(sub){
 const n=Math.max(0,worlds.findIndex(w=>w[0]===sub));
 return `<div id="politics">${buttons('house',powers.map(([t],i)=>[String(i),t]),'0')}</div>
 <div class="skyGrid"><div>
  <div class="starChart" role="group" aria-label="Worlds of the Imperium">
   <div class="starField" aria-hidden="true"></div><div class="beacons" aria-hidden="true"></div>
   <svg class="routes" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">${worlds.map((w,i)=>`<path data-line="${i}" d="${pathTo(i,n)}"/>`).join('')}</svg>
   ${worlds.map(([,t],i)=>`<button data-guide="planet" data-key="${i}" style="${placement(i,n)}" aria-pressed="${i===n}" ${i===n?'aria-describedby="spinHint"':''}>${planet(i)}<b>${t}</b></button>`).join('')}
   <canvas aria-hidden="true" hidden></canvas><i class="companion" hidden></i><i class="companion small" hidden></i>
   <div class="flightDeck">
    <button class="orbitMotion" aria-label="Pause animation"><svg class="i" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z"/></svg>${icon('play')}<span>Pause</span></button>
    <span id="spinHint"><span aria-hidden="true">↔</span> Drag to spin<span class="sr"> or use left and right arrow keys on the selected world</span></span>
    <button class="orbitZoom" aria-label="Zoom in">${icon('expand')}<span>Zoom</span></button>
   </div>
  </div>
  <small id="connection">${relations[0]}</small></div><article id="dossier" data-planet="${n}" aria-live="polite">${dossier(n)}</article></div>
 <div class="noteSources">Imagined landscapes and political links, not orbital distances or borders. Based on Dune’s map and glossary, with Ixian history from the prequels. ${ext('https://atlasoficeandfireblog.wordpress.com/2020/04/23/atlas-of-the-imperium-star-maps-of-dune/','Further reading · Star maps')}</div>`
}
function chart(i,power){
 if(power==null&&i===+$('#dossier').dataset.planet)return;
 let k=power??+$('#politics [aria-pressed=true]').dataset.key;
 if(!powers[k].includes(i))k=0;
 $$('[data-guide=house]').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
 $$('[data-guide=planet]').forEach((b,j)=>{
  b.setAttribute('aria-pressed',i===j);b.classList.toggle('distant',!powers[k].includes(j));
  b.style.cssText=placement(j,i);
  if(i===j)b.setAttribute('aria-describedby','spinHint');else b.removeAttribute('aria-describedby');
 });
 $$('[data-line]').forEach((l,j)=>{
  l.setAttribute('d',pathTo(j,i));l.classList.toggle('lit',!!k&&j!==i&&powers[k].includes(j));
 });
 orbit?.show(i);
 $('#connection').textContent=relations[k];$('#dossier').dataset.planet=i;$('#dossier').innerHTML=dossier(i);deep('atlas',worlds[i][0]);
}
// The public ballot has stable numbers independent of the site's poster order.
const candidates='emperor heretics chapterhouse children atreides harkonnen corrino jihad crusade corrin hunters sandworms paul winds sisterhood mentats navigators duke lady heir princess'.split(' ');
const ballot='https://github.com/abduljaleel/dunes/issues/1';
const comments='https://api.github.com/repos/abduljaleel/dunes/issues/1/comments';
const filmAt=i=>concepts.find(c=>c.id===candidates[i]);
function tally(rows){
 const votes=new Map(),titles=candidates.map((_,i)=>filmAt(i).title.toLowerCase());
 for(const row of rows){
  if(row.user?.type!=='User'||!Number.isInteger(row.user.id)||typeof row.body!=='string')continue;
  const key=row.user.id,s=row.body.trim().split(/[\r\n]/,1)[0].trim().toLowerCase();
  if(s==='withdraw')votes.delete(key);
  else {const v=/^\d{1,2}$/.test(s)?Number(s)-1:titles.indexOf(s);if(v>=0&&v<titles.length)votes.set(key,v)}
 }
 const totals=candidates.map(()=>0);for(const v of votes.values())totals[v]++;return totals
}
let request,cache;
async function load(force=false){
 const feedback=$('#tallyStatus'),trigger=$('[data-guide=refresh]');if(!feedback)return;
 trigger.disabled=true;feedback.textContent='Checking public votes…';
 try{
  if(force||!cache||Date.now()-cache.time>60000){
   if(!request)request=(async()=>{
    const rows=[];let page=1;
    for(;;page++){
     const r=await fetch(`${comments}?per_page=100&page=${page}`,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
     if(!r.ok)throw Error('Vote data unavailable');const batch=await r.json();if(!Array.isArray(batch))throw Error('No ballot');
     rows.push(...batch);if(batch.length<100)break;
    }
    cache={time:Date.now(),totals:tally(rows)}
   })().finally(()=>{request=null});
   await request;
  }
  if(!feedback.isConnected)return;
  const totals=cache.totals,sum=totals.reduce((a,b)=>a+b,0),max=Math.max(...totals),top=totals.filter(v=>v===max).length;
  feedback.textContent=sum?`${sum} public vote${sum===1?'':'s'} · ${top===1?'Leading: '+filmAt(totals.indexOf(max)).title:top+' films tied for first'}`:'No votes yet. Make the first pick.';
  $$('.ballotCount').forEach((el,i)=>{el.textContent=totals[i]+(totals[i]===1?' vote':' votes');el.closest('button').style.setProperty('--share',(sum?100*totals[i]/sum:0)+'%')});
 }catch{
  if(feedback.isConnected){
   feedback.textContent='Totals unavailable. Voting is still open on GitHub.';
   $$('.ballotCount').forEach(el=>{el.textContent='';el.closest('button').style.removeProperty('--share')});
  }
 }finally{trigger.disabled=false}
}
function pick(i){
 const f=filmAt(i);
 return `<img src="${art(f)}" alt="${f.title} poster"><div>${label('Your selection · '+num(i+1))}<h2>${f.title}</h2><p>${f.tag}</p><div class="readOn">${inline(route(f),'See campaign')}</div></div>
 <div class="cast"><h3>Post <strong>${num(i+1)}</strong> to vote</h3><p>Sign in on GitHub and post <b>${num(i+1)}</b> alone on the first line of a public comment. Selecting a poster here doesn’t cast a vote.</p><div class="castActions"><button class="btn" data-guide="copyVote" data-key="${num(i+1)}">Copy ${num(i+1)}</button><a class="btn primary" target="_blank" rel="noopener noreferrer" href="${ballot}">Vote on GitHub ${icon('ext')}</a></div></div>`
}
function greenlight(sub){
 const n=candidates.indexOf(sub);
 return `<div class="votePanel" id="selection" tabindex="-1" ${n<0?'hidden':''}>${n<0?'':pick(n)}</div>
 <div class="boardHead"><span id="tallyStatus" role="status">Checking public votes…</span><button data-guide="refresh">Refresh results</button></div>
 <div class="ballotGrid">${candidates.map((id,i)=>{const f=filmAt(i);return `<button data-guide="choose" data-key="${i}" aria-pressed="${i===n}"><img loading="lazy" src="${art(f)}" width="300" height="450" alt=""><div><small>${num(i+1)}</small><h3>${f.title}</h3><span class="ballotCount"></span></div></button>`}).join('')}</div>
 <div class="noteSources">Fan poll only. Your username and comment are public on GitHub. Your newest valid comment replaces your earlier pick. Post “withdraw” to remove it. Counts can take a moment to update. ${ext(ballot,'Public ballot')}</div>`
}
const descriptions=[
 'Compare how Lynch, Harrison and Villeneuve filmed the same moment. Then step into a scene imagined for The Breaker, a separate original short.',
 'Which of these 21 imagined films should reach the screen? Pick a poster, then vote publicly on GitHub. One vote per GitHub account.',
 'Study a production choice, lift a colour from the palette and try a shot of your own.',
 'Travel through more than 15,000 years of history, with reading links for all 23 novels. Includes spoilers.',
 'Choose a world or trace the reach of a House at the start of Dune.'
];
const renderers=[visions,greenlight,notebook,timeline,atlas];
function page(route){
 const [key,sub]=route.split('/'),n=ids.indexOf(key);
 if(n<0)return hub();
 return `<div class="wrap folio">${topics(n)}<div class="fieldHead">${label('Dunes  /  Field guide   '+num(n+1))}<h1>${paths[n][1]}</h1><p>${descriptions[n]}</p></div><div id="study">${renderers[n](sub)}</div><div class="nextStudy">${inline('explore','All five guides')}${inline(paths[(n+1)%paths.length][0],paths[(n+1)%paths.length][1])}</div></div>`
}
function deep(id,sub){history.replaceState(null,'','#'+id+'/'+sub)}
function mount(r){
 orbit?.destroy(); orbit=null;
 if(r.split('/')[0]==='atlas' && typeof mountOrbit==='function')orbit=mountOrbit($('.starChart'),worlds,+$('#dossier').dataset.planet);
 if(r.split('/')[0]==='greenlight')load();
 if(r==='visions/breaker'){$('.echoStudy').scrollIntoView();$('.echoStudy h2').setAttribute('tabindex','-1');$('.echoStudy h2').focus({preventScroll:true})}
}
function refocus(b){$(`[data-guide="${b.dataset.guide}"][data-key="${b.dataset.key}"]`)?.focus({preventScroll:true})}
window.addEventListener('hashchange',()=>{orbit?.destroy();orbit=null});
document.addEventListener('input',e=>{if(e.target.id==='chron')travel(+e.target.value)});
document.addEventListener('click',async e=>{
 if(e.target.closest('.jumpEcho')&&location.hash==='#visions/breaker'){
  e.preventDefault();e.stopImmediatePropagation();mount('visions/breaker');return
 }
 const b=e.target.closest('button[data-guide]');if(!b)return;
 const k=b.dataset.key;
 switch(b.dataset.guide){
  case 'scene':$('#compare').innerHTML=compare(k);deep('visions',k);refocus(b);break;
  case 'echo':$('#echo').innerHTML=breaker(+k);refocus(b);break;
  case 'note':$('#study').innerHTML=notebook(k);deep('notebook',k);refocus(b);break;
  case 'aspect':$('#noteImage').classList.toggle('tall',k==='tall');$$('[data-guide=aspect]').forEach(x=>x.setAttribute('aria-pressed',x===b));break;
  case 'swatch':case 'copyVote':try{await navigator.clipboard.writeText(k);toast(b.dataset.guide==='swatch'?k+' copied':'Copied '+k+' · Post on GitHub to vote')}catch{prompt('Copy this value',k)}break;
  case 'step':travel(+$('#chron').value+(+k));break;
  case 'era':travel(+k,true);break;
  case 'planet':
   if(b.getAttribute('aria-pressed')==='true')break;
   chart(+k);
   if(matchMedia('(max-width:780px)').matches&&$('#dossier').getBoundingClientRect().top>innerHeight-135)$('.starChart').scrollIntoView({block:'start'});
   break;
  case 'house':chart(powers[+k][1],+k);break;
  case 'region':$('#dossier').innerHTML=dossier(+$('#dossier').dataset.planet,+k);refocus(b);break;
  case 'choose':{
   const panel=$('#selection');panel.hidden=false;panel.innerHTML=pick(+k);deep('greenlight',candidates[+k]);
   $$('[data-guide=choose]').forEach(c=>c.setAttribute('aria-pressed',c===b));panel.scrollIntoView({block:'start'});panel.focus({preventScroll:true});break
  }
  case 'refresh':load(true);break;
 }
});
return {home,find,page,mount,handles:r=>r==='explore'||ids.includes(r.split('/')[0]),title:r=>paths.find(p=>p[0]===r.split('/')[0])?.[1]||'Explore Dunes'};
})();
