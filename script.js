/* text */
const PORTFOLIO = [
  { id: "about", label: "01. ABOUT", text:
`Castro, Chadwick Alcander C.
Computer Science Student | Game & Software Developer

I am a BSCS student who likes making games, writing scripts, and not solving problems. I am still figuring a lot of things out, but I enjoy the challenge of building projects from scratch and working with other people to bring ideas to life.

// Note: This archive is not the whole "me" for I'm incomplete, per se. So! logs, builds and updates will be added in the future so stay tuned. Also, go play Z.A.T.O it's this portfolio's whole theme and inspiration. Thank you. Love the world and Everything in it <3` },


  { id: "projects", label: "02. PROJECTS", text:
`ECO (2D Roguelite)
Role: Lead Developer | Tech: Godot 4, GDScript, Aseprite
- Made a fast-paced, Soul Knight-inspired action roguelite focused on responsive combat, weapon recoil, and knockback.
- Built a random level generator that connects pre-made rooms into new dungeon layouts with rolling cloud shadows.
- Coded enemy AI and controls for both PC and mobile, leading a 6-person team across art and programming.

CITE Expo Game Development Competition (Nov 2024)
Role: One of the Project Lead & Main Dev | Tech: Godot Engine
- Won 1st place at the Nov 2024 CITE Expo hosted by PHINMA Saint Jude College.
- Built the main gameplay sections, designing and coding Levels 2 and 3, and put together the final team build.

Siege Engine (Current)
- 2D action-platformer made in Godot 4 featuring bow physics, grapple movement, and spearman combat.` },

  { id: "education", label: "03. EDUCATION", text:
`BS in Computer Science
Pamantasan ng Lungsod ng Maynila (2025–Present)

Senior High School — TVL-ICT
PHINMA Saint Jude College Manila (2023–2025)

Junior High School
Ramon Magsaysay High School (2019–2023)` },

  { id: "skills", label: "04. SKILLS", text:
`Languages           : C/C++, Java, GDScript, Mainly Python
Web                 : HTML5, CSS3, JavaScript
Engines & Frameworks: Godot 4, VSCode
Creative & Workflow : Aseprite, Canva, Git/GitHub, Figma, FL Studio` },

  { id: "hobbies", label: "05. HOBBIES", text:
`- Making Games in Godot 4
- Playing Games
- Making melodies and basslines in FL Studio
- Playing my Electric Guitar
- Reading Manga, Manhwa, Manhua you name it, also some novels
- Trying out Traditional Art` },

  { id: "contact", label: "06. CONTACT", text:
`Email    : pickm9904@gmail.com
Discord  : sxion__
Steam    : Xo_nN
Location : Quezon City, Philippines
Status   : NOT Open to game dev and coding projects, Next year probably, I'm tired--Very...` }
];

const SECRET = {
  id: "intercept",
  label: "07. UVB-76 [4625]",
  text:
`SIGNAL INTERCEPT // UVB-76 (56.07°N, 37.07°E)
Frequency: 4625 kHz (USB)
Live radio transmission from Povarovo, Russia, 8,290~ km away.

Decoded Transmission:
".. / .-.. --- ...- . / -.-- --- ..-"
Translation: "I LOVE YOU."
This was said here once, or so id like to think`
};

/* menu */
const menuList = document.getElementById("menu");
const textStage = document.getElementById("stage");
let typingTimer = null;
let secretUnlocked = false; //67 AHHAHHASHASHASH

function buildMenu() {
  menuList.innerHTML = "";
  for (let i = 0; i < PORTFOLIO.length; i++) {
    const section = PORTFOLIO[i];
    const listItem = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span class="marker">►</span>${section.label}`;
    button.addEventListener("click", function () {
      selectSection(i);
    });
    listItem.appendChild(button);
    menuList.appendChild(listItem);
  }
}

function selectSection(index) {
  const buttons = menuList.querySelectorAll("button");
  for (let i = 0; i < buttons.length; i++) {
    if (i === index) {
      buttons[i].classList.add("active");
    } else {
      buttons[i].classList.remove("active");
    }
  }
  typeText(PORTFOLIO[index].text);
}

/* texteffect */
function typeText(fullText) {
  clearInterval(typingTimer);
  textStage.innerHTML = "";

  const textNode = document.createTextNode("");
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  textStage.appendChild(textNode);
  textStage.appendChild(cursor);
  textStage.scrollTop = 0;

  let charIndex = 0;
  typingTimer = setInterval(function () {
    charIndex += 3; // 3 chars at a time or it takes forever
    if (charIndex >= fullText.length) {
      textNode.nodeValue = fullText;
      clearInterval(typingTimer);
    } else {
      textNode.nodeValue = fullText.slice(0, charIndex);
    }
  }, 14);
}

buildMenu();
selectSection(0);

/* morse */
const morseBox = document.getElementById("morse-box");
const morseText = document.getElementById("morse-text");
const frequencyLabel = document.getElementById("freq-toggle");
const radioIframe = document.getElementById("uvb-radio");

const MORSE_LOVE = ".. / .-.. --- ...- . / -.-- --- ..-";
const MORSE_ZATO = "--.. .- - ---";
const DOT_DURATION = 125;
let isBlinkingMorse = false;
let isRadioPlaying = false;

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// tama na
async function playMorse(code = MORSE_LOVE) {
  if (isBlinkingMorse) return;
  isBlinkingMorse = true;
  morseText.textContent = code;
  morseBox.classList.add("visible");
  await wait(300);

  for (let i = 0; i < code.length; i++) {
    const symbol = code[i];
    if (symbol === ".") {
      morseBox.classList.add("pulse");
      await wait(DOT_DURATION);
      morseBox.classList.remove("pulse");
      await wait(DOT_DURATION);
    } else if (symbol === "-") {
      morseBox.classList.add("pulse");
      await wait(DOT_DURATION * 3);
      morseBox.classList.remove("pulse");
      await wait(DOT_DURATION);
    } else if (symbol === " ") {
      await wait(DOT_DURATION * 2);
    } else if (symbol === "/") {
      await wait(DOT_DURATION * 3);
    }
  }

  await wait(500);
  morseBox.classList.remove("visible");
  isBlinkingMorse = false;
}

async function loopMorse() {
  await playMorse(MORSE_LOVE);
  const randomDelay = 8000 + Math.random() * 6000;
  setTimeout(loopMorse, randomDelay);
}
setTimeout(loopMorse, 2500);

morseBox.addEventListener("click", function () {
  playMorse(MORSE_LOVE);
});

/* "secrets" */
function sendRadioCommand(shouldPlay) {
  if (!radioIframe || !radioIframe.contentWindow) return;

  const command = shouldPlay ? "playVideo" : "pauseVideo";
  radioIframe.contentWindow.postMessage(
    JSON.stringify({ event: "command", func: command, args: [] }),
    "*"
  );
  radioIframe.contentWindow.postMessage(
    JSON.stringify({ event: "command", func: "setVolume", args: [volumeLevel * 20] }),
    "*"
  );
}

function toggleRadioStream(shouldPlay) {
  isRadioPlaying = shouldPlay;
  sendRadioCommand(shouldPlay);
}

const FREQUENCIES = ["4625 kHz", "1986 kHz // VORKUTA-5", "4625 kHz // UVB-76 LIVE"];
let currentFreqIndex = 0;

frequencyLabel.addEventListener("click", function () {
  if (!audioUnlocked) unlockAudio();

  currentFreqIndex = (currentFreqIndex + 1) % FREQUENCIES.length;
  frequencyLabel.textContent = FREQUENCIES[currentFreqIndex];

  if (currentFreqIndex === 1) {
    playMorse(MORSE_ZATO);
  } else {
    playMorse(MORSE_LOVE);
  }

  if (currentFreqIndex === 2) {
    bgMusic.pause();
    isRadioPlaying = true;
    if (audioOn) sendRadioCommand(true);
    if (!secretUnlocked) {
      secretUnlocked = true;
      PORTFOLIO.push(SECRET);
      buildMenu();
    }
    selectSection(PORTFOLIO.length - 1);
  } else if (isRadioPlaying) {
    toggleRadioStream(false);
    if (audioOn) bgMusic.play().catch(function () {});
  }
});

let typedKeys = "";
document.addEventListener("keydown", function (event) {
  if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;

  const key = event.key.toLowerCase();
  if (key === "m") {
    playMorse(MORSE_LOVE);
  }

  typedKeys += key;
  if (typedKeys.length > 4) {
    typedKeys = typedKeys.slice(-4);
  }

  if (typedKeys === "zato") {
    typedKeys = "";
    const previousText = frequencyLabel.textContent;
    frequencyLabel.textContent = "I LOVE THE WORLD AND EVERYTHING IN IT";
    playMorse(MORSE_LOVE);
    snowSpeedMultiplier = 2.6;

    setTimeout(function () {
      frequencyLabel.textContent = previousText;
      snowSpeedMultiplier = 1;
    }, 5500);
  }
});

/* ascii */
const ASCII_SHADES = "   ..,:;il!1+*#%@";
const DESKTOP_COLUMNS = 115;
const FRAME_INTERVAL = 1000 / 24; //low cuz my pc cant handle more
const TOTAL_SNOWFLAKES = 65;
const SNOW_SYMBOLS = ["*", "·", "."];

const rightPanel = document.getElementById("broadcast");
const asciiScreen = document.getElementById("ascii");
const bgVideo = document.getElementById("vid-intro");

const hiddenCanvas = document.createElement("canvas");
const canvasCtx = hiddenCanvas.getContext("2d", { willReadFrequently: true });
const fontMeasureCtx = document.createElement("canvas").getContext("2d");

let columns = 0;
let rows = 0;
let snowEnabled = true;
let snowSpeedMultiplier = 1;
let localFileWarned = false;

function resizeAsciiGrid() {
  const panelWidth = rightPanel.clientWidth;
  const panelHeight = rightPanel.clientHeight;
  if (!panelWidth || !panelHeight) return;

  const fontFamily = getComputedStyle(asciiScreen).fontFamily;
  fontMeasureCtx.font = `100px ${fontFamily}`;
  const charWidthRatio = fontMeasureCtx.measureText("M").width / 100;

  if (window.innerWidth < 720) {
    columns = 75;
  } else {
    columns = DESKTOP_COLUMNS;
  }

  //fitter
  const fontSize = Math.floor((panelWidth / (columns * charWidthRatio)) * 100) / 100 - 0.02;
  asciiScreen.style.fontSize = fontSize + "px";
  asciiScreen.style.lineHeight = fontSize + "px";
  rows = Math.floor(panelHeight / fontSize);

  hiddenCanvas.width = columns;
  hiddenCanvas.height = rows;
  createSnowflakes();
}

/* snow wowowoow */
let snowflakes = [];
function createSnowflakes() {
  snowflakes = [];
  for (let i = 0; i < TOTAL_SNOWFLAKES; i++) {
    snowflakes.push({
      x: Math.random() * columns,
      y: Math.random() * rows,
      fallSpeed: 3 + Math.random() * 5,
      swayWidth: 0.8 + Math.random() * 2,
      swaySpeed: 0.0005 + Math.random() * 0.001,
      swayOffset: Math.random() * Math.PI * 2,
      symbol: SNOW_SYMBOLS[Math.floor(Math.random() * SNOW_SYMBOLS.length)]
    });
  }
}

/* renderer */
let lastFrameTime = 0;
function renderLoop(currentTime) {
  requestAnimationFrame(renderLoop);
  if (currentTime - lastFrameTime < FRAME_INTERVAL) return;
  const deltaSeconds = (currentTime - lastFrameTime) / 1000;
  lastFrameTime = currentTime;

  const charGrid = new Array(columns * rows).fill(" ");

  if (bgVideo.readyState >= 2 && bgVideo.videoWidth) {
    const videoWidth = bgVideo.videoWidth;
    const videoHeight = bgVideo.videoHeight;
    const panelAspect = rightPanel.clientWidth / rightPanel.clientHeight;
    let cropWidth = videoWidth;
    let cropHeight = videoHeight;
    let cropX = 0;
    let cropY = 0;

    if (videoWidth / videoHeight > panelAspect) {
      cropWidth = videoHeight * panelAspect;
      cropX = (videoWidth - cropWidth) / 2;
    } else {
      cropHeight = videoWidth / panelAspect;
      cropY = (videoHeight - cropHeight) / 2;
    }
    canvasCtx.drawImage(bgVideo, cropX, cropY, cropWidth, cropHeight, 0, 0, columns, rows);

    try {
      const pixels = canvasCtx.getImageData(0, 0, columns, rows).data;
      for (let i = 0; i < columns * rows; i++) {
        const red = pixels[i * 4];
        const green = pixels[i * 4 + 1];
        const blue = pixels[i * 4 + 2];
        const brightness = 0.299 * red + 0.587 * green + 0.114 * blue;
        const adjusted = Math.pow(brightness / 255, 1.35); // crush the gray noise
        const shadeIndex = Math.round(adjusted * (ASCII_SHADES.length - 1));
        charGrid[i] = ASCII_SHADES[shadeIndex];
      }
    } catch (error) {
      if (!localFileWarned) {
        console.warn("Serve over http.");
        localFileWarned = true;
      }
    }
  }

  if (snowEnabled) {
    for (let i = 0; i < snowflakes.length; i++) {
      const flake = snowflakes[i];
      flake.y += flake.fallSpeed * snowSpeedMultiplier * deltaSeconds;
      if (flake.y >= rows) {
        flake.y = -1;
        flake.x = Math.random() * columns;
      }
      const swayX = flake.x + Math.sin(currentTime * flake.swaySpeed + flake.swayOffset) * flake.swayWidth;
      let colIndex = Math.round(swayX) % columns;
      if (colIndex < 0) colIndex += columns;
      const rowIndex = Math.floor(flake.y);
      if (rowIndex >= 0) {
        charGrid[rowIndex * columns + colIndex] = flake.symbol;
      }
    }
  }

  let finalOutput = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      finalOutput += charGrid[r * columns + c];
    }
    finalOutput += "\n";
  }
  asciiScreen.textContent = finalOutput;
}

/* vid */
function startVideo() {
  bgVideo.currentTime = 0;
  bgVideo.play().catch(function () {
    document.addEventListener("click", function () {
      bgVideo.play();
    }, { once: true });
  });
}

document.getElementById("btn-replay").addEventListener("click", startVideo);
document.getElementById("btn-snow").addEventListener("click", function () {
  snowEnabled = !snowEnabled;
});

window.addEventListener("resize", resizeAsciiGrid);
resizeAsciiGrid();
startVideo();
requestAnimationFrame(renderLoop);

/* music/sfx */
const bgMusic = document.getElementById("bgm-audio");
const clickSound = document.getElementById("sfx-click");
const audioButton = document.getElementById("btn-audio");
const volumeBar = document.getElementById("vol-bar");

let volumeLevel = 3; // 0 to 5
let audioOn = false;
let audioUnlocked = false;

function refreshVolume() {
  let filledBars = "";
  let emptyBars = "";
  for (let i = 0; i < volumeLevel; i++) filledBars += "█";
  for (let i = 0; i < 5 - volumeLevel; i++) emptyBars += "░";

  volumeBar.textContent = `VOL [${filledBars}${emptyBars}]`;
  bgMusic.volume = (volumeLevel / 5) * 0.6; // ost is way too loud at 1.0
  clickSound.volume = Math.min(1, (volumeLevel / 5) * 0.8 + 0.15);

  if (radioIframe && radioIframe.contentWindow) {
    radioIframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: "setVolume", args: [volumeLevel * 20] }),
      "*"
    );
  }
}

document.getElementById("btn-vol-down").addEventListener("click", function (event) {
  event.stopPropagation();
  if (!audioUnlocked) unlockAudio();
  volumeLevel = Math.max(0, volumeLevel - 1);
  refreshVolume();
});

document.getElementById("btn-vol-up").addEventListener("click", function (event) {
  event.stopPropagation();
  if (!audioUnlocked) unlockAudio();
  volumeLevel = Math.min(5, volumeLevel + 1);
  if (!audioOn && volumeLevel > 0) unlockAudio();
  refreshVolume();
});

function unlockAudio() {
  audioOn = true;
  audioUnlocked = true;
  audioButton.textContent = "[AUDIO: ON]";
  refreshVolume();
  if (isRadioPlaying) {
    toggleRadioStream(true);
  } else {
    bgMusic.play().catch(function () {});
  }
}

function toggleAudio() {
  if (!audioUnlocked) {
    unlockAudio();
    return;
  }
  audioOn = !audioOn;
  audioButton.textContent = audioOn ? "[AUDIO: ON]" : "[AUDIO: OFF]";
  if (audioOn) {
    if (isRadioPlaying) {
      toggleRadioStream(true);
    } else {
      bgMusic.play().catch(function () {});
    }
  } else {
    bgMusic.pause();
    sendRadioCommand(false);
  }
}

// unlock audio on first click for dramatic effect frfr
document.addEventListener("pointerdown", function (event) {
  if (event.target.closest("#btn-audio")) return;
  if (!audioUnlocked) unlockAudio();
}, { once: true });

audioButton.addEventListener("click", function (event) {
  event.stopPropagation();
  toggleAudio();
});

//fallback
function playClickSound() {
  if (!audioOn || volumeLevel === 0) return;
  const soundClone = clickSound.cloneNode();
  soundClone.volume = clickSound.volume;
  soundClone.play().catch(function () {});
}

document.addEventListener("click", function (event) {
  const clickedButton = event.target.closest("button");
  const clickedFreq = event.target.id === "freq-toggle";
  const clickedMorse = event.target.closest("#morse-box");
  if (clickedButton || clickedFreq || clickedMorse) {
    playClickSound();
  }
});

refreshVolume(); //sarap 500