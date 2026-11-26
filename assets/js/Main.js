const oCanvas = document.getElementById("canvas");
const oContext = oCanvas.getContext("2d");

let sGameStatus = "menu"; // menu, game, gameMenu, settings
let sPageSource; // "menu", "game"

let nMousePosX;
let nMousePosY;
let bMouseDown = false;

let bMuted = true;
let nMusicVolume = 1;
let nSoundVolume = 1;

let lang = "fr"; // fr, en, ru
let oTrans = loadTranslations(lang);

let sSansSerif = "'Kenney Future', 'Arial', 'sans-serif'";

let oCreditButton = {
  width: 160,
  height: 60,
  x: 50,
  y: 490,
  scale: 30,
  pressed: false,
};

let oMuteButton = {
  width: 70,
  height: 60,
  x: 50,
  y: 420,
  scale: 30,
  pressed: false,
  image: new Image(),
  src: "./assets/img/speaker.svg",
  srcMuted: "./assets/img/mute.svg",
};
oMuteButton.image.src = oMuteButton.srcMuted;

let oTransButton = {
  width: 70,
  height: 60,
  x: 130,
  y: 420,
  scale: 30,
  pressed: false,
};

let aButtonStyle1 = [
  {
    image: new Image(),
    src: "./assets/img/button1Layout/1.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/2.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/3.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/4.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/5.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/6.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/7.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/8.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button1Layout/9.svg",
  },
];
aButtonStyle1[0].image.src = aButtonStyle1[0].src;
aButtonStyle1[1].image.src = aButtonStyle1[1].src;
aButtonStyle1[2].image.src = aButtonStyle1[2].src;
aButtonStyle1[3].image.src = aButtonStyle1[3].src;
aButtonStyle1[4].image.src = aButtonStyle1[4].src;
aButtonStyle1[5].image.src = aButtonStyle1[5].src;
aButtonStyle1[6].image.src = aButtonStyle1[6].src;
aButtonStyle1[7].image.src = aButtonStyle1[7].src;
aButtonStyle1[8].image.src = aButtonStyle1[8].src;

let aButtonStyle2 = [
  {
    image: new Image(),
    src: "./assets/img/button2Layout/1.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/2.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/3.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/4.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/5.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/6.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/7.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/8.png",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/9.svg",
  },
];
aButtonStyle2[0].image.src = aButtonStyle2[0].src;
aButtonStyle2[1].image.src = aButtonStyle2[1].src;
aButtonStyle2[2].image.src = aButtonStyle2[2].src;
aButtonStyle2[3].image.src = aButtonStyle2[3].src;
aButtonStyle2[4].image.src = aButtonStyle2[4].src;
aButtonStyle2[5].image.src = aButtonStyle2[5].src;
aButtonStyle2[6].image.src = aButtonStyle2[6].src;
aButtonStyle2[7].image.src = aButtonStyle2[7].src;
aButtonStyle2[8].image.src = aButtonStyle2[8].src;

let aButtonStyle2ol = [
  {
    image: new Image(),
    src: "./assets/img/button2Layout/1_ol.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/square_ol.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/3_ol.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/square_ol.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/square_ol.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/square_ol.jpg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/7_ol.svg",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/8_ol.png",
  },
  {
    image: new Image(),
    src: "./assets/img/button2Layout/9_ol.svg",
  },
];
aButtonStyle2ol[0].image.src = aButtonStyle2ol[0].src;
aButtonStyle2ol[1].image.src = aButtonStyle2ol[1].src;
aButtonStyle2ol[2].image.src = aButtonStyle2ol[2].src;
aButtonStyle2ol[3].image.src = aButtonStyle2ol[3].src;
aButtonStyle2ol[4].image.src = aButtonStyle2ol[4].src;
aButtonStyle2ol[5].image.src = aButtonStyle2ol[5].src;
aButtonStyle2ol[6].image.src = aButtonStyle2ol[6].src;
aButtonStyle2ol[7].image.src = aButtonStyle2ol[7].src;
aButtonStyle2ol[8].image.src = aButtonStyle2ol[8].src;

let oGameBg = new Image();
oGameBg.src = "./assets/img/game_bg.webp";

window.addEventListener("load", init);

function init() {
  menuInit();
  settingsInit();
  oCanvas.addEventListener("click", onClick);
  oCanvas.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mouseup", onMouseUp);
  window.addEventListener("keyup", onKeyUp);

  setInterval(globalLoop, 1000 / 60);
}

function globalLoop() {
  switch (sGameStatus) {
    case "menu":
      menuLoop();
      break;
    case "credits":
      creditsLoop();
      break;
    case "settings":
      settingsLoop();
      break;
    case "game":
      gameLoop();
      break;
    case "gameMenu":
      gameMenuLoop();
      break;
  }
}

function detectMouse(nMousePosX, nMousePosY, object) {
  if (nMousePosX >= object.x && nMousePosX <= object.x + object.width && nMousePosY >= object.y && nMousePosY <= object.y + object.height) {
    return true;
  } else {
    return false;
  }
}

function detectGameMenuMouse(nMousePosX, nMousePosY, nObjectX, nObjectY, nObjectWidth, nObjectHeight) {
  if (
    nMousePosX >= nObjectX &&
    nMousePosY + ((nObjectY + 57) * nMousePosX) / 38 <= ((nObjectX + 90) * (nObjectY + 57)) / 38 &&
    nMousePosY >= nObjectY &&
    nMousePosY <= nObjectY + nObjectHeight
  ) {
    return true;
  } else {
    return false;
  }
}

function onClick() {
  switch (sGameStatus) {
    case "menu":
      menuOnCick();
      break;
    case "credits":
      creditsOnClick();
      break;
    case "settings":
      settingsOnClick();
      break;
    case "game":
      gameOnClick();
      break;
    case "gameMenu":
      gameMenuOnClick();
      break;
  }
}

function onKeyUp(event) {
  switch (sGameStatus) {
    case "menu":
      menuOnKeyUp(event);
      break;
    case "credits":
      creditsOnKeyUp(event);
      break;
    case "settings":
      settingsOnKeyUp(event);
      break;
    case "game":
      gameOnKeyUp(event);
      break;
    case "gameMenu":
      gameMenuOnKeyUp(event);
      break;
  }
}

function onMouseMove(event) {
  nMousePosX = event.offsetX;
  nMousePosY = event.offsetY;

  if (bMouseDown) {
    musicSliderOnMouseDown();
  }
}

function onMouseDown() {
  bMouseDown = true;

  if (sGameStatus === "settings") {
    if (detectMouse(nMousePosX, nMousePosY, oParamMusicSlider.slider)) {
      oParamMusicSlider.slider.selected = true;
    }
    if (detectMouse(nMousePosX, nMousePosY, oParamSoundSlider.slider)) {
      oParamSoundSlider.slider.selected = true;
    }
  }
}

function onMouseUp() {
  bMouseDown = false;

  if (sGameStatus === "settings") {
    settingsOnMouseUp();
  }
}

function buttonStyle1(x, y, width, height, scale) {
  oContext.drawImage(aButtonStyle1[0].image, x, y, scale, scale);
  oContext.drawImage(aButtonStyle1[1].image, x + scale, y, width - 2 * scale, scale);
  oContext.drawImage(aButtonStyle1[2].image, x + width - scale, y, scale, scale);
  oContext.drawImage(aButtonStyle1[3].image, x, y + scale, scale, height - scale * 2);
  oContext.drawImage(aButtonStyle1[4].image, x + scale, y + scale, width - scale * 2, height - scale * 2);
  oContext.drawImage(aButtonStyle1[5].image, x + width - scale, y + scale, scale, height - scale * 2);
  oContext.drawImage(aButtonStyle1[6].image, x, y + height - scale, scale, scale);
  oContext.drawImage(aButtonStyle1[7].image, x + scale, y + height - scale, width - scale * 2, scale);
  oContext.drawImage(aButtonStyle1[8].image, x + width - scale, y + height - scale, scale, scale);
}
function buttonStyle2(x, y, width, height, scale) {
  y = y + scale / 10;
  oContext.drawImage(aButtonStyle2ol[0].image, x - scale / 10, y - scale / 10, scale + scale / 10, scale + scale / 10);
  oContext.drawImage(aButtonStyle2ol[1].image, x + scale, y - scale / 10, width - scale * 2, scale + scale / 10);
  oContext.drawImage(aButtonStyle2ol[2].image, x + width - scale, y - scale / 10, scale + scale / 10, scale + scale / 10);
  oContext.drawImage(aButtonStyle2ol[3].image, x - scale / 10, y + scale, scale + scale / 10, height - scale * 2);
  oContext.drawImage(aButtonStyle2ol[4].image, x + scale, y + scale, width - scale * 2, height - scale * 2);
  oContext.drawImage(aButtonStyle2ol[5].image, x + width - scale, y + scale, scale + scale / 10, height - scale * 2);
  oContext.drawImage(aButtonStyle2ol[6].image, x - scale / 10, y + height - scale, scale + scale / 10, scale + scale / 10);
  oContext.drawImage(aButtonStyle2ol[7].image, x + scale, y + height - scale, width - scale * 2, scale + scale / 10);
  oContext.drawImage(aButtonStyle2ol[8].image, x + width - scale, y + height - scale, scale + scale / 10, scale + scale / 10);

  oContext.drawImage(aButtonStyle2[0].image, x, y, scale, scale);
  oContext.drawImage(aButtonStyle2[1].image, x + scale, y, width - scale * 2, scale);
  oContext.drawImage(aButtonStyle2[2].image, x + width - scale, y, scale, scale);
  oContext.drawImage(aButtonStyle2[3].image, x, y + scale, scale, height - scale * 2);
  oContext.drawImage(aButtonStyle2[4].image, x + scale, y + scale, width - scale * 2, height - scale * 2);
  oContext.drawImage(aButtonStyle2[5].image, x + width - scale, y + scale, scale, height - scale * 2);
  oContext.drawImage(aButtonStyle2[6].image, x, y + height - scale, scale, scale);
  oContext.drawImage(aButtonStyle2[7].image, x + scale, y + height - scale, width - scale * 2, scale);
  oContext.drawImage(aButtonStyle2[8].image, x + width - scale, y + height - scale, scale, scale);
}
