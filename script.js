
const app = document.getElementById("app");
let guestName = "";
let step = 0;
const factions = [
  {key:"nobleza",title:"Nobleza",name:"Los Altos Linajes de Zaratán",img:"nobleza.png",motto:"La sangre manda. El resto obedece."},
  {key:"guerreros",title:"Guerreros",name:"La Hueste de Zaratán",img:"guerreros.png",motto:"Donde no alcance la razón, llegará el acero."},
  {key:"gremios",title:"Gremios",name:"El Consorcio de Zaratán",img:"gremios.png",motto:"Nada se pierde si puede venderse."},
  {key:"vulgo",title:"Vulgo",name:"Los Mundanos de Zaratán",img:"vulgo.png",motto:"De la tierra vivimos. Y vosotros también."},
];

function shell(content, showBack=false){
  app.innerHTML = `${showBack?`<button class="back" onclick="render(${Math.max(0,step-1)})">← Volver</button>`:""}${content}`;
}
function render(n){
  step=n;
  if(n===0){
    shell(`
      <section class="stage">
        <div class="layout hero">
          <div class="crest-wrap"><img class="crest kingdom-crest" src="reino.png" alt="Escudo del Reino de Zaratán"></div>
          <div>
            <div class="kicker">Año del Señor · 1295</div>
            <h1 class="title">El Reino de Zaratán</h1>
            <p class="lead">Bienvenido, invitado. Antes de cruzar las puertas del Reino, debemos saber quién eres para que el Destino pueda encontrarte.</p>
            <div class="form">
              <input id="nameInput" autocomplete="off" placeholder="Escribe tu nombre real o personaje" />
              <button onclick="identify()">Identificarme ante el Reino</button>
            </div>
            <div class="meta">26 de septiembre de 2026 · 17:00 · Finca Zaratán</div>
          </div>
        </div>
      </section>`);
  } else if(n===1){
    shell(`
      <section class="stage">
        <div class="parchment">
          <div class="kicker">I · Año del Señor de 1295</div>
          <h2>Un Reino entre tierra y mar</h2>
          <p>Entre montañas, campos y viejos caminos se alza Zaratán: tierra de antiguas costumbres, grandes linajes y gentes de dudosa reputación.</p>
          <p>En estas tierras conviven castellanos del interior y mujeres del mar. Campo, montaña y costa bajo una misma Corona.</p>
          <p class="quote">Conviven quizá sea una palabra demasiado generosa.</p>
          <button onclick="render(2)">Continuar las crónicas</button>
        </div>
      </section>`,true);
  } else if(n===2){
    shell(`
      <section class="stage">
        <div class="parchment">
          <div class="kicker">II · XXXI inviernos</div>
          <h2>Su Majestad Javier IV</h2>
          <p>De la antiquísima dinastía Travesedo Garcigrande, una estirpe de alta alcurnia desde hace miles de generaciones. Nacieron bien. Siempre gobernaron. Y así seguirá siendo.</p>
          <p>Javier IV es un rey bondadoso, querido por sus súbditos, bailarín infatigable y hombre de extraordinaria resistencia a determinadas bebidas fermentadas.</p>
          <p>Contra toda esperanza de médicos, sacerdotes y herederos impacientes ha sobrevivido ya a <strong>treinta y un inviernos</strong>.</p>
          <p>En un día impar, y bajo una inspiración considerablemente vínica, tomó una decisión de Estado:</p>
          <p class="quote">Habrá Grandes Juegos.</p>
          <button onclick="render(3)">Leer el decreto real</button>
        </div>
      </section>`,true);
  } else if(n===3){
    shell(`
      <section class="stage">
        <div class="parchment">
          <div class="kicker">III · Por orden de la Corona</div>
          <h2>Los Grandes Juegos</h2>
          <p>Con motivo del XXXI invierno de Javier IV, todos los habitantes del Reino quedan convocados a demostrar su valía.</p>
          <p style="text-align:center;font-size:28px">🏹 Tiro con arco &nbsp; · &nbsp; ⚔️ Esgrima &nbsp; · &nbsp; 🐎 Justa</p>
          <p>Cada súbdito habrá de participar en las tres pruebas para llenar de orgullo a su facción.</p>
          <p class="quote">La gloria individual será recordada. La humillación de una facción entera, mucho más.</p>
          <button onclick="render(4)">Conocer las cuatro facciones</button>
        </div>
      </section>`,true);
  } else if(n===4){
    shell(`
      <section class="stage">
        <div class="layout" style="text-align:center">
          <div>
            <div class="kicker">IV · Un Reino dividido</div>
            <h2 class="destiny-title">Las cuatro facciones</h2>
            <p class="destiny-sub">Todos afirman sostener el Reino. Todos tienen, al menos en parte, razón. Y todos se odian por naturaleza.</p>
          </div>
          <div class="faction-grid">
            ${factions.map(f=>`
              <article class="faction-card ${f.key}">
                <div class="faction-art"><img class="faction-img" src="${f.img}" alt="${f.name}"></div>
                <h3>${f.name}</h3>
                <p>«${f.motto}»</p>
              </article>`).join("")}
          </div>
          <button class="judge-btn" onclick="render(5)">Acudir al Juicio del Destino</button>
        </div>
      </section>`,true);
  } else if(n===5){
    shell(`
      <section class="stage">
        <div class="destiny-layout">
          <div>
            <div class="kicker">V · Antigua tradición de Zaratán</div>
            <h2 class="destiny-title">El Juicio del Destino</h2>
            <p class="destiny-sub">Olvida quién eras al atravesar estas puertas. Da igual lo que hayas sido previamente: este juicio cambia tu estrella y coloca a cada cual en su lugar.</p>
          </div>
          <div class="destiny-grid" id="destinyGrid">
            ${factions.map((f,i)=>`
              <div class="destiny-item" data-i="${i}">
                <img src="${f.img}" alt="${f.name}">
                <div class="destiny-label">${f.title}</div>
              </div>`).join("")}
          </div>
          <button class="judge-btn" id="judgeButton" onclick="judge()">Someterme al Juicio del Destino</button>
        </div>
      </section>`,true);
  }
}
function identify(){
  const value=document.getElementById("nameInput").value.trim();
  if(!value) return;
  guestName=value;
  render(1);
}
function judge(){
  const btn=document.getElementById("judgeButton");
  btn.disabled=true;
  const items=[...document.querySelectorAll(".destiny-item")];
  const winner=Math.floor(Math.random()*factions.length);
  let idx=0, ticks=0;
  const delays=[110,100,95,90,85,80,75,72,70,70,75,85,95,110,130,155,185,220,260,320,390];
  function tick(){
    items.forEach(x=>x.classList.remove("active"));
    items[idx].classList.add("active");
    idx=(idx+1)%items.length;
    const delay=delays[Math.min(ticks,delays.length-1)];
    ticks++;
    if(ticks<delays.length){
      setTimeout(tick,delay);
    }else{
      // continue until target lands
      let current=(idx-1+items.length)%items.length;
      const steps=(winner-current+items.length)%items.length;
      settle(steps,0,current);
    }
  }
  function settle(steps,count,current){
    if(count>steps){
      setTimeout(()=>showResult(factions[winner]),700);
      return;
    }
    items.forEach(x=>x.classList.remove("active"));
    current=(current+1)%items.length;
    items[current].classList.add("active");
    setTimeout(()=>settle(steps,count+1,current),380+count*90);
  }
  tick();
}
function showResult(f){
  shell(`
    <section class="stage">
      <div class="result">
        <div class="result-crest"><img src="${f.img}" alt="${f.name}"></div>
        <div class="result-copy">
          <div class="kicker" style="color:#775320">El Destino ha hablado</div>
          <h2>${guestName || "Súbdito"},</h2>
          <p style="font-size:22px">desde este día perteneces a</p>
          <div class="faction-name">${f.name}</div>
          <div class="motto">«${f.motto}»</div>
          <p style="font-size:20px">Su gloria será la tuya. Y su vergüenza, probablemente también.</p>
          <button onclick="enterKingdom()">Entrar en el Reino</button>
        </div>
      </div>
    </section>`);
}
function enterKingdom(){
  shell(`
    <section class="stage">
      <div class="parchment" style="text-align:center">
        <div class="kicker">Las puertas se abren</div>
        <h2>Bienvenido a Zaratán</h2>
        <p>El Acto I termina aquí. La portada del Reino, sus crónicas, los Grandes Juegos y la Cámara del Rey formarán parte del Acto II.</p>
        <button onclick="render(0)">Volver a probar el Acto I</button>
      </div>
    </section>`);
}
render(0);
