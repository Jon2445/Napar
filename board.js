const svg = document.getElementById("board");

const BOARD_SIZE = 1000;
const MARGIN = 40;
const CORNER = 120;
const CELL = (BOARD_SIZE - 2 * MARGIN - 2 * CORNER) / 9;
const BAR = 20;

function rect(x, y, w, h, cls = "square") {
  const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  r.setAttribute("x", x);
  r.setAttribute("y", y);
  r.setAttribute("width", w);
  r.setAttribute("height", h);
  r.setAttribute("class", cls);
  svg.appendChild(r);
}

function colorBar(x, y, w, h, cls) {
  const b = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  b.setAttribute("x", x);
  b.setAttribute("y", y);
  b.setAttribute("width", w);
  b.setAttribute("height", h);
  b.setAttribute("class", cls);
  svg.appendChild(b);
}

/* ───────── ESQUINAS ───────── */

rect(BOARD_SIZE - MARGIN - CORNER, BOARD_SIZE - MARGIN - CORNER, CORNER, CORNER); // SALIDA
rect(MARGIN, BOARD_SIZE - MARGIN - CORNER, CORNER, CORNER); // CÁRCEL
rect(MARGIN, MARGIN, CORNER, CORNER); // HACIENDA
rect(BOARD_SIZE - MARGIN - CORNER, MARGIN, CORNER, CORNER); // IR A LA CÁRCEL

/* ───────── LADO INFERIOR (derecha → izquierda) ───────── */
/* Marrón (2) + Azul claro (3) */
const bottomColors = [
  "brown","brown",
  "lightblue","lightblue","lightblue",
  null,null,null,null
];

for (let i = 0; i < 9; i++) {
  const x = BOARD_SIZE - MARGIN - CORNER - (i + 1) * CELL;
  const y = BOARD_SIZE - MARGIN - CORNER;
  rect(x, y, CELL, CORNER);
  if (bottomColors[i]) {
    colorBar(x, y, CELL, BAR, bottomColors[i]);
  }
}

/* ───────── LADO IZQUIERDO (abajo → arriba) ───────── */
/* Rosa (3) + Naranja (3) */
const leftColors = [
  "pink","pink","pink",
  "orange","orange","orange",
  null,null,null
];

for (let i = 0; i < 9; i++) {
  const x = MARGIN;
  const y = BOARD_SIZE - MARGIN - CORNER - (i + 1) * CELL;
  rect(x, y, CORNER, CELL);
  if (leftColors[i]) {
    colorBar(x, y, BAR, CELL, leftColors[i]);
  }
}

/* ───────── LADO SUPERIOR (izquierda → derecha) ───────── */
/* Rojo (3) + Amarillo (3) */
const topColors = [
  "red","red","red",
  "yellow","yellow","yellow",
  null,null,null
];

for (let i = 0; i < 9; i++) {
  const x = MARGIN + CORNER + i * CELL;
  const y = MARGIN;
  rect(x, y, CELL, CORNER);
  if (topColors[i]) {
    colorBar(x, y, CELL, BAR, topColors[i]);
  }
}

/* ───────── LADO DERECHO (arriba → abajo) ───────── */
/* Verde (3) + Azul oscuro (2) */
const rightColors = [
  "green","green","green",
  "darkblue","darkblue",
  null,null,null,null
];

for (let i = 0; i < 9; i++) {
  const x = BOARD_SIZE - MARGIN - CORNER;
  const y = MARGIN + CORNER + i * CELL;
  rect(x, y, CORNER, CELL);
  if (rightColors[i]) {
    colorBar(x, y, BAR, CELL, rightColors[i]);
  }
}