const windowsFonts = [
  "Segoe UI Variable",
  "Arial",
  "Times New Roman",
  "Calibri",
  "Comic Sans MS",
  "Cambria",
  "Consolas",
  "Constantia",
  "Courier New",
  "Georgia",
  "Impact",
  "Lucida Console",
  "Tahoma",
  "Verdana",
  "Palatino Linotype",
  "Book Antiqua",
  "Franklin Gothic",
  "Garamond",
  "Gabriola",
  "Cascadia Code",
  "Agency FB",
  "Bahnschrift",
  "Calisto MT",
  "Candara",
  "Century Gothic",
  "Corbel",
  "Copperplate Gothic",
  "Ebrima",
  "Footlight MT Light",
  "Gill Sans MT",
  "Haettenschweiler",
  "Jokerman",
  "Leelawadee UI",
  "Lucida Sans",
  "Malgun Gothic",
  "Myanmar Text",
  "News Gothic MT",
  "Nirmala UI",
  "Rockwell",
];

const [h1, p] = document.querySelectorAll('h1, p');

randomizeFonts(h1, 50);
randomizeFonts(p);

function randomizeFonts(element, fontSizeBase = 16) {
  const text = element.innerText;
  const letters = text
    .split(/(?<!')\b(?![',.!?])/)
    .map(wrapWord.bind(null, fontSizeBase));

  element.replaceChildren(...letters);
}

function wrapWord(fontSizeBase, word) {
  const letters = word.split('');
  const span = document.createElement('span');
  const charSpans = letters.map(wrapChar.bind(null, fontSizeBase));

  span.append(...charSpans);
  span.style.whiteSpace = 'nowrap';

  return span;
}

function wrapChar(fontSizeBase, letter) {
  const span = document.createElement('span');
  const { style } = span;

  if (letter === ' ') {
    letter = '  ';
    style.whiteSpace = 'pre';
  } else {
    style.background = `hsl(${rnd(360)}, ${rnd(101)}%, ${94 + rnd(20)}%)`;
    style.boxShadow = `0 0 3px #5555`;
  }

  span.innerText = letter;
  style.display = 'inline-block';
  style.lineHeight = '1';
  style.padding = '3px 5px';
  style.margin = '0 -3px';
  style.fontFamily = getRandomFont();
  style.color = `hsl(${rnd(360)}, ${rnd(101)}%, ${rnd(40)}%)`;
  style.fontSize = `${fontSizeBase + 26 + rnd(25)}px`;
  style.rotate = `${rnd(20) - 10}deg`;

  return span;
}

function getRandomFont() {
  const i = rnd(windowsFonts.length);

  return windowsFonts[i];
}

function rnd(limit) {
  return Math.floor(Math.random() * limit);
}
