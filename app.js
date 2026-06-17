// STATE-UL JOCULUI BUG HUNTERS
const gameState = {
  selectedAgeGroup: "8-12", // "under8" sau "8-12"
  scores: { team1: 0, team2: 0 },
  hints: { team1: 2, team2: 2 },
  activeTeam: 1, // 1 = Albastru, 2 = Roșu
  investigatedCubes: new Set(), // Reține ID-urile cuburilor investigate (1-12)
  cubesData: [], // Asocierile între cuburile fizice și cardurile din DB
  activeCard: null,
  activeCubeId: null,
  hintUsedThisTurn: false,
  timerInterval: null,
  timeRemaining: 180, // 3 minute în secunde
  selectedFixChoice: null,

  // Coordonatele roboților (rând, coloană) 0-indexed
  robots: {
    team1: { r: 3, c: 0 }, // BASE LEFT (A4/A5) starts at A4
    team2: { r: 4, c: 7 }  // BASE RIGHT (H4/H5) starts at H5
  },

  // Tiebreaker
  isTiebreaker: false,
  tiebreakerBuzzedTeam: null,
  tiebreakerCard: null,
  failedIdentification: false,
  failedFix: false
};

// COORDONATELE CUBURILOR PE TABLĂ (6 stânga, 6 dreapta)
const CUBE_COORDINATES = [
  { id: 1, coord: "B2", r: 1, c: 1 },
  { id: 2, coord: "C3", r: 2, c: 2 },
  { id: 3, coord: "B4", r: 3, c: 1 },
  { id: 4, coord: "C5", r: 4, c: 2 },
  { id: 5, coord: "B6", r: 5, c: 1 },
  { id: 6, coord: "C7", r: 6, c: 2 },
  { id: 7, coord: "G2", r: 1, c: 6 },
  { id: 8, coord: "F3", r: 2, c: 5 },
  { id: 9, coord: "G4", r: 3, c: 6 },
  { id: 10, coord: "F5", r: 4, c: 5 },
  { id: 11, coord: "G6", r: 5, c: 6 },
  { id: 12, coord: "F7", r: 6, c: 5 }
];

// COORDONATE ZONE SPECIALE
const SPECIAL_ZONES = {
  baseLeft: [{ r: 3, c: 0 }, { r: 4, c: 0 }], // A4, A5
  baseRight: [{ r: 3, c: 7 }, { r: 4, c: 7 }], // H4, H5
  componentsTop: [{ r: 0, c: 3 }, { r: 0, c: 4 }], // D1, E1
  componentsBottom: [{ r: 7, c: 3 }, { r: 7, c: 4 }] // D8, E8
};

// INITIALIZARE APLICATIE
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  initGrid();
  setupConfetti();
});

// INITIALIZARE GRILĂ DE JOC 8x8
function initGrid() {
  const gridContainer = document.getElementById("grid-container");
  gridContainer.innerHTML = "";

  const colLabels = ["A", "B", "C", "D", "E", "F", "G", "H"];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = document.createElement("div");
      cell.classList.add("grid-cell");

      const coordName = `${colLabels[c]}${r + 1}`;
      cell.setAttribute("data-coord", coordName);
      cell.setAttribute("data-row", r);
      cell.setAttribute("data-col", c);

      // Verificare zone speciale
      if (SPECIAL_ZONES.baseLeft.some(z => z.r === r && z.c === c)) {
        cell.classList.add("base-left");
      } else if (SPECIAL_ZONES.baseRight.some(z => z.r === r && z.c === c)) {
        cell.classList.add("base-right");
      }

      // Adăugare eveniment click pentru deplasare robot în simulator
      cell.addEventListener("click", () => handleCellClick(r, c));

      gridContainer.appendChild(cell);
    }
  }

  renderRobots();
  renderCubes();
}

// REDESENARE ROBOȚI PE TABLĂ
function renderRobots() {
  // Ștergem roboții existenți
  document.querySelectorAll(".robot-element").forEach(el => el.remove());

  // Render robot Echipa 1 (Albastru)
  const cell1 = getCellElement(gameState.robots.team1.r, gameState.robots.team1.c);
  if (cell1) {
    const robotEl = document.createElement("div");
    robotEl.classList.add("robot-element", "team-1-robot");
    robotEl.innerHTML = `
      <svg class="robot-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="45" width="50" height="40" rx="10" fill="#1e293b" stroke="#3b82f6" stroke-width="4"/>
        <rect class="accent-color" x="35" y="55" width="30" height="20" rx="5" fill="#3b82f6"/>
        <circle cx="35" cy="30" r="10" fill="#475569" stroke="#3b82f6" stroke-width="3"/>
        <circle cx="65" cy="30" r="10" fill="#475569" stroke="#3b82f6" stroke-width="3"/>
        <circle cx="35" cy="30" r="4" fill="#00ffff" class="eye-glow"/>
        <circle cx="65" cy="30" r="4" fill="#00ffff" class="eye-glow"/>
        <path d="M 40 15 L 50 5 L 60 15" stroke="#3b82f6" stroke-width="4" fill="none"/>
        <circle cx="50" cy="5" r="4" fill="#ef4444"/>
        <rect x="20" y="75" width="15" height="15" rx="4" fill="#0f172a"/>
        <rect x="65" y="75" width="15" height="15" rx="4" fill="#0f172a"/>
      </svg>
    `;
    cell1.appendChild(robotEl);
  }

  // Render robot Echipa 2 (Roșu)
  const cell2 = getCellElement(gameState.robots.team2.r, gameState.robots.team2.c);
  if (cell2) {
    const robotEl = document.createElement("div");
    robotEl.classList.add("robot-element", "team-2-robot");
    robotEl.innerHTML = `
      <svg class="robot-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="45" width="50" height="40" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="4"/>
        <rect class="accent-color" x="35" y="55" width="30" height="20" rx="5" fill="#ef4444"/>
        <circle cx="35" cy="30" r="10" fill="#475569" stroke="#ef4444" stroke-width="3"/>
        <circle cx="65" cy="30" r="10" fill="#475569" stroke="#ef4444" stroke-width="3"/>
        <circle cx="35" cy="30" r="4" fill="#ff4500" class="eye-glow"/>
        <circle cx="65" cy="30" r="4" fill="#ff4500" class="eye-glow"/>
        <path d="M 40 15 L 50 5 L 60 15" stroke="#ef4444" stroke-width="4" fill="none"/>
        <circle cx="50" cy="5" r="4" fill="#fbbf24"/>
        <rect x="20" y="75" width="15" height="15" rx="4" fill="#0f172a"/>
        <rect x="65" y="75" width="15" height="15" rx="4" fill="#0f172a"/>
      </svg>
    `;
    cell2.appendChild(robotEl);
  }
}

// DESENARE CUBURI PE TABLĂ
function renderCubes() {
  // Ștergem cuburile existente din grid
  document.querySelectorAll(".cube-element").forEach(el => el.remove());

  CUBE_COORDINATES.forEach(cube => {
    const cell = getCellElement(cube.r, cube.c);
    if (cell) {
      const cubeEl = document.createElement("div");
      cubeEl.classList.add("cube-element");
      cubeEl.setAttribute("data-cube-id", cube.id);

      if (gameState.investigatedCubes.has(cube.id)) {
        cubeEl.classList.add("cube-investigated");
        cubeEl.innerHTML = `<span class="cube-qr-icon">⚙️</span><span>${cube.id}</span>`;
      } else {
        cubeEl.innerHTML = `<span class="cube-qr-icon">🔳</span><span>${cube.id}</span>`;
        // Adăugare click pe cub pentru a iniția investigația în simulator
        cubeEl.addEventListener("click", (e) => {
          e.stopPropagation();
          triggerCubeInvestigation(cube.id);
        });
      }

      cell.appendChild(cubeEl);
    }
  });

  // Dacă este Tiebreaker activ, randează cubul bonus în centru
  if (gameState.isTiebreaker) {
    // Cubul bonus se pune la D4 (r:3, c:3) sau E5 (r:4, c:4)
    const bonusCell = getCellElement(3, 3);
    if (bonusCell && !document.querySelector(".bonus-cube")) {
      const bonusCube = document.createElement("div");
      bonusCube.classList.add("cube-element", "bonus-cube");
      bonusCube.style.background = "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)";
      bonusCube.style.borderColor = "#fff";
      bonusCube.style.boxShadow = "0 0 20px #fbbf24";
      bonusCube.innerHTML = `⭐`;
      bonusCube.addEventListener("click", () => {
        if (gameState.tiebreakerBuzzedTeam) {
          launchCardFlow(gameState.tiebreakerCard, "BONUS");
        } else {
          alert("Echipele trebuie să folosească Buzzer-ul mai întâi!");
        }
      });
      bonusCell.appendChild(bonusCube);
    }
  }
}

// EVENIMENT CLICK PE CELULĂ (DEPLASARE ROBOT)
function handleCellClick(r, c) {
  const activeRobot = gameState.activeTeam === 1 ? gameState.robots.team1 : gameState.robots.team2;

  // Verifică dacă este mutare adiacentă sau orice mutare în simulator (permitem orice mutare pentru simplitate)
  activeRobot.r = r;
  activeRobot.c = c;

  renderRobots();

  // Verifică dacă s-a mutat pe un cub
  const cubeOnCell = CUBE_COORDINATES.find(cube => cube.r === r && cube.c === c);
  if (cubeOnCell && !gameState.investigatedCubes.has(cubeOnCell.id)) {
    setTimeout(() => {
      triggerCubeInvestigation(cubeOnCell.id);
    }, 300);
  }
}

// INITIERE INVESTIGATIE CUB
function triggerCubeInvestigation(cubeId) {
  if (gameState.investigatedCubes.has(cubeId)) return;

  // Mută robotul echipei active pe acea poziție automat pentru UX
  const cube = CUBE_COORDINATES.find(c => c.id === cubeId);
  const activeRobot = gameState.activeTeam === 1 ? gameState.robots.team1 : gameState.robots.team2;
  activeRobot.r = cube.r;
  activeRobot.c = cube.c;
  renderRobots();

  const cubeCardAssociation = gameState.cubesData.find(d => d.cubeId === cubeId);
  if (!cubeCardAssociation) return;

  gameState.activeCubeId = cubeId;
  launchCardFlow(cubeCardAssociation.card, cubeId);
}

// INREGISTRARE EVENIMENTE UI
function setupEventListeners() {
  // --- ECRAN 1: AGE SELECTION ---
  document.getElementById("btn-age-under8").addEventListener("click", () => startGame("under8"));
  document.getElementById("btn-age-8to12").addEventListener("click", () => startGame("8-12"));

  // --- ECRAN 2: GAME BOARD ---
  document.getElementById("btn-trigger-camera").addEventListener("click", startCameraScanner);
  document.getElementById("btn-scanner-cancel").addEventListener("click", stopCameraScanner);
  document.getElementById("btn-go-home").addEventListener("click", () => {
    if (confirm("Sigur vrei să te întorci la ecranul de start? Toate punctele se vor pierde!")) {
      resetGame();
    }
  });

  // --- BOTTOM SHEET ACTION BUTTONS (INFORMAȚII ȘI NAVIGARE) ---
  document.getElementById("btn-sheet-next").addEventListener("click", handleSheetNext);
  document.getElementById("btn-use-hint").addEventListener("click", handleUseHint);

  // Butoane Întrebare (Corect / Bug)
  document.getElementById("btn-ans-correct").addEventListener("click", () => submitIdentification("CORRECT"));
  document.getElementById("btn-ans-bug").addEventListener("click", () => submitIdentification("BUG"));

  // --- ECRAN 7: END GAME & TIEBREAKER ---
  document.getElementById("btn-play-again").addEventListener("click", resetGame);
  document.getElementById("btn-buzzer-team1").addEventListener("click", () => triggerBuzzer(1));
  document.getElementById("btn-buzzer-team2").addEventListener("click", () => triggerBuzzer(2));
}

// INCEPERE JOC (SELECTARE VÂRSTĂ)
function startGame(ageGroup) {
  gameState.selectedAgeGroup = ageGroup;

  // Filtrare și alocare carduri
  const ageCards = CARD_DATABASE.filter(card => card.age_group === ageGroup);

  // Separă corecte și bug-uri pentru a respecta proporția de 8 correct, 4 bug-uri
  const correctCards = ageCards.filter(c => c.type === "CORRECT");
  const bugCards = ageCards.filter(c => c.type === "BUG");

  // Amestecare carduri
  const shuffledCorrect = shuffleArray([...correctCards]).slice(0, 8);
  const shuffledBugs = shuffleArray([...bugCards]).slice(0, 4);

  // Combină și amestecă cele 12 pentru alocarea pe cuburi
  const gamePool = shuffleArray([...shuffledCorrect, ...shuffledBugs]);

  // Asociază fiecare cub cu un card
  gameState.cubesData = CUBE_COORDINATES.map((cube, index) => {
    return {
      cubeId: cube.id,
      card: gamePool[index]
    };
  });

  // Setare text badge vârstă
  document.getElementById("current-age-badge").innerText = `Vârstă: ${ageGroup === "under8" ? "Sub 8 ani" : "8-12 ani"}`;

  // Resetează coordonate roboți la start
  gameState.robots.team1 = { r: 3, c: 0 }; // BASE LEFT
  gameState.robots.team2 = { r: 4, c: 7 }; // BASE RIGHT

  // Afișează tabla
  initGrid();
  updateScoreboard();
  showScreen("screen-game-board");
  setStatusBarText();
}

// PORNIRE FLUX CARD (BOTTOM SHEET OVERLAY)
function launchCardFlow(card, sourceName) {
  gameState.activeCard = card;
  gameState.hintUsedThisTurn = false;
  gameState.selectedFixChoice = null;
  gameState.failedIdentification = false;
  gameState.failedFix = false;

  // Resetează textul întrebării dacă a fost modificat anterior din cauza unei erori
  const qText = document.querySelector("#overlay-question .question-text");
  if (qText) {
    qText.innerText = "Este acest cod corect sau conține un bug?";
    qText.style.color = "";
  }

  // Setează titlul și contextul
  document.getElementById("sheet-card-id").innerText = `CUBUL ${sourceName} (${card.card_id})`;
  document.getElementById("sheet-context").innerText = card.context_text;

  // Ascunde elementele din pașii următori
  document.getElementById("overlay-question").style.display = "none";
  document.getElementById("overlay-bug-fix").style.display = "none";
  document.getElementById("overlay-result").style.display = "none";
  document.getElementById("sheet-timer").style.display = "none";
  document.getElementById("hint-clue-display").style.display = "none";

  // Afișează butonul de indiciu, dar dezactivat pe ecranul inițial
  const hintBtn = document.getElementById("btn-use-hint");
  hintBtn.style.display = "flex";
  hintBtn.disabled = true;

  // Randare blocuri Scratch
  renderScratchBlocks(card.blocks);

  // Afișează bottom sheet-ul
  document.getElementById("card-sheet-overlay").classList.add("active");

  // Setează butonul din dreapta jos pe starea "Înainte"
  const nextBtn = document.getElementById("btn-sheet-next");
  nextBtn.style.display = "flex";
  nextBtn.innerHTML = `<span>Analizează Codul</span> <span>➡️</span>`;
  nextBtn.setAttribute("data-state", "read");
}

// RENDERING BLOCURI SCRATCH
function renderScratchBlocks(blocks, highlightBugIndex = null) {
  const container = document.getElementById("sheet-code-container");
  container.innerHTML = "";

  blocks.forEach((block, idx) => {
    const blockEl = document.createElement("div");
    blockEl.classList.add("scratch-block", `block-${block.type}`);

    if (block.indent) {
      blockEl.classList.add("block-indented");
    }

    // Evidențiere cu roșu dacă este confirmat bug-ul
    if (highlightBugIndex !== null && idx === highlightBugIndex) {
      blockEl.classList.add("buggy-highlight");
    }

    blockEl.innerHTML = `
      <span class="scratch-block-icon">${block.icon}</span>
      <span>${block.text}</span>
    `;

    container.appendChild(blockEl);
  });

  // Setează opacitatea containerului la 100% implicit
  container.style.opacity = "1";
}

// NAVIGARE ȘI GESTIUNE EVENIMENTE ÎN BOTTOM SHEET
function handleSheetNext() {
  const btn = document.getElementById("btn-sheet-next");
  const state = btn.getAttribute("data-state");

  if (state === "read") {
    // Trecem la pasul 4: Întrebare
    document.getElementById("sheet-code-container").style.opacity = "0.5";
    document.getElementById("overlay-question").style.display = "flex";

    // Activează indiciul
    const hintBtn = document.getElementById("btn-use-hint");
    hintBtn.disabled = false;

    btn.style.display = "none"; // Ascundem butonul Înainte până se răspunde la întrebare
  }
  else if (state === "save") {
    // Salvăm corectura selectată
    if (gameState.selectedFixChoice === null) return;
    submitBugFix();
  }
  else if (state === "close") {
    // Închidem bottom sheet-ul și finalizăm tura
    closeCardFlow();
  }
}

// PASUL 4: DECIZIE CORECT / BUG
function submitIdentification(answer) {
  const isBugInDb = gameState.activeCard.type === "BUG";
  const qText = document.querySelector("#overlay-question .question-text");

  if (answer === "BUG") {
    if (isBugInDb) {
      // Identificare corectă a bug-ului -> Trecem la pasul 6 (Fixing)
      startBugFixEditor();
    } else {
      // Alarmă falsă (era corect, dar s-a spus BUG) -> Blocăm pe aceeași întrebare
      gameState.failedIdentification = true;
      triggerShakeEffect(document.getElementById("overlay-question"));
      if (qText) {
        qText.innerText = "Incorect! Acest cod este complet corect.";
        qText.style.color = "var(--bug-red)";
      }
    }
  } else {
    // S-a selectat CORECT
    if (!isBugInDb) {
      // Identificare corectă a unui cod CORECT -> +1 punct dacă nu a greșit anterior și nu a folosit indiciu
      let pts = 1;
      if (gameState.hintUsedThisTurn || gameState.failedIdentification) {
        pts = 0;
      }
      showResultScreen(pts, "SUCCESS", pts > 0 ? "Corect! Codul funcționează perfect." : "Corect în cele din urmă!");
    } else {
      // A ratat bug-ul -> Blocăm pe aceeași întrebare
      gameState.failedIdentification = true;
      triggerShakeEffect(document.getElementById("overlay-question"));
      if (qText) {
        qText.innerText = "Incorect! Acest cod conține un bug.";
        qText.style.color = "var(--bug-red)";
      }
    }
  }
}

// PASUL 5: REPARARE BUG (EDITOR & CRONOMETRU)
function startBugFixEditor() {
  // Ascunde întrebarea, activează ecranul de reparare
  document.getElementById("overlay-question").style.display = "none";
  document.getElementById("overlay-bug-fix").style.display = "flex";
  document.getElementById("btn-use-hint").style.display = "none"; // Ascundem butonul de indiciu în editor

  // Resetează titlul de instrucțiune pentru alegeri dacă a fost modificat de la o eroare anterioară
  const title = document.querySelector(".choices-grid-title");
  if (title) {
    title.innerText = "Alege blocul corect din cele 4 variante de mai jos:";
    title.style.color = "";
  }

  // Reactivăm codul la 100% și evidențiem blocul greșit
  const codeContainer = document.getElementById("sheet-code-container");
  codeContainer.style.opacity = "1";
  renderScratchBlocks(gameState.activeCard.blocks, gameState.activeCard.bug_block_index);

  // Generare opțiuni de răspuns
  renderFixChoices();

  // Pornire cronometru de 3 minute (180s)
  const timerDisplay = document.getElementById("sheet-timer");
  timerDisplay.style.display = "block";
  timerDisplay.classList.remove("warning");
  gameState.timeRemaining = 180;
  timerDisplay.innerText = "03:00";

  clearInterval(gameState.timerInterval);
  gameState.timerInterval = setInterval(() => {
    gameState.timeRemaining--;

    const minutes = Math.floor(gameState.timeRemaining / 60);
    const seconds = gameState.timeRemaining % 60;
    timerDisplay.innerText = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    // Avertisment la sub 30 secunde
    if (gameState.timeRemaining <= 30) {
      timerDisplay.classList.add("warning");
    }

    if (gameState.timeRemaining <= 0) {
      clearInterval(gameState.timerInterval);
      // Auto-submit pe expirare (se consideră identificat, dar fără remediere = +1 punct)
      submitTimeout();
    }
  }, 1000);

  // Setare buton din dreapta jos
  const nextBtn = document.getElementById("btn-sheet-next");
  nextBtn.style.display = "flex";
  nextBtn.innerHTML = `<span>Salvează</span> <span>💾</span>`;
  nextBtn.setAttribute("data-state", "save");
  nextBtn.disabled = true; // Dezactivat până se face o selecție
}

// RENDERING OPȚIUNI DE CORECTARE
function renderFixChoices() {
  const container = document.getElementById("editor-choices");
  container.innerHTML = "";

  gameState.activeCard.answer_choices.forEach(choice => {
    const card = document.createElement("div");
    card.classList.add("editor-choice-card");

    const blockEl = document.createElement("div");
    blockEl.classList.add("scratch-block", `block-${choice.type}`);
    blockEl.innerHTML = `
      <span class="scratch-block-icon">${choice.icon}</span>
      <span>${choice.text}</span>
    `;

    card.appendChild(blockEl);

    card.addEventListener("click", () => {
      document.querySelectorAll(".editor-choice-card").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
      gameState.selectedFixChoice = choice;
      document.getElementById("btn-sheet-next").disabled = false; // Activăm butonul de salvare
    });

    container.appendChild(card);
  });
}

// EXPIRARE TIMP IN EDITOR
function submitTimeout() {
  // Doar identificare = +1 punct
  showResultScreen(1, "PARTIAL", "Timpul a expirat! Ați primit +1 punct doar pentru identificarea bug-ului.");
}

// VALIDARE REPARARE BUG (BUTONUL SALVEAZĂ)
function submitBugFix() {
  const card = gameState.activeCard;
  const choice = gameState.selectedFixChoice;

  if (choice.text === card.answer_correct) {
    clearInterval(gameState.timerInterval);

    // Calculăm punctele obținute:
    // Succes din prima: 3 puncte (sau 1 cu indiciu)
    // Dacă a greșit identificarea sau a greșit remedierea, primește doar 1 punct (pentru identificare)
    // Dacă a greșit ambele inițial, primește 0 puncte
    let pts = 3;
    if (gameState.hintUsedThisTurn) {
      pts = 1;
    }
    if (gameState.failedIdentification || gameState.failedFix) {
      pts = 1;
    }
    if (gameState.failedIdentification && gameState.failedFix) {
      pts = 0;
    }

    showResultScreen(pts, "SUCCESS", pts > 0 ? "Felicitări! Reparație complet corectă." : "Rezolvat în cele din urmă! (0 puncte)");
  }
  else {
    // Remediat greșit -> Blocăm pe același ecran pentru a încerca din nou
    gameState.failedFix = true;
    triggerShakeEffect(document.getElementById("overlay-bug-fix"));

    const title = document.querySelector(".choices-grid-title");
    if (title) {
      title.innerText = "Remediere incorectă! Încearcă o altă variantă:";
      title.style.color = "var(--bug-red)";
    }

    // Animație pentru deselectarea cardului greșit
    document.querySelectorAll(".editor-choice-card").forEach(el => {
      if (el.classList.contains("selected")) {
        el.style.borderColor = "var(--bug-red)";
        el.style.background = "rgba(226, 75, 74, 0.1)";
        setTimeout(() => {
          el.classList.remove("selected");
          el.style.borderColor = "";
          el.style.background = "";
        }, 1000);
      }
    });

    gameState.selectedFixChoice = null;
    document.getElementById("btn-sheet-next").disabled = true;
  }
}

// AFISARE ECRAN REZULTATE (PASUL 7)
function showResultScreen(points, status, descriptionText) {
  // Ascundem alte panouri din bottom-sheet
  document.getElementById("overlay-question").style.display = "none";
  document.getElementById("overlay-bug-fix").style.display = "none";
  document.getElementById("sheet-timer").style.display = "none";
  document.getElementById("btn-use-hint").style.display = "none";

  const resultOverlay = document.getElementById("overlay-result");
  resultOverlay.style.display = "flex";

  const iconEl = document.getElementById("result-icon");
  const titleEl = document.getElementById("result-title");
  const pointsEl = document.getElementById("result-points");
  const solutionBox = document.getElementById("result-solution");

  // Setare detalii vizuale
  pointsEl.innerText = `+${points} Puncte`;

  // Alocăm punctele echipei active (doar dacă nu suntem în tiebreaker)
  if (!gameState.isTiebreaker) {
    if (gameState.activeTeam === 1) {
      gameState.scores.team1 += points;
    } else {
      gameState.scores.team2 += points;
    }
    updateScoreboard();
  }

  // Configurare icon și titlu
  if (status === "SUCCESS") {
    iconEl.innerText = "🎉";
    titleEl.innerText = "Excelent!";
    titleEl.style.color = "#10b981";
    triggerConfettiExplosion();
  } else if (status === "PARTIAL") {
    iconEl.innerText = "✅";
    titleEl.innerText = "Identificat!";
    titleEl.style.color = "#34d399";
  } else {
    iconEl.innerText = "❌";
    titleEl.innerText = "Incorect!";
    titleEl.style.color = "#ef4444";
    triggerShakeEffect(document.querySelector(".bottom-sheet"));
  }

  // Setează descrierea suplimentară
  const descEl = document.createElement("p");
  descEl.style.fontSize = "1rem";
  descEl.style.color = "var(--text-secondary)";
  descEl.style.marginTop = "0.5rem";
  descEl.innerText = descriptionText;

  // Ștergem descrierile vechi
  const oldDesc = resultOverlay.querySelector(".res-desc");
  if (oldDesc) oldDesc.remove();
  descEl.classList.add("res-desc");
  resultOverlay.insertBefore(descEl, pointsEl);

  // Afișarea soluției corecte
  if (gameState.activeCard.type === "BUG") {
    solutionBox.style.display = "flex";
    const solBlockContainer = document.getElementById("result-solution-block");
    solBlockContainer.innerHTML = "";

    // Căutăm varianta corectă din choices
    const correctChoice = gameState.activeCard.answer_choices.find(c => c.text === gameState.activeCard.answer_correct);
    if (correctChoice) {
      const blockEl = document.createElement("div");
      blockEl.classList.add("scratch-block", `block-${correctChoice.type}`);
      blockEl.innerHTML = `
        <span class="scratch-block-icon">${correctChoice.icon}</span>
        <span>${correctChoice.text}</span>
      `;
      solBlockContainer.appendChild(blockEl);
    }
  } else {
    solutionBox.style.display = "none";
  }

  // Setare buton Înainte
  const nextBtn = document.getElementById("btn-sheet-next");
  nextBtn.style.display = "flex";

  if (gameState.isTiebreaker) {
    nextBtn.innerHTML = `<span>Finalizează Departajarea</span> <span>➡️</span>`;
    nextBtn.setAttribute("data-state", "close");

    // Rezolvare tiebreaker direct
    setTimeout(() => {
      handleTiebreakerResolution(points, status);
    }, 100);
  } else {
    nextBtn.innerHTML = `<span>Următoarea echipă</span> <span>➡️</span>`;
    nextBtn.setAttribute("data-state", "close");
  }
}

// INCHIDERE CARD FLOW ȘI SCHIMBARE TURA
function closeCardFlow() {
  document.getElementById("card-sheet-overlay").classList.remove("active");

  // Marcăm cubul curent ca investigat
  if (gameState.activeCubeId && gameState.activeCubeId !== "BONUS") {
    gameState.investigatedCubes.add(gameState.activeCubeId);
    gameState.investigatedCubesCount++;
    renderCubes();
  }

  // Schimbă tura
  if (!gameState.isTiebreaker) {
    gameState.activeTeam = gameState.activeTeam === 1 ? 2 : 1;
    setStatusBarText();
    checkGameEndCondition();
  }
}

// FOLOSIRE INDICII
function handleUseHint() {
  const team = gameState.activeTeam;
  const hintsCount = team === 1 ? gameState.hints.team1 : gameState.hints.team2;

  if (hintsCount > 0) {
    // Scade contorul de indicii
    if (team === 1) {
      gameState.hints.team1--;
    } else {
      gameState.hints.team2--;
    }

    gameState.hintUsedThisTurn = true;
    updateScoreboard();

    // Afișează indiciul
    const clueBox = document.getElementById("hint-clue-display");
    clueBox.innerText = `💡 Indiciu: ${gameState.activeCard.hint_text}`;
    clueBox.style.display = "block";

    // Dezactivează butonul
    document.getElementById("btn-use-hint").disabled = true;
  }
}

// ACTUALIZARE PANOU SCOR ȘI INDICII
function updateScoreboard() {
  document.getElementById("team1-score").innerText = gameState.scores.team1;
  document.getElementById("team2-score").innerText = gameState.scores.team2;

  // Randează becurile pentru Echipa 1
  let hintsHtml1 = "";
  for (let i = 0; i < 2; i++) {
    hintsHtml1 += i < gameState.hints.team1 ? "💡 " : "⚫ ";
  }
  document.getElementById("team1-hints").innerText = hintsHtml1.trim();

  // Randează becurile pentru Echipa 2
  let hintsHtml2 = "";
  for (let i = 0; i < 2; i++) {
    hintsHtml2 += i < gameState.hints.team2 ? "💡 " : "⚫ ";
  }
  document.getElementById("team2-hints").innerText = hintsHtml2.trim();
}

// SETARE TEXT STATUS BAR IN SUBSOL
function setStatusBarText() {
  const bar = document.getElementById("game-status-bar");

  if (gameState.activeTeam === 1) {
    bar.className = "status-bar-footer team-1-turn";
    bar.innerText = "🟢 Rândul Echipei Albastre — Scanează un cub cu robotul!";
  } else {
    bar.className = "status-bar-footer team-2-turn";
    bar.innerText = "🔴 Rândul Echipei Roșii — Scanează un cub cu robotul!";
  }
}

// VERIFICARE CONDITIE DE FINAL DE JOC
function checkGameEndCondition() {
  if (gameState.investigatedCubesCount >= 12) {
    // Final de joc!
    setTimeout(() => {
      endGame();
    }, 600);
  }
}

// FINALIZARE JOC (ECRANUL 7)
function endGame() {
  showScreen("screen-end-game");

  const score1 = gameState.scores.team1;
  const score2 = gameState.scores.team2;

  document.getElementById("final-score-team1").innerText = score1;
  document.getElementById("final-score-team2").innerText = score2;

  const banner = document.getElementById("final-winner-banner");
  const tiebreakerPanel = document.getElementById("tiebreaker-panel");

  if (score1 > score2) {
    banner.innerText = "🏆 Echipa Albastră Câștigă!";
    banner.style.color = "#60a5fa";
    tiebreakerPanel.style.display = "none";
  } else if (score2 > score1) {
    banner.innerText = "🏆 Echipa Roșie Câștigă!";
    banner.style.color = "#f87171";
    tiebreakerPanel.style.display = "none";
  } else {
    // Egalitate -> Declanșăm Tiebreaker
    banner.innerText = "🔥 Egalitate! Fază de departajare! 🔥";
    banner.style.color = "#ef4444";
    tiebreakerPanel.style.display = "flex";

    // Pregătim runda de tiebreaker
    setupTiebreaker();
  }
}

// CONFIGURARE RUNDĂ TIEBREAKER
function setupTiebreaker() {
  gameState.isTiebreaker = true;
  gameState.tiebreakerBuzzedTeam = null;

  // Selectează un card de tip BUG pentru vârsta curentă care să fie folosit drept bonus
  const ageCards = CARD_DATABASE.filter(card => card.age_group === gameState.selectedAgeGroup && card.type === "BUG");
  gameState.tiebreakerCard = shuffleArray([...ageCards])[0]; // Selectăm un bug aleatoriu

  // Resetează starea buzzerelor
  document.getElementById("btn-buzzer-team1").disabled = false;
  document.getElementById("btn-buzzer-team2").disabled = false;

  // Randează cubul bonus în centru
  renderCubes();
}

// DECLANȘARE BUZZER TIEBREAKER
function triggerBuzzer(teamId) {
  if (gameState.tiebreakerBuzzedTeam !== null) return;

  gameState.tiebreakerBuzzedTeam = teamId;
  gameState.activeTeam = teamId;

  // Blochează celălalt buzzer
  document.getElementById("btn-buzzer-team1").disabled = true;
  document.getElementById("btn-buzzer-team2").disabled = true;

  const teamName = teamId === 1 ? "Echipa Albastră" : "Echipa Roșie";
  alert(`🔔 ${teamName} a apăsat buzzer-ul! Faceți click pe steaua aurie din centrul tablei pentru a scana cubul bonus.`);

  // Navigăm înapoi la tablă pentru a lăsa echipa să rezolve cubul bonus
  showScreen("screen-game-board");

  const status = document.getElementById("game-status-bar");
  status.className = teamId === 1 ? "status-bar-footer team-1-turn" : "status-bar-footer team-2-turn";
  status.innerText = `🔥 DEPARTAJARE: ${teamName} trebuie să scaneze cubul din centru!`;
}

// REZOLVARE TIEBREAKER DUPĂ SALVAREA RĂSPUNSULUI
function handleTiebreakerResolution(points, status) {
  gameState.isTiebreaker = false;
  const buzzedTeam = gameState.tiebreakerBuzzedTeam;
  const opponentTeam = buzzedTeam === 1 ? 2 : 1;

  const winner = (status === "SUCCESS") ? buzzedTeam : opponentTeam;
  const winnerName = winner === 1 ? "Echipa Albastră" : "Echipa Roșie";

  setTimeout(() => {
    showScreen("screen-end-game");
    const banner = document.getElementById("final-winner-banner");
    banner.innerText = `🏆 ${winnerName} câștigă faza de departajare și meciul!`;
    banner.style.color = winner === 1 ? "#60a5fa" : "#f87171";
    document.getElementById("tiebreaker-panel").style.display = "none";
    triggerConfettiExplosion();
  }, 1000);
}

// RESETARE COMPLETĂ JOC
function resetGame() {
  gameState.scores = { team1: 0, team2: 0 };
  gameState.hints = { team1: 2, team2: 2 };
  gameState.activeTeam = 1;
  gameState.investigatedCubes.clear();
  gameState.investigatedCubesCount = 0;
  gameState.isTiebreaker = false;
  gameState.tiebreakerBuzzedTeam = null;
  gameState.tiebreakerCard = null;

  // Elimină cubul bonus
  const bonus = document.querySelector(".bonus-cube");
  if (bonus) bonus.remove();

  showScreen("screen-age-select");
}

// CAMERA SCANNER: PORNIRE STREAM VIDEO & DECODARE
let localVideoStream = null;
let animationFrameId = null;

function startCameraScanner() {
  const overlay = document.getElementById("camera-scanner");
  const video = document.getElementById("scanner-video");

  overlay.style.display = "flex";

  navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
    .then(stream => {
      localVideoStream = stream;
      video.srcObject = stream;
      video.setAttribute("playsinline", true); // iOS compatibility
      video.play();

      // Start loop-ul de citire frame-uri
      animationFrameId = requestAnimationFrame(tickScanner);
    })
    .catch(err => {
      console.error("Nu s-a putut accesa camera:", err);
      alert("Nu s-a putut accesa camera video. Vă rugăm să folosiți Simulatorul (apăsați direct pe cuburile de pe tablă).");
      overlay.style.display = "none";
    });
}

function stopCameraScanner() {
  const overlay = document.getElementById("camera-scanner");
  overlay.style.display = "none";

  if (localVideoStream) {
    localVideoStream.getTracks().forEach(track => track.stop());
    localVideoStream = null;
  }
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}

// CITIRE CADRU VIDEO ȘI ANALIZĂ QR CU jsQR
function tickScanner() {
  const video = document.getElementById("scanner-video");

  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    // Creare canvas temporar în memorie
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // Rulare detectare jsQR
    if (typeof jsQR !== "undefined") {
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
      });

      if (code) {
        // Cod QR detectat! Codul QR ar trebui să conțină textul "BH-CUBE-1" sau direct ID-ul cubului "1", "2", ...
        // Sau direct ID-ul cardului "U8-07", "B12-09"
        const qrDataText = code.data.trim();
        console.log("QR Detectat:", qrDataText);

        // Căutăm asocierea
        let foundCubeId = null;

        // Încercăm să interpretăm textul (ex: dacă e număr direct "1", "2" sau "BH-001" etc)
        const numericMatch = qrDataText.match(/\d+/);
        if (numericMatch) {
          const num = parseInt(numericMatch[0]);
          if (num >= 1 && num <= 12) {
            foundCubeId = num;
          }
        }

        // Alternativ, căutăm direct după card_id în cardurile alocate
        const matchedAssoc = gameState.cubesData.find(d => d.card.card_id === qrDataText && !gameState.investigatedCubes.has(d.cubeId));
        if (matchedAssoc) {
          foundCubeId = matchedAssoc.cubeId;
        }

        // Dacă este faza de Tiebreaker și codul QR conține "BONUS" sau se potrivește cu cardul de departajare
        if (gameState.isTiebreaker && (qrDataText.toUpperCase() === "BONUS" || qrDataText === gameState.tiebreakerCard.card_id)) {
          stopCameraScanner();
          launchCardFlow(gameState.tiebreakerCard, "BONUS");
          return;
        }

        if (foundCubeId && !gameState.investigatedCubes.has(foundCubeId)) {
          stopCameraScanner();
          triggerCubeInvestigation(foundCubeId);
          return;
        }
      }
    }
  }

  if (localVideoStream) {
    animationFrameId = requestAnimationFrame(tickScanner);
  }
}

// MOTOR DE CONFETTI PERSONALIZAT (FĂRĂ DEPENDENȚE OFFLINE)
let confettiCtx = null;
let confettiParticles = [];
const confettiColors = ["#3b82f6", "#ef4444", "#10b981", "#fbbf24", "#a855f7", "#ec4899"];

function setupConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  confettiCtx = canvas.getContext("2d");

  // Redimensionare canvas
  resizeConfettiCanvas();
  window.addEventListener("resize", resizeConfettiCanvas);
}

function resizeConfettiCanvas() {
  const canvas = document.getElementById("confetti-canvas");
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}

function triggerConfettiExplosion() {
  const canvas = document.getElementById("confetti-canvas");
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 3;

  confettiParticles = [];

  for (let i = 0; i < 120; i++) {
    confettiParticles.push({
      x: centerX,
      y: centerY,
      size: Math.random() * 8 + 5,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      speedX: (Math.random() - 0.5) * 15,
      speedY: (Math.random() - 0.7) * 15 - 5,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  // Pornire loop animație dacă nu rulează deja
  if (confettiParticles.length > 0) {
    animateConfetti();
  }
}

function animateConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas || confettiParticles.length === 0) return;

  confettiCtx.clearRect(0, 0, canvas.width, canvas.height);

  confettiParticles.forEach((p, idx) => {
    p.x += p.speedX;
    p.y += p.speedY;
    p.speedY += 0.2; // gravitație
    p.speedX *= 0.98; // frecare aer
    p.rotation += p.rotationSpeed;
    p.opacity -= 0.01;

    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.globalAlpha = p.opacity;
    confettiCtx.fillStyle = p.color;

    // Desenează un pătrățel de confetti
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    confettiCtx.restore();

    // Elimină particulele invizibile sau în afara ecranului
    if (p.opacity <= 0 || p.y > canvas.height) {
      confettiParticles.splice(idx, 1);
    }
  });

  if (confettiParticles.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// EFECT SHAKE PENTRU ERORI
function triggerShakeEffect(element) {
  if (!element) return;
  element.classList.add("shake-animation");
  setTimeout(() => {
    element.classList.remove("shake-animation");
  }, 500);
}

// UTILITARE
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("screen-active"));
  document.getElementById(screenId).classList.add("screen-active");
}

function getCellElement(r, c) {
  return document.querySelector(`.grid-cell[data-row='${r}'][data-col='${c}']`);
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
