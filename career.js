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
const questions = [
    { question: "In Herzberg's two-factor theory, which of these is a motivator rather than a hygiene factor?", options: ["Salary", "Recognition for achievement", "Company policy", "Working conditions"], answer: 1 },
    { question: "What is the correct order of Tuckman's original four stages of team development?", options: ["Forming, Norming, Storming, Performing", "Forming, Storming, Norming, Performing", "Storming, Forming, Performing, Norming", "Forming, Performing, Storming, Norming"], answer: 1 },
    { question: "Which stage did Tuckman add to his team-development model in 1977?", options: ["Adjourning", "Reforming", "Conforming", "Transforming"], answer: 0 },
    { question: "What is the first step in Kotter's 8-step change model?", options: ["Build a guiding coalition", "Form a strategic vision", "Enlist a volunteer army", "Create a sense of urgency"], answer: 3 },
    { question: "Six Sigma aims for no more than how many defects per million opportunities?", options: ["34", "3.4", "0.34", "6"], answer: 1 },
    { question: "In the STAR method of answering interview questions, what do the letters stand for?", options: ["Situation, Task, Action, Result", "Skill, Task, Approach, Review", "Situation, Target, Analysis, Reflection", "Strategy, Timeline, Action, Result"], answer: 0 },
    { question: "In a RACI matrix, what does the 'A' stand for?", options: ["Authorised", "Assigned", "Accountable", "Approved"], answer: 2 },
    { question: "According to the Scrum Guide, what is the maximum timebox of the Daily Scrum?", options: ["15 minutes", "10 minutes", "30 minutes", "60 minutes"], answer: 0 },
    { question: "According to the Scrum Guide, a Sprint is a fixed-length event of:", options: ["Two weeks exactly", "One month or less", "Six weeks", "One quarter"], answer: 1 },
    { question: "In project management, the critical path is:", options: ["The cheapest sequence of tasks", "The path that uses the most resources", "The longest sequence of dependent tasks, which sets the minimum project duration", "The shortest sequence of tasks"], answer: 2 },
    { question: "The Gantt chart is named after:", options: ["Henry Gantt", "Frederick Taylor", "Henri Fayol", "Elton Mayo"], answer: 0 },
    { question: "Who proposed the 14 principles of management?", options: ["F. W. Taylor", "Max Weber", "Henri Fayol", "Peter Drucker"], answer: 2 },
    { question: "The Hawthorne studies were conducted by:", options: ["F. W. Taylor", "Elton Mayo", "Henri Fayol", "Abraham Maslow"], answer: 1 },
    { question: "Management by Objectives (MBO) was popularised by:", options: ["Robert Kaplan", "W. Edwards Deming", "Michael Porter", "Peter Drucker"], answer: 3 },
    { question: "The Balanced Scorecard was introduced by:", options: ["Robert Kaplan and David Norton", "Michael Porter and Philip Kotler", "W. Edwards Deming and Joseph Juran", "Gary Hamel and C. K. Prahalad"], answer: 0 },
    { question: "Which of these is NOT one of Porter's Five Forces?", options: ["Government regulation", "Threat of new entrants", "Bargaining power of suppliers", "Threat of substitutes"], answer: 0 },
    { question: "Which of these is NOT one of Daniel Goleman's five components of emotional intelligence?", options: ["Empathy", "Self-regulation", "Intelligence quotient (IQ)", "Social skills"], answer: 2 },
    { question: "Which of these is NOT one of the five conflict-handling modes in the Thomas–Kilmann model?", options: ["Competing", "Avoiding", "Delegating", "Accommodating"], answer: 2 },
    { question: "The Johari Window was developed by:", options: ["Kurt Lewin", "Carl Rogers", "Chris Argyris", "Joseph Luft and Harry Ingham"], answer: 3 },
    { question: "McGregor's Theory Y assumes that employees:", options: ["Dislike work and must be coerced", "Are self-motivated and seek responsibility", "Are motivated by money alone", "Need close supervision at all times"], answer: 1 },
    { question: "Vroom's expectancy theory is built on which three components?", options: ["Equity, justice and fairness", "Expectancy, instrumentality and valence", "Hygiene, motivators and growth", "Goals, feedback and commitment"], answer: 1 },
    { question: "Adams' equity theory says motivation depends on:", options: ["Perceived fairness of one's input-to-outcome ratio compared with others", "A hierarchy of human needs", "The balance of hygiene factors and motivators", "Having specific and difficult goals"], answer: 0 },
    { question: "According to Locke's goal-setting theory, performance is highest when goals are:", options: ["Specific and challenging, with feedback", "Vague and easy", "Set without any feedback", "Numerous and constantly changing"], answer: 0 },
    { question: "The Peter Principle states that:", options: ["Work expands to fill the time available", "Most results come from a small share of causes", "Employees tend to be promoted until they reach their level of incompetence", "Employees lose motivation after five years in a role"], answer: 2 },
    { question: "Parkinson's Law states that:", options: ["Employees rise to their level of incompetence", "Eighty percent of outcomes come from twenty percent of causes", "Work expands to fill the time available for its completion", "Meetings always run over time"], answer: 2 },
    { question: "In the Eisenhower Matrix, tasks that are important but not urgent should be:", options: ["Done immediately", "Delegated", "Scheduled", "Deleted"], answer: 2 },
    { question: "The Japanese management concept of 'Kaizen' means:", options: ["Zero defects", "Continuous incremental improvement", "Just-in-time delivery", "Visual workplace management"], answer: 1 },
    { question: "Who introduced the OKR (Objectives and Key Results) framework to Google?", options: ["Eric Schmidt", "Sundar Pichai", "Jack Welch", "John Doerr"], answer: 3 },
    { question: "The SMART goals framework was first proposed by:", options: ["Peter Drucker in 1954", "Edwin Locke in 1968", "George T. Doran in 1981", "Stephen Covey in 1989"], answer: 2 },
    { question: "How many team roles are there in Belbin's team role model?", options: ["Five", "Nine", "Seven", "Twelve"], answer: 1 },
    { question: "The Hersey–Blanchard Situational Leadership model says the right leadership style depends mainly on:", options: ["The leader's personality alone", "The size of the company", "The readiness or maturity of the followers", "The industry the company works in"], answer: 2 },
    { question: "Fiedler's contingency model of leadership uses which measure?", options: ["The Likert scale", "The Myers–Briggs indicator", "The Least Preferred Co-worker (LPC) scale", "The Johari Window"], answer: 2 },
    { question: "The concept of transformational leadership was first put forward by:", options: ["Kurt Lewin", "James MacGregor Burns", "Daniel Goleman", "Robert Greenleaf"], answer: 1 },
    { question: "The term 'servant leadership' was coined by:", options: ["James MacGregor Burns", "Robert Blake and Jane Mouton", "Stephen Covey", "Robert K. Greenleaf"], answer: 3 },
    { question: "The Managerial Grid was developed by:", options: ["Robert Blake and Jane Mouton", "Paul Hersey and Ken Blanchard", "Fred Fiedler", "Rensis Likert"], answer: 0 },
    { question: "Which of Hofstede's cultural dimensions measures how far less powerful members accept unequal power distribution?", options: ["Individualism", "Uncertainty avoidance", "Power distance", "Masculinity"], answer: 2 },
    { question: "Mehrabian's '7-38-55' rule applies to:", options: ["Communication of feelings and attitudes when words conflict with tone and body language", "All spoken communication, including technical briefings", "Written communication such as emails", "Public speaking in general"], answer: 0 },
    { question: "In recruitment, ATS stands for:", options: ["Automated Talent Search", "Applicant Testing Software", "Assessed Talent Score", "Applicant Tracking System"], answer: 3 },
    { question: "'Garden leave' refers to:", options: ["Paid leave for new parents", "Leave encashment at year end", "An employee serving notice who is kept away from work but stays on the payroll", "An unpaid sabbatical"], answer: 2 },
    { question: "In ESOPs, a vesting 'cliff' means:", options: ["The maximum price at which options can be sold", "The date when options expire", "A minimum period (often one year) before any options vest", "A sudden fall in the share price"], answer: 2 },
    { question: "The 'bell curve' appraisal system is also known as:", options: ["360-degree feedback", "Management by objectives", "The critical incident method", "Forced distribution or forced ranking"], answer: 3 },
    { question: "360-degree feedback gathers ratings from:", options: ["The manager only", "HR only", "Customers only", "Self, peers, subordinates and managers"], answer: 3 },
    { question: "Annual attrition rate is calculated as:", options: ["(New hires ÷ headcount) × 100", "(Number of separations ÷ average headcount) × 100", "(Absentees ÷ headcount) × 100", "(Promotions ÷ total employees) × 100"], answer: 1 },
    { question: "In India, the employee's standard EPF contribution is what percentage of basic pay plus dearness allowance?", options: ["8.33%", "3.67%", "12%", "15%"], answer: 2 },
    { question: "Of the employer's 12% EPF contribution, what share goes to the Employees' Pension Scheme (EPS)?", options: ["3.67%", "12%", "8.33%", "1.16%"], answer: 2 },
    { question: "Under the POSH Act, 2013, an Internal Committee must be set up in workplaces with at least how many employees?", options: ["5", "25", "50", "10"], answer: 3 },
    { question: "Under the Maternity Benefit (Amendment) Act, 2017, paid maternity leave for the first two children is:", options: ["26 weeks", "12 weeks", "16 weeks", "20 weeks"], answer: 0 },
    { question: "Which body regulates the chartered accountancy profession in India?", options: ["ICSI", "ICMAI", "ICAI", "SEBI"], answer: 2 },
    { question: "The National Medical Commission (NMC) replaced which body?", options: ["The Dental Council of India", "AICTE", "UGC", "The Medical Council of India"], answer: 3 },
    { question: "The Common Admission Test (CAT) for MBA admission is conducted by:", options: ["NTA", "AICTE", "UGC", "The IIMs, on a rotating basis"], answer: 3 },
    { question: "The Project Management Professional (PMP) certification is issued by:", options: ["Project Management Institute (PMI)", "IPMA", "AXELOS", "Scrum Alliance"], answer: 0 },
    { question: "The CFA Program of the CFA Institute has how many levels?", options: ["Three", "Two", "Four", "Five"], answer: 0 },
    { question: "The Agile Manifesto was published in:", options: ["1995", "1999", "2005", "2001"], answer: 3 },
    { question: "What is the core principle of Kanban?", options: ["Fixed-length sprints", "Mandatory daily stand-ups", "Limit work in progress (WIP)", "Estimating with story points"], answer: 2 },
    { question: "The Dunning–Kruger effect describes:", options: ["People with low ability overestimating their competence", "Experts underestimating how long tasks take", "Teams performing worse than their best member", "Workers improving because they are observed"], answer: 0 },
    { question: "Mintzberg grouped managerial roles into which three categories?", options: ["Planning, organising and controlling", "Technical, human and conceptual", "Strategic, tactical and operational", "Interpersonal, informational and decisional"], answer: 3 },
    { question: "The Kirkpatrick model evaluates training at how many levels?", options: ["Three", "Five", "Six", "Four (reaction, learning, behaviour, results)"], answer: 3 },
    { question: "The Japanese concept of 'Ikigai' used in career guidance is the overlap of:", options: ["What you love, what you are good at, what the world needs and what you can be paid for", "Salary, status, security and stability", "Skills, knowledge, attitude and experience", "Passion, persistence, patience and planning"], answer: 0 },
    { question: "In Holland's RIASEC career-interest model, what does the 'E' stand for?", options: ["Empathic", "Enterprising", "Ethical", "Exploratory"], answer: 1 },
    { question: "A 'T-shaped professional' is someone who has:", options: ["Expertise in two unrelated fields", "Deep expertise in one area and broad knowledge across others", "Only managerial skills", "Only technical skills"], answer: 1 },
    { question: "In negotiation, BATNA stands for:", options: ["Best Agreement To Negotiate Again", "Basic Alternative To a New Arrangement", "Balanced Approach To Negotiated Acceptance", "Best Alternative To a Negotiated Agreement"], answer: 3 },
    { question: "A zone of possible agreement (ZOPA) exists when:", options: ["The buyer's maximum and the seller's minimum acceptable terms overlap", "Both sides refuse to move from their opening offer", "A third party sets the final price", "Both sides have identical interests"], answer: 0 },
    { question: "'Anchoring' in a salary negotiation means:", options: ["The first number put on the table strongly influences the final outcome", "Accepting the first offer made", "Asking for benefits instead of salary", "Delaying the negotiation"], answer: 0 },
    { question: "The Pygmalion effect in the workplace means:", options: ["Employees copy their manager's behaviour", "Poor performers are quickly noticed", "Praise reduces motivation", "Higher expectations from a manager lead to better performance"], answer: 3 },
    { question: "The 'halo effect' in interviews occurs when:", options: ["The interviewer favours candidates similar to themselves", "One positive trait of a candidate colours the overall judgment", "The first candidate is always rated highest", "The last candidate is always remembered best"], answer: 1 },
    { question: "Situational interview questions mainly ask candidates:", options: ["To describe past experiences in detail", "How they would handle a hypothetical work scenario", "To list their strengths and weaknesses", "To rate themselves out of ten"], answer: 1 },
    { question: "How many stages does the UPSC Civil Services Examination have?", options: ["Three: Prelims, Mains and Interview", "Two: Written test and Interview", "Four: Prelims, Mains, Medical and Interview", "One: a single written test"], answer: 0 },
    { question: "NEET-UG is the entrance test for admission to:", options: ["B.Tech courses at the IITs", "MBBS, BDS and other undergraduate medical courses", "Law courses at National Law Universities", "MBA programmes at the IIMs"], answer: 1 },
    { question: "JEE Advanced, the gateway to the IITs, is organised by:", options: ["The Union Public Service Commission", "The All India Council for Technical Education", "One of the IITs, on a rotating basis", "The University Grants Commission"], answer: 2 },
    { question: "CLAT is the entrance test for admission to:", options: ["Medical colleges", "Indian Institutes of Management", "Central universities for arts courses", "National Law Universities"], answer: 3 },
    { question: "GATE scores are mainly used for:", options: ["M.Tech admissions and recruitment by some public sector companies", "Admission to MBBS courses", "Entry into the civil services", "Admission to law schools"], answer: 0 },
    { question: "The Chartered Accountancy course of ICAI has which three levels?", options: ["Prelims, Mains and Interview", "Foundation, Intermediate and Final", "Level 1, Level 2 and Level 3", "Associate, Fellow and Member"], answer: 1 },
    { question: "Which institute awards the Company Secretary (CS) qualification in India?", options: ["ICAI", "SEBI", "ICSI", "IRDAI"], answer: 2 },
    { question: "The Cost and Management Accountant (CMA) course is offered by:", options: ["ICSI", "ICAI", "AICTE", "ICMAI"], answer: 3 },
    { question: "Qualifying UGC-NET makes a candidate eligible for:", options: ["Assistant Professor and/or Junior Research Fellowship", "Admission to the IITs", "Entry into the Indian Administrative Service", "Practising as an advocate"], answer: 0 },
    { question: "The All India Bar Examination (AIBE), conducted by the Bar Council of India, is needed to:", options: ["Join the judiciary as a District Judge directly", "Get a certificate of practice as an advocate", "Get admission to an LLB course", "Become a Company Secretary"], answer: 1 },
    { question: "IBPS conducts recruitment exams mainly for:", options: ["Indian Railways", "The Indian Army", "Public sector banks (such as PO and Clerk posts)", "School teachers"], answer: 2 },
    { question: "SSC CGL stands for:", options: ["State Services Commission Common Graduate List", "Staff Services Council Central Graduate Level", "Skill Selection Commission Combined Grade Level", "Staff Selection Commission Combined Graduate Level"], answer: 3 },
    { question: "Through the UPSC's NDA examination, candidates can join after Class 12:", options: ["The Army, Navy and Air Force", "Only the Indian Army", "The Indian Police Service", "The Indian Coast Guard only"], answer: 0 },
    { question: "Which of these is an All India Service?", options: ["Indian Foreign Service (IFS)", "Indian Administrative Service (IAS)", "Indian Revenue Service (IRS)", "Indian Postal Service"], answer: 1 },
    { question: "In a job offer, 'CTC' stands for:", options: ["Cash in The Cheque", "Core Training Cost", "Cost to Company", "Contract Term Clause"], answer: 2 },
    { question: "A 'notice period' is:", options: ["The first few months of a new job", "The time taken to hire a replacement", "A paid holiday given each year", "The time between resigning and the last working day"], answer: 3 },
    { question: "A probation period at a new job is:", options: ["An initial period when the employer assesses the employee's performance", "A period of unpaid leave", "The notice period before leaving", "A training course after retirement"], answer: 0 },
    { question: "In career planning, a SWOT analysis looks at:", options: ["Skills, work, objectives and training", "Strengths, weaknesses, opportunities and threats", "Salary, workload, options and time", "Strategy, wages, output and teamwork"], answer: 1 },
    { question: "The abbreviation MBBS stands for:", options: ["Master of Biology and Basic Science", "Bachelor of Medical and Biological Sciences", "Bachelor of Medicine and Bachelor of Surgery", "Master of Biomedical and Surgery"], answer: 2 },
    { question: "NATA is an aptitude test for admission to:", options: ["Nursing courses", "Aviation courses", "Agriculture courses", "Architecture (B.Arch) courses"], answer: 3 },
    { question: "NIFT is best known for courses in:", options: ["Fashion and textile design", "Hotel management", "Marine engineering", "Forensic science"], answer: 0 },
    { question: "CUET-UG is used for admission to:", options: ["MBA programmes", "Undergraduate courses in participating central and other universities", "PhD programmes only", "Engineering colleges only"], answer: 1 },
    { question: "CTET, the Central Teacher Eligibility Test, is conducted by:", options: ["UGC", "NCERT", "CBSE", "AICTE"], answer: 2 },
    { question: "An 'elevator pitch' is:", options: ["A formal letter of resignation", "A one-page salary negotiation sheet", "A long presentation for a job panel", "A short, persuasive introduction of yourself that takes about 30 to 60 seconds"], answer: 3 },
    { question: "The Pharmacy Council of India (PCI) regulates:", options: ["Pharmacy education and the pharmacy profession", "Medical education", "Dental education", "Nursing education"], answer: 0 },
];
const storageKey = "usedCareerIndices";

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
    currentQuestions = availableIndices.slice(0, QUESTIONS_PER_ROUND).map(i => shuffleOptions({ ...questions[i], index: i }));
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

    let highestScore = localStorage.getItem('highestScoreCareer') || 0;
    highestScore = parseInt(highestScore, 10);

    // Update highest score if current score is higher
    if (score > highestScore) {
        highestScore = score;
        localStorage.setItem('highestScoreCareer', highestScore);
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