/* Кубосчёт: original procedural ambience. No recorded material or network requests. */
(function (scope) {
  'use strict';
  const RATE = 16000, SECONDS = 84, TAU = 2 * Math.PI;
  const DEFAULT_GAIN = .39, DUCK = .23, FADE_IN = .55, FADE_OUT = .19;
  // Widely spaced voicings and intentionally irregular starts; pitches are from this score only.
  const harmony = [
    [38,57,61,64], [34,57,62,65], [43,54,59,64], [45,57,62,67],
    [47,54,57,61], [40,55,59,66], [43,57,62,66], [42,54,57,64],
    [38,57,62,66], [35,54,59,64], [43,55,62,67], [45,55,59,64]
  ];
  // Seconds within the bed; individual notes land independently of the chord changes.
  const piano = [
    [1.25,69,.74],[3.92,73,.61],[6.05,64,.43],[8.46,65,.66],[12.35,62,.54],
    [15.10,71,.63],[17.77,66,.66],[20.86,64,.53],[23.11,69,.64],[26.30,74,.47],
    [29.89,66,.71],[33.51,61,.64],[36.02,67,.47],[39.88,71,.61],[43.50,74,.60],
    [46.98,69,.50],[50.24,66,.66],[52.20,73,.47],[55.03,64,.39],[57.21,69,.60],
    [59.43,74,.57],[63.18,71,.59],[66.79,66,.55],[70.32,67,.67],[73.69,74,.45],
    [77.26,64,.59],[80.83,71,.60],[82.96,64,.36]
  ];
  const bells = [[5.07,81,.40],[18.80,78,.50],[31.42,76,.36],[47.68,81,.49],[61.80,78,.43],[74.95,76,.39]];
  const frequency = midi => 440 * 2 ** ((midi - 69) / 12);
  const smooth = x => x * x * (3 - 2 * x);
  function renderScore() {
    const len = RATE * SECONDS, left = new Float32Array(len), right = new Float32Array(len);
    function voice({at, midi, level, pan, kind, seed}) {
      const modes = kind === 'bed' ? [10.1,1.56,2.1,[1,2.001,3.004],[1,.10,.045],0]
        : kind === 'felt' ? [6.8,.042,.86,[1,2.003,3.010,4.039],[1,.25,.085,.025],.64]
          : [6.2,.09,1.12,[1,2.010,2.998],[1,.23,.076],.40];
      const [duration,attack,release,ratios,partials,echo]=modes, count=Math.round(duration*RATE);
      const tone=frequency(midi), stride=TAU*tone/RATE;
      const oscillator=ratios.map((ratio,n)=>{
        const angle=(kind==='bed'?.45:.06)*(seed+n*.71), advance=stride*ratio;
        return {s:Math.sin(angle),c:Math.cos(angle),ss:Math.sin(advance),cc:Math.cos(advance),a:partials[n],decay:kind==='bed'?1:Math.exp(-(n*.50+(kind==='felt'?.52:.43))/RATE)};
      });
      const gainL=Math.sqrt((1-pan)*.5)*level,gainR=Math.sqrt((1+pan)*.5)*level;
      const lagL=Math.round((.19+seed%3*.037)*RATE),lagR=Math.round((.31+seed%4*.031)*RATE);
      const phase=Math.round(at*RATE);
      for(let j=0;j<count;j++){
        const t=j/RATE;
        let env=t<attack?smooth(t/attack):1;
        if(t>duration-release)env*=smooth((duration-t)/release);
        if(kind==='bed')env*=.78+.22*smooth(Math.min(1,t/3));
        let x=0;
        for(const o of oscillator){
          x+=o.s*o.a;
          const s=o.s*o.cc+o.c*o.ss;
          o.c=o.c*o.cc-o.s*o.ss;o.s=s;o.a*=o.decay;
        }
        x*=env;
        const ix=(phase+j)%len;
        left[ix]+=x*gainL;right[ix]+=x*gainR;
        // Two low single reflections, also written circularly so reverb tails cross the boundary.
        if(echo){left[(ix+lagL)%len]+=x*gainR*echo*.19;right[(ix+lagR)%len]+=x*gainL*echo*.16;}
      }
    }
    for(const [i,notes] of harmony.entries()){
      const at=(i*7+SECONDS-.75)%SECONDS;
      notes.forEach((midi,k)=>voice({at:at+k*.37,midi,level:[.032,.020,.018,.012][k],pan:[-.08,-.42,.39,.14][(k+i)%4],kind:'bed',seed:i*3+k}));
    }
    piano.forEach(([at,midi,level],i)=>voice({at,midi,level:level*.19,pan:[-.26,.12,-.07,.26][i%4],kind:'felt',seed:i}));
    bells.forEach(([at,midi,level],i)=>voice({at,midi,level:level*.075,pan:[.33,-.28,.07][i%3],kind:'bell',seed:i}));
    let peak=0;
    for(let i=0;i<len;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
    const gain=peak>.245?.245/peak:1;
    if(gain<1)for(let i=0;i<len;i++){left[i]*=gain;right[i]*=gain;}
    return {sampleRate:RATE,duration:SECONDS,left,right};
  }
  function create(options={}) {
    const doc=scope.document;
    let context=null, buffer=null, active=null, requested=false, ducked=false, released=false, activated=false;
    let offset=0, epoch=0, suspendTimer=null;
    const tails=new Set();
    const target=()=>DEFAULT_GAIN*(ducked?DUCK:1);
    const hidden=()=>doc?.visibilityState==='hidden';
    const isPlaying=()=>!!active&&!hidden()&&context?.state==='running';
    const now=()=>context?.currentTime??0;
    let lastPlaying=false;
    function report(){
      const current=isPlaying();if(current===lastPlaying)return;lastPlaying=current;
      if(typeof options?.onStateChange==='function')try{options.onStateChange(current);}catch{}
    }
    function gainAt(param,t){
      if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(t);
      else{const v=param.value;param.cancelScheduledValues(t);param.setValueAtTime(v,t);}
    }
    function dispose(node){
      tails.delete(node);try{node.source.disconnect();node.gain.disconnect();}catch{}
    }
    function halt(gently=true){
      const node=active;if(!node)return;active=null;report();
      const t=now();offset=(node.offset+Math.max(0,t-node.started))%SECONDS;
      if(gently&&context?.state==='running'){
        gainAt(node.gain.gain,t);node.gain.gain.linearRampToValueAtTime(0,t+FADE_OUT);
        tails.add(node);
        if(tails.size>2){const oldest=tails.values().next().value;try{oldest.source.stop(t);}catch{}dispose(oldest);}
        try{node.source.stop(t+FADE_OUT+.015);}catch{dispose(node);}
      }else{try{node.source.stop(t);}catch{}dispose(node);}
    }
    function start(){
      if(active)return true;
      if(!buffer){
        const score=renderScore();buffer=context.createBuffer(2,score.left.length,score.sampleRate);
        buffer.getChannelData(0).set(score.left);buffer.getChannelData(1).set(score.right);
      }
      const t=now(), source=context.createBufferSource(), gain=context.createGain();
      source.buffer=buffer;source.loop=true;source.loopStart=0;source.loopEnd=SECONDS;
      gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(target(),t+FADE_IN);
      source.connect(gain);gain.connect(context.destination);
      const node={source,gain,started:t,offset};source.onended=()=>dispose(node);
      try{source.start(t,offset);}catch(e){dispose(node);throw e;}
      active=node;report();return true;
    }
    function begin(fromGesture){
      const ticket=++epoch;
      let res;
      try{
        // No await or timeout before these calls; iOS needs them on the activating click.
        if(!context){const Constructor=scope.AudioContext??scope.webkitAudioContext;if(!Constructor)throw Error('audio-unavailable');context=new Constructor();context.addEventListener?.('statechange',report);}
        res=context.resume();
      }catch{if(fromGesture&&ticket===epoch)requested=false;return Promise.resolve(false);}
      return Promise.resolve(res).then(()=>{
        if(context.state!=='running')return false;
        activated=true;if(released||!requested)return false;
        if(ticket!==epoch)return !hidden()&&!active?start():false;
        return hidden()?true:start();
      }).catch(()=>false).then(ok=>{if(!ok&&fromGesture&&ticket===epoch)requested=false;return ok;});
    }
    function play(){if(released)return Promise.resolve(false);requested=true;return begin(true);}
    function pause(){requested=false;++epoch;halt();}
    function setDucked(value){
      const next=!!value;if(next===ducked)return;ducked=next;
      if(!active)return;const t=now(),param=active.gain.gain;
      gainAt(param,t);param.setTargetAtTime(target(),t,ducked?.065:.18);
    }
    function changeVisibility(){
      if(released)return;
      if(hidden()){
        ++epoch;halt();
        // Stop the audio clock as well once the already scheduled fade has completed.
        if(suspendTimer!==null)scope.clearTimeout(suspendTimer);
        if(context)suspendTimer=scope.setTimeout(()=>{
          suspendTimer=null;
          if(hidden()&&!active&&!released&&context?.state==='running')Promise.resolve(context.suspend()).catch(()=>{});
        },(FADE_OUT+.10)*1000);
      }else{
        if(suspendTimer!==null){scope.clearTimeout(suspendTimer);suspendTimer=null;}
        if(requested&&activated)begin(false);
      }
    }
    function destroy(){
      if(released)return;released=true;requested=false;++epoch;
      doc?.removeEventListener('visibilitychange',changeVisibility);
      if(suspendTimer!==null)scope.clearTimeout(suspendTimer);
      halt(false);for(const node of tails){try{node.source.stop();}catch{}dispose(node);}
      context?.removeEventListener?.('statechange',report);
      if(context&&context.state!=='closed')try{Promise.resolve(context.close()).catch(()=>{});}catch{}
      buffer=null;
    }
    doc?.addEventListener('visibilitychange',changeVisibility);
    return Object.freeze({play,resume:play,pause,setDucked,isEnabled:()=>requested,isPlaying,destroy});
  }
  const api=Object.freeze({create});
  if(typeof module==='object'&&module.exports)module.exports={...api,renderScore};else scope.KuboAmbient=api;
})(typeof window==='object'?window:globalThis);
