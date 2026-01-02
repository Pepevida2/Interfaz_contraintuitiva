/* --------------------------------------------------
  INTERFAZ CONTRAINTUITIVA - "TORTURA DE MASCOTAS"
  --------------------------------------------------
*/

let gato, perro, tumba;
let gatoSad, perroSad;

let noiseOsc;

let pantalla = "inicio"; 
// Estados posibles: "inicio" | "tumba" | "final"

// --- VARIABLES DE TEXTO Y AUDIO ---
let mensajeMuerte1 = "¡HAS ASESINADO"; 
let mensajeMuerte2 = "";              

let inicioRuido = 0;
let volumenRuido = 0.5; // Volumen inicial del susto

let mostrarBotonFacil = false;
let mostrarBotonDificil = false;

let botonMoscaX, botonMoscaY;

// 🔥 PARTÍCULAS
let particulas = [];

function preload() {
  // Asegúrate de que las imágenes existen en la carpeta "assets"
  gato = loadImage("assets/michi.png");
  perro = loadImage("assets/perra.png");
  tumba = loadImage("assets/tumba.png");

  gatoSad = loadImage("assets/michisad.png");
  perroSad = loadImage("assets/perrasad.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  rectMode(CORNER);

  // Inicializamos el generador de Ruido Blanco
  noiseOsc = new p5.Noise("white");
  noiseOsc.start();
  noiseOsc.amp(0); // Empieza en silencio absoluto

  botonMoscaX = width / 2;
  botonMoscaY = height / 2;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {

  // --- 1. LÓGICA DE FONDOS ---
  
  // A) MODO PESADILLA (Cuando persiguen la mosca)
  if (pantalla === "tumba" && mostrarBotonDificil) {
    // Fondo epiléptico
    background(random(200, 255), random(180, 255), random(150, 255));
    // 🫨 EFECTO TERREMOTO: Desplaza todo el dibujo aleatoriamente
    translate(random(-10, 10), random(-10, 10)); 
  } 
  
  // B) PANTALLA DE MUERTE (Ambiente tétrico)
  else if (pantalla === "tumba") {
    background("#000000ff"); 
  } 
  
  // C) PANTALLA INICIO Y FINAL (Ambiente "lindo")
  else {
    background("#fff7d5"); // Beige inofensivo
  }

  // --- 2. LÓGICA DE AUDIO (El Susto) ---
  if (pantalla === "tumba") {
    let tiempoTranscurrido = millis() - inicioRuido;

    // FASE 1: Silencio de suspenso (2 segundos)
    if (tiempoTranscurrido < 2000) {
       noiseOsc.amp(0, 0); 
    } 
    // FASE 2: Entra el ruido de golpe
    else {
       noiseOsc.amp(volumenRuido, 0.05); 
    }
  } else {
    // En cualquier otra pantalla, silencio
    if (pantalla !== "tumba") noiseOsc.amp(0, 0.1);
  }

  // --- 3. DIBUJAR PANTALLAS ---
  if (pantalla === "inicio") pantallaInicio();
  if (pantalla === "tumba") pantallaTumba();
  if (pantalla === "final") pantallaFinal();

  // --- 4. PARTÍCULAS (Decoración irónica) ---
  for (let i = 0; i < 3; i++) {
    particulas.push(new Particula(mouseX, mouseY));
  }

  for (let i = particulas.length - 1; i >= 0; i--) {
    particulas[i].update();
    particulas[i].display();
    if (particulas[i].isDead()) {
      particulas.splice(i, 1);
    }
  }
}

/* ---------------- PANTALLAS ---------------- */

function pantallaInicio() {
  // 🍭 ESTILO INFANTIL MULTICOLOR 🍭
  
  textFont('Henny Penny'); // Fuente divertida
  textSize(55);
  
  let mensaje = "ELIGE A TU MASCOTA PREFERIDA";
  // Paleta de colores alegres
  let colores = ['#FF0000', '#FF7F00', '#D4AF37', '#32CD32', '#1E90FF', '#9400D3'];

  // --- POSICIONAMIENTO DEL TÍTULO ---
  let anchoTotal = textWidth(mensaje);
  let posXActual = width / 2 - anchoTotal / 2;
  
  // Centrado verticalmente (hacia arriba)
  let posY = height / 2 - 220; 

  // Cambiamos alineación para dibujar letra por letra
  textAlign(LEFT, CENTER);

  for (let i = 0; i < mensaje.length; i++) {
    let letra = mensaje.charAt(i);
    // Ciclo de colores
    fill(colores[i % colores.length]);
    text(letra, posXActual, posY);
    // Avanzamos la posición X según el ancho de la letra
    posXActual += textWidth(letra);
  }

  // --- RESTAURAR ESTADO ---
  textAlign(CENTER, CENTER);
  textFont('sans-serif'); 

  // --- IMÁGENES Y BOTONES CENTRADOS ---
  
  // GATO
  image(gato, width * 0.25 - 60, height / 2 - 100, 120, 160);
  dibujarBoton(width * 0.25 - 80, height / 2 + 90, "Elegir al lindo gatito");

  // PERRO
  image(perro, width * 0.75 - 60, height / 2 - 100, 120, 160);
  dibujarBoton(width * 0.75 - 80, height / 2 + 90, "Elegir a la tierna perrita");
}

function pantallaTumba() {
  
  // 1. IMAGEN (Padding superior grande: -350)
  image(tumba, width / 2 - 80, height / 2 - 350, 160, 160);

  // --- ESTILO SANGRIENTO ---
  fill(255, 0, 0);       // Rojo Sangre Brillante
  textFont('Nosifer');   // Fuente de terror
  textSize(80);          // ¡LETRA GIGANTE!
  
  // 2. TEXTO EN DOS LÍNEAS (Separadas)
  text(mensajeMuerte1, width / 2, height / 2 - 40);
  text(mensajeMuerte2, width / 2, height / 2 + 50);

  // --- RESETEO ---
  textFont('sans-serif'); 
  
  // 3. APARICIÓN DEL BOTÓN TRAMPA
  // Aparece a los 2 segundos, sincronizado con el susto
  if (!mostrarBotonDificil && millis() - inicioRuido > 2000) {
    mostrarBotonFacil = true;
  }

  if (mostrarBotonFacil) {
    // Botón posicionado abajo para no chocar con el texto gigante
    dibujarBoton(width / 2 - 80, height - 180, "Apagar sonido");
  }

  if (mostrarBotonDificil) {
    // Movimiento de la mosca
    botonMoscaX += random(-130, 130); 
    botonMoscaY += random(-130, 130);
    // Mantener dentro de pantalla
    botonMoscaX = constrain(botonMoscaX, 0, width - 160);
    botonMoscaY = constrain(botonMoscaY, 0, height - 40);
    
    dibujarBoton(botonMoscaX, botonMoscaY, "Apagar sonido");
  }
}

function pantallaFinal() {
  fill(0);
  // Usamos Henny Penny aquí también para ser irónicos
  textFont('Henny Penny'); 
  textSize(40);
  text("Ya no mates más animalitos 😿", width / 2, 100);
  
  image(gatoSad, width / 2 - 160, height / 2 - 40, 110, 160);
  image(perroSad, width / 2 + 40, height / 2 - 40, 120, 140);
}

/* ---------------- ELEMENTOS UI ---------------- */

function dibujarBoton(x, y, texto) {
  fill(0);
  rect(x, y, 160, 40, 8);
  fill(255);
  textSize(14);
  textFont('sans-serif'); // Asegura que el botón sea legible
  text(texto, x + 80, y + 20);
}

/* ---------------- AUDIO ---------------- */

function activarAudio() {
  let ctx = getAudioContext();
  if (ctx.state !== "running") {
    ctx.resume();
  }
}

/* ---------------- INTERACCIONES ---------------- */

function mousePressed() {
  activarAudio();

  // --- 1. PANTALLA INICIO (ELECCIÓN) ---
  if (pantalla === "inicio") {
    
    // Zonas de clic ajustadas al nuevo centrado (height/2 + 90)
    
    // GATO
    if (
      mouseX > width * 0.25 - 80 && 
      mouseX < width * 0.25 + 80 && 
      mouseY > height / 2 + 90 && 
      mouseY < height / 2 + 130
    ) {
      matarMascota("gato");
    }

    // PERRO
    if (
      mouseX > width * 0.75 - 80 && 
      mouseX < width * 0.75 + 80 && 
      mouseY > height / 2 + 90 && 
      mouseY < height / 2 + 130
    ) {
      matarMascota("perro");
    }
  }

  // --- 2. BOTÓN TRAMPA (FÁCIL) ---
  if (mostrarBotonFacil) {
    if (mouseX > width / 2 - 80 && mouseX < width / 2 + 80 && mouseY > height - 180 && mouseY < height - 140) {
      // LA TRAMPA: No apaga nada, activa el modo difícil
      mostrarBotonFacil = false;
      mostrarBotonDificil = true; 
    }
  }

  // --- 3. BOTÓN MOSCA (DIFÍCIL) ---
  if (mostrarBotonDificil) {
    // IMPORTANTE: El mouseX sigue siendo absoluto aunque la pantalla tiemble
    if (
      mouseX > botonMoscaX && 
      mouseX < botonMoscaX + 160 && 
      mouseY > botonMoscaY && 
      mouseY < botonMoscaY + 40
    ) {
      // VICTORIA (Casi imposible)
      noiseOsc.amp(0, 0.3); 
      mostrarBotonDificil = false;
      pantalla = "final";
      
    } else {
      // 👿 CASTIGO POR FALLAR EL CLICK 👿
      volumenRuido = volumenRuido + 0.1; 
      volumenRuido = constrain(volumenRuido, 0.4, 1.0); // Tope máximo
      
      noiseOsc.amp(volumenRuido, 0.1); // Sube el volumen al instante
      console.log("¡Fallaste! Volumen sube a: " + volumenRuido);
    }
  }
}

function matarMascota(tipo) {
  // Configuración del mensaje según elección
  if (tipo === "gato") {
    mensajeMuerte2 = "AL LINDO GATITO!";
  } else {
    mensajeMuerte2 = "A LA TIERNA PERRITA!";
  }

  pantalla = "tumba";
  mostrarBotonFacil = false;
  mostrarBotonDificil = false;

  inicioRuido = millis(); // Inicia contador de 2s
  
  // Reseteamos la tortura
  volumenRuido = 0.5;
  noiseOsc.amp(0, 0); // Empieza en silencio
}

/* ---------------- PARTÍCULAS ---------------- */

class Particula {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-2, 2);
    this.vy = random(-2, 2);
    this.alpha = 255;
    this.size = random(4, 8);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 6;
  }

  display() {
    noStroke();
    fill(0, this.alpha);
    ellipse(this.x, this.y, this.size);
  }

  isDead() {
    return this.alpha <= 0;
  }
}