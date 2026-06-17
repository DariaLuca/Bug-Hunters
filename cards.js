// Baza de date cu cardurile pentru jocul Bug Hunters
const CARD_DATABASE = [
  // --- SUB 8 ANI (simplified: 2-3 blocks, no loops) ---
  {
    card_id: "U8-01",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă 2 pași înainte.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Acest cod conține exact numărul de pași cerut.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-02",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă înainte și apoi să vireze la dreapta.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Instrucțiunile sunt în ordinea corectă.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-03",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă înapoi și să facă stânga.",
    blocks: [
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Se deplasează înapoi, apoi virează stânga.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-04",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să ocolească la stânga și apoi să meargă înainte.",
    blocks: [
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Urmărește pașii: rotație la stânga, apoi deplasare.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-05",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă exact 3 pași înainte.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Numără blocurile verzi de mișcare.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-06",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să facă un pas înapoi și să se întoarcă la dreapta.",
    blocks: [
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Codul urmează secvența descrisă în cerință.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-07",
    age_group: "under8",
    type: "BUG",
    context_text: "Robotul trebuie să meargă înainte și apoi să facă stânga.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" }
    ],
    bug_block_index: 1,
    answer_correct: "Rotește la stânga",
    answer_partial: "Șterge blocul complet",
    answer_choices: [
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" }
    ],
    hint_text: "Verifică direcția în care se rotește robotul la final.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "U8-08",
    age_group: "under8",
    type: "BUG",
    context_text: "Robotul trebuie să meargă 2 pași înainte.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️" }
    ],
    bug_block_index: 1,
    answer_correct: "Pas înainte",
    answer_partial: "Șterge blocul complet",
    answer_choices: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" }
    ],
    hint_text: "Robotul ar trebui să meargă tot înainte, nu înapoi.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "U8-09",
    age_group: "under8",
    type: "BUG",
    context_text: "Robotul trebuie să facă doar un singur pas înainte.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" }
    ],
    bug_block_index: 1,
    answer_correct: "Șterge blocul complet",
    answer_partial: "Rotește la stânga",
    answer_choices: [
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️" }
    ],
    hint_text: "Robotul nu are nevoie să se rotească pentru a face doar un pas înainte.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "U8-10",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să facă un pas înainte și apoi la stânga.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Codul respectă pașii exacți.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "U8-11",
    age_group: "under8",
    type: "BUG",
    context_text: "Robotul trebuie să meargă un pas înapoi.",
    blocks: [
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" }
    ],
    bug_block_index: 0,
    answer_correct: "Pas înapoi",
    answer_partial: "Șterge blocul complet",
    answer_choices: [
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" }
    ],
    hint_text: "Robotul trebuie să se deplaseze înapoi, nu să se rotească.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "U8-12",
    age_group: "under8",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă înainte, înapoi și să facă stânga.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Fiecare acțiune descrisă este prezentă în ordine.",
    points_full: 1,
    points_partial: null
  },

  // --- 8-12 ANI (standard: 3-5 blocks, loops and conditions) ---
  {
    card_id: "B12-01",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă 4 pași înainte folosind o buclă.",
    blocks: [
      { text: "Repetă de 4 ori", type: "control", icon: "🔁" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Corpul buclei repetă pasul înainte de exact 4 ori.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-02",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Dacă are obstacol în față ocolește la dreapta, altfel merge înainte.",
    blocks: [
      { text: "Dacă are obstacol", type: "control", icon: "❓" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️", indent: true },
      { text: "Altfel", type: "control", icon: "🔀" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit dacă", type: "control", icon: "🔚" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Ramurile Dacă și Altfel corespund condiției.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-03",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Robotul trebuie să deseneze un pătrat mergând înainte și întorcându-se la dreapta.",
    blocks: [
      { text: "Repetă de 4 ori", type: "control", icon: "🔁" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Repetarea de 4 ori a unui pas și a unei rotații de 90 grade formează un pătrat.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-04",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Robotul trebuie să meargă 3 pași înainte și apoi să vireze la stânga.",
    blocks: [
      { text: "Repetă de 3 ori", type: "control", icon: "🔁" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Rotația la stânga se execută după finalizarea buclei.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-05",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Dacă are obstacol se rotește la stânga, altfel face un pas înainte.",
    blocks: [
      { text: "Dacă are obstacol", type: "control", icon: "❓" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️", indent: true },
      { text: "Altfel", type: "control", icon: "🔀" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit dacă", type: "control", icon: "🔚" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Structura decizională dacă/altfel este corect implementată.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-06",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Robotul merge înapoi de 3 ori, apoi face dreapta.",
    blocks: [
      { text: "Repetă de 3 ori", type: "control", icon: "🔁" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Bucla repetă deplasarea înapoi, iar rotația are loc la final.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-07",
    age_group: "8-12",
    type: "BUG",
    context_text: "Robotul trebuie să meargă exact 4 pași înainte folosind o buclă.",
    blocks: [
      { text: "Repetă de 2 ori", type: "control", icon: "🔁" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" }
    ],
    bug_block_index: 0,
    answer_correct: "Repetă de 4 ori",
    answer_partial: "Repetă de 3 ori",
    answer_choices: [
      { text: "Repetă de 4 ori", type: "control", icon: "🔁" },
      { text: "Repetă de 3 ori", type: "control", icon: "🔁" },
      { text: "Dacă are obstacol", type: "control", icon: "❓" },
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" }
    ],
    hint_text: "Verifică numărul de repetiții al buclei pentru a face 4 pași.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "B12-08",
    age_group: "8-12",
    type: "BUG",
    context_text: "Robotul desenează un pătrat mergând înainte și întorcându-se la dreapta.",
    blocks: [
      { text: "Repetă de 4 ori", type: "control", icon: "🔁" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️", indent: true },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" }
    ],
    bug_block_index: 1,
    answer_correct: "Pas înainte",
    answer_partial: "Șterge blocul complet",
    answer_choices: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" }
    ],
    hint_text: "Pentru a desena pătratul mergând înainte, direcția mișcării în buclă nu trebuie să fie înapoi.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "B12-09",
    age_group: "8-12",
    type: "BUG",
    context_text: "Dacă are obstacol, robotul trebuie să meargă înapoi, altfel merge înainte.",
    blocks: [
      { text: "Dacă are obstacol", type: "control", icon: "❓" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Altfel", type: "control", icon: "🔀" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit dacă", type: "control", icon: "🔚" }
    ],
    bug_block_index: 1,
    answer_correct: "Pas înapoi",
    answer_partial: "Șterge blocul complet",
    answer_choices: [
      { text: "Pas înapoi", type: "motion", icon: "⬇️" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" },
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" }
    ],
    hint_text: "Dacă are obstacol în față, ar trebui să meargă înapoi pentru a evita impactul, nu înainte.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "B12-10",
    age_group: "8-12",
    type: "BUG",
    context_text: "Robotul trebuie să meargă înainte de 3 ori și atât.",
    blocks: [
      { text: "Repetă de 3 ori", type: "control", icon: "🔁" },
      { text: "Pas înainte", type: "motion", icon: "⬆️", indent: true },
      { text: "Sfârșit repetă", type: "control", icon: "🔚" },
      { text: "Pas înapoi", type: "motion", icon: "⬇️" }
    ],
    bug_block_index: 3,
    answer_correct: "Șterge blocul complet",
    answer_partial: "Pas înainte",
    answer_choices: [
      { text: "Șterge blocul complet", type: "delete", icon: "🗑️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" },
      { text: "Repetă de 4 ori", type: "control", icon: "🔁" }
    ],
    hint_text: "Robotul execută deja mișcările dorite prin buclă; pasul înapoi de la final este de prisos.",
    points_full: 3,
    points_partial: 1
  },
  {
    card_id: "B12-11",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Dacă are obstacol virează la dreapta, altfel virează la stânga.",
    blocks: [
      { text: "Dacă are obstacol", type: "control", icon: "❓" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️", indent: true },
      { text: "Altfel", type: "control", icon: "🔀" },
      { text: "Rotește la stânga", type: "motion", icon: "⬅️", indent: true },
      { text: "Sfârșit dacă", type: "control", icon: "🔚" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "Fiecare ramură decizională se ocupă corect de una dintre cele două rotații.",
    points_full: 1,
    points_partial: null
  },
  {
    card_id: "B12-12",
    age_group: "8-12",
    type: "CORRECT",
    context_text: "Robotul face un pas înainte, se întoarce la dreapta și mai face un pas înainte.",
    blocks: [
      { text: "Pas înainte", type: "motion", icon: "⬆️" },
      { text: "Rotește la dreapta", type: "motion", icon: "➡️" },
      { text: "Pas înainte", type: "motion", icon: "⬆️" }
    ],
    bug_block_index: null,
    answer_correct: null,
    answer_partial: null,
    answer_choices: [],
    hint_text: "O secvență simplă fără ramificări sau bucle care corespunde descrierii.",
    points_full: 1,
    points_partial: null
  }
];
