// Frases de los corazones
const frases = [
  "Recuerdo la risa y el beso bajo la lluvia.",
  "Tu mano buscando la mía.",
  "Las llamadas de noches largas.",
  "Las salidas que éramos felices.",
  "Perdón por las veces te fallé.",
  "Tus mensajes a diario.",
  "Tus antojos de dulce y salado.",
  "Gracias por los pequeños gestos.",
  "A veces te miraba y no entendía cómo eras tan hermosa.",
  "Te deseo lo mejor, de verdad."
];

const sky = document.getElementById('sky');
const score = document.getElementById('score');
const collectedText = document.getElementById('collectedText');
const releasedText = document.getElementById('releasedText');
const letterPreview = document.getElementById('letterPreview');

let collected = 0;
let released = 0;

function updateScores(){
  score.textContent = `Recuerdos guardados: ${collected}`;
  collectedText.textContent = `Recuerdos recogidos: ${collected}`;
  releasedText.textContent = `Recuerdos soltados: ${released}`;
}

// Crear corazón
function createHeart(x=null,y=null){
  const h = document.createElement('div');
  h.className = 'heart';
  const frase = frases[Math.floor(Math.random()*frases.length)];
  h.dataset.frase = frase;

  h.innerHTML = `
    <svg viewBox="0 0 24 22" width="100%" height="100%">
      <path d="M12 21s-6.716-4.35-9.3-7.04C-1.14 10.9 2.8 6 7 7.9 8.9 9 12 11 12 11s3.1-2 5-3.1C21.2 6 25.14 10.9 21.3 13.96 18.716 16.65 12 21 12 21z"
      fill="rgba(255,20,80,0.95)"/>
    </svg>`;

  const w = 32 + Math.random()*26;
  h.style.width = w + 'px';
  h.style.height = (w*0.88) + 'px';

  const rect = sky.getBoundingClientRect();
  h.style.left = (x ?? Math.random()*(rect.width - w)) + 'px';
  h.style.top = (y ?? Math.random()*(rect.height - w)) + 'px';

  h.addEventListener('click', (e)=>{
    e.stopPropagation();
    collectHeart(h);
  });

  sky.appendChild(h);

  const duration = 9000 + Math.random()*9000;
  h.animate([
    { transform: `translateY(0)`, opacity:1 },
    { transform: `translateY(-${120 + Math.random()*260}px)`, opacity:0.02 }
  ],{duration, easing:'linear'}).onfinish = ()=>h.remove();

  return h;
}

function collectHeart(h){
  const p = document.createElement('p');
  p.textContent = h.dataset.frase;
  p.style.marginBottom = '8px';
  letterPreview.prepend(p);

  collected++;
  updateScores();

  h.style.transition = 'transform 350ms ease, opacity 350ms';
  h.style.transform += ' scale(1.35)';
  h.style.opacity = '0';
  setTimeout(()=>h.remove(), 360);
}

function spawnMany(n=6){
  for(let i=0;i<n;i++) createHeart();
}

function releaseAll(){
  const hearts = Array.from(sky.querySelectorAll('.heart'));
  const messages = Array.from(letterPreview.querySelectorAll('p'));

  // Si no hay frases recogidas → liberar solo corazones del cielo
  if(messages.length === 0){
    hearts.forEach((h,i)=>{
      h.style.pointerEvents = 'none';
      h.animate([
        { opacity:1 },
        { transform: `translateY(-900px) scale(0.4)`, opacity:0 }
      ],{duration:1200 + i*80}).onfinish = ()=>h.remove();
    });

    released += hearts.length;
    updateScores();
    return;
  }

  // Si hay frases recogidas → liberar mensajes
  messages.forEach((p,i)=>{
    const text = p.textContent;
    const paper = document.createElement('div');

    paper.style.position='absolute';
    paper.style.left = (Math.random()*60+20)+'%';
    paper.style.bottom = '40px';
    paper.style.padding = '8px 12px';
    paper.style.borderRadius = '8px';
    paper.style.background = 'rgba(255,255,255,0.96)';
    paper.style.color = '#4a001f';
    paper.style.boxShadow = '0 10px 30px rgba(0,0,0,0.25)';
    paper.style.fontWeight='600';
    paper.textContent = text;

    document.body.appendChild(paper);

    setTimeout(()=>{
      paper.animate([
        { opacity:1 },
        { transform:'translateY(-900px) rotate(-12deg)', opacity:0 }
      ],{duration:1600 + i*80}).onfinish = ()=>paper.remove();
    }, 60*i);
  });

  released += collected;
  collected = 0;
  letterPreview.innerHTML='';
  updateScores();
}

// Música
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "⏸️ Pausar música";
  } else {
    music.pause();
    musicBtn.textContent = "🎵 Música";
  }
});

// Eventos
document.getElementById('spawnBtn').addEventListener('click', ()=>spawnMany(7));
document.getElementById('releaseBtn').addEventListener('click', ()=>releaseAll());

// Modal carta
const modal = document.getElementById('modal');
document.getElementById('openLetter').addEventListener('click', ()=>modal.classList.add('show'));
document.getElementById('closeModal').addEventListener('click', ()=>modal.classList.remove('show'));
modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.classList.remove('show'); });

// Crear corazón con doble click
sky.addEventListener('dblclick',(e)=>{
  const rect = sky.getBoundingClientRect();
  createHeart(e.clientX-rect.left-20, e.clientY-rect.top-10);
});

// Inicial
spawnMany(8);
updateScores();
