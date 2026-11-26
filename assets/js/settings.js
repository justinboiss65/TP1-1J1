//-----------//
// VARIABLES //
//-----------//
let oParamMusicSlider = {
  x: 320,
  y: 210,
  width: 360,
  height: 5,
  slider: {
    x: 0,
    y: 0,
    width: 40,
    height: 40,
    selected: false,
  },
};

let oParamSoundSlider = {
  x: 320,
  y: 260,
  width: 360,
  height: 5,
  slider: {
    x: 0,
    y: 0,
    width: 40,
    height: 40,
    selected: false,
  },
};

//----------------//
// INITIALISATION //
//----------------//
function settingsInit() {
  oParamMusicSlider.slider.x = oParamMusicSlider.x + 40 * (nMusicVolume * 10 - 1) - 20;
  oParamMusicSlider.slider.y = oParamMusicSlider.y + 2 - 20;

  oParamSoundSlider.slider.x = oParamSoundSlider.x + 40 * (nSoundVolume * 10 - 1) - 20;
  oParamSoundSlider.slider.y = oParamSoundSlider.y + 2 - 20;
}

//--------//
// BOUCLE //
//--------//
function settingsLoop() {
  oContext.drawImage(oGameBg, 0, 0);
  drawGameMenuX();

  oContext.font = "90px " + sSansSerif;
  oContext.textAlign = "left";
  oContext.fillStyle = "#3fe4d6";
  oContext.fillText(`${oTrans.menuSetting}`, 50, 150);

  oContext.font = "20px " + sSansSerif;
  oContext.fillStyle = "#aeb6df";
  oContext.fillText(`${oTrans.paramMusic}`, 50, 220);
  oContext.fillText(`${oTrans.paramSound}`, 50, 270);

  paramDrawMusic();
  paramDrawSound();
}

function paramDrawMusic() {
  oContext.fillStyle = "#551b8c";
  oContext.fillRect(oParamMusicSlider.x, oParamMusicSlider.y, oParamMusicSlider.width, oParamMusicSlider.height);

  oContext.fillStyle = "#892be4";
  oContext.beginPath();
  oContext.moveTo(oParamMusicSlider.slider.x + 20, oParamMusicSlider.slider.y);
  oContext.lineTo(oParamMusicSlider.slider.x + 40, oParamMusicSlider.slider.y + 20);
  oContext.lineTo(oParamMusicSlider.slider.x + 20, oParamMusicSlider.slider.y + 40);
  oContext.lineTo(oParamMusicSlider.slider.x, oParamMusicSlider.slider.y + 20);
  oContext.closePath();
  oContext.fill();

  oContext.font = "20px " + sSansSerif;
  oContext.fillStyle = "#aeb6df";
  oContext.textAlign = "right";
  oContext.fillText(`${nMusicVolume * 10}0%`, 765, 220);
}

function paramDrawSound() {
  oContext.fillStyle = "#551b8c";
  oContext.fillRect(oParamSoundSlider.x, oParamSoundSlider.y, oParamSoundSlider.width, oParamSoundSlider.height);

  oContext.fillStyle = "#892be4";
  oContext.beginPath();
  oContext.moveTo(oParamSoundSlider.slider.x + 20, oParamSoundSlider.slider.y);
  oContext.lineTo(oParamSoundSlider.slider.x + 40, oParamSoundSlider.slider.y + 20);
  oContext.lineTo(oParamSoundSlider.slider.x + 20, oParamSoundSlider.slider.y + 40);
  oContext.lineTo(oParamSoundSlider.slider.x, oParamSoundSlider.slider.y + 20);
  oContext.closePath();
  oContext.fill();

  oContext.font = "20px " + sSansSerif;
  oContext.fillStyle = "#aeb6df";
  oContext.textAlign = "right";
  oContext.fillText(`${nSoundVolume * 10}0%`, 765, 270);
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function settingsOnClick() {
  settingsXOnClick();
}

function settingsXOnClick() {
  let bClicked = detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    if (sPageSource === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "menu";
    }
  }
}

function musicSliderOnMouseDown() {
  if (oParamMusicSlider.slider.selected && nMousePosX > oParamMusicSlider.x && nMousePosX < oParamMusicSlider.x + oParamMusicSlider.width) {
    oParamMusicSlider.slider.x = nMousePosX - 20;
    nMusicVolume = (Math.round((oParamMusicSlider.slider.x + 20 - oParamMusicSlider.x) / 40) + 1) / 10;
  }

  if (oParamSoundSlider.slider.selected && nMousePosX > oParamSoundSlider.x && nMousePosX < oParamSoundSlider.x + oParamSoundSlider.width) {
    oParamSoundSlider.slider.x = nMousePosX - 20;
    nSoundVolume = (Math.round((oParamSoundSlider.slider.x + 20 - oParamSoundSlider.x) / 40) + 1) / 10;
  }
}

function settingsOnMouseUp() {
  oParamMusicSlider.slider.selected = false;
  oParamSoundSlider.slider.selected = false;
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
function settingsOnKeyUp(event) {
  if (event.key === "Escape") {
    if (sPageSource === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "menu";
    }
  }
}
