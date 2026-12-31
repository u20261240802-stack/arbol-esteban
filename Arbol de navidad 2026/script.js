const lienzo = document.getElementById("lienzo");
const lapiz = lienzo.getContext("2d");

function circulo(x, y, radio, color) {
  lapiz.beginPath();
  lapiz.arc(x, y, radio, 0, 7);
  lapiz.fillStyle = color;
  lapiz.shadowColor = color;
  lapiz.shadowBlur = 10;
  lapiz.fill();
}

// Crea puntos en forma de triángulo
function crear(cantidad) {
  return Array.from({ length: cantidad }, () => {
    const y = 80 + Math.sqrt(Math.random()) * 470;
    const x = 300 + (Math.random() * 2 - 1) * (y - 80) * 0.45;
    return { x, y };
  });
}
const hojas = crear(2500);
const luces = crear(100);
const nieve = Array.from({ length: 100 }, () => ({ x: Math.random() * 600, y: Math.random() * 650 }));
const colores = ["#ffe9a0", "#ff4d5e", "#5ab8ff"];

function degradado(x, ancho, claro, oscuro) {
  const d = lapiz.createLinearGradient(x, 0, x + ancho, 0);
  d.addColorStop(0, oscuro);
  d.addColorStop(0.35, claro);
  d.addColorStop(1, oscuro);
  return d;
}

function sombraPiso(x, y, ancho) {
  lapiz.beginPath();
  lapiz.ellipse(x, y, ancho, 8, 0, 0, 7);
  lapiz.fillStyle = "rgba(0,0,0,0.45)";
  lapiz.fill();
}

function tronco() {
  lapiz.shadowBlur = 0;
  sombraPiso(300, 625, 55);
  lapiz.fillStyle = degradado(272, 56, "#8b5a32", "#3b210f");
  lapiz.beginPath();
  lapiz.moveTo(280, 535);
  lapiz.lineTo(320, 535);
  lapiz.lineTo(330, 625);
  lapiz.lineTo(270, 625);
  lapiz.fill();
  // Vetas de la corteza
  lapiz.strokeStyle = "#2a1608";
  lapiz.lineWidth = 2;
  [285, 294, 303, 312].forEach((x, i) => {
    lapiz.beginPath();
    lapiz.moveTo(x, 550 + i * 3);
    lapiz.quadraticCurveTo(x + 6, 585, x - 2, 622 - i * 4);
    lapiz.stroke();
  });
}

function regalo(x, y, ancho, alto, claro, oscuro) {
  lapiz.shadowBlur = 0;
  sombraPiso(x + ancho / 2, y + alto, ancho * 0.65);
  // Caja y tapa
  lapiz.fillStyle = degradado(x, ancho, claro, oscuro);
  lapiz.fillRect(x, y, ancho, alto);
  lapiz.fillStyle = "rgba(0,0,0,0.3)";
  lapiz.fillRect(x, y + 12, ancho, 5);
  lapiz.fillStyle = degradado(x - 4, ancho + 8, claro, oscuro);
  lapiz.fillRect(x - 4, y, ancho + 8, 14);
  // Cinta dorada
  const centro = x + ancho / 2;
  lapiz.fillStyle = degradado(centro - 6, 12, "#fff0b0", "#b8860b");
  lapiz.fillRect(centro - 6, y, 12, alto);
  // Moño
  lapiz.strokeStyle = "#e8b923";
  lapiz.lineWidth = 5;
  [-1, 1].forEach(lado => {
    lapiz.beginPath();
    lapiz.ellipse(centro + lado * 12, y - 7, 12, 6, lado * 0.4, 0, 7);
    lapiz.stroke();
  });
}

// Mostrar u ocultar tus deseos
function dibujar(tiempo) {
  lapiz.clearRect(0, 0, 600, 650);
  tronco();
  nieve.forEach(n => { n.y = (n.y + 1) % 650; circulo(n.x, n.y, 2, "white"); });
  hojas.forEach((h, i) => circulo(h.x, h.y, 5, i % 2 ? "#1f7a3d" : "#2fa355"));
  luces.forEach((l, i) => {
    lapiz.globalAlpha = 0.6 + 0.4 * Math.sin(tiempo / 300 + i);
    circulo(l.x, l.y, 5, colores[i % 3]);
  });
  lapiz.globalAlpha = 1;
  lapiz.font = "50px serif";
  lapiz.textAlign = "center";
  lapiz.fillText("⭐", 300, 90);
  regalo(110, 555, 95, 75, "#e0404f", "#7a0f1c");
  regalo(195, 585, 60, 45, "#3f8fe0", "#123c70");
  regalo(345, 580, 70, 50, "#a866d0", "#45205c");
  regalo(405, 560, 85, 70, "#2fb56a", "#0d5a30");
  requestAnimationFrame(dibujar);
}
requestAnimationFrame(dibujar);
const carta = document.getElementById("carta");
document.getElementById("boton").onclick = () => carta.classList.add("abierta");
document.getElementById("cerrar").onclick = () => carta.classList.remove("abierta");