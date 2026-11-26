let oGameMenuMenuButton = {
  width: 500,
  height: 100,
  x: 160,
  y: 350,
  scale: 50,
  pressed: false,
};

let oGameMenuSettingButton = {
  width: 500,
  height: 100,
  x: 175,
  y: 225,
  scale: 50,
  pressed: false,
};

let oGameMenuMuteButton = {
  width: 70,
  height: 60,
  x: 220,
  y: 500,
};

let oGameMenuTransButton = {
  width: 70,
  height: 60,
  x: 310,
  y: 500,
};

let oGameMenuCreditButton = {
  width: 160,
  height: 60,
  x: 400,
  y: 500,
};

function gameMenuLoop() {
  gameLoop();

  gameMenuDisplay();
}

function gameMenuDisplay() {
  // DARKEN BACKGROUND
  oContext.fillStyle = "#00000082";
  oContext.fillRect(0, 0, oCanvas.width, oCanvas.height);

  oContext.fillStyle = "#000000c3";
  oContext.beginPath();
  oContext.moveTo(oCanvas.width / 6, 0);
  oContext.lineTo((oCanvas.width / 6) * 5, 0);
  oContext.lineTo((oCanvas.width / 6) * 5 - 60, oCanvas.height);
  oContext.lineTo(oCanvas.width / 6 - 60, oCanvas.height);
  oContext.closePath();
  oContext.fill();

  // QUIT BUTTON
  oGameMenuMenuButton.pressed = detectMouse(nMousePosX, nMousePosY, oGameMenuMenuButton);
  if (!oGameMenuMenuButton.pressed) {
    buttonStyle1(oGameMenuMenuButton.x, oGameMenuMenuButton.y, oGameMenuMenuButton.width, oGameMenuMenuButton.height, oGameMenuMenuButton.scale);
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 50px " + sSansSerif;
    oContext.fillText(oTrans.gameMenuQuit, oGameMenuMenuButton.x + oGameMenuMenuButton.width / 2, oGameMenuMenuButton.y + 65);
  } else {
    buttonStyle2(oGameMenuMenuButton.x, oGameMenuMenuButton.y, oGameMenuMenuButton.width, oGameMenuMenuButton.height, oGameMenuMenuButton.scale);
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 50px " + sSansSerif;
    oContext.fillText(
      oTrans.gameMenuQuit,
      oGameMenuMenuButton.x + oGameMenuMenuButton.width / 2,
      oGameMenuMenuButton.y + 65 + oGameMenuMenuButton.scale / 10,
    );
  }

  // Bouton de paramêtre
  oGameMenuSettingButton.pressed = detectMouse(nMousePosX, nMousePosY, oGameMenuSettingButton);
  if (!oGameMenuSettingButton.pressed) {
    buttonStyle1(
      oGameMenuSettingButton.x,
      oGameMenuSettingButton.y,
      oGameMenuSettingButton.width,
      oGameMenuSettingButton.height,
      oGameMenuSettingButton.scale,
    );
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 50px " + sSansSerif;
    oContext.fillText(oTrans.menuSetting, oGameMenuSettingButton.x + oGameMenuSettingButton.width / 2, oGameMenuSettingButton.y + 65);
  } else {
    buttonStyle2(
      oGameMenuSettingButton.x,
      oGameMenuSettingButton.y,
      oGameMenuSettingButton.width,
      oGameMenuSettingButton.height,
      oGameMenuSettingButton.scale,
    );
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 50px " + sSansSerif;
    oContext.fillText(
      oTrans.menuSetting,
      oGameMenuSettingButton.x + oGameMenuSettingButton.width / 2,
      oGameMenuSettingButton.y + 65 + oGameMenuSettingButton.scale / 10,
    );
  }

  // Bouton de crédits
  oCreditButton.pressed = detectMouse(nMousePosX, nMousePosY, oGameMenuCreditButton);
  if (!oCreditButton.pressed) {
    buttonStyle1(oGameMenuCreditButton.x, oGameMenuCreditButton.y, oCreditButton.width, oCreditButton.height, oCreditButton.scale);
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 25px " + sSansSerif;
    oContext.fillText(oTrans.credit, oGameMenuCreditButton.x + oCreditButton.width / 2 + 2, oGameMenuCreditButton.y + 37);
  } else {
    buttonStyle2(oGameMenuCreditButton.x, oGameMenuCreditButton.y, oCreditButton.width, oCreditButton.height, oCreditButton.scale);
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 25px " + sSansSerif;
    oContext.fillText(oTrans.credit, oGameMenuCreditButton.x + oCreditButton.width / 2 + 2, oGameMenuCreditButton.y + 37 + oCreditButton.scale / 10);
  }

  // Bouton couper l'audio
  oMuteButton.pressed = detectMouse(nMousePosX, nMousePosY, oGameMenuMuteButton);
  if (!oMuteButton.pressed) {
    buttonStyle1(oGameMenuMuteButton.x, oGameMenuMuteButton.y, oMuteButton.width, oMuteButton.height, oMuteButton.scale);
    oContext.drawImage(oMuteButton.image, oGameMenuMuteButton.x + 18, oGameMenuMuteButton.y + 12, 35, 35);
  } else {
    buttonStyle2(oGameMenuMuteButton.x, oGameMenuMuteButton.y, oMuteButton.width, oMuteButton.height, oMuteButton.scale);
    oContext.drawImage(oMuteButton.image, oGameMenuMuteButton.x + 18, oGameMenuMuteButton.y + 12 + oMuteButton.scale / 10, 35, 35);
  }

  // Bouton de traduction
  oTransButton.pressed = detectMouse(nMousePosX, nMousePosY, oGameMenuTransButton);
  if (!oTransButton.pressed) {
    buttonStyle1(oGameMenuTransButton.x, oGameMenuTransButton.y, oTransButton.width, oTransButton.height, oTransButton.scale);
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 25px " + sSansSerif;
    oContext.fillText(oTrans.lang, oGameMenuTransButton.x + oTransButton.width / 2 + 2, oGameMenuTransButton.y + 37);
  } else {
    buttonStyle2(oGameMenuTransButton.x, oGameMenuTransButton.y, oTransButton.width, oTransButton.height, oTransButton.scale);
    oContext.fillStyle = "#aeb6df";
    oContext.textAlign = "center";
    oContext.font = "bold 25px 'Kenney Future'";
    oContext.fillText(oTrans.lang, oGameMenuTransButton.x + oTransButton.width / 2 + 2, oGameMenuTransButton.y + 37 + oTransButton.scale / 10);
  }

  // Title
  oContext.textAlign = "left";
  oContext.fillStyle = "#3fe4d6";
  oContext.font = "bold 90px " + sSansSerif;
  oContext.fillText("Timergia", 180, 100);
  oContext.fillText("Casino", 175, 180);

  drawGameMenuX();
}

function drawGameMenuX() {
  let bHover = detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bHover) {
    oContext.drawImage(oGameMenuMenuX.imagePressed, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  } else {
    oContext.drawImage(oGameMenuMenuX.image, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function gameMenuOnClick() {
  gameMenuClickDetect();

  gameMenuQuitOnClick();

  detectPlayClick();
  gameMenuSettingOnClick();

  gameMenuDetectMuteClick();
  gameMenuDetectTransClick();
  gameMenuCreditsOnClick();
}

function gameMenuQuitOnClick() {
  let bClicked = detectMouse(nMousePosX, nMousePosY, oGameMenuMenuButton);

  if (bClicked) {
    sGameStatus = "menu";
  }
}
function gameMenuSettingOnClick() {
  let bClicked = detectMouse(nMousePosX, nMousePosY, oGameMenuSettingButton);

  if (bClicked) {
    sGameStatus = "settings";
    sPageSource = "game";
  }
}

function gameMenuDetectMuteClick() {
  let bClicked = detectMouse(nMousePosX, nMousePosY, oGameMenuMuteButton);

  if (bClicked && !bMuted) {
    oMuteButton.image.src = oMuteButton.srcMuted;
    bMuted = true;
  } else if (bClicked && bMuted) {
    oMuteButton.image.src = oMuteButton.src;
    bMuted = false;
  }
}

function gameMenuDetectTransClick() {
  let bClicked = detectMouse(nMousePosX, nMousePosY, oGameMenuTransButton);

  if (bClicked && lang === "fr") {
    lang = "en";
  } else if (bClicked && lang === "en") {
    lang = "ru";
  } else if (bClicked && lang === "ru") {
    lang = "fr";
  }
  oTrans = loadTranslations(lang);
}

function gameMenuCreditsOnClick() {
  let bClicked = detectMouse(nMousePosX, nMousePosY, oGameMenuCreditButton);

  if (bClicked) {
    sGameStatus = "credits";
    sPageSource = "game";
  }
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
function gameMenuOnKeyUp(event) {
  if (event.key === "Escape") {
    sGameStatus = "game";
  }
}
