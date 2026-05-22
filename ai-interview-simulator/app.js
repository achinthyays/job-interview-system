const interviewData = {
    roles: [
        "Software Engineer", "Data Analyst", "Product Manager", 
        "AI/ML Engineer", "Cloud Architect", "DevOps Engineer", 
        "Cybersecurity Analyst", "UI/UX Designer", "Full Stack Developer", "Blockchain Developer",
        "Chartered Accountant", "Corporate Lawyer", "IAS Officer", "IPS Officer", "HR Manager", "Journalist", "Marketing Executive"
    ],
    analyticalQuestions: [
        "If you had to explain a complex technical concept to a non-technical stakeholder, how would you approach it?",
        "Describe a time when you had to solve a problem with incomplete information. What was your strategy?",
        "How do you prioritize tasks when you have multiple urgent deadlines approaching simultaneously?",
        "If you discovered a critical flaw in a project just hours before its launch, what immediate steps would you take?",
        "Tell me about a time you failed or made a significant mistake. What did you learn from it?",
        "How do you stay updated with rapidly changing technology, and how do you decide which new skills to learn?",
        "Describe a situation where you disagreed with a team member. How did you resolve it?",
        "What is your approach to learning a completely new programming language or framework under pressure?",
        "Tell me about a time you had to adapt to a sudden change in project scope or requirements.",
        "How do you balance the need for perfect, scalable architecture against a tight business deadline?",
        "Give an example of how you handle constructive criticism regarding your work.",
        "If you were leading a project and a key team member suddenly left, how would you ensure success?"
    ],
    technicalQuestions: {
        "Software Engineer": [
            "Can you explain the difference between REST and GraphQL, and when you would choose one over the other?",
            "How do you handle memory leaks in a web application?",
            "Describe the principles of SOLID design. Can you give an example of how you've applied one of them?",
            "What is the Event Loop in JavaScript, and how does it handle asynchronous operations?",
            "How would you optimize a slow-performing SQL query that joins multiple large tables?",
            "Explain the concept of microservices architecture compared to a monolithic architecture.",
            "What are the key differences between SQL and NoSQL databases?",
            "How do you ensure the security of a web application against common vulnerabilities like XSS and CSRF?",
            "Walk me through your process of debugging a complex issue in a production environment.",
            "What is the difference between concurrency and parallelism?",
            "How do you design a scalable rate limiter for an API?",
            "Explain the differences between procedural, object-oriented, and functional programming paradigms.",
            "What are some common caching strategies, and when should they be avoided?",
            "How does garbage collection work in modern programming languages?",
            "Describe the CAP theorem and its implications for distributed systems."
        ],
        "Data Analyst": [
            "Explain the difference between supervised and unsupervised machine learning.",
            "How do you handle missing or corrupted data in a dataset?",
            "Can you describe a time when your data analysis led to a significant business decision?",
            "What is a p-value, and how do you interpret it in the context of A/B testing?",
            "How would you explain the concept of standard deviation to someone without a statistical background?",
            "What are the most common pitfalls to avoid when creating data visualizations?",
            "Explain the difference between a left join and an inner join in SQL.",
            "How do you determine which features are most important in a predictive model?",
            "Describe your process for cleaning and preparing a raw dataset for analysis.",
            "What is the difference between variance and bias in machine learning?",
            "How do you detect and handle outliers in a dataset?",
            "Explain the concept of normalization and why it is important.",
            "What are the assumptions of linear regression?",
            "How do you validate the accuracy of a predictive model before deploying it?",
            "Describe a complex SQL query you wrote recently and what it accomplished."
        ],
        "Product Manager": [
            "How do you say 'no' to a feature request from a key stakeholder or major customer?",
            "Describe your framework for prioritizing features in a product roadmap.",
            "How do you balance technical debt with the need to ship new features quickly?",
            "What metrics do you track to determine if a new product launch was successful?",
            "Tell me about a time when user feedback completely changed your product strategy.",
            "How do you align a cross-functional team (engineering, design, marketing) around a common goal?",
            "What is your approach to conducting user research and gathering actionable insights?",
            "How do you handle a situation where engineering estimates a feature will take twice as long as you expected?",
            "Describe the difference between Agile and Waterfall methodologies. When is each appropriate?",
            "What is a Minimum Viable Product (MVP), and how do you define its scope?",
            "How do you measure product-market fit?",
            "Describe a product you love. How would you improve it?",
            "What is your strategy for setting product pricing?",
            "How do you manage a product launch that spans multiple geographic regions?",
            "Tell me about a time you had to pivot your product strategy entirely."
        ],
        "AI/ML Engineer": [
            "Explain the difference between deep learning and traditional machine learning.",
            "What is overfitting, and what techniques do you use to prevent it?",
            "How do Transformers work, and why are they effective for NLP tasks?",
            "Describe the backpropagation algorithm in neural networks.",
            "What are the pros and cons of using pre-trained foundation models versus training from scratch?",
            "Explain the concept of a loss function and give examples of when to use MSE vs Cross-Entropy.",
            "How do you deploy a machine learning model into a production environment?",
            "What is reinforcement learning, and what are its main use cases?",
            "How do you handle imbalanced datasets in classification problems?",
            "Explain the vanishing gradient problem and how to mitigate it.",
            "What is the role of an activation function in a neural network?",
            "Describe the difference between L1 and L2 regularization.",
            "How do you evaluate the performance of a generative AI model?",
            "What is transfer learning, and when is it most beneficial?",
            "How do you ensure ethical considerations and mitigate bias in your ML models?"
        ],
        "Cloud Architect": [
            "What are the key considerations when designing a multi-region cloud architecture?",
            "Explain the difference between IaaS, PaaS, and SaaS with examples.",
            "How do you design for high availability and disaster recovery in AWS or Azure?",
            "What is Infrastructure as Code (IaC), and what tools do you prefer?",
            "Describe a time you optimized cloud costs for a large-scale application.",
            "How do you secure a VPC or virtual network from external threats?",
            "What is serverless computing, and what are its limitations?",
            "Explain the concept of container orchestration and the role of Kubernetes.",
            "How do you manage state and storage in a microservices architecture?",
            "What are the trade-offs between choosing a managed database service vs hosting your own?",
            "How do you implement a robust CI/CD pipeline in a cloud environment?",
            "Describe the shared responsibility model in cloud computing.",
            "What strategies do you use for zero-downtime deployments?",
            "How do you monitor and troubleshoot performance bottlenecks in a distributed cloud system?",
            "Explain the concept of an API Gateway and its benefits."
        ],
        "DevOps Engineer": [
            "What is the difference between continuous integration, continuous delivery, and continuous deployment?",
            "Explain the architecture of Docker and how containers differ from virtual machines.",
            "How do you manage secrets and sensitive configuration in a CI/CD pipeline?",
            "Describe your process for rolling back a failed deployment.",
            "What is GitOps, and how does it improve infrastructure management?",
            "How do you implement monitoring and alerting for a production application?",
            "Explain the concept of immutable infrastructure.",
            "What are the key components of a Kubernetes cluster?",
            "How do you handle database migrations in an automated deployment pipeline?",
            "Describe a time you had to troubleshoot a complex networking issue in a containerized environment.",
            "What is the ELK stack, and how is it used for log management?",
            "How do you optimize the build time of a large monolithic application?",
            "Explain the principles of site reliability engineering (SRE).",
            "What strategies do you use for autoscaling applications based on traffic?",
            "How do you ensure compliance and security scanning within your CI/CD pipelines?"
        ],
        "Cybersecurity Analyst": [
            "Explain the concept of the Principle of Least Privilege.",
            "What is the difference between symmetric and asymmetric encryption?",
            "Describe how a Man-in-the-Middle (MitM) attack works and how to prevent it.",
            "What steps would you take if you discovered an active data breach in your organization?",
            "Explain the difference between a vulnerability assessment and a penetration test.",
            "How do you secure an API against common OWASP Top 10 vulnerabilities?",
            "What is a Zero Trust Architecture?",
            "Describe the function of a SIEM (Security Information and Event Management) system.",
            "How do you analyze a suspicious email or potential phishing attempt?",
            "What is the difference between IDS (Intrusion Detection) and IPS (Intrusion Prevention)?",
            "Explain the concept of hashing and why it is used for storing passwords.",
            "How do you stay informed about the latest security threats and vulnerabilities?",
            "Describe a time you had to convince management to invest in a security upgrade.",
            "What are the challenges of securing remote work environments?",
            "Explain the process of incident response."
        ],
        "UI/UX Designer": [
            "What is the difference between UI and UX design?",
            "Describe your process for conducting user research.",
            "How do you balance business goals with user needs?",
            "What is a design system, and why is it important?",
            "Explain the concept of accessibility in web design and how you ensure it.",
            "Describe a time when user testing proved your initial design assumptions wrong.",
            "How do you hand off designs to developers to ensure accurate implementation?",
            "What is the role of wireframes and prototypes in your design process?",
            "How do you design for mobile-first experiences?",
            "Explain the concept of visual hierarchy.",
            "How do you approach designing a complex dashboard with dense information?",
            "What metrics do you look at to evaluate the success of a design?",
            "Describe your approach to designing micro-interactions.",
            "How do you stay updated on current design trends while ensuring your work remains timeless?",
            "Explain the difference between user personas and user journeys."
        ],
        "Full Stack Developer": [
            "What is the difference between client-side rendering and server-side rendering?",
            "How do you manage state in a complex front-end application?",
            "Describe the process of building a RESTful API from scratch.",
            "How do you secure JWT tokens on the client-side?",
            "What strategies do you use to optimize the initial load time of a web application?",
            "Explain the concept of middleware in a backend framework.",
            "How do you handle database transactions that involve multiple tables?",
            "Describe a time you had to refactor a messy, legacy codebase.",
            "What is WebSockets, and when would you use them over HTTP?",
            "How do you ensure consistent styling and theme management across a large frontend?",
            "Explain the concept of CORS and how to configure it securely.",
            "What is the role of a reverse proxy like Nginx?",
            "How do you implement pagination for a large dataset in both the backend and frontend?",
            "Describe your approach to writing automated tests for a full-stack application.",
            "What are the trade-offs of using an ORM versus raw SQL queries?"
        ],
        "Blockchain Developer": [
            "Explain the difference between Proof of Work and Proof of Stake.",
            "What is a smart contract, and what are its limitations?",
            "Describe the concept of a decentralized autonomous organization (DAO).",
            "How do you ensure the security of a smart contract before deployment?",
            "What is the difference between a public, private, and consortium blockchain?",
            "Explain the concept of gas in Ethereum and how to optimize gas costs.",
            "What is a 51% attack, and how do networks mitigate it?",
            "How do zero-knowledge proofs work, and what are their applications in blockchain?",
            "Describe the role of consensus algorithms in distributed ledgers.",
            "What are Layer 2 scaling solutions, and why are they necessary?",
            "Explain the concept of tokenomics.",
            "How do you handle data storage in decentralized applications (dApps)?",
            "What is the difference between ERC-20 and ERC-721 tokens?",
            "Describe a time you had to integrate a traditional Web2 backend with a Web3 smart contract.",
            "What are the challenges of interoperability between different blockchain networks?"
        ],
        "Chartered Accountant": [
            "What are the key changes introduced in the latest accounting standards (e.g., IFRS)?",
            "How do you approach a statutory audit for a large manufacturing company?",
            "Explain the concept of Deferred Tax Assets and Liabilities.",
            "What are the most common methods used for corporate valuation?",
            "How do you identify and prevent corporate fraud during an audit?",
            "Describe the impact of GST (or local tax equivalent) on supply chain management.",
            "What is the difference between capital expenditure and revenue expenditure?",
            "How do you handle a situation where management disputes your audit findings?",
            "Explain the concept of transfer pricing.",
            "What are the key financial ratios you look at to determine a company's health?",
            "Describe the process of preparing consolidated financial statements.",
            "What is the role of internal controls in an organization?",
            "How do you stay updated with constantly changing tax laws and regulations?",
            "Explain the difference between absorption costing and marginal costing.",
            "What are the ethical responsibilities of a Chartered Accountant?"
        ],
        "Corporate Lawyer": [
            "Explain the key elements required for a legally binding contract.",
            "What are the legal implications of a hostile takeover?",
            "Describe the process of conducting legal due diligence for a merger or acquisition.",
            "How do you ensure a company's compliance with data protection laws (e.g., GDPR)?",
            "What is the difference between a trademark, copyright, and patent?",
            "How do you handle a breach of contract by a major supplier?",
            "Explain the concept of 'Piercing the Corporate Veil'.",
            "What are the key clauses you would include in a Non-Disclosure Agreement (NDA)?",
            "Describe a time you had to negotiate a complex legal settlement.",
            "How do you manage intellectual property disputes?",
            "What are the legal liabilities of a company's Board of Directors?",
            "Explain the difference between arbitration and litigation.",
            "How do you advise a client on the legal risks of expanding into a new international market?",
            "What is the role of an antitrust law in corporate transactions?",
            "Describe your approach to drafting a comprehensive employment contract."
        ],
        "IAS Officer": [
            "How would you approach solving a severe water crisis in your assigned district?",
            "Describe your strategy for implementing a new, controversial government policy at the local level.",
            "How do you balance the need for economic development with environmental conservation?",
            "What steps would you take to improve the quality of primary education in rural areas?",
            "Explain the role of the District Magistrate in maintaining law and order.",
            "How do you handle political pressure when making administrative decisions?",
            "Describe a scenario where you had to manage a large-scale public emergency or disaster.",
            "What are the major challenges in implementing e-governance in developing regions?",
            "How do you ensure transparency and accountability in public spending?",
            "What is your approach to resolving a long-standing land dispute between two communities?",
            "Explain the importance of public-private partnerships (PPPs) in infrastructure development.",
            "How would you tackle the issue of youth unemployment in your district?",
            "Describe your strategy for improving healthcare access for marginalized communities.",
            "What is the role of an IAS officer in promoting communal harmony?",
            "How do you motivate and manage a large team of subordinate government employees?"
        ],
        "IPS Officer": [
            "What immediate actions would you take to control a sudden outbreak of communal violence?",
            "Describe your strategy for dismantling an organized crime syndicate in your jurisdiction.",
            "How do you balance the need for aggressive policing with the protection of human rights?",
            "What steps would you take to improve police-public relations and build community trust?",
            "Explain the role of intelligence gathering in preventing terrorist attacks.",
            "How do you handle a situation where a subordinate officer is accused of corruption?",
            "Describe your approach to managing security during a large-scale political rally or festival.",
            "What are the major challenges in tackling cybercrime, and how would you address them?",
            "How do you ensure the safety of vulnerable groups, such as women and children, in your district?",
            "Explain the procedures for crime scene management and evidence preservation.",
            "What is your strategy for dealing with left-wing extremism (Naxalism)?",
            "How do you manage the stress and mental health of police personnel under your command?",
            "Describe a time you had to make a split-second decision in a high-pressure situation.",
            "What is the role of an IPS officer in modernizing the police force?",
            "How do you coordinate with other intelligence and law enforcement agencies?"
        ],
        "HR Manager": [
            "How do you handle a situation where two employees are involved in a severe interpersonal conflict?",
            "Describe your strategy for improving employee retention in a high-turnover industry.",
            "What steps do you take to ensure diversity and inclusion in the hiring process?",
            "How do you design a performance appraisal system that is fair and effective?",
            "Explain the process of conducting a disciplinary hearing for gross misconduct.",
            "How do you manage the transition process during a company restructuring or layoff?",
            "What are the key components of a successful employee onboarding program?",
            "How do you measure employee engagement, and what actions do you take based on the results?",
            "Describe a time you had to implement a new HR policy that was met with resistance.",
            "What is your approach to managing remote or hybrid teams?",
            "Explain the legal requirements for employee compensation and benefits.",
            "How do you handle a complaint of workplace harassment?",
            "What strategies do you use for identifying and developing future leaders within the company?",
            "How do you build a strong employer brand to attract top talent?",
            "Describe your approach to resolving a salary negotiation dispute."
        ],
        "Journalist": [
            "How do you verify the authenticity of a source before publishing a controversial story?",
            "Describe a time you had to conduct a difficult interview with a hostile subject.",
            "How do you balance the need to be the first to break a story with the need for accuracy?",
            "What is your approach to investigative journalism in an era of fake news?",
            "Explain the ethical considerations when reporting on sensitive topics like crime or tragedy.",
            "How do you build a network of reliable sources in a new beat?",
            "Describe your process for fact-checking a complex, data-heavy article.",
            "How do you adapt your writing style for different platforms (e.g., print, online, social media)?",
            "What is the role of a journalist in holding those in power accountable?",
            "How do you handle threats or intimidation from subjects of your investigations?",
            "Explain the difference between hard news and feature writing.",
            "How do you pitch a story idea to an editor who is initially skeptical?",
            "Describe a time you made a mistake in reporting and how you corrected it.",
            "What strategies do you use for uncovering stories that are not easily accessible?",
            "How do you protect the anonymity of whistleblowers?"
        ],
        "Marketing Executive": [
            "How do you measure the ROI of a digital marketing campaign?",
            "Describe your process for developing a comprehensive marketing strategy for a new product.",
            "What is the difference between inbound and outbound marketing?",
            "How do you use data analytics to optimize a social media ad campaign?",
            "Explain the concept of brand positioning and why it is crucial.",
            "Describe a successful marketing campaign you managed and what made it successful.",
            "How do you handle a PR crisis on social media?",
            "What strategies do you use for improving SEO (Search Engine Optimization)?",
            "How do you identify and target the right audience for a niche product?",
            "Explain the role of content marketing in building brand authority.",
            "How do you collaborate with the sales team to ensure marketing efforts drive revenue?",
            "Describe your approach to conducting market research and competitor analysis.",
            "What is the difference between B2B and B2C marketing strategies?",
            "How do you allocate a limited marketing budget across different channels?",
            "Explain the concept of a marketing funnel and how you optimize each stage."
        ]
    }
};

// --- State Management ---
const state = {
    sessionId: null,
    selectedRole: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    trustViolations: 0,
    timerInterval: null,
    secondsElapsed: 0,
    recognition: null,
    isRecording: false,
    isPaused: false,
    isIntro: true
};

// --- DOM Elements ---
const views = {
    home: document.getElementById('view-home'),
    interview: document.getElementById('view-interview'),
    dashboard: document.getElementById('view-dashboard'),
    history: document.getElementById('view-history')
};

const rolesGrid = document.getElementById('roles-grid');
const btnStartSetup = document.getElementById('btn-start-setup');

// Interview Elements
const webcamVideo = document.getElementById('webcam-video');
const questionText = document.getElementById('question-text');
const questionCounter = document.getElementById('question-counter');
const timerDisplay = document.getElementById('timer');
const answerBox = document.getElementById('answer-box');
const btnSubmitAnswer = document.getElementById('btn-submit-answer');
const btnPrevQuestion = document.getElementById('btn-prev-question');
const btnRecord = document.getElementById('btn-record');
const recordIcon = document.getElementById('record-icon');
const recordText = document.getElementById('record-text');

// New Advanced Features Elements
const btnPauseInterview = document.getElementById('btn-pause-interview');
const btnResumePause = document.getElementById('btn-resume-pause');
const pauseOverlay = document.getElementById('pause-overlay');
const btnViewHistory = document.getElementById('btn-view-history');
const btnDashHistory = document.getElementById('btn-dash-history');
const btnBackHome = document.getElementById('btn-back-home');
const historyList = document.getElementById('history-list');

// API Settings & Loading
const btnOpenSettings = document.getElementById('btn-open-settings');
const settingsModal = document.getElementById('settings-modal');
const btnCloseSettings = document.getElementById('btn-close-settings');
const btnSaveSettings = document.getElementById('btn-save-settings');
const apiKeyInput = document.getElementById('api-key-input');
const loadingOverlay = document.getElementById('loading-overlay');

// Proctoring Elements
const warningModal = document.getElementById('warning-modal');
const warningMessage = document.getElementById('warning-message');
const btnDismissWarning = document.getElementById('btn-dismiss-warning');
const proctoringStatus = document.getElementById('proctoring-status');

// --- Initialization ---
function init() {
    // Populate Roles
    interviewData.roles.forEach(role => {
        const card = document.createElement('div');
        card.className = 'glass-panel role-card';
        card.innerHTML = `
            <i class="ph ph-briefcase role-icon"></i>
            <h3>${role}</h3>
            <p style="font-size: 0.9rem; margin-bottom: 0;">Technical & Behavioral Assessment</p>
        `;
        card.addEventListener('click', () => {
            document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            state.selectedRole = role;
        });
        rolesGrid.appendChild(card);
    });

    btnStartSetup.addEventListener('click', startInterviewFlow);
    btnSubmitAnswer.addEventListener('click', submitAnswer);
    
    // Resume Fullscreen when acknowledging warning
    btnDismissWarning.addEventListener('click', () => {
        warningModal.classList.remove('active');
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(e => console.warn(e));
        }
    });

    document.getElementById('btn-quit-interview').addEventListener('click', () => {
        if(confirm("Are you sure you want to quit the interview early? Your current progress will be evaluated.")) {
            finishInterview();
        }
    });

    // New Event Listeners
    btnPrevQuestion.addEventListener('click', () => {
        if (state.currentQuestionIndex > 0) {
            state.currentQuestionIndex--;
            loadQuestion();
        }
    });
    btnPauseInterview.addEventListener('click', togglePause);
    btnResumePause.addEventListener('click', togglePause);
    btnViewHistory.addEventListener('click', loadHistoryView);
    btnDashHistory.addEventListener('click', loadHistoryView);
    btnBackHome.addEventListener('click', () => switchView('home'));
    
    // API Settings Listeners
    btnOpenSettings.addEventListener('click', () => {
        apiKeyInput.value = localStorage.getItem('groq_api_key') || "";
        settingsModal.classList.add('active');
    });
    btnCloseSettings.addEventListener('click', () => settingsModal.classList.remove('active'));
    btnSaveSettings.addEventListener('click', () => {
        localStorage.setItem('groq_api_key', apiKeyInput.value.trim());
        settingsModal.classList.remove('active');
        alert("API Key saved securely to your browser.");
    });
    
    setupSpeechRecognition();
    
    btnRecord.addEventListener('click', toggleRecording);
}

// --- Navigation ---
function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    views[viewName].classList.add('active');
}

// --- Interview Setup ---
async function startInterviewFlow() {
    if (!state.selectedRole) {
        alert("Please select a target role first.");
        return;
    }

    try {
        // Request Camera
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        webcamVideo.srcObject = stream;
    } catch (err) {
        alert("Camera and microphone access is required for the interview.");
        return;
    }

    // Request Fullscreen
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(e => console.warn(e));
    }

    // Generate Questions Mix (9 Technical, 6 Analytical)
    const techQ = [...interviewData.technicalQuestions[state.selectedRole]].sort(() => 0.5 - Math.random()).slice(0, 9);
    const analQ = [...interviewData.analyticalQuestions].sort(() => 0.5 - Math.random()).slice(0, 6);
    
    // Add Intro Phase
    const introQ = `Hello, I am the Head of ${state.selectedRole}. Before we begin the technical assessment, please take a moment to introduce yourself and walk me through your background.`;

    state.questions = [introQ, ...[...techQ, ...analQ].sort(() => 0.5 - Math.random())];
    state.currentQuestionIndex = 0;
    state.trustViolations = 0;
    state.answers = [];
    state.isIntro = true;
    state.sessionId = Date.now().toString();

    saveSessionState();
    setupProctoring();
    switchView('interview');
    loadQuestion();
}

async function resumeInterviewFlow(sessionId) {
    const sessions = JSON.parse(localStorage.getItem('interview_sessions') || '{}');
    const session = sessions[sessionId];
    if(!session) return;

    // Restore state
    state.sessionId = sessionId;
    state.selectedRole = session.role;
    state.questions = session.questions;
    state.currentQuestionIndex = session.currentIndex;
    state.answers = session.answers || [];
    state.trustViolations = session.violations || 0;
    state.isIntro = session.isIntro !== undefined ? session.isIntro : true;

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        webcamVideo.srcObject = stream;
    } catch (err) {
        alert("Camera and microphone access is required to resume.");
        return;
    }

    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(e => console.warn(e));
    }

    setupProctoring();
    switchView('interview');
    loadQuestion();
}

// --- Pause Logic ---
function togglePause() {
    state.isPaused = !state.isPaused;
    if (state.isPaused) {
        pauseOverlay.classList.add('active');
        window.speechSynthesis.cancel();
        if(state.isRecording) toggleRecording(true);
    } else {
        pauseOverlay.classList.remove('active');
        // Optionally re-read question
        speakText(state.questions[state.currentQuestionIndex]);
    }
}

// --- Question Flow ---
function loadQuestion() {
    state.secondsElapsed = 0;
    updateTimerDisplay();
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        if (!state.isPaused) {
            state.secondsElapsed++;
            updateTimerDisplay();
        }
    }, 1000);

    const q = state.questions[state.currentQuestionIndex];
    questionText.textContent = q;
    
    if (state.currentQuestionIndex === 0 && state.isIntro) {
        questionCounter.textContent = `Introduction`;
    } else {
        const actualIndex = state.isIntro ? state.currentQuestionIndex : state.currentQuestionIndex + 1;
        questionCounter.textContent = `Question ${actualIndex} / 15`;
    }
    
    // Pre-fill answer box if they are returning to a previous question
    answerBox.value = state.answers[state.currentQuestionIndex] || "";
    
    speakText(q);
}

function submitAnswer() {
    window.speechSynthesis.cancel(); // Stop talking if user skips
    if(state.isRecording) toggleRecording(true);

    // Save answer at current index (allows editing previous answers)
    state.answers[state.currentQuestionIndex] = answerBox.value;
    
    saveSessionState();

    if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex++;
        loadQuestion();
    } else {
        finishInterview();
    }
}

function updateTimerDisplay() {
    const m = Math.floor(state.secondsElapsed / 60).toString().padStart(2, '0');
    const s = (state.secondsElapsed % 60).toString().padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
}

// --- Voice AI (TTS) ---
function speakText(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to find a good English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha") || v.lang === "en-US");
    if(preferredVoice) utterance.voice = preferredVoice;
    
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
}

// --- Speech Recognition ---
function setupSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        state.recognition = new SpeechRecognition();
        state.recognition.continuous = true;
        state.recognition.interimResults = true;
        state.recognition.lang = 'en-US';
        state.recognition.maxAlternatives = 1;

        // Track what text was already committed so we can show interim live
        state._committedText = '';

        state.recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }
            
            // Commit final words permanently
            if (finalTranscript) {
                state._committedText += (state._committedText ? ' ' : '') + finalTranscript.trim();
            }
            
            // Show committed text + live interim preview (in real-time)
            const base = state._baseText || '';
            const separator = (base && (state._committedText || interimTranscript)) ? ' ' : '';
            answerBox.value = base + separator + state._committedText + (interimTranscript ? ' ' + interimTranscript : '');
        };

        // AUTO-RESTART: Chrome kills recognition after silence. 
        // This restarts it seamlessly so the user never has to toggle.
        state.recognition.onend = () => {
            if (state.isRecording) {
                // Auto-restart if user hasn't manually stopped
                try {
                    state.recognition.start();
                } catch(e) {
                    console.warn("Auto-restart failed:", e);
                }
            }
        };

        state.recognition.onerror = (event) => {
            console.error("Speech recognition error: ", event.error);
            if (event.error === 'network') {
                alert("Voice transcription requires a web server to work in Chrome (cannot run directly from file://).");
                toggleRecording(true);
            } else if (event.error === 'not-allowed') {
                alert("Microphone access was denied.");
                toggleRecording(true);
            } else if (event.error === 'no-speech') {
                // Silence detected — not an error, just ignore and let onend auto-restart
                console.log("No speech detected, will auto-restart...");
            } else if (event.error === 'aborted') {
                // Ignore aborted errors (happens during normal stop)
            }
        };
    }
}

function toggleRecording(eventOrForceStop) {
    if (!state.recognition) {
        alert("Speech recognition is not supported in this browser.");
        return;
    }

    const isForceStop = eventOrForceStop === true;

    if (state.isRecording || isForceStop) {
        state.isRecording = false; // Set BEFORE stop so onend doesn't auto-restart
        state.recognition.stop();
        btnRecord.classList.remove('btn-danger');
        btnRecord.classList.add('btn-secondary');
        recordIcon.classList.replace('ph-stop-circle', 'ph-microphone');
        recordText.textContent = "Voice Answer";
    } else {
        // Save whatever text is already in the box so we append to it
        state._baseText = answerBox.value;
        state._committedText = '';
        
        try {
            state.recognition.start();
            state.isRecording = true;
            btnRecord.classList.remove('btn-secondary');
            btnRecord.classList.add('btn-danger');
            recordIcon.classList.replace('ph-microphone', 'ph-stop-circle');
            recordText.textContent = "Stop Recording";
        } catch(e) {
            console.error("Failed to start recording:", e);
        }
    }
}

// --- Anti-Cheating (Proctoring) ---
function setupProctoring() {
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && views.interview.classList.contains('active')) {
            triggerViolation("Tab switching detected! You must remain on this page during the interview.");
        }
    });

    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement && views.interview.classList.contains('active')) {
            triggerViolation("Full-screen exited! Please remain in full-screen mode to avoid cheating flags.");
        }
    });
}

function triggerViolation(msg) {
    state.trustViolations++;
    warningMessage.textContent = msg;
    warningModal.classList.add('active');
    
    proctoringStatus.innerHTML = `<i class="ph ph-warning"></i> ${state.trustViolations} Violations`;
    proctoringStatus.classList.add('warning');
    
    playBuzzer();
}

function playBuzzer() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Create an annoying alarm sound
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.3);
    
    // Pulsing effect to simulate a real alarm/buzzer
    gain.gain.setValueAtTime(0.5, ctx.currentTime);
    for(let i=0; i<10; i++) {
        const time = ctx.currentTime + i*0.5;
        gain.gain.setValueAtTime(0.5, time);
        gain.gain.setValueAtTime(0, time + 0.25);
    }
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 5);
}

// --- Dashboard Results ---
function finishInterview() {
    clearInterval(state.timerInterval);
    if(state.isRecording) toggleRecording(true);
    
    // Stop Webcam
    const stream = webcamVideo.srcObject;
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }

    const apiKey = localStorage.getItem('groq_api_key');
    if (apiKey && apiKey.length > 10) {
        evaluateWithGroq(apiKey);
    } else {
        fallbackGrading();
    }
}

async function evaluateWithGroq(apiKey) {
    loadingOverlay.classList.add('active');
    
    let transcript = "";
    for(let i = 0; i < state.questions.length; i++) {
        const a = state.answers[i] || "[Skipped or Empty]";
        transcript += `Q: ${state.questions[i]}\nA: ${a}\n\n`;
    }

    const prompt = `
    You are an expert technical interviewer evaluating a candidate for the role of ${state.selectedRole}.
    The candidate had ${state.trustViolations} proctoring violations (such as switching tabs to cheat).
    
    Here is the interview transcript:
    ${transcript}
    
    Based on the semantic correctness and depth of their answers, return ONLY a JSON object exactly like this:
    {
      "finalScore": 85,
      "roleKnowledgeScore": 88,
      "communicationScore": 80,
      "analyticalScore": 82,
      "accuracyScore": 90,
      "review": "A detailed 2-paragraph review of their performance, mentioning specific technical strengths and weaknesses from their answers, explicitly calling out any nonsense/BS answers or skipped questions."
    }
    
    CRITICAL INSTRUCTIONS:
    - If they skipped questions or provided nonsense/BS answers, grade them extremely harshly (e.g. 0-30 score).
    - If they typed gibberish to bypass length checks, give them a 0.
    - Heavily penalize the final score for trust violations (cheating).
    - The output MUST be valid JSON, with no markdown wrappers or extra text.
    `;

    try {
        let response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "llama-3.1-70b-versatile",
                response_format: { type: "json_object" },
                messages: [
                    { role: "system", content: "You are an expert technical interviewer. You must output JSON only." },
                    { role: "user", content: prompt }
                ]
            })
        });

        let data = await response.json();
        
        if(data.error) throw new Error(data.error.message);
        
        let resultText = data.choices[0].message.content;
        resultText = resultText.replace(/```json/g, '').replace(/```/g, '').trim();
        const resultObj = JSON.parse(resultText);

        renderDashboard(
            resultObj.finalScore, 
            resultObj.roleKnowledgeScore, 
            resultObj.communicationScore, 
            resultObj.analyticalScore, 
            resultObj.accuracyScore,
            resultObj.review, 
            Math.max(0, 100 - (state.trustViolations * 25))
        );

    } catch (err) {
        console.error(err);
        alert("Failed to grade with AI API. Using fallback grading system. Error: " + err.message);
        fallbackGrading();
    } finally {
        loadingOverlay.classList.remove('active');
    }
}

function fallbackGrading() {
    let totalScorePoints = 0;
    const intendedTotalQs = 15;
    let startIndex = state.isIntro ? 1 : 0;
    
    for (let i = startIndex; i < state.answers.length; i++) {
        const ans = state.answers[i] || "";
        const words = ans.trim().split(/\\s+/).filter(w => w.length > 0).length;
        if (words > 2) {
            totalScorePoints += Math.min(100, 40 + (words * 3));
        }
    }
    
    const baseScore = Math.floor(totalScorePoints / intendedTotalQs);
    const trustScore = Math.max(0, 100 - (state.trustViolations * 25));
    const penaltyMultiplier = trustScore / 100;
    
    const finalScore = Math.max(0, Math.floor(baseScore * penaltyMultiplier));
    const techScore = baseScore > 0 ? Math.floor(Math.max(0, Math.min(100, baseScore + (Math.random()*10 - 5))) * penaltyMultiplier) : 0;
    const commScore = baseScore > 0 ? Math.floor(Math.max(0, Math.min(100, baseScore + (Math.random()*10 - 5))) * penaltyMultiplier) : 0;
    const analScore = baseScore > 0 ? Math.floor(Math.max(0, Math.min(100, baseScore + (Math.random()*10 - 5))) * penaltyMultiplier) : 0;
    const accScore = baseScore > 0 ? Math.floor(Math.max(0, Math.min(100, baseScore + (Math.random()*10 - 3))) * penaltyMultiplier) : 0;

    renderDashboard(finalScore, techScore, commScore, analScore, accScore, null, trustScore);
}

function renderDashboard(finalScore, techScore, commScore, analScore, accScore, aiReviewText, trustScoreCalculated) {
    const trustScore = trustScoreCalculated !== undefined ? trustScoreCalculated : Math.max(0, 100 - (state.trustViolations * 25));
    
    document.getElementById('final-score').textContent = finalScore;
    document.getElementById('score-tech').textContent = `${techScore}%`;
    document.getElementById('score-comm').textContent = `${commScore}%`;
    document.getElementById('score-analytical').textContent = `${analScore}%`;
    document.getElementById('score-accuracy').textContent = `${accScore}%`;
    
    const trustEl = document.getElementById('score-trust');
    trustEl.textContent = `${trustScore}%`;
    if(trustScore < 100) trustEl.style.color = "var(--danger)";

    if (aiReviewText) {
        document.getElementById('review-text').innerHTML = `<p>${aiReviewText}</p>`;
        document.getElementById('strengths-list').style.display = 'none';
        document.getElementById('weaknesses-list').style.display = 'none';
        document.getElementById('strengths-list').previousElementSibling.style.display = 'none';
        document.getElementById('weaknesses-list').previousElementSibling.style.display = 'none';
    } else {
        // Reset visibility in case a previous AI review hid them
        document.getElementById('strengths-list').style.display = '';
        document.getElementById('weaknesses-list').style.display = '';
        document.getElementById('strengths-list').previousElementSibling.style.display = '';
        document.getElementById('weaknesses-list').previousElementSibling.style.display = '';
        generateDetailedReview(finalScore, trustScore); 
    }
    
    // Store result data for history review
    state._lastResult = { finalScore, techScore, commScore, analScore, accScore, aiReviewText, trustScore };
    
    markSessionComplete(finalScore);
    switchView('dashboard');
}

// --- Persistence & History Logic ---
function saveSessionState() {
    if (!state.sessionId) return;
    const sessions = JSON.parse(localStorage.getItem('interview_sessions') || '{}');
    
    sessions[state.sessionId] = {
        role: state.selectedRole,
        date: new Date().toISOString(),
        questions: state.questions,
        currentIndex: state.currentQuestionIndex,
        answers: state.answers,
        violations: state.trustViolations,
        isIntro: state.isIntro,
        completed: false
    };
    
    localStorage.setItem('interview_sessions', JSON.stringify(sessions));
}

function markSessionComplete(score) {
    if (!state.sessionId) return;
    const sessions = JSON.parse(localStorage.getItem('interview_sessions') || '{}');
    if(sessions[state.sessionId]) {
        sessions[state.sessionId].completed = true;
        sessions[state.sessionId].finalScore = score;
        // Save full result data for later review
        if (state._lastResult) {
            sessions[state.sessionId].resultData = state._lastResult;
        }
        localStorage.setItem('interview_sessions', JSON.stringify(sessions));
    }
}

function loadHistoryView() {
    const sessions = JSON.parse(localStorage.getItem('interview_sessions') || '{}');
    historyList.innerHTML = '';
    
    const sortedKeys = Object.keys(sessions).sort((a,b) => b - a); // Newest first
    
    if (sortedKeys.length === 0) {
        historyList.innerHTML = '<p style="text-align:center; color: var(--text-muted);">No interview history found.</p>';
    } else {
        sortedKeys.forEach(key => {
            const s = sessions[key];
            const dateStr = new Date(s.date).toLocaleDateString() + " " + new Date(s.date).toLocaleTimeString();
            const div = document.createElement('div');
            div.className = 'history-item';
            
            let actions = '';
            let badge = '';
            
            if (s.completed) {
                badge = `<span class="badge badge-complete">Completed - Score: ${s.finalScore}</span>`;
                actions = `
                    <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem;" onclick="window.appReviewSession('${key}')">Review</button>
                    <button class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem; color: var(--danger);" onclick="window.appDeleteSession('${key}')">Delete</button>
                `;
            } else {
                badge = `<span class="badge badge-incomplete">Incomplete - Q${s.currentIndex}/15</span>`;
                actions = `
                    <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem;" onclick="window.appResumeSession('${key}')">Resume</button>
                    <button class="btn btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem; color: var(--danger);" onclick="window.appDeleteSession('${key}')">Ignore</button>
                `;
            }
            
            div.innerHTML = `
                <div class="history-item-details">
                    <h4><i class="ph ph-briefcase"></i> ${s.role}</h4>
                    <p>${dateStr} &bull; ${badge}</p>
                </div>
                <div style="display:flex; gap:0.5rem;">
                    ${actions}
                </div>
            `;
            historyList.appendChild(div);
        });
    }
    
    switchView('history');
}

// Attach to window so onclick handlers in HTML string can reach them
window.appResumeSession = (id) => resumeInterviewFlow(id);
window.appDeleteSession = (id) => {
    const sessions = JSON.parse(localStorage.getItem('interview_sessions') || '{}');
    delete sessions[id];
    localStorage.setItem('interview_sessions', JSON.stringify(sessions));
    loadHistoryView(); // refresh
};
window.appReviewSession = (id) => {
    const sessions = JSON.parse(localStorage.getItem('interview_sessions') || '{}');
    const s = sessions[id];
    if (!s) return;
    
    // Restore role for the review generator
    state.selectedRole = s.role;
    
    const score = s.finalScore || 0;
    
    if (s.resultData && s.resultData.finalScore !== undefined) {
        const r = s.resultData;
        renderDashboard(
            r.finalScore || 0, 
            r.techScore || 0, 
            r.commScore || 0, 
            r.analScore || 0, 
            r.accScore || 0, 
            r.aiReviewText || null, 
            r.trustScore !== undefined ? r.trustScore : 100
        );
    } else {
        // Older sessions without saved result data — show basic score
        renderDashboard(score, score, score, score, score, null, 100);
    }
};

function generateDetailedReview(score, trustScore) {
    const strengthsList = document.getElementById('strengths-list');
    const weaknessesList = document.getElementById('weaknesses-list');
    
    let strengths = "";
    let weaknesses = "";

    if (score <= 10) {
        // ZERO / NEAR-ZERO: User skipped everything or wrote nothing
        strengths += `<li><strong>No Demonstrable Strengths:</strong> Unfortunately, most questions were left blank or contained insufficient content to evaluate. We cannot identify any technical or communication strengths from this session.</li>`;
        strengths += `<li><strong>Participation:</strong> You initiated the interview process, which is a first step. However, meaningful engagement with the questions is required to receive a proper assessment.</li>`;
        
        weaknesses += `<li><strong>Incomplete Responses:</strong> The majority of your answers were either blank or too short to assess. In a real interview, this would result in immediate disqualification from the hiring process.</li>`;
        weaknesses += `<li><strong>Technical Preparedness:</strong> We strongly recommend thoroughly studying the core fundamentals of ${state.selectedRole} before attempting another mock interview. Focus on building a solid foundation first.</li>`;
        weaknesses += `<li><strong>Time Management:</strong> Leaving questions unanswered suggests either lack of preparation or poor time allocation. Practice answering questions within 2-3 minute windows.</li>`;
        weaknesses += `<li><strong>Interview Etiquette:</strong> Even if unsure of an answer, always attempt a structured response. Saying "I'm not sure, but here's how I'd approach it..." is far better than silence.</li>`;
        weaknesses += `<li><strong>Action Plan:</strong> Before your next attempt, dedicate at least 2-3 hours reviewing ${state.selectedRole} fundamentals, practice explaining concepts out loud, and attempt to write at least 3-4 sentences per answer.</li>`;
    } else if (score >= 85) {
        strengths += `<li><strong>Outstanding Domain Expertise:</strong> Your responses demonstrated a highly sophisticated understanding of core ${state.selectedRole} principles. You articulated complex architectures and solutions with clarity and precision.</li>`;
        strengths += `<li><strong>Exceptional Problem Solving:</strong> You tackled the analytical scenarios methodically, showing great foresight into edge cases, scalability concerns, and real-world trade-offs.</li>`;
        strengths += `<li><strong>Confident Communication:</strong> Your delivery was clear, professional, and well-structured, which is crucial for senior-level collaboration and leadership roles.</li>`;
        strengths += `<li><strong>Depth of Knowledge:</strong> You went beyond surface-level answers and demonstrated understanding of underlying principles, design patterns, and industry best practices.</li>`;
        strengths += `<li><strong>Critical Thinking:</strong> Your ability to weigh pros and cons of different approaches showed mature engineering judgment that employers highly value.</li>`;
        
        weaknesses += `<li><strong>Nuanced Trade-offs:</strong> While your solutions were excellent, try to proactively discuss the trade-offs (e.g., cost, performance, time-to-market) of alternative approaches you decided against.</li>`;
        weaknesses += `<li><strong>Brevity in Execution:</strong> In a few instances, you could condense your initial explanation to leave more time for the interviewer's follow-up questions.</li>`;
        weaknesses += `<li><strong>Edge Case Coverage:</strong> Consider mentioning more edge cases or failure modes in your technical answers to demonstrate thoroughness.</li>`;
    } else if (score >= 65) {
        strengths += `<li><strong>Solid Foundation:</strong> You possess a good working knowledge of the baseline requirements for a ${state.selectedRole}. You answered standard technical questions with reasonable accuracy.</li>`;
        strengths += `<li><strong>Practical Approach:</strong> Your behavioral answers showed you are a pragmatic team player who focuses on getting the job done with the resources available.</li>`;
        strengths += `<li><strong>Adequate Communication:</strong> You conveyed your ideas clearly enough to be understood, which is the minimum bar for professional collaboration.</li>`;
        
        weaknesses += `<li><strong>Depth of Knowledge:</strong> You struggled when questions probed beyond surface-level concepts. Review advanced theoretical concepts, system design patterns, and architecture principles for your field.</li>`;
        weaknesses += `<li><strong>Structuring Answers:</strong> Your analytical answers occasionally lacked structure. Use the STAR method (Situation, Task, Action, Result) to keep your thoughts organized and impactful.</li>`;
        weaknesses += `<li><strong>Technical Vocabulary:</strong> Strengthen your use of domain-specific terminology. Using precise technical language signals expertise to interviewers.</li>`;
        weaknesses += `<li><strong>Real-World Examples:</strong> Try to back up your theoretical knowledge with specific examples from projects or work experience. Concrete examples are far more convincing than abstract explanations.</li>`;
    } else if (score >= 30) {
        strengths += `<li><strong>Basic Familiarity:</strong> You showed some introductory understanding of the terminology and basic concepts required for a ${state.selectedRole}.</li>`;
        strengths += `<li><strong>Effort Acknowledged:</strong> You attempted to answer the questions, which shows willingness to engage with the material.</li>`;
        
        weaknesses += `<li><strong>Significant Technical Gaps:</strong> There are major gaps in your core technical knowledge. We strongly recommend building more hands-on projects and reviewing fundamental principles in your domain before your next interview.</li>`;
        weaknesses += `<li><strong>Analytical Confidence:</strong> You seemed hesitant during problem-solving scenarios. Practice breaking down large problems into smaller, manageable pieces and explaining your thought process out loud.</li>`;
        weaknesses += `<li><strong>Answer Quality:</strong> Many of your responses were too brief or lacked the specificity that interviewers look for. Aim for at least 3-5 sentences per answer with concrete details.</li>`;
        weaknesses += `<li><strong>Study Recommendation:</strong> Focus on the top 20 most common ${state.selectedRole} interview questions. Practice writing detailed answers and reviewing model answers to understand what "good" looks like.</li>`;
        weaknesses += `<li><strong>Mock Practice:</strong> Consider doing more mock interviews with peers or mentors to build confidence and get real-time feedback on your delivery.</li>`;
    } else {
        strengths += `<li><strong>Minimal Engagement:</strong> Your answers were largely incomplete or too vague to demonstrate any measurable technical competency for a ${state.selectedRole} role.</li>`;
        
        weaknesses += `<li><strong>Severe Knowledge Gaps:</strong> Your responses indicate a fundamental lack of preparation for this role. You need to invest significant time studying the core concepts before attempting an interview.</li>`;
        weaknesses += `<li><strong>Incomplete Answers:</strong> Most of your answers were either blank, too short, or lacked any technical substance. This would result in rejection in any real interview scenario.</li>`;
        weaknesses += `<li><strong>No Problem-Solving Demonstrated:</strong> The analytical and behavioral questions require structured, thoughtful responses. Practice thinking through scenarios step by step.</li>`;
        weaknesses += `<li><strong>Immediate Action Required:</strong> Start with online courses or tutorials on ${state.selectedRole} fundamentals. Build at least 2-3 portfolio projects before your next attempt.</li>`;
        weaknesses += `<li><strong>Communication Skills:</strong> Even basic communication was lacking. Practice articulating your thoughts clearly, even on topics you're less confident about.</li>`;
    }

    if (trustScore < 100) {
        weaknesses += `<li><strong style="color:var(--danger)">Proctoring Flags:</strong> Our AI detected ${state.trustViolations} trust violations (tab switching or loss of focus). In a real remote interview, this severely impacts your credibility and may lead to automatic disqualification. Ensure a distraction-free environment.</li>`;
    }

    strengthsList.innerHTML = strengths;
    weaknessesList.innerHTML = weaknesses;
}

// Ensure voices are loaded for SpeechSynthesis
window.speechSynthesis.onvoiceschanged = () => {
    // Voices loaded
};

init();
