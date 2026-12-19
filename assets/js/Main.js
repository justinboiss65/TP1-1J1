// NOTE: Le cour s'appelle animation et interactivité en jeu.. Des menus c'est pas mal ça non-?

// Constante pour un accès facile au canvas et au contexte 2D
const oCanvas = document.getElementById("canvas");
const ctx = oCanvas.getContext("2d");

// Déclare l'état de jeu, utilisé par les fonctions principales pour activer les différentes fonctionnalitées du jeu
let sGameStatus = "menu"; // Valeurs possibles: menu, game, inventory, gen, gameMenu, settings

// Fonction utilisé par les menus accessible de plusieurs endroits comme les crédits ou les paramêtres
let sPageSource; // "menu", "game"

// Variables pour entreposer les attributs de la souris
let nMousePosX;
let nMousePosY;
let bMouseDown = false;

// Variables pour contrôler le volume sonore du jeu
let bMuted = true;
let nMusicVolume = 1;
let nSoundVolume = 1;

// Déclaration des différents sons dans le jeu
// MUSIQUE D'ARRIÈRE PLAN
let oSoundBackground = new Audio();
oSoundBackground.src = "./assets/sounds/background.ogg";
oSoundBackground.loop = true;

// CLICK
let oSoundButtonClick1 = new Audio();
oSoundButtonClick1.src = "./assets/sounds/buttonClick.mp3";

let oSoundButtonClick2 = new Audio();
oSoundButtonClick2.src = "./assets/sounds/buttonClick.mp3";

// ÉLECTRICITÉ
let oSoundElectricity1 = new Audio();
oSoundElectricity1.src = "./assets/sounds/electricity.wav";

let oSoundElectricity2 = new Audio();
oSoundElectricity2.src = "./assets/sounds/electricity.wav";

let oSoundElectricity3 = new Audio();
oSoundElectricity3.src = "./assets/sounds/electricity.wav";

let oSoundElectricity4 = new Audio();
oSoundElectricity4.src = "./assets/sounds/electricity.wav";

let oSoundElectricity5 = new Audio();
oSoundElectricity5.src = "./assets/sounds/electricity.wav";

let oSoundElectricity6 = new Audio();
oSoundElectricity6.src = "./assets/sounds/electricity.wav";

let oSoundElectricity7 = new Audio();
oSoundElectricity7.src = "./assets/sounds/electricity.wav";

// Variable pour voir si la souris devrait être un pointeur
let bPointer = false;

// Variables pour les traductions
let lang = "fr"; // fr, en, ru
let oTrans = loadTranslations(lang);

// Constantes pour les polices de caractères
const sSansSerif = "'Kenney Future', 'Arial', sans-serif";
const sSegment = "'Segments', monospace";

// Constantes pour les couleurs
const oPalette = {
  screen1: "#aeb6df",
  screen2: "#848dd3",
  screen3: "#d38484",
  timee1: "#892be4",
  timee2: "#551b8c",
  timee3: "#3fe4d6",
};

// Déclaration des varibles des boutons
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

// Déclare les neufs parties d'un bouton non-appuyé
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

// Déclare les neufs parties d'un bouton appuyé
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

// Déclare les neufs parties du contour d'un bouton appuyé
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

// Variable qui contient l'arrière plan du jeu (Fait par Maxym)
let oGameBg = new Image();
oGameBg.src = "./assets/img/game_bg.webp";

//------------------------------------------------------------------------------//

// Charge le jeu après que la page HTML aie chargée
window.addEventListener("load", init);

// FONCTION D'INITIALISATION
// Active les fontions d'initialisations des différents scripts, ajoute les eventListeners requis, puis crée la boucle de jeu principale qui roule 60x/sec
function init() {
  loadPersistanceKeys();
  menuInit();
  settingsInit();
  soundsUpdateVolumes();
  oTrans = loadTranslations(lang);
  oCanvas.addEventListener("click", onClick);
  oCanvas.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mouseup", onMouseUp);
  window.addEventListener("keyup", onKeyUp);

  setInterval(savePersistenceKeys, 60000);
  setInterval(globalLoop, 1000 / 60);
}

function loadPersistanceKeys() {
  let oPersistenceKeysJson = localStorage.getItem("timergiaPersistenceKeys");

  if (oPersistenceKeysJson !== null) {
    let oPersistenceKeys = JSON.parse(oPersistenceKeysJson);

    // Variables principales
    bMuted = oPersistenceKeys.main.bMuted;
    nMusicVolume = oPersistenceKeys.main.nMusicVolume;
    nSoundVolume = oPersistenceKeys.main.nSoundVolume;
    lang = oPersistenceKeys.main.lang;

    // Variables de jeu
    nEnergy = oPersistenceKeys.game.nEnergy;
    for (let i = 0; i < oPersistenceKeys.game.oUpgrades.all.length; i++) {
      oUpgrades.all[i].discovered = oPersistenceKeys.game.oUpgrades.all[i].discovered;
      oUpgrades.all[i].level = oPersistenceKeys.game.oUpgrades.all[i].level;
    }
    oUpgrades.active = oPersistenceKeys.game.oUpgrades.active;
    oGameTimeeDisplay = oPersistenceKeys.game.oGameTimeeDisplay;
    oGameGenerator.cost = oPersistenceKeys.game.oGameGenerator.cost;

    // Variables du générateur
    nGambleAmount = oPersistenceKeys.gen.nGambleAmount;

    // Mets à jour les boost
    for (let i = 0; i < oUpgrades.all.length; i++)
      if (oUpgrades.active.find((x) => x.id === i)) {
        switch (oUpgrades.all[i].name) {
          case "torquoise":
            nClickBoost = oUpgrades.all[i].level + 1;
            break;
          case "green":
            // Tu as pas plus de chance après le lvl 50. Non le joueur ne le sait pas >:D
            if (oUpgrades.all[i].level <= 50) {
              nLuckBoost = oUpgrades.all[i].level * 0.5 + 1;
            }
            break;
          case "golden":
            nGlobalMultiplier = oUpgrades.all[i].level * 0.5 + 1.5;
            break;
        }
      }
  }
}

function savePersistenceKeys() {
  // CLÉES DE PERSISTANCES
  let oPersistenceKeys = {
    main: {
      bMuted: bMuted,
      nMusicVolume: nMusicVolume,
      nSoundVolume: nSoundVolume,
      lang: lang,
    },
    game: {
      nEnergy: nEnergy,
      oUpgrades: {
        all: [
          {
            discovered: oUpgrades.all[0].discovered,
            level: oUpgrades.all[0].level,
          },
          {
            discovered: oUpgrades.all[1].discovered,
            level: oUpgrades.all[1].level,
          },
          {
            discovered: oUpgrades.all[2].discovered,
            level: oUpgrades.all[2].level,
          },
          {
            discovered: oUpgrades.all[3].discovered,
            level: oUpgrades.all[3].level,
          },
          {
            discovered: oUpgrades.all[4].discovered,
            level: oUpgrades.all[4].level,
          },
        ],
        active: oUpgrades.active,
      },
      oGameTimeeDisplay: oGameTimeeDisplay,
      oGameGenerator: {
        cost: oGameGenerator.cost,
      },
    },
    gen: {
      nGambleAmount: nGambleAmount,
    },
  };

  localStorage.setItem("timergiaPersistenceKeys", JSON.stringify(oPersistenceKeys));
}

function clearSave() {
  // Variables de jeu
  nEnergy = 0;
  for (let i = 0; i < oUpgrades.all.length; i++) {
    oUpgrades.all[i].discovered = false;
    oUpgrades.all[i].level = 0;
  }
  oUpgrades.active = [];
  oGameTimeeDisplay = {
    pos: [
      {
        x: 0,
        y: 74,
        imageX: 15,
        imageY: 84,
        width: 156,
        height: 120,
        active: false,
        error: 0,
        cost: 0,
        animTime: 0,
      },
      {
        x: 0,
        y: 248,
        imageX: 15,
        imageY: 258,
        width: 156,
        height: 120,
        active: false,
        error: 0,
        cost: 1000,
        animTime: 0,
      },
      {
        x: 0,
        y: 420,
        imageX: 15,
        imageY: 430,
        width: 156,
        height: 120,
        active: false,
        error: 0,
        cost: 10000,
        animTime: 0,
      },
    ],
    imageWidth: 128,
    imageHeight: 85,
    height: 85,
  };
  oGameGenerator.cost = 50;

  // Variables du générateur
  nGambleAmount = 0;

  localStorage.removeItem("timergiaPersistenceKeys");
  console.log("Cleared save");
}

// Fonction qui met à jour le volumes des différents éléments sonores au début de la partie et lorsque les volumes changes
function soundsUpdateVolumes() {
  oSoundBackground.volume = nMusicVolume;

  oSoundButtonClick1.volume = nSoundVolume;
  oSoundButtonClick2.volume = nSoundVolume;

  oSoundElectricity1.volume = nSoundVolume;
  oSoundElectricity2.volume = nSoundVolume;
  oSoundElectricity3.volume = nSoundVolume;
  oSoundElectricity4.volume = nSoundVolume;
  oSoundElectricity5.volume = nSoundVolume;
  oSoundElectricity6.volume = nSoundVolume;
  oSoundElectricity7.volume = nSoundVolume;

  if (bMuted) {
    oSoundBackground.volume = 0;
    oSoundButtonClick1.volume = 0;
    oSoundButtonClick2.volume = 0;
    oSoundElectricity1.volume = 0;
    oSoundElectricity2.volume = 0;
    oSoundElectricity3.volume = 0;
    oSoundElectricity4.volume = 0;
    oSoundElectricity5.volume = 0;
    oSoundElectricity6.volume = 0;
    oSoundElectricity7.volume = 0;
  }
}

// BOUCLE GLOBALE
// Active les boucles des différents scripts puis charge la fonction pour changer la souris en pointeur
function globalLoop() {
  bPointer = false;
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
    case "inventory":
      inventoryLoop();
      break;
    case "gen":
      genLoop();
      break;
    case "gameMenu":
      gameMenuLoop();
      break;
  }
  mousePointer();
}

// FONCTION POUR DÉTECTER LA SOURIS
// Retourne une valeur true/false si la souris est dans la région rectangulaire défini par les paramêtres
function detectMouse(object) {
  if (nMousePosX >= object.x && nMousePosX <= object.x + object.width && nMousePosY >= object.y && nMousePosY <= object.y + object.height) {
    bPointer = true;

    return true;
  } else {
    return false;
  }
}

// FONCTION POUR DÉTECTER LA SOURIS SUR LE BOUTON MENU DE JEU
// Puisque le bouton menu de jeu est un trapèse, il faut modifier la détection. Au lieux de tracer une ligne droite pour chaque extrémité de la région, cette version modifié utilise une pente comme extrémité droite
function detectGameMenuMouse(nObjectX, nObjectY, nObjectWidth, nObjectHeight) {
  if (
    nMousePosX >= nObjectX &&
    nMousePosY + ((nObjectY + 57) * nMousePosX) / 38 <= ((nObjectX + 90) * (nObjectY + 57)) / 38 &&
    nMousePosY >= nObjectY &&
    nMousePosY <= nObjectY + nObjectHeight
  ) {
    bPointer = true;

    return true;
  } else {
    return false;
  }
}

// FONCTION GLOBALE DE CLICK
// Appelé par un eventListener, appelle les différentes fonctions OnClick des scripts basé sur l'état de jeu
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
    case "inventory":
      inventoryOnClick();
      break;
    case "gen":
      genOnClick();
      break;
    case "gameMenu":
      gameMenuOnClick();
      break;
  }
}

// FONCTION GLOBALE DE KEYUP
// Appelé par un eventListener, appelle les différentes fonctions OnKeyUp des scripts basé sur l'état de jeu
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
    case "inventory":
      inventoryOnKeyUp(event);
      break;
    case "gen":
      genOnKeyUp(event);
      break;
    case "gameMenu":
      gameMenuOnKeyUp(event);
      break;
  }
}

// FONCTION BOUGER LA SOURIS
// Appelé par un eventListener, store la position de la souris globalement lorsque la sourie se déplace. Permet aussi de faire fonctionner les sliders en relation avec onMouseDown()
function onMouseMove(event) {
  nMousePosX = event.offsetX;
  nMousePosY = event.offsetY;
  if (bMouseDown) {
    settingsSliderOnMouseDown();
  }
}

// FONCTION POUR CHANGER LA SOURIS
// Lorsque bPointer est true, on vérifie si le canvas a la classe "cursor-pointer". Si il ne l'a pas, on lui ajoute. Fait le contraire lorsque bPointer est false
function mousePointer() {
  if (bPointer && !oCanvas.classList.contains("cursor-pointer")) {
    oCanvas.classList.add("cursor-pointer");
  } else if (!bPointer && oCanvas.classList.contains("cursor-pointer")) {
    oCanvas.classList.remove("cursor-pointer");
  }
}

// FONCTION SOURIS APPUYÉ
// Lorsque la souris est appuyé, met bMouseDown à true. Si l'état de jeu est à "settings" et qu'un des sliders est en collision avec la souris met le slider.selected à true.
function onMouseDown() {
  bMouseDown = true;

  if (sGameStatus === "settings") {
    if (detectMouse(oParamMusicSlider.slider)) {
      oParamMusicSlider.slider.selected = true;
    }
    if (detectMouse(oParamSoundSlider.slider)) {
      oParamSoundSlider.slider.selected = true;
    }
  }
}

// FONCTION SOURIS LEVÉE
// Lorsque la souris est levée, met bMouseDown à false. Si l'état de jeu est à "settings", appelle la fonction settingsOnMouseUp()
function onMouseUp() {
  bMouseDown = false;

  if (sGameStatus === "settings") {
    settingsOnMouseUp();
  }
}

//-------------------------------//
// FONCTION D'ASSEMBLE DE BOUTON //
//-------------------------------//
// Basé sur une position, une taille et une échelle, la fonction construit un bouton en 9 partie. Seulement les sections au centre sont étirée pour garder les boutons consistants entre eux. L'échelle change la taille de tout le bouton.
function buttonStyle1(x, y, width, height, scale) {
  ctx.drawImage(aButtonStyle1[0].image, x, y, scale, scale);
  ctx.drawImage(aButtonStyle1[1].image, x + scale, y, width - 2 * scale, scale);
  ctx.drawImage(aButtonStyle1[2].image, x + width - scale, y, scale, scale);
  ctx.drawImage(aButtonStyle1[3].image, x, y + scale, scale, height - scale * 2);
  ctx.drawImage(aButtonStyle1[4].image, x + scale, y + scale, width - scale * 2, height - scale * 2);
  ctx.drawImage(aButtonStyle1[5].image, x + width - scale, y + scale, scale, height - scale * 2);
  ctx.drawImage(aButtonStyle1[6].image, x, y + height - scale, scale, scale);
  ctx.drawImage(aButtonStyle1[7].image, x + scale, y + height - scale, width - scale * 2, scale);
  ctx.drawImage(aButtonStyle1[8].image, x + width - scale, y + height - scale, scale, scale);
}
function buttonStyle2(x, y, width, height, scale) {
  y = y + scale / 10;
  ctx.drawImage(aButtonStyle2ol[0].image, x - scale / 10, y - scale / 10, scale + scale / 10, scale + scale / 10);
  ctx.drawImage(aButtonStyle2ol[1].image, x + scale, y - scale / 10, width - scale * 2, scale + scale / 10);
  ctx.drawImage(aButtonStyle2ol[2].image, x + width - scale, y - scale / 10, scale + scale / 10, scale + scale / 10);
  ctx.drawImage(aButtonStyle2ol[3].image, x - scale / 10, y + scale, scale + scale / 10, height - scale * 2);
  ctx.drawImage(aButtonStyle2ol[4].image, x + scale, y + scale, width - scale * 2, height - scale * 2);
  ctx.drawImage(aButtonStyle2ol[5].image, x + width - scale, y + scale, scale + scale / 10, height - scale * 2);
  ctx.drawImage(aButtonStyle2ol[6].image, x - scale / 10, y + height - scale, scale + scale / 10, scale + scale / 10);
  ctx.drawImage(aButtonStyle2ol[7].image, x + scale, y + height - scale, width - scale * 2, scale + scale / 10);
  ctx.drawImage(aButtonStyle2ol[8].image, x + width - scale, y + height - scale, scale + scale / 10, scale + scale / 10);

  ctx.drawImage(aButtonStyle2[0].image, x, y, scale, scale);
  ctx.drawImage(aButtonStyle2[1].image, x + scale, y, width - scale * 2, scale);
  ctx.drawImage(aButtonStyle2[2].image, x + width - scale, y, scale, scale);
  ctx.drawImage(aButtonStyle2[3].image, x, y + scale, scale, height - scale * 2);
  ctx.drawImage(aButtonStyle2[4].image, x + scale, y + scale, width - scale * 2, height - scale * 2);
  ctx.drawImage(aButtonStyle2[5].image, x + width - scale, y + scale, scale, height - scale * 2);
  ctx.drawImage(aButtonStyle2[6].image, x, y + height - scale, scale, scale);
  ctx.drawImage(aButtonStyle2[7].image, x + scale, y + height - scale, width - scale * 2, scale);
  ctx.drawImage(aButtonStyle2[8].image, x + width - scale, y + height - scale, scale, scale);
}

//---------------------//
// FORMATAGE D'ÉNERGIE //
//---------------------//
// Prends un nombre en paramêtre, pour chaque 10³ la fonction lui mets une abbréviation différente. Retourne un string avec le nombre formatté.
function formatBigNumber(number) {
  if (number < 1000) {
    shownNumber = number.toPrecision(3);
  } else if (number < 1000000) {
    shownNumber = (number / 1000).toPrecision(3) + "k";
  } else if (number < 1000000000) {
    shownNumber = (number / 1000000).toPrecision(3) + "m";
  } else if (number < 1000000000000) {
    shownNumber = (number / 1000000000).toPrecision(3) + "b";
  } else if (number < 1000000000000000) {
    shownNumber = (number / 1000000000000).toPrecision(3) + "Qa";
  } else if (number > 1000000000000000) {
    shownNumber = "∞";
    nEnergy = 1000000000000001;
  }
  return `${shownNumber}`;
}

//------------------//
// ANIMATION SMOOTH //
//------------------//
// Math.. trop de math..
// Crée une fonction cosinus avec une variation de ${variation}, une période de ${loopTime} et un x de ${obj.animTime}
// Lorsque ${obj.animTime} est égale à ${loopTime}, remet le ${obj.animTime} à 0
// (Fonction modélisé sur desmos avec l'aide d'une amie. (Cyrine))
function smoothAnimation(variation, obj, loopTime) {
  if (obj.animTime <= 0) {
    obj.animTime = loopTime;
  }
  obj.animTime--;

  let nOffset = (variation / 2) * (Math.cos((Math.PI / (loopTime / 2)) * obj.animTime) + 1);

  return nOffset;
}

//----------------------//
// FAIRE JOUER LES SONS //
//----------------------//
function soundButtonClick() {
  if (oSoundButtonClick1.paused) {
    oSoundButtonClick1.play();
  } else {
    oSoundButtonClick2.play();
  }
}

function soundElectricity() {
  if (oSoundElectricity1.paused) {
    oSoundElectricity1.play();
  } else if (oSoundElectricity2.paused) {
    oSoundElectricity2.play();
  } else if (oSoundElectricity3.paused) {
    oSoundElectricity3.play();
  } else if (oSoundElectricity4.paused) {
    oSoundElectricity4.play();
  } else if (oSoundElectricity5.paused) {
    oSoundElectricity5.play();
  } else if (oSoundElectricity6.paused) {
    oSoundElectricity6.play();
  } else if (oSoundElectricity7.paused) {
    oSoundElectricity7.play();
  }
}
