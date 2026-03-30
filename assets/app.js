(function(){
  const y = document.querySelector('[data-year]');
  if(y) y.textContent = new Date().getFullYear();
  const d = document.querySelector('[data-generated]');
  if(d) d.textContent = new Date().toLocaleString(undefined,{year:'numeric',month:'short',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  const speech = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let voices = [];
  let activeBtn = null;
  let speakToken = 0;

  function loadVoices(){
    if(!speech) return;
    voices = speech.getVoices() || [];
  }

  function getPreferredVoice(){
    if(!voices.length) loadVoices();
    if(!voices.length) return null;
    const english = voices.filter(v => /en/i.test(v.lang));
    const preferredMatchers = [
      /Aria/i,
      /Jenny/i,
      /Guy/i,
      /Google US English/i,
      /Samantha/i,
      /Daniel/i,
      /Zira/i
    ];
    for(const matcher of preferredMatchers){
      const match = english.find(v => matcher.test(v.name));
      if(match) return match;
    }
    return english.find(v => /en-US/i.test(v.lang) && v.localService) || english[0] || voices[0];
  }

  function cleanText(text){
    return (text || '')
      .replace(/\s+/g, ' ')
      .replace(/\s([,.;!?])/g, '$1')
      .trim();
  }

  function chunkText(text, maxLen){
    const cleaned = cleanText(text);
    if(!cleaned) return [];
    const sentences = cleaned.match(/[^.!?]+[.!?]?/g) || [cleaned];
    const chunks = [];
    let current = '';

    function pushCurrent(){
      if(current.trim()) chunks.push(current.trim());
      current = '';
    }

    sentences.forEach(sentence => {
      const part = sentence.trim();
      if(!part) return;
      if(((current ? current + ' ' : '') + part).length <= maxLen){
        current = current ? current + ' ' + part : part;
        return;
      }
      pushCurrent();
      if(part.length <= maxLen){
        current = part;
        return;
      }
      const words = part.split(' ');
      words.forEach(word => {
        if(((current ? current + ' ' : '') + word).length <= maxLen){
          current = current ? current + ' ' + word : word;
        }else{
          pushCurrent();
          current = word;
        }
      });
    });

    pushCurrent();
    return chunks;
  }

  function resetSpeakButton(btn){
    if(!btn) return;
    btn.textContent = btn.dataset.originalLabel || btn.textContent;
    btn.classList.remove('is-speaking');
  }

  function stopSpeaking(){
    speakToken += 1;
    if(speech) speech.cancel();
    if(activeBtn){
      resetSpeakButton(activeBtn);
      activeBtn = null;
    }
  }

  function speakChunks(btn, chunks, tone){
    if(!speech || !chunks.length) return;
    if(!btn.dataset.originalLabel) btn.dataset.originalLabel = btn.textContent;
    stopSpeaking();

    const token = ++speakToken;
    activeBtn = btn;
    btn.textContent = 'Stop audio';
    btn.classList.add('is-speaking');

    let index = 0;
    const voice = getPreferredVoice();
    const settings = tone === 'commentary'
      ? { rate: 0.95, pitch: 1.02 }
      : { rate: 1.0, pitch: 1.0 };

    const playNext = ()=>{
      if(token !== speakToken) return;
      if(index >= chunks.length){
        resetSpeakButton(btn);
        if(activeBtn === btn) activeBtn = null;
        return;
      }
      const utter = new SpeechSynthesisUtterance(chunks[index]);
      utter.rate = settings.rate;
      utter.pitch = settings.pitch;
      utter.volume = 1;
      if(voice){
        utter.voice = voice;
        utter.lang = voice.lang;
      }else{
        utter.lang = 'en-US';
      }
      utter.onend = ()=>{
        index += 1;
        playNext();
      };
      utter.onerror = ()=>{
        resetSpeakButton(btn);
        if(activeBtn === btn) activeBtn = null;
      };
      speech.speak(utter);
    };

    playNext();
  }

  loadVoices();
  if(speech){
    if(typeof speech.addEventListener === 'function'){
      speech.addEventListener('voiceschanged', loadVoices);
    }else{
      speech.onvoiceschanged = loadVoices;
    }
    window.addEventListener('beforeunload', stopSpeaking);
  }

  document.querySelectorAll('[data-copy]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const target = document.querySelector(btn.getAttribute('data-copy'));
      if(!target) return;
      try{
        await navigator.clipboard.writeText(target.innerText || target.textContent || '');
        const old = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(()=>btn.textContent = old, 1400);
      }catch(e){ alert('Copy failed in this browser.'); }
    });
  });

  document.querySelectorAll('[data-speak]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = document.querySelector(btn.getAttribute('data-speak'));
      if(!target) return;
      if(!speech){ alert('Speech synthesis not available in this browser.'); return; }
      if(activeBtn === btn){
        stopSpeaking();
        return;
      }
      const tone = btn.dataset.speakStyle || 'brief';
      const maxLen = tone === 'commentary' ? 220 : 300;
      const chunks = chunkText(target.innerText || target.textContent || '', maxLen);
      if(!chunks.length) return;
      speakChunks(btn, chunks, tone);
    });
  });

  const searchInput = document.querySelector('#routeSearch');
  if(searchInput){
    const rows = Array.from(document.querySelectorAll('[data-route-row]'));
    searchInput.addEventListener('input', ()=>{
      const q = searchInput.value.toLowerCase().trim();
      rows.forEach(r=>{
        r.classList.toggle('hidden', q && !r.innerText.toLowerCase().includes(q));
      });
    });
  }
})();
