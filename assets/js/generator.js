//-----------//
// VARIABLES //
//-----------//
let nGambleAmount = 0;

let bGenGamble = false;

let nGambleAniPos = 15;

let oGenTimee = {
  x: 258,
  y: 50,
  width: 384,
  height: 255,
  id: -1,
  animTime: 0,
};

let oGenYesButton = {
  x: 450 - 50 - 80,
  y: 400,
  width: 80,
  height: 40,
};

let oGenNoButton = {
  x: 450 + 50,
  y: 400,
  width: 80,
  height: 40,
};

//----------------------//
// BOUCLE DU GÉNÉRATEUR //
//----------------------//
// Fonction qui roule 60 fois/sec lorsque l'état de jeu est a "gen"
function genLoop() {
  gameLoop();
  genDisplay();
}

function genDisplay() {
  // Assombri l'arrière plan
  ctx.fillStyle = "#00000082";
  ctx.fillRect(0, 0, oCanvas.width, oCanvas.height);

  drawGameMenuX();

  genDrawTimee();
  genDrawButtons();
  genDrawText();
}

function genDrawButtons() {
  let bYesHover = detectMouse(oGenYesButton);

  let nOffsetYes = 0;
  if (bYesHover) {
    nOffsetYes = 2;
  }
  ctx.fillStyle = "#36a752";
  ctx.strokeStyle = "#17703d";
  ctx.lineWidth = 5;
  ctx.fillRect(oGenYesButton.x, oGenYesButton.y + nOffsetYes, oGenYesButton.width, oGenYesButton.height - nOffsetYes);
  ctx.strokeRect(oGenYesButton.x, oGenYesButton.y + nOffsetYes, oGenYesButton.width, oGenYesButton.height - nOffsetYes);

  let bNoHover = detectMouse(oGenNoButton);
  let nOffsetNo = 0;

  if (bNoHover) {
    nOffsetNo = 2;
  }

  ctx.fillStyle = "#c82f9b";
  ctx.strokeStyle = "#9d2577";
  ctx.lineWidth = 5;
  ctx.fillRect(oGenNoButton.x, oGenNoButton.y + nOffsetNo, oGenNoButton.width, oGenNoButton.height - nOffsetNo);
  ctx.strokeRect(oGenNoButton.x, oGenNoButton.y + nOffsetNo, oGenNoButton.width, oGenNoButton.height - nOffsetNo);
}

function genDrawText() {
  ctx.fillStyle = oPalette.screen1;
  ctx.textAlign = "center";
  ctx.font = `25px ${sSansSerif}`;
  ctx.fillText(`${oTrans.gen.ask}`, 450, 370);
}

function genDrawTimee() {
  if (0 <= oGenTimee.id) {
    let nOffset = smoothAnimation(15, oGenTimee, 240);
    ctx.drawImage(oUpgrades.all[oGenTimee.id].image, oGenTimee.x, oGenTimee.y + nOffset, oGenTimee.width, oGenTimee.height);
  } else if (!bGenGamble) {
    let nOffset = smoothAnimation(15, oGenTimee, 240);
    ctx.drawImage(oUpgradeShadow, oGenTimee.x, oGenTimee.y + nOffset, oGenTimee.width, oGenTimee.height);
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
// Fonction qui s'active lorsqu'il y a un click sur le canvas et l'état de jeu est a "gen"
function genOnClick() {
  genButtonYesOnClick();
  genButtonNoOnClick();

  genQuitOnClick();
}

function genButtonYesOnClick() {
  let bClicked = !bGenGamble && oGenTimee.id === -1 ? detectMouse(oGenYesButton) : false;

  if (bClicked) {
    soundButtonClick();
    bGenGamble = true;
    nGambleAniPos = 20;
    nEnergy -= oGameGenerator.cost;
    genGamble();
  }
}
function genButtonNoOnClick() {
  let bClicked = !bGenGamble ? detectMouse(oGenNoButton) : false;

  if (bClicked) {
    soundButtonClick();
    sGameStatus = "game";
  }
}

function genQuitOnClick() {
  let bClicked = detectGameMenuMouse(oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    soundButtonClick();
    sGameStatus = "game";
  }
}

//----------------------------------------//
// ANIMATION ET CHOIX DE TIM-EE ALÉATOIRE //
//----------------------------------------//
function genGamble() {
  let nPreviousId = oGenTimee.id;

  while (oGenTimee.id === nPreviousId) {
    oGenTimee.id = Math.floor(Math.random() * oUpgrades.all.length);
  }
  nGambleAniPos--;

  if (nGambleAniPos > 0) {
    setTimeout(genGamble, 200);
  } else {
    if (nGambleAmount === 0) {
      nID = 0;
    } else {
      let nGenRngFinal = Math.floor(Math.random() * 100) + 1;

      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
      let nCommon = oUpgrades.all.filter((x) => x.rarity === "common").length;
      let nRare = oUpgrades.all.filter((x) => x.rarity === "rare").length;
      let nLegendary = oUpgrades.all.filter((x) => x.rarity === "legendary").length;
      console.log(nGenRngFinal);
      if (nGenRngFinal > 11 + nLuckBoost) {
        nID = Math.floor(Math.random() * nCommon);
      } else if (nGenRngFinal > 1 + nLuckBoost) {
        nID = nCommon + Math.floor(Math.random() * nRare);
      } else {
        nID = nCommon + nRare + Math.floor(Math.random() * nLegendary);
      }
    }

    oGenTimee.id = nID;

    if (oUpgrades.all[nID].discovered) {
      oUpgrades.all[nID].level++;
    } else {
      oUpgrades.all[nID].discovered = true;
    }
    if (oUpgrades.active.find((x) => x.id === nID)) {
      switch (oUpgrades.all[nID].name) {
        case "torquoise":
          nClickBoost = oUpgrades.all[nID].level + 1;
          break;
        case "green":
          // Tu as pas plus de chance après le lvl 50. Non le joueur ne le sait pas >:D
          if (oUpgrades.all[nID].level <= 50) {
            nLuckBoost = oUpgrades.all[nID].level * 0.5 + 1;
          }
          break;
        case "golden":
          nGlobalMultiplier = oUpgrades.all[nID].level * 0.5 + 1.5;
          break;
      }
    }

    setTimeout(genGambleEnd, 2000);
    bGenGamble = false;
  }
}

function genGambleEnd() {
  sGameStatus = "game";
  nGambleAmount++;
  oGameGenerator.cost += 50;
  oGenTimee.id = -1;
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
// Fonction qui s'active lorsqu'il y a une touche relaché et l'état de jeu est a "inventory"
function genOnKeyUp(event) {
  if (event.key === "Escape") {
    sGameStatus = "game";
  }
}
