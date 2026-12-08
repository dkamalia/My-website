const QUESTIONS_PER_ROUND = 15;
let timeLeft = 150; // 2 minutes 30 seconds
const timerDisplay = document.getElementById('timer');

const countdown = setInterval(() => {
    if (timeLeft <= 0) {
        clearInterval(countdown);
        timerDisplay.innerHTML = 'Time is up!';

        disableOptions();  // Disable buttons so user cannot continue

        // After 3 seconds, show the results using your existing function
        setTimeout(() => {
            showResults();
        }, 3500);
    } else {
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        timerDisplay.innerHTML = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        timeLeft--;

        if (timeLeft <= 30) {
            timerDisplay.classList.add('low-time');
        }
    }
}, 1000);

function disableOptions() {
    const optionButtons = document.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => btn.disabled = true);
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) nextBtn.disabled = true;
}
// Road signs drawn as inline SVG, so no extra image files are needed
const SIGNS = {
    stop: `<svg viewBox="0 0 100 100" role="img" aria-label="Road sign" xmlns="http://www.w3.org/2000/svg"><polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#d32f2f" stroke="#fff" stroke-width="3"/><text x="50" y="59" font-size="24" font-weight="bold" font-family="Arial,sans-serif" fill="#fff" text-anchor="middle">STOP</text></svg>`,
    giveway: `<svg viewBox="0 0 100 100" role="img" aria-label="Road sign" xmlns="http://www.w3.org/2000/svg"><polygon points="8,14 92,14 50,88" fill="#fff" stroke="#d32f2f" stroke-width="9" stroke-linejoin="round"/></svg>`,
    noentry: `<svg viewBox="0 0 100 100" role="img" aria-label="Road sign" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="46" fill="#d32f2f"/><rect x="20" y="42" width="60" height="16" fill="#fff"/></svg>`,
    noparking: `<svg viewBox="0 0 100 100" role="img" aria-label="Road sign" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="42" fill="#1565c0" stroke="#d32f2f" stroke-width="9"/><line x1="22" y1="78" x2="78" y2="22" stroke="#d32f2f" stroke-width="9" stroke-linecap="round"/></svg>`,
    nostopping: `<svg viewBox="0 0 100 100" role="img" aria-label="Road sign" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="42" fill="#1565c0" stroke="#d32f2f" stroke-width="9"/><line x1="26" y1="26" x2="74" y2="74" stroke="#d32f2f" stroke-width="9" stroke-linecap="round"/><line x1="74" y1="26" x2="26" y2="74" stroke="#d32f2f" stroke-width="9" stroke-linecap="round"/></svg>`,
    speed50: `<svg viewBox="0 0 100 100" role="img" aria-label="Road sign" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#d32f2f" stroke-width="9"/><text x="50" y="62" font-size="34" font-weight="bold" font-family="Arial,sans-serif" fill="#000" text-anchor="middle">50</text></svg>`
};
const questions = [
    { question: "Which section of the Motor Vehicles Act, 1988 makes wearing protective headgear (helmet) compulsory for two-wheeler riders?", options: ["Section 112", "Section 134", "Section 185", "Section 129"], answer: 3 },
    { question: "What is the legal blood alcohol limit for a driver under Section 185 of the Motor Vehicles Act?", options: ["10 mg per 100 ml of blood", "50 mg per 100 ml of blood", "80 mg per 100 ml of blood", "30 mg per 100 ml of blood"], answer: 3 },
    { question: "Section 112 of the Motor Vehicles Act deals with which subject?", options: ["Driving dangerously", "Driving by a drunken person", "Disqualification of licence", "Limits of speed"], answer: 3 },
    { question: "Section 184 of the Motor Vehicles Act deals with which offence?", options: ["Driving without insurance", "Driving dangerously", "Over-speeding", "Driving without a licence"], answer: 1 },
    { question: "Section 185 of the Motor Vehicles Act deals with which offence?", options: ["Driving an unregistered vehicle", "Driving by a drunken person or under the influence of drugs", "Racing and trials of speed", "Using a mobile phone while driving"], answer: 1 },
    { question: "Under Section 194E (MV Amendment Act 2019), what is the fine for failing to give way to an emergency vehicle such as an ambulance?", options: ["₹1,000", "₹2,000", "₹5,000", "₹10,000"], answer: 3 },
    { question: "What is the penalty under Section 194C for carrying more than one pillion rider on a two-wheeler?", options: ["₹500 only", "₹1,000 and 3 months' disqualification of licence", "₹1,000 and 6 months' imprisonment", "₹5,000 and cancellation of the RC"], answer: 1 },
    { question: "Besides the ₹1,000 fine under Section 194D, a rider without a helmet is liable to have the driving licence disqualified for:", options: ["3 months", "1 month", "6 months", "1 year"], answer: 0 },
    { question: "Under Section 199A, a registration certificate of a vehicle driven by a juvenile who commits an offence is liable to be cancelled for:", options: ["1 month", "6 months", "Permanently, with no re-registration", "12 months"], answer: 3 },
    { question: "Under Section 199A, a juvenile found guilty of an offence will not be eligible for a driving or learner's licence until the age of:", options: ["18 years", "21 years", "25 years", "23 years"], answer: 2 },
    { question: "Section 134A of the Motor Vehicles Act, inserted in 2019, provides for:", options: ["Compensation for hit-and-run victims", "Protection of Good Samaritans from civil and criminal liability", "Mandatory first-aid boxes in vehicles", "Special speed limits for ambulances"], answer: 1 },
    { question: "Under Section 140 (no-fault liability) as amended in 2019, the compensation payable in case of death is:", options: ["₹50,000", "₹25,000", "₹1,00,000", "₹2,00,000"], answer: 0 },
    { question: "Under the Solatium Scheme (Section 161), compensation in a hit-and-run death case after the 2019 amendment is:", options: ["₹2,00,000", "₹25,000", "₹50,000", "₹5,00,000"], answer: 0 },
    { question: "Under Section 194, the fine for an overloaded goods vehicle is ₹20,000 plus how much for each extra tonne?", options: ["₹500", "₹1,000", "₹5,000", "₹2,000"], answer: 3 },
    { question: "What is the penalty for driving an uninsured vehicle (Section 196, first offence)?", options: ["₹500 only", "₹5,000 only", "₹10,000 and 6 months' imprisonment", "₹2,000 and/or imprisonment up to 3 months"], answer: 3 },
    { question: "The fine for over-speeding by a light motor vehicle under Section 183 (first offence) is:", options: ["₹100 to ₹500", "₹1,000 to ₹2,000", "₹5,000 to ₹10,000", "₹500 flat"], answer: 1 },
    { question: "What is the fine under Section 181 for driving without a valid driving licence?", options: ["₹5,000", "₹500", "₹1,000", "₹10,000"], answer: 0 },
    { question: "Under Section 190(2), the maximum fine for violating pollution-control norms (for example, driving without a valid PUC certificate) is:", options: ["₹10,000", "₹1,000", "₹2,500", "₹5,000"], answer: 0 },
    { question: "Section 194B(2) requires children up to what age travelling in a car to be secured with a seat belt or child restraint?", options: ["Below 14 years", "Below 5 years", "Below 8 years", "Below 18 years"], answer: 0 },
    { question: "Under the 2022 MoRTH rules for carrying a child below 4 years on a motorcycle, the maximum permitted speed is:", options: ["40 km/h", "20 km/h", "30 km/h", "50 km/h"], answer: 0 },
    { question: "A learner's licence in India is valid for:", options: ["3 months", "6 months", "1 year", "2 years"], answer: 1 },
    { question: "What is the minimum age to get a licence for a gearless two-wheeler of up to 50 cc?", options: ["14 years", "16 years (with guardian's consent)", "17 years", "18 years"], answer: 1 },
    { question: "A non-transport driving licence is valid until the holder turns 40, or for how many years from issue, whichever is earlier?", options: ["20 years", "10 years", "15 years", "25 years"], answer: 0 },
    { question: "Which electronic form of vehicle documents is legally valid during a check under Rule 139 of the CMVR?", options: ["Photos shared on WhatsApp", "Email screenshots", "Photocopies attested by a notary", "Documents stored in DigiLocker or mParivahan"], answer: 3 },
    { question: "Vehicle registration records in India are maintained on which MoRTH portal?", options: ["SARATHI", "DigiYatra", "VAHAN", "Bharatmala"], answer: 2 },
    { question: "FASTag works on which technology?", options: ["GPS tracking", "Bluetooth", "Automatic Number Plate Recognition only", "RFID"], answer: 3 },
    { question: "The BH (Bharat) series registration introduced in 2021 is mainly meant for:", options: ["Only electric vehicles", "Defence personnel, central/state government employees and private-sector staff transferring across states", "Vehicles older than 15 years", "Foreign nationals living in India"], answer: 1 },
    { question: "Road tax for BH-series vehicles is payable in blocks of:", options: ["Five years only", "Two years (or multiples of two)", "A one-time lifetime payment", "Annually only"], answer: 1 },
    { question: "Under the Vehicle Scrappage Policy, private vehicles must undergo a fitness test after how many years?", options: ["10 years", "15 years", "20 years", "25 years"], answer: 2 },
    { question: "The registration certificate of a non-transport vehicle is initially valid for:", options: ["10 years", "20 years", "25 years", "15 years"], answer: 3 },
    { question: "A green number plate with white letters indicates:", options: ["A private electric vehicle", "A diplomatic vehicle", "A taxi", "A government vehicle"], answer: 0 },
    { question: "A black number plate with yellow letters indicates:", options: ["A self-drive rental vehicle", "A taxi", "An electric vehicle", "A military vehicle"], answer: 0 },
    { question: "Which sign shape denotes mandatory (compulsory) instructions in India?", options: ["Triangular with red border", "Rectangular with white background", "Octagonal with red background", "Circular with blue background"], answer: 3 },
    { question: "The 'Give Way' sign in India is:", options: ["An octagon", "An upright triangle with a red border", "An inverted triangle with a red border", "A blue circle"], answer: 2 },
    { question: "A blue circular sign with a red border and a single red diagonal slash means:", options: ["No Stopping or Standing", "No Entry", "Parking Reserved", "No Parking"], answer: 3 },
    { question: "A blue circular sign with a red border and a red cross (X) means:", options: ["No Stopping or Standing", "No Parking", "No Overtaking", "Compulsory Stop"], answer: 0 },
    { question: "A red circular sign with a white horizontal bar means:", options: ["Stop", "One Way", "No Entry", "Speed Limit"], answer: 2 },
    { question: "Which category of road signs is rectangular in shape?", options: ["Cautionary signs", "Prohibitory signs", "Informatory signs", "Mandatory signs"], answer: 2 },
    { question: "A triangular sign with a red border showing two children warns of:", options: ["A playground closed", "A school ahead", "A pedestrian-only zone", "A hospital ahead"], answer: 1 },
    { question: "A continuous (unbroken) white line along the centre of the road means:", options: ["The road is closed", "Overtaking is allowed", "Vehicles must not cross the line or overtake", "It is a pedestrian zone"], answer: 2 },
    { question: "In India, overtaking is normally done from which side?", options: ["The right side", "The left side", "Either side", "Only from the shoulder"], answer: 0 },
    { question: "A driver extends the right arm horizontally outward. This signals:", options: ["Intention to turn right", "Intention to turn left", "Intention to stop", "Intention to slow down"], answer: 0 },
    { question: "Who has the priority at a roundabout?", options: ["Vehicles already on the roundabout", "Vehicles entering from the left", "Larger vehicles", "The fastest vehicle"], answer: 0 },
    { question: "On a narrow hill road, who generally has the right of way?", options: ["The vehicle going downhill", "The larger vehicle always", "The vehicle that is moving faster", "The vehicle going uphill"], answer: 3 },
    { question: "If a vehicle's speed doubles, its braking distance becomes approximately:", options: ["4 times", "2 times", "3 times", "8 times"], answer: 0 },
    { question: "In trauma care, the 'golden hour' refers to:", options: ["The first 6 hours after the injury", "The first 24 hours after the injury", "The first hour after the injury", "The first 10 minutes after the injury"], answer: 2 },
    { question: "When a vehicle with ABS skids while braking, the correct response is to:", options: ["Pump the brakes repeatedly", "Switch off the ignition", "Pull the handbrake", "Press the brake firmly and steadily while steering"], answer: 3 },
    { question: "What is aquaplaning (hydroplaning)?", options: ["Tyres lose contact with the road because of a film of water", "Brakes overheating on long descents", "Tyres bursting from over-inflation", "Steering lock caused by a sudden skid"], answer: 0 },
    { question: "Under Section 134, a driver involved in an accident causing injury must report to the nearest police station within:", options: ["24 hours", "12 hours", "48 hours", "72 hours"], answer: 0 },
    { question: "NHAI's national highway helpline number is:", options: ["1033", "1091", "1098", "1930"], answer: 0 },
    { question: "India's road safety approach is built on the '4 Es'. They are:", options: ["Education, Economy, Environment, Efficiency", "Education, Engineering, Enforcement, Emergency care", "Engineering, Equity, Enforcement, Evaluation", "Enforcement, Emissions, Education, Equipment"], answer: 1 },
    { question: "The UN Decade of Action for Road Safety 2021–2030 aims to reduce road deaths and injuries by at least:", options: ["25%", "50%", "30%", "75%"], answer: 1 },
    { question: "NH 44, the longest national highway in India, runs between:", options: ["Srinagar and Kanyakumari", "Delhi and Mumbai", "Kolkata and Chennai", "Amritsar and Kochi"], answer: 0 },
    { question: "The Golden Quadrilateral highway network connects:", options: ["Delhi, Mumbai, Bengaluru and Hyderabad", "Delhi, Kolkata, Bengaluru and Ahmedabad", "Mumbai, Chennai, Hyderabad and Pune", "Delhi, Mumbai, Chennai and Kolkata"], answer: 3 },
    { question: "India accounts for roughly what share of global road traffic deaths, according to WHO figures widely cited by MoRTH?", options: ["About 3%", "About 5%", "About 20%", "About 11%"], answer: 3 },
    { question: "What does this road sign mean?", image: "stop", options: ["Stop", "Give Way", "No Entry", "Speed Limit"], answer: 0 },
    { question: "What does this road sign mean?", image: "giveway", options: ["Stop", "Give Way", "No Entry", "No Parking"], answer: 1 },
    { question: "What does this road sign mean?", image: "noentry", options: ["One Way", "Stop", "No Entry", "No Overtaking"], answer: 2 },
    { question: "What does this road sign mean?", image: "noparking", options: ["No Stopping or Standing", "Parking Reserved", "No Entry", "No Parking"], answer: 3 },
    { question: "What does this road sign mean?", image: "nostopping", options: ["No Stopping or Standing", "No Parking", "Compulsory Stop", "No Entry"], answer: 0 },
    { question: "What does this road sign mean?", image: "speed50", options: ["Minimum speed of 50 km/h", "Maximum speed limit of 50 km/h", "Maximum load of 50 tonnes", "50 km to the next town"], answer: 1 },
];
const storageKey = "usedTrafficIndices";

let coins = 0;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

let usedIndices = [];

function loadUsedIndices() {
    const data = localStorage.getItem(storageKey);
    if (data) usedIndices = JSON.parse(data);
    else usedIndices = [];
}

function saveUsedIndices() {
    localStorage.setItem(storageKey, JSON.stringify(usedIndices));
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Shuffles the answer options of a question so the correct answer is not always
// in the same place. Options like "All of the above" / "None of the above" refer
// to the other options, so those keep their original position.
const POSITION_DEPENDENT = /\b(all|none|both|neither|any)\s+of\s+(the\s+)?(above|these|those|them|options?|choices?|answers?)\b|\bthe above\b|\b(both|neither)\s+\(?[a-d]\)?\b|\boption\s+[a-d]\b/i;

function shuffleOptions(q) {
    const movable = [];
    q.options.forEach((opt, i) => {
        if (!POSITION_DEPENDENT.test(String(opt))) movable.push(i);
    });
    const order = movable.slice();
    shuffle(order);
    const newOptions = q.options.slice();
    let newAnswer = q.answer;
    movable.forEach((slot, k) => {
        newOptions[slot] = q.options[order[k]];
        if (order[k] === q.answer) newAnswer = slot;
    });
    return { ...q, options: newOptions, answer: newAnswer };
}

function startQuiz() {
    loadUsedIndices();
    let availableIndices = [];
    for (let i = 0; i < questions.length; i++) {
        if (!usedIndices.includes(i)) availableIndices.push(i);
    }
    if (availableIndices.length < QUESTIONS_PER_ROUND) {
        usedIndices = [];
        availableIndices = Array.from({ length: questions.length }, (_, i) => i);
    }
    shuffle(availableIndices);
    const picked = availableIndices.filter(i => questions[i].image).slice(0, 3);
    const others = availableIndices.filter(i => !picked.includes(i)).slice(0, QUESTIONS_PER_ROUND - picked.length);
    const chosen = picked.concat(others);
    shuffle(chosen);
    currentQuestions = chosen.map(i => shuffleOptions({ ...questions[i], index: i }));
    currentQuestionIndex = 0;
    score = 0;
    coins = 0;
    usedIndices = usedIndices.concat(currentQuestions.map(q => q.index));
    saveUsedIndices();
    showQuestion();
}

function showQuestion() {
    chosenIdx = null;
    const q = currentQuestions[currentQuestionIndex];
    document.getElementById('question-number').textContent = `Question ${currentQuestionIndex + 1} of ${QUESTIONS_PER_ROUND}`;
    document.getElementById('question').textContent = q.question;
    const imgBox = document.getElementById('question-image');
    if (q.image && SIGNS[q.image]) { imgBox.innerHTML = SIGNS[q.image]; imgBox.style.display = 'block'; }
    else { imgBox.innerHTML = ''; imgBox.style.display = 'none'; }
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.className = 'option-btn';
        btn.onclick = () => selectOption(idx);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('next-btn').disabled = true;
}

const optionButtons = document.querySelectorAll('.option-btn');
optionButtons.forEach(button => {
    button.addEventListener('click', () => {
        optionButtons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
    });
});
document.getElementById('next-btn').disabled = true;

// The answer can be changed until Next is pressed or time runs out
let chosenIdx = null;

function selectOption(selectedIdx) {
    chosenIdx = selectedIdx;
    document.getElementById('next-btn').disabled = false;
}

function scoreChosenAnswer() {
    if (chosenIdx === null) return;
    if (chosenIdx === currentQuestions[currentQuestionIndex].answer) {
        score++;
        coins += 10;
    }
    chosenIdx = null;
}

const nextSound = new Audio('268108__nenadsimic__button-tick.wav'); // or 'sounds/next.wav' if in a folder

function playNextSound() {
    nextSound.currentTime = 0; // rewind to start if played rapidly
    nextSound.play();
}

function nextQuestion() {
    scoreChosenAnswer();
    playNextSound();
    currentQuestionIndex++;
    if (currentQuestionIndex < QUESTIONS_PER_ROUND) {
        showQuestion();
    } else {
        showResults();
    }
}

const quizEndSound = new Audio('391539__unlistenable__electro-win-sound.wav');

function showResults() {
    clearInterval(countdown);
    scoreChosenAnswer();
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'flex';
    document.getElementById('score').textContent = `Your Score: ${score} / ${QUESTIONS_PER_ROUND}`;

    let highestScore = localStorage.getItem('highestScoreTraffic') || 0;
    highestScore = parseInt(highestScore, 10);

    // Update highest score if current score is higher
    if (score > highestScore) {
        highestScore = score;
        localStorage.setItem('highestScoreTraffic', highestScore);
    }

    // Display highest score
    let highestScoreEl = document.getElementById('highest-score');
    if (!highestScoreEl) {
        // Create the element if it doesn't exist
        highestScoreEl = document.createElement('p');
        highestScoreEl.id = 'highest-score';
        document.getElementById('result-container').querySelector('.result-content').appendChild(highestScoreEl);
    }
    highestScoreEl.textContent = `Highest Score: ${highestScore} / ${QUESTIONS_PER_ROUND}`;

    quizEndSound.currentTime = 0;
    quizEndSound.play();
}

function restartQuiz() {
    loadUsedIndices();
    if (usedIndices.length >= QUESTIONS_PER_ROUND) {
        usedIndices.splice(-QUESTIONS_PER_ROUND, QUESTIONS_PER_ROUND);
        saveUsedIndices();
    }
    document.getElementById('result-container').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    startQuiz();
}

window.onload = startQuiz;