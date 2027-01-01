// Chapter I–III. Positions stay in the coordinate system of the 762 x 508 still.
// People are keyed to the register in I and III and named directly in II.
const openingCast = {
 '00': [[0,42,28,29]],
 '01': [[1,40,27,30]],
 '02': [[2,37,30,28]],
 '03': [[3,25,29,32],[4,78,30,27]],
 '04': [[5,79,28,27],[1,40,28,28]],
 '05': [[6,28,28,33],[5,84,41,17]],
 '06': [[1,69,25,33]],
 '07': [[0,83,30,26],[8,19,33,27],[7,46,31,21]],
 '08': [['Dorcas',33,26,28]],
 '09': [['Dorcas',57,28,29]],
 '10': [['Mary Cavendish',79,30,29]],
 '11': [['Emily Inglethorp',65,30,32]],
 '12': [['John Cavendish',51,27,28]],
 '13': [['Dr Wilkins',64,27,28]],
 '14': [['Dorcas',63,28,29]],
 '15': [['Mary Cavendish',35,30,29]],
 '16': [[0,75,28,30]],
 '17': [[6,42,27,30]],
 '18': [[6,38,28,30]],
 '19': [[6,67,30,33]],
 '20': [[0,78,28,27],[3,25,28,32]],
 '21': [[0,72,28,30]],
 '22': [[9,51,40,32]]
};
function openingPicture(s){
 if(s.expelled)return 'opening/23';
 if(s.at===8&&!cup)return arrival?'opening/23':s.alive?'opening/20':'breakfast/7';
 if(cup&&(s.at===2||s.at===3))return 'broken-cup/floor';
 const frame=arrival?s.at:breakfast?s.at+8:[s.alive?20:16,17,null,null,18,19,19,21,22][s.at];
 return 'opening/'+String(frame).padStart(2,'0');
}

// These introductions are free looks, just like a portrait in the register.
// They never choose a line of dialogue or award an unexamined clue.
const postPortraits=[
 ['Parlourmaid at Styles','Dorcas had known me as a boy. If I stayed another week I should find out whether she had forgiven me.'],
 ['Parlourmaid at Styles','I had seen Dorcas deal with a chimney on fire. She had been considerably less put out on that occasion.'],
 ['John’s wife','“Do you often write letters here?” I asked. “Only when I particularly wish to be interrupted.”'],
 ['Our hostess','Mrs Inglethorp occupied the smallest sitting room at Styles. Everything of importance in the house passed through it.'],
 ['Emily’s elder stepson','John had a way of putting his hands in his pockets whenever he had a piece of news to break to one. This evening he seemed at a loss where to put them.'],
 ['The family doctor','“I suppose you know Mrs Inglethorp pretty well?” I ventured. “I know,” said Wilkins, “exactly what she thinks of my profession.”'],
 ['Parlourmaid at Styles','For the first time since my arrival Dorcas had forgotten to ask me for a receipt.'],
 ['John’s wife','Mary drew up a chair for me. She herself remained standing. I had an uncomfortable recollection of examinations at school.']
];
const postActions=['Inspect the envelope','Read the note','Look at the blotter','Examine the ring','Try the green door','Read the invitation','Examine the penny','Compare the letters'];
function visitPost(name){
 const [role,line]=postPortraits[state.at],key=rooms[state.at][4];
 pop(name,'<div class="cap">'+role+'</div><div class="prose">'+paras(line)+'</div><button class="primary" id="closer">'+postActions[state.at]+' →</button><button class="plain" id="back">Back to the scene</button>');
 $('closer').onclick=()=>inspectLens(key);
 $('back').onclick=hide;
}
function openingPlayers(board,frame){
 const cast=openingCast[frame]||[];
 blinkPlayers(board,frame);
 for(const [person,x,y,width] of [...cast].sort((a,b)=>a[1]-b[1])){
  const name=breakfast?person:faces[person][0];
  const button=document.createElement('button');
  button.className='player';
  button.setAttribute('aria-label','Meet '+name);
  button.onclick=()=>breakfast?visitPost(name):meet(person,false);
  const face=document.createElement('span');
  face.className='faceTarget';
  face.style.cssText='left:'+x+'%;top:'+y+'%;width:'+width+'%';
  const title=document.createElement('span');
  title.className='signature';
  title.textContent=name;
  button.append(face,title);
  board.append(button);
 }
}

// Each pair is registered to the original beads, separately for each performer.
// Blink on twos, with different rests for people sharing a shot.
const eyelids = {
 '00': [[317,128,22,353,124,21]],
 '01': [[301,124,20,330,116,18]],
 '02': [[298,138,21,332,147,18]],
 '03': [[187,137,19,219,130,18],[581,88,19,615,94,19]],
 '04': [[294,145,20,324,135,18],[578,132,17,610,136,18]],
 '05': [[202,120,22,238,109,20]],
 '06': [[523,121,21,559,114,18]],
 '07': [[132,176,19,164,165,17],[352,154,14,378,153,13],[618,145,18,652,152,19]],
 '08': [[266,125,19,295,117,18]],
 '09': [[434,150,20,467,146,19]],
 '10': [[614,138,24,658,153,23]],
 '11': [[479,137,21,514,120,21]],
 '12': [[386,116,21,420,110,20]],
 '13': [[463,119,19,496,110,20]],
 '14': [[472,157,21,506,146,20]],
 '15': [[277,143,21,310,154,19]],
 '16': [[563,126,21,595,117,21]],
 '17': [[300,125,21,335,117,20]],
 '18': [[276,140,22,313,129,21]],
 '19': [[487,164,24,528,156,23]],
 '20': [[179,128,22,217,121,22],[567,127,21,600,130,21]],
 '21': [[542,115,22,577,108,22]],
 '22': [[382,167,21,417,159,19]]
};
function blinkPlayers(board,frame){
 for(const [i,[x,y,r,u,v,t]] of (eyelids[frame]||[]).entries()){
  const angle=Math.atan2(v-y,u-x);
  for(const [cx,cy,radius] of [[x,y,r],[u,v,t]]){
   const lid=document.createElement('span');
   lid.className='blink';
   lid.setAttribute('aria-hidden','true');
   lid.style.cssText='left:'+cx/762*100+'%;top:'+cy/508*100+'%;width:'+radius*200/762+
    '%;rotate:'+angle+'rad;animation-duration:'+(5.4+i*1.52+(Number(frame)%4)*0.41)+'s;animation-delay:'+i*.8+'s';
   board.append(lid);
  }
 }
}

// Only fetch one scene ahead. Breakfast's outcome is undecided on the last turn.
function warmOpening(s){
 const connection=navigator.connection;
 if(s.expelled||s.at===8||(breakfast&&s.at===7)||connection?.saveData||connection?.effectiveType?.includes('2g'))return;
 const next=openingPicture({...s,at:s.at+1});
 if(next===openingPicture(s))return;
 const href='/'+next+'.webp';
 if(document.head.querySelector('link[href="'+href+'"]'))return;
 const link=document.createElement('link');
 link.rel='prefetch';link.as='image';link.fetchPriority='low';link.href=href;
 document.head.append(link);
}

// A decision is counted once. Keep its speaker, inspections and notebook open
// until the reader actually leaves. The pending choice travels with the save.
function openingTurn(s,input){
 if(s.at>=8)return false;
 const from=s.at,examined=s.examined;
 if(s.reply){
  const normal=line=>line.trim().toLowerCase().replace(/[.!]+$/,'').replace(/’/g,"'");
  const q=typeof input==='string'?normal(input):'';
  if(input===0||q===normal(departures[from])||
    /^(?:i )?(?:1|a|option 1|continue|next|go on|carry on|go ahead|move on|move along|proceed|leave|wrap up|go ahead with it|skip|let's go)$/.test(q)){
   s.trail.push(s.reply.choice);
   s.at++;
   s.entered=s.at;
   // A last typed intervention before going upstairs still counts.
   if(breakfast&&s.at===8)s.alive=prevented(s);
   delete s.reply;
   s.aside=null;s.asides=0;
   if(breakfast)s.examined=false;
   return false;
  }
  if(!q)return false;
  // A follow-up can be a question even if it resembles a previous choice.
  const repeated=intent(s,input).choice!==undefined;
  const improvise=takeTurn(s,input);
  return improvise||(repeated&&!s.expelled&&!s.aside?.topic);
 }
 const improvise=takeTurn(s,input);
 if(s.expelled||s.at!==from+1||!departures[from])return improvise;

 const turn=s.history.find(o=>o.main&&o.at===from);
 const text=parting(s);
 s.history.push({at:from,dialogue:true,action:turn.action,text});
 s.reply={choice:s.trail.pop(),text,action:turn.action};
 turn.action='';
 s.at=from;
 if(breakfast)s.examined=examined;
 return false;
}

// On a pre-update save the player has already arrived. File the preceding
// reply with its question without sending the player back to a previous room.
function restoreOpening(s){
 if(s.reply||s.expelled||!s.at||s.entered===s.at||!departures[s.at-1])return;
 const turn=s.history.find(o=>o.main&&o.at===s.at-1);
 if(!turn||!turn.action)return;
 s.history.push({at:turn.at,dialogue:true,action:turn.action,text:parting(s)});
 turn.action='';
 s.entered=s.at;
}
