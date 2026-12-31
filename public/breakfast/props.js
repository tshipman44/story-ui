/* Each independent piece has two faces. All text and paths are authored. */
function prop(kind,turned=false,ns="stage"){
 const ref=k=>"url(#"+ns+k+")";
 const foil=ref("foil"),linen=ref("linen"),wax=ref("wax"),brass=ref("brass");
 const defs=`<defs>
 <linearGradient id="${ns}foil" x2=".4" y2="1"><stop stop-color="#ffedbc"/><stop offset=".32" stop-color="#f4dda5"/><stop offset=".72" stop-color="#dfbc7f"/><stop offset="1" stop-color="#f7db9b"/></linearGradient>
 <linearGradient id="${ns}linen" x2=".13" y2="1"><stop stop-color="#f9eac3"/><stop offset=".6" stop-color="#f4e0b2"/><stop offset="1" stop-color="#d9b97b"/></linearGradient>
 <radialGradient id="${ns}wax" cx=".3" cy=".18" r=".83"><stop stop-color="#eb6b43"/><stop offset=".4" stop-color="#b83120"/><stop offset=".85" stop-color="#952111"/><stop offset="1" stop-color="#681408"/></radialGradient>
 <linearGradient id="${ns}brass" x1="0" x2=".91" y2=".8"><stop stop-color="#8f4c19"/><stop offset=".22" stop-color="#ffe9a2"/><stop offset=".46" stop-color="#db9e4c"/><stop offset=".7" stop-color="#713a18"/><stop offset=".9" stop-color="#e7b369"/><stop offset="1" stop-color="#613014"/></linearGradient>
 <filter id="${ns}texture"><feTurbulence type="fractalNoise" baseFrequency=".43" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs>`;
 function seal(x,y,r,fox=true){
 return `<g transform="translate(${x} ${y}) scale(${r/40})"><path fill="#6a260b" opacity=".45" d="M-36-9Q-46 14-30 27T2 41T37 24T36-12T8-36T-36-9"/>
 <path stroke="#871b0d" stroke-width="1.8" fill="${wax}" d="M-38-8Q-36-32-19-32Q-8-43 6-39Q15-33 24-34Q39-29 37-15Q44-4 39 5Q38 16 33 25Q25 37 10 35Q-2 43-14 36Q-29 38-34 24Q-44 10-38-8Z"/>
 <circle r="29" fill="none" stroke="#751805" stroke-width="4"/><circle r="27" fill="none" stroke="#df5731" stroke-width="2"/>
 ${fox?'<path d="M-20-17L-3-10 12-11 15-7 20-4 12 3 1 20-10 3-18-2Z" fill="#811a0d" stroke="#dd5930" stroke-width="1.6"/><path d="M-14-2Q-4 2 0 15Q5 0 14-2L5 3L0 18-5 3Z" fill="#c04425"/>':'<path d="M-11-5l6-4v16m-6 0h12m7-10a5 5 0 1 0 5 6q1-10-12-12" fill="none" stroke="#762519" stroke-width="2"/>'}</g>`
 }
 const grain=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" filter="${ref('texture')}" opacity=".13" style="mix-blend-mode:multiply"/>`;
 const paper=`<rect x="3" y="4" width="354" height="194" rx="5" fill="#ac773c"/><rect x="3" y="1" width="354" height="193" rx="5" fill="${linen}" stroke="#e4c088" stroke-width="2"/>`;
 function envelope(back,fox=true){return paper+(back?`<g fill="#563d26" text-anchor="middle" font-family="Lora,serif" font-style="italic"><text font-size="30" x="171" y="101">Dr Wilkins</text><text font-size="20" x="214" y="140">Styles St Mary</text><path d="M134 147l156-2" stroke="#6a462d"/></g>`:`
 <path d="M4 6L179 133 356 6V187L4 188Z" fill="#dbb574"/>
 <path d="M5 5L132 96 6 191M354 5L228 96 354 192" fill="${linen}" stroke="#aa8045" stroke-width="2"/>
 <path d="M5 192L171 74Q180 68 189 74L355 192Z" stroke="#c19357" stroke-width="2" fill="${foil}"/>
 <path d="M5 7L175 134Q180 139 190 132L355 7" fill="#825222" opacity=".35"/>
 <path d="M4 3L170 123Q180 130 190 123L356 3Z" stroke="#f4deb1" stroke-width="2" fill="${linen}"/>${seal(180,114,39,fox)}`)+grain(11,12,331,172)}
 let p;
 switch(kind){
 case 'envelope':p=envelope(turned);break;
 case 'note':case 'summons':
  let first=kind==='summons';
  p=turned?envelope(false,!first):paper+`<g fill="#543820" font-family="Lora,serif" font-style="italic"><text font-size="19" x="23" y="45">${first?'Doctor,':'My dear Doctor,'}</text><text font-size="21" x="42" y="83">${first?'Come to-night. The green':'Pray do not come this'}</text><text font-size="21" x="42" y="112">${first?'door will be open.':'evening.'}</text><text font-size="20" x="130" y="163">${first?'E. Inglethorp':'Emily Inglethorp'}</text></g>`+grain(14,13,326,162);break;
 case 'blotter':p=`<rect width="360" height="200" rx="13" fill="#653d25"/><rect width="348" height="188" x="6" y="6" rx="9" fill="#304736" stroke="#bd9250" stroke-dasharray="4 3"/><rect x="25" y="22" width="310" height="156" rx="4" fill="#d9b19d"/><g fill="#3d3144" opacity=".75" transform="${turned?'':'translate(360,0) scale(-1,1)'}"><text x="44" y="101" font-size="31" font-style="italic" font-family="Lora">Come to-night.</text><text x="217" y="142" font-size="25" font-style="italic" font-family="Lora">E. In…</text><ellipse cx="69" cy="71" rx="14" ry="9"/><circle cx="81" cy="41" r="4"/><circle cx="52" cy="49" r="6"/></g>`+grain(45,31,269,132);break;
 case 'ring':p=`<ellipse cx="180" cy="110" rx="79" ry="73" stroke="#754121" stroke-width="22" fill="none"/><ellipse cx="180" cy="107" rx="79" ry="73" stroke="${brass}" stroke-width="17" fill="none"/><g transform="rotate(${turned?0:-25} 180 90)"><rect x="110" y="4" rx="34" width="140" height="134" fill="${brass}" stroke="#7b4518" stroke-width="3"/>${seal(180,70,58)}</g>`;break;
 case 'latch':p=`<rect x="18" y="30" width="324" height="138" rx="20" fill="#234334" stroke="#bc925e" stroke-width="4"/><rect x="33" y="49" width="292" height="102" rx="10" fill="${brass}"/><rect x="45" y="60" width="270" height="80" rx="7" fill="#45220d"/><path d="M95 55v90M252 55v90" stroke="#d8ae62" stroke-width="57"/><g transform="translate(${turned?-67:0} 0)"><rect x="116" y="81" width="197" height="38" rx="10" fill="${brass}"/><circle cx="199" cy="92" r="30" stroke="#774621" stroke-width="4" fill="${brass}"/></g>`;break;
 case 'coin':p=`<circle cx="180" cy="100" r="97" fill="#602806"/><circle cx="180" cy="96" r="93" fill="${brass}" stroke="#9c5924" stroke-width="4"/><circle cx="180" cy="96" r="81" fill="#bd773d" stroke="#ffe1a4" stroke-dasharray="3 3" stroke-width="3"/><g text-anchor="middle" fill="#673210" font-family="Display" font-weight="bold"><text x="180" y="63" font-size="17">ONE PENNY</text><text x="180" y="117" font-size="48">${turned?'1912':'1 d'}</text></g><path d="M198 108q20-25 29 3t-24 12l-7-10" fill="${wax}"/>`;break;
 case 'pair':p=`<g transform="translate(20 26)rotate(-12)scale(.64)">${envelope(false,!turned)}</g><g transform="translate(111 38)rotate(10)scale(.65)">${envelope(false,turned)}</g>`;break;
 default:return '';
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" aria-hidden="true">${defs}${p}</svg>`
}


const scenery={
 landscape:['The picture','A little landscape hung over the mantelpiece. It was decidedly crooked.','Put it straight','“Thank you, sir,” said Dorcas, very civilly. As I turned away I heard her put it back.'],
 desk:['The drawer','An excellent little desk. The key was in the lock.','Try the drawer','It slid out without the least difficulty. The lock, I found, was attached to the drawer and to nothing else.'],
 mirror:['The looking-glass','I saw the desk reflected in the little glass. I could see the doorway too.','Stand at the desk','Anyone writing here would have ample warning of another person coming in. I had none of Mary, who was standing beside me.'],
 teapot:['The teapot','There were two pots. I took the smaller to contain hot water.','Lift the lid','Tea, and exceedingly strong tea at that. “Mrs Inglethorp likes to be asked how she takes it,” said Dorcas. “She always takes it the same.”'],
 lamps:['The wall lights','The lamps on the landing had all been lit. I looked for a switch.','Follow the lights','At the far end I found the switch. In getting back in the dark I discovered exactly which of the boards creaked.'],
 clock:['The mantel clock','The library clock was very handsome. I set my watch by it.','Listen to the clock','After a minute’s attention I put my watch back to its original time.'],
 shelves:['The books','A volume of the Encyclopaedia Britannica projected a little beyond its fellows.','Pull it out','I had hoped for a secret spring. I obtained, instead, a perfectly straightforward account of the manufacture of jam.']
};
const lensScenes=[
 [['envelope',34,74,'prop'],['teapot',87,76]],
 [['note',24,53,'prop'],['mirror',13,19]],
 [['blotter',20,57,'prop'],['desk',25,29]],
 [['ring',34,73,'prop'],['landscape',17,32]],
 [['latch',82,56,'prop'],['lamps',21,23]],
 [['summons',24,71,'prop'],['clock',50,34]],
 [['coin',72,68,'prop'],['shelves',21,33]],
 [['pair',35,71,'prop'],['teapot',87,76]]
];
