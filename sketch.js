// Juan Sebastian Beltran
// E06 - Mani con conciencia

let voz;
let musica;
let nivelVoz;
let fft;        // ondas de la voz
let fftMusica;  // ondas de la musica
let empezo = false; // la voz ya arranco?
let finMusica = 42;  // segundos desde que arranca el sketch: 4 de entrada + 38
let salto1 = false;  // ya hizo el primer salto?
let salto2 = false;  // ya hizo el segundo salto?
let balanceo = 0;    // para mecer a los personajes
let pasoBalanceo = 0.25;

// escenas: inicio fin
let inicioEscena1 = 0;
let finEscena1 = 3;
let inicioEscena2 = 3;
let finEscena2 = 7;
let inicioEscena3 = 7;
let finEscena3 = 21;
let inicioEscena4 = 21;
let finEscena4 = 30;
let inicioEscena5 = 30;
let finEscena5 = 40;
// saltos de la voz
let corte1 = 40;     // "me vale huevo"...
let destino1 = 73;   // ...salta a "en resumen"
let corte2 = 87;
let destino2 = 121;  // "lo unico que nos vamos a comer..."
let inicioEscena6 = 73;
let finEscena6 = 82;
let inicioEscena7 = 82;
let finEscena7 = 87;
let inicioEscena8 = 121; // la hamburguesa, hasta el final

// fondos
let salaPared;
let salaSofa;
let espejoVidrio;
let espejoMarco;
let calleEdificios;
let calleAnden;

// personajes
let narrador;
let amigoMani;
let amigoHuevo;
let paula;
let novio;
let novioBebe;
let pelada;
let esteHuevon;
let amigoPan;

// objetos
let puf;
let casco;
let moto;
let nube;
let celular;
let panAbajo;
let carne;
let queso;
let tomate;
let lechuga;

function preload() {
  voz = loadSound("assets/sound/historia_completa.mp3");
  musica = loadSound("assets/sound/musica.mp3");

  salaPared = loadImage("assets/Backgrounds/sala_1_pared.png");
  salaSofa = loadImage("assets/Backgrounds/sala_3_lampara_sofa.png");
  espejoVidrio = loadImage("assets/Backgrounds/espejo_2_vidrio.png");
  espejoMarco = loadImage("assets/Backgrounds/espejo_3_marco.png");
  calleEdificios = loadImage("assets/Backgrounds/calle_2_edificios.png");
  calleAnden = loadImage("assets/Backgrounds/calle_3_anden_calle.png");

  narrador = loadImage("assets/characters/narrador.png");
  amigoMani = loadImage("assets/characters/amigo_mani.png");
  amigoHuevo = loadImage("assets/characters/amigo_huevo.png");
  paula = loadImage("assets/characters/paula.png");
  novio = loadImage("assets/characters/novio.png");
  novioBebe = loadImage("assets/characters/novio_bebe.png");
  pelada = loadImage("assets/characters/pelada.png");
  esteHuevon = loadImage("assets/characters/este_huevon.png");
  amigoPan = loadImage("assets/characters/amigo_pan.png");

  puf = loadImage("assets/props/puf.png");
  casco = loadImage("assets/props/casco.png");
  moto = loadImage("assets/props/moto.png");
  nube = loadImage("assets/props/nube.png");
  celular = loadImage("assets/props/celular_gigante.png");

  panAbajo = loadImage("assets/hamburguesa/1_pan_abajo.png");
  carne = loadImage("assets/hamburguesa/2_carne.png");
  queso = loadImage("assets/hamburguesa/3_queso.png");
  tomate = loadImage("assets/hamburguesa/4_tomate.png");
  lechuga = loadImage("assets/hamburguesa/5_lechuga.png");
}

function setup() {
  createCanvas(800, 450);
  angleMode(DEGREES);
  nivelVoz = new p5.Amplitude();
  nivelVoz.setInput(voz);
  fft = new p5.FFT(0.8, 64);
  fft.setInput(voz);
  fftMusica = new p5.FFT(0.8, 64);
  fftMusica.setInput(musica);
}

function mousePressed(){
  userStartAudio();
}

function draw() {
  // la voz arranca a los 4 segundos
  if (millis() > 4000 && empezo == false) {
    voz.play();
    musica.setVolume(0.4);
    musica.play();
    musica.jump(4); // cancion segundo 4
    empezo = true;
  }

  // la musica se repite a los 38
  // va con millis
  if (millis() > finMusica * 1000) {
    musica.jump(4);
    finMusica = finMusica + 38;
  }

  let tiempo = voz.currentTime();
  print(tiempo);

  // primer salto
  if (tiempo > corte1 && salto1 == false) {
    voz.jump(destino1);
    salto1 = true;
  }

  // segundo salto
  if (tiempo > corte2 && salto2 == false) {
    voz.jump(destino2);
    salto2 = true;
  }

  // ondas de la voz
  let espectro = fft.analyze();
  let espectroMusica = fftMusica.analyze();

  // balanceo de lado a lado, de -4 a 4
  balanceo = balanceo + pasoBalanceo;
  if (balanceo > 4 || balanceo < -4) {
    pasoBalanceo = -pasoBalanceo;
  }

  // que tan fuerte habla el narrador
  let nivel = nivelVoz.getLevel();
  let boca = map(nivel, 0.05, 0.25, 2, 26);
  boca = constrain(boca, 2, 26);
  let fuerza = map(nivel, 0.05, 0.25, 0, 1);
  fuerza = constrain(fuerza, 0, 1);

  // ESCENA 1: la nota de voz
  if (tiempo >= inicioEscena1 && tiempo < finEscena1) {
    // pared y piso
    image(salaPared, 0, 0, 800, 450);
    noStroke();
    fill(60, 45, 40);
    rect(0, 340, 800, 110);

    // sofa
    image(salaSofa, 0, 0, 800, 450);

    // amigo sentado
    push();
    translate(330, 330);
    scale(0.5);
    image(amigoMani, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, 4);
    pop();

    // el celular vibra antes de la voz
    let vibra = 0;
    if (empezo == false) {
      vibra = random(-2, 2);
    }
    push();
    translate(500 + vibra, 245);
    rotate(-10);
    stroke(20);
    strokeWeight(2);
    fill(30);
    rect(-25, -40, 50, 80, 8);
    noStroke();
    fill(235, 245, 235);
    rect(-20, -35, 40, 70, 4);

    // rayitas de vibra
    if (empezo == false) {
      stroke(255, 180);
      strokeWeight(3);
      line(-40, -20, -40, 20);
      line(-50, -13, -50, 13);
      line(40, -20, 40, 20);
      line(50, -13, 50, 13);
    }
    pop();

    // burbuja de la nota de voz
    noStroke();
    fill(205, 240, 215);
    rect(450, 120, 170, 50, 15);
    triangle(490, 170, 510, 170, 500, 185);

    // play antes de la voz, pausa despues
    fill(60, 155, 80);
    ellipse(475, 145, 30, 30);
    fill(255);
    if (empezo == false) {
      triangle(470, 135, 470, 155, 485, 145);
    } else {
      rect(468, 137, 5, 16);
      rect(477, 137, 5, 16);
    }

    // voz con el espectro
    fill(80, 110, 125);
    for (let i = 0; i < 12; i++) {
      let alto = 6;
      if (empezo) {
        alto = map(espectro[i + 2], 0, 255, 4, 30);
      }
      rect(500 + i * 9, 145 - alto / 2, 5, alto, 2);
    }
  }

  // ESCENA 2: "me gano la conciencia... huevon"
  if (tiempo >= inicioEscena2 && tiempo < finEscena2) {
    let halo = 5.4;   // "me gano la conciencia"
    let huevon = 5.7; // "huevon"

    // fondo y piso
    background(190, 230, 235);
    noStroke();
    fill(160, 210, 215);
    rect(0, 380, 800, 70);

    // el halo crece en 0.3 segundos
    let tamanoHalo = map(tiempo, halo, halo + 0.3, 0, 1);
    tamanoHalo = constrain(tamanoHalo, 0, 1);

    // brillo detras del narrador: late con la voz
    if (tiempo > halo) {
      fill(255, 235, 170, 60 + fuerza * 120);
      ellipse(240, 250, 230 + fuerza * 60, 230 + fuerza * 60);
    }

    // narrador
    push();
    translate(240, 400);
    rotate(map(fuerza, 0, 1, -3, 3));
    scale(0.8, 0.8 + fuerza * 0.1);
    image(narrador, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, boca);
    noFill();
    stroke(245, 190, 40);
    strokeWeight(7);
    ellipse(0, -275, 70 * tamanoHalo, 20 * tamanoHalo);
    pop();

    // amigo: mani a huevon
    push();
    translate(570, 400);
    scale(0.7);
    if (tiempo < huevon) {
      image(amigoMani, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -170, 20, 4);
    } else {
      image(amigoHuevo, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -160, 20, 4);
    }
    pop();

    // puf que tapa el cambio
    if (tiempo > huevon - 0.2 && tiempo < huevon + 0.5) {
      let tamanoPuf = map(tiempo, huevon - 0.2, huevon + 0.5, 0.4, 1.3);
      push();
      translate(570, 290);
      scale(tamanoPuf);
      image(puf, -110, -110, 220, 220);
      pop();
    }
  }

  // ESCENA 3: el espejo, "es como verme a mi... un nino de bien"
  if (tiempo >= inicioEscena3 && tiempo < finEscena3) {
    let bebe = 15.4; // "un nino de bien"

    // pared y piso
    background(246, 227, 200); // mismo color de la pared del marco
    noStroke();
    fill(215, 190, 160);
    rect(0, 380, 800, 70);

    // vidrio del espejo
    image(espejoVidrio, 0, 0, 800, 450);

    // piso del espejo
    let onda = fftMusica.waveform();
    noFill();
    stroke(255, 150);
    strokeWeight(3);
    beginShape();
    for (let i = 0; i < onda.length; i++) {
      let x = map(i, 0, onda.length - 1, 445, 735);
      vertex(x, 340 + onda[i] * 40);
    }
    endShape();

    // la moto entra por la derecha
    let posMoto = map(tiempo, inicioEscena3, inicioEscena3 + 1.5, 840, 590);
    posMoto = constrain(posMoto, 590, 840);

    // rayas de velocidad
    if (posMoto > 590) {
      stroke(150, 175, 185);
      strokeWeight(4);
      line(posMoto + 70, 270, posMoto + 140, 270);
      line(posMoto + 80, 295, posMoto + 170, 295);
      line(posMoto + 70, 320, posMoto + 130, 320);
    }

    // reflejo
    push();
    translate(posMoto, 340);
    scale(-0.6, 0.6);
    rotate(map(fuerza, 0, 1, -3, 3));
    push();
    translate(0, -30); // sentado en la moto
    if (tiempo < bebe) {
      image(novio, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -170, 20, boca);
      image(casco, -100, -300, 200, 300);
    } else {
      image(novioBebe, -100, -300, 200, 300);
      // casco grande para el bebe
      push();
      translate(0, -160);
      scale(1.2);
      translate(0, 220);
      image(casco, -100, -300, 200, 300);
      pop();
    }
    pop();
    image(moto, -100, -140, 200, 140);
    pop();

    // puf de novio a bebe
    if (tiempo > bebe - 0.2 && tiempo < bebe + 0.5) {
      let tamanoPuf = map(tiempo, bebe - 0.2, bebe + 0.5, 0.3, 1);
      push();
      translate(posMoto, 250);
      scale(tamanoPuf);
      image(puf, -110, -110, 220, 220);
      pop();
    }

    // marco del espejo encima
    image(espejoMarco, 0, 0, 800, 450);

    // mani frente al espejo
    push();
    translate(220, 400);
    rotate(map(fuerza, 0, 1, -3, 3));
    scale(0.8, 0.8 + fuerza * 0.1);
    image(narrador, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, boca);
    noFill();
    stroke(245, 190, 40);
    strokeWeight(7);
    ellipse(0, -275, 70, 20);
    pop();
  }

  // ESCENA 4: la calle de noche, "llego en una moto"
  if (tiempo >= inicioEscena4 && tiempo < finEscena4) {
    let entraMoto = 23;

    // cielo y estrellas
    background(25, 30, 60);
    noStroke();
    fill(255, 180);
    ellipse(60, 40, 3, 3);
    ellipse(180, 70, 2, 2);
    ellipse(310, 30, 3, 3);
    ellipse(430, 85, 2, 2);
    ellipse(700, 50, 3, 3);
    ellipse(760, 110, 2, 2);

    // los edificios saltan con los graves de la musica
    let salto = map(espectroMusica[1], 0, 255, 0, -30);
    image(calleEdificios, 0, salto, 800, 450);

    // ventanas: se apagan y se prenden con la musica
    push();
    translate(0, salto);
    noStroke();

    // se prenden con la musica: debajo de 20 apagada, arriba de 80 prendida
    fill(255, 230, 90, map(espectroMusica[1], 20, 80, 0, 255));
    rect(25, 160, 12, 14);
    fill(255, 230, 90, map(espectroMusica[2], 20, 80, 0, 255));
    rect(65, 200, 12, 14);
    fill(255, 230, 90, map(espectroMusica[3], 20, 80, 0, 255));
    rect(125, 195, 12, 14);
    fill(255, 230, 90, map(espectroMusica[4], 20, 80, 0, 255));
    rect(230, 140, 12, 14);
    fill(255, 230, 90, map(espectroMusica[5], 20, 80, 0, 255));
    rect(275, 190, 12, 14);
    fill(255, 230, 90, map(espectroMusica[6], 20, 80, 0, 255));
    rect(410, 180, 12, 14);
    fill(255, 230, 90, map(espectroMusica[7], 20, 80, 0, 255));
    rect(500, 150, 12, 14);
    fill(255, 230, 90, map(espectroMusica[8], 20, 80, 0, 255));
    rect(560, 200, 12, 14);
    fill(255, 230, 90, map(espectroMusica[9], 20, 80, 0, 255));
    rect(680, 190, 12, 14);
    fill(255, 230, 90, map(espectroMusica[10], 20, 80, 0, 255));
    rect(740, 220, 12, 14);

    // ventanas nuevas
    fill(255, 230, 90, map(espectroMusica[6], 20, 80, 0, 255));
    rect(25, 220, 12, 14);
    fill(255, 230, 90, map(espectroMusica[7], 20, 80, 0, 255));
    rect(80, 150, 12, 14);
    fill(255, 230, 90, map(espectroMusica[8], 20, 80, 0, 255));
    rect(160, 230, 12, 14);
    fill(255, 230, 90, map(espectroMusica[9], 20, 80, 0, 255));
    rect(230, 200, 12, 14);
    fill(255, 230, 90, map(espectroMusica[10], 20, 80, 0, 255));
    rect(300, 150, 12, 14);
    fill(255, 230, 90, map(espectroMusica[1], 20, 80, 0, 255));
    rect(440, 230, 12, 14);
    fill(255, 230, 90, map(espectroMusica[2], 20, 80, 0, 255));
    rect(530, 240, 12, 14);
    fill(255, 230, 90, map(espectroMusica[3], 20, 80, 0, 255));
    rect(580, 140, 12, 14);
    fill(255, 230, 90, map(espectroMusica[4], 20, 80, 0, 255));
    rect(700, 240, 12, 14);
    fill(255, 230, 90, map(espectroMusica[5], 20, 80, 0, 255));
    rect(760, 180, 12, 14);
    pop();

    // anden y calle
    image(calleAnden, 0, 0, 800, 450);

    // poste con su luz
    noStroke();
    fill(255, 220, 140, 50);
    triangle(600, 90, 500, 350, 700, 350);
    fill(85, 85, 95);
    rect(597, 90, 6, 260);
    fill(245, 200, 65);
    ellipse(600, 90, 18, 18);

    // la moto entra desde la izquierda y frena
    let posMoto = map(tiempo, entraMoto, entraMoto + 1.5, -200, 420);
    posMoto = constrain(posMoto, -200, 420);

    // la pelada espera 
    let bocaPelada = 4;
    push();
    translate(600, 345);
    if (posMoto < 420) {
      rotate(balanceo);
    } else {
      bocaPelada = 14; 
    }
    scale(0.6);
    image(pelada, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -157, 20, bocaPelada);
    pop();

    // luz de la moto
    if (tiempo > entraMoto) {
      noStroke();
      fill(255, 240, 180, 80);
      triangle(posMoto + 55, 347, posMoto + 250, 320, posMoto + 250, 390);
    }

    // rayas velocidad
    if (posMoto < 420) {
      stroke(150, 160, 180);
      strokeWeight(4);
      line(posMoto - 80, 330, posMoto - 150, 330);
      line(posMoto - 90, 355, posMoto - 180, 355);
      line(posMoto - 80, 380, posMoto - 140, 380);
    }

    // novio didii
    push();
    translate(posMoto, 400);
    scale(0.6);
    push();
    translate(0, -30);
    image(novio, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, 4);
    image(casco, -100, -300, 200, 300);
    pop();
    image(moto, -100, -140, 200, 140);
    pop();
  }

  // ESCENA 5: "me dio mucho pesar... yo podria ser ese man"
  if (tiempo >= inicioEscena5 && tiempo < finEscena5) {
    let mani = 30.2;  
    let sueno = 34; 

    // fondo triste
    background(170, 190, 205);
    noStroke();
    fill(145, 170, 185);
    rect(0, 380, 800, 70);

    // charco musica
    let onda = fftMusica.waveform();
    noFill();
    stroke(120, 150, 175);
    strokeWeight(3);
    beginShape();
    for (let i = 0; i < onda.length; i++) {
      let x = map(i, 0, onda.length - 1, 120, 360);
      vertex(x, 400 + onda[i] * 20);
    }
    endShape();

    // narrador triste
    push();
    translate(240, 400);
    rotate(-6 + fuerza * 3);
    scale(0.8);
    image(narrador, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, boca);
    // cejas tristes
    strokeWeight(4);
    line(-30, -220, -10, -230);
    line(30, -220, 10, -230);
    // lagrima que cae y vuelve a salir cada segundo
    let caida = (tiempo - floor(tiempo)) * 30;
    noStroke();
    fill(120, 180, 230);
    ellipse(-24, -180 + caida, 8, 12);
    // halo
    noFill();
    stroke(245, 190, 40);
    strokeWeight(7);
    ellipse(0, -275, 70, 20);
    pop();

    // amigo: huevo a mani
    push();
    translate(570, 400);
    scale(0.7);
    if (tiempo < mani) {
      image(amigoHuevo, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -160, 20, 4);
    } else {
      image(amigoMani, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -170, 20, 4);
    }
    pop();

    // puffff
    if (tiempo > mani - 0.2 && tiempo < mani + 0.5) {
      let tamanoPuf = map(tiempo, mani - 0.2, mani + 0.5, 0.4, 1.3);
      push();
      translate(570, 290);
      scale(tamanoPuf);
      image(puf, -110, -110, 220, 220);
      pop();
    }

    // nube: se imagina como el novio, en moto y con casco
    if (tiempo > sueno) {
      let tamanoNube = map(tiempo, sueno, sueno + 0.5, 0, 1);
      tamanoNube = constrain(tamanoNube, 0, 1);
      push();
      translate(450, 120);
      scale(tamanoNube);
      image(nube, -160, -110, 320, 220);
      // adentro de la nube
      translate(0, 70);
      scale(0.4);
      push();
      translate(0, -30);
      image(narrador, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -170, 20, 10);
      image(casco, -100, -300, 200, 300);
      noFill();
      stroke(245, 190, 40);
      strokeWeight(7);
      ellipse(0, -275, 70, 20);
      pop();
      image(moto, -100, -140, 200, 140);
      pop();
    }
  }


  // ESCENA 6: "en resumen, mi querido amigo y Paula"
  if (tiempo >= inicioEscena6 && tiempo < finEscena6) {
    let llegaPaula = 75.6; // "y Paula"
    let huevon = 76.1;     // "no huevon"
    let fe = 79;           // "la fe cristiana"

    background(190, 230, 235);

    // con la fe
    if (tiempo > fe) {
      let largoRayo = map(espectroMusica[1], 0, 255, 500, 900);
      push();
      translate(220, 120);
      rotate(tiempo * 10);
      noStroke();
      fill(255, 250, 215, 160);
      for (let i = 0; i < 12; i++) {
        rotate(30);
        triangle(0, 0, -40, -largoRayo, 40, -largoRayo);
      }
      pop();
    }

    // piso
    noStroke();
    fill(160, 210, 215);
    rect(0, 380, 800, 70);

    // el halo crece hasta 2.5 veces en un segundo
    let tamanoHalo = map(tiempo, fe, fe + 1, 1, 2.5);
    tamanoHalo = constrain(tamanoHalo, 1, 2.5);

    // narrador
    push();
    translate(220, 400);
    rotate(map(fuerza, 0, 1, -3, 3));
    scale(0.8, 0.8 + fuerza * 0.1);
    image(narrador, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, boca);
    noFill();
    stroke(245, 190, 40);
    strokeWeight(7);
    ellipse(0, -275, 70 * tamanoHalo, 20 * tamanoHalo);
    pop();

    // amigo: mani y con "huevon" se vuelve huevo
    push();
    translate(520, 400);
    scale(0.7);
    if (tiempo < huevon) {
      image(amigoMani, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -170, 20, 4);
    } else {
      image(amigoHuevo, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -160, 20, 4);
    }
    pop();
    if (tiempo > huevon - 0.2 && tiempo < huevon + 0.5) {
      let tamanoPuf = map(tiempo, huevon - 0.2, huevon + 0.5, 0.4, 1.3);
      push();
      translate(520, 290);
      scale(tamanoPuf);
      image(puf, -110, -110, 220, 220);
      pop();
    }

    // Paula aparece
    if (tiempo > llegaPaula) {
      push();
      translate(680, 400);
      rotate(balanceo);
      scale(0.6);
      image(paula, -100, -300, 200, 300);
      stroke(90, 50, 25);
      strokeWeight(3);
      fill(120, 45, 45);
      ellipse(0, -170, 20, 4);
      pop();
    }
    if (tiempo > llegaPaula - 0.2 && tiempo < llegaPaula + 0.5) {
      let tamanoPuf = map(tiempo, llegaPaula - 0.2, llegaPaula + 0.5, 0.4, 1.3);
      push();
      translate(680, 300);
      scale(tamanoPuf);
      image(puf, -110, -110, 220, 220);
      pop();
    }
  }

  // ESCENA 7: "yo vi la conversacion del novio"
  if (tiempo >= inicioEscena7 && tiempo < finEscena7) {
    // fondo de discoteca: cada color sale de un pedazo distinto de la musica
    let rojo = map(espectroMusica[1], 0, 255, 40, 230);
    let verde = map(espectroMusica[6], 0, 255, 20, 120);
    let azul = map(espectroMusica[12], 0, 255, 60, 240);
    background(rojo, verde, azul);

    // circulo detras 
    let latido = map(espectroMusica[1], 0, 255, 300, 500);
    noStroke();
    fill(azul, rojo, verde);
    ellipse(400, 225, latido, latido);

    // celular gigante
    image(celular, 255, 5, 290, 440);
    // los mensajes del novio 
    let mensajes = floor(tiempo - inicioEscena7) + 1;
    for (let i = 0; i < mensajes; i++) {
      let y = 115 + i * 45;
      fill(255);
      rect(288, y, 160, 34, 10);
      fill(190);
      rect(300, y + 10, 110, 5, 3);
      rect(300, y + 20, 70, 5, 3);
    }
  }

  // ESCENA 8: "lo unico que nos vamos a comer esta noche es una hamburguesa"

  if (salto2 == true) {
    let armar = 121.5;  // empieza a armarse la hamburguesa
    let saltaPan = 122.7;
    let caePan = 123.3; 
    // cuando la voz se acaba, todo queda armado
    let tiempoFinal = tiempo;
    if (tiempoFinal < inicioEscena8) {
      tiempoFinal = 200;
    }

    // la misma calle de la escena 4
    background(25, 30, 60);
    noStroke();
    fill(255, 180);
    ellipse(60, 40, 3, 3);
    ellipse(180, 70, 2, 2);
    ellipse(310, 30, 3, 3);
    ellipse(430, 85, 2, 2);
    ellipse(700, 50, 3, 3);
    ellipse(760, 110, 2, 2);

    // los edificios saltan 
    let salto = map(espectroMusica[1], 0, 255, 0, -30);
    image(calleEdificios, 0, salto, 800, 450);

    // ventanas: se apagan y se prenden con la musica
    push();
    translate(0, salto);
    noStroke();

    // se prenden con la musica: debajo de 20 apagada, arriba de 80 prendida
    fill(255, 230, 90, map(espectroMusica[1], 20, 80, 0, 255));
    rect(25, 160, 12, 14);
    fill(255, 230, 90, map(espectroMusica[2], 20, 80, 0, 255));
    rect(65, 200, 12, 14);
    fill(255, 230, 90, map(espectroMusica[3], 20, 80, 0, 255));
    rect(125, 195, 12, 14);
    fill(255, 230, 90, map(espectroMusica[4], 20, 80, 0, 255));
    rect(230, 140, 12, 14);
    fill(255, 230, 90, map(espectroMusica[5], 20, 80, 0, 255));
    rect(275, 190, 12, 14);
    fill(255, 230, 90, map(espectroMusica[6], 20, 80, 0, 255));
    rect(410, 180, 12, 14);
    fill(255, 230, 90, map(espectroMusica[7], 20, 80, 0, 255));
    rect(500, 150, 12, 14);
    fill(255, 230, 90, map(espectroMusica[8], 20, 80, 0, 255));
    rect(560, 200, 12, 14);
    fill(255, 230, 90, map(espectroMusica[9], 20, 80, 0, 255));
    rect(680, 190, 12, 14);
    fill(255, 230, 90, map(espectroMusica[10], 20, 80, 0, 255));
    rect(740, 220, 12, 14);

    // ventanas 
    fill(255, 230, 90, map(espectroMusica[6], 20, 80, 0, 255));
    rect(25, 220, 12, 14);
    fill(255, 230, 90, map(espectroMusica[7], 20, 80, 0, 255));
    rect(80, 150, 12, 14);
    fill(255, 230, 90, map(espectroMusica[8], 20, 80, 0, 255));
    rect(160, 230, 12, 14);
    fill(255, 230, 90, map(espectroMusica[9], 20, 80, 0, 255));
    rect(230, 200, 12, 14);
    fill(255, 230, 90, map(espectroMusica[10], 20, 80, 0, 255));
    rect(300, 150, 12, 14);
    fill(255, 230, 90, map(espectroMusica[1], 20, 80, 0, 255));
    rect(440, 230, 12, 14);
    fill(255, 230, 90, map(espectroMusica[2], 20, 80, 0, 255));
    rect(530, 240, 12, 14);
    fill(255, 230, 90, map(espectroMusica[3], 20, 80, 0, 255));
    rect(580, 140, 12, 14);
    fill(255, 230, 90, map(espectroMusica[4], 20, 80, 0, 255));
    rect(700, 240, 12, 14);
    fill(255, 230, 90, map(espectroMusica[5], 20, 80, 0, 255));
    rect(760, 180, 12, 14);
    pop();

    // anden y calle
    image(calleAnden, 0, 0, 800, 450);

    // luz hamburguesa
    noStroke();
    fill(255, 235, 170, map(espectroMusica[1], 0, 255, 20, 90));
    triangle(450, 0, 290, 400, 610, 400);

    // narrador y este huevon miran
    push();
    translate(120, 400);
    scale(0.6);
    image(narrador, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -170, 20, boca);
    noFill();
    stroke(245, 190, 40);
    strokeWeight(7);
    ellipse(0, -275, 70, 20);
    pop();

    push();
    translate(250, 400);
    scale(0.6);
    image(esteHuevon, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -160, 20, 4);
    pop();

    // hamburguesa capa por capa
    let capas = map(tiempoFinal, armar, armar + 1.2, 0, 5);
    push();
    translate(450, 400);
    scale(0.7);
    if (capas > 1) {
      image(panAbajo, -130, -110, 260, 110);
    }
    if (capas > 2) {
      image(carne, -130, -110, 260, 110);
    }
    if (capas > 3) {
      image(queso, -130, -110, 260, 110);
    }
    if (capas > 4) {
      image(tomate, -130, -110, 260, 110);
    }
    if (capas >= 5) {
      image(lechuga, -130, -110, 260, 110);
    }
    pop();

    // el amigo (pani) salta 
    let avance = map(tiempoFinal, saltaPan, caePan, 0, 1);
    avance = constrain(avance, 0, 1);
    let posPan = map(avance, 0, 1, 680, 450);
    let alturaPan = map(avance, 0, 1, 400, 362);
    let brinco = 600 * avance * (1 - avance); // salto
    push();
    translate(posPan, alturaPan - brinco);
    scale(0.8);
    image(amigoPan, -100, -300, 200, 300);
    stroke(90, 50, 25);
    strokeWeight(3);
    fill(120, 45, 45);
    ellipse(0, -66, 20, 4);
    pop();
  }
}
