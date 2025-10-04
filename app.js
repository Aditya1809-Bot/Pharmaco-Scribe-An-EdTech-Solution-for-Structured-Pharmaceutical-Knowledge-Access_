// --- GLOBAL APP STATE & DOM ELEMENTS ---
let currentUser = null;
let allTopics = []; // This will hold all merged topic data

// --- APP INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', login);
        document.getElementById('username-input').addEventListener('keyup', e => e.key === 'Enter' && login());
    }
});

// --- AUTHENTICATION & USER DATA ---
function checkLoginStatus() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        initializeApp();
    } else {
        const authContainer = document.getElementById('auth-container');
        if (authContainer) {
            authContainer.style.display = 'flex';
        } else if (!window.location.pathname.endsWith('/') && !window.location.pathname.endsWith('index.html')) {
            window.location.href = 'index.html';
        }
    }
}

function login() {
    const usernameInput = document.getElementById('username-input');
    const username = usernameInput.value.trim();
    if (username === "") return alert("Please enter your name.");
    let users = JSON.parse(localStorage.getItem('pharmaUsers')) || {};
    if (!users[username]) {
        users[username] = { name: username, quizHistory: [] };
    }
    currentUser = users[username];
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('pharmaUsers', JSON.stringify(users));
    window.location.href = 'index.html';
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function saveUserData() {
    if (!currentUser) return;
    let users = JSON.parse(localStorage.getItem('pharmaUsers')) || {};
    users[currentUser.name] = currentUser;
    localStorage.setItem('pharmaUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

// --- DATA HANDLING ---
function loadAndMergeData() {
    if (typeof pharmacologyData === 'undefined') {
        console.error("Main pharmacology index data not found.");
        return;
    }
    const allDetailedData = {
        ...(typeof section_1_data !== 'undefined' ? section_1_data : {}),
        ...(typeof section_2_data !== 'undefined' ? section_2_data : {}),
    };
    
    const bookName = "KD Tripathi, 7th Edition"; // Only merge data for the book that has it
    const sections = pharmacologyData[bookName];

    allTopics = []; // Clear previous data before merging
    if (sections && sections.length > 0) {
        sections.forEach(section => {
            const detailedTopics = allDetailedData[section.section] || [];
            section.topics.forEach(baseTopic => {
                const detailedTopic = detailedTopics.find(t => t.topic === baseTopic.topic);
                allTopics.push({
                    ...baseTopic,
                    section: section.section,
                    book: bookName,
                    content: detailedTopic ? detailedTopic.content : []
                });
            });
        });
    }
}


// --- CENTRAL APP INITIALIZER ---
function initializeApp() {
    const authContainer = document.getElementById('auth-container');
    if (authContainer) authContainer.style.display = 'none';

    const appWrapper = document.getElementById('app-wrapper');
    if (appWrapper) {
        appWrapper.classList.remove('hidden');
        appWrapper.classList.add('flex');
    }

    injectNavbarAndFooter();
    loadAndMergeData();

    const path = window.location.pathname;
    if (path.endsWith('/') || path.endsWith('index.html')) {
        initIndexPage();
    } else if (path.endsWith('pharmacology.html')) {
        initPharmacologyPage();
    } else if (path.endsWith('search.html')) {
        initSearchPage();
    } else if (path.endsWith('learn.html')) {
        initLearnPage();
    } else if (path.endsWith('dashboard.html')) {
        initDashboardPage();
    }
}

// --- DYNAMIC CONTENT INJECTION (Navigation & Footer) ---
function injectNavbarAndFooter() {
    const navbarEl = document.querySelector('nav.navbar');
    const footerEl = document.querySelector('footer.footer');
    const currentPage = window.location.pathname;

    if (navbarEl) {
        navbarEl.className = 'bg-[#EFEBE0]/80 backdrop-blur-sm shadow-md sticky top-0 z-40 py-4 border-b border-[#DCD0C0]';
        navbarEl.innerHTML = `
            <div class="container mx-auto px-4 flex justify-between items-center">
                <a href="index.html" class="flex items-center text-2xl font-extrabold text-[#5C4033]">
                    <img src="logo.jpg" alt="Pharmaco-Scribe Logo" class="h-8 w-8 mr-3">
                    <span>Pharmaco-Scribe</span>
                </a>
                <div class="hidden md:flex items-center space-x-8">
                     <a href="index.html" class="nav-link relative font-medium ${currentPage.endsWith('/') || currentPage.endsWith('index.html') ? 'active' : ''}">Home</a>
                     <a href="pharmacology.html" class="nav-link relative font-medium ${currentPage.endsWith('pharmacology.html') ? 'active' : ''}">Pharmacology</a>
                     <a href="search.html" class="nav-link relative font-medium ${currentPage.endsWith('search.html') ? 'active' : ''}">Search</a>
                     <a href="learn.html" class="nav-link relative font-medium ${currentPage.endsWith('learn.html') ? 'active' : ''}">Learn</a>
                     <a href="dashboard.html" class="nav-link relative font-medium ${currentPage.endsWith('dashboard.html') ? 'active' : ''}">Dashboard</a>
                </div>
                <div class="flex items-center">
                    <span class="text-[#5C4033] font-medium mr-4">Welcome, ${currentUser.name}!</span>
                    <button id="logout-btn" class="bg-red-700 text-white px-4 py-2 rounded-full text-sm font-semibold">Logout</button>
                </div>
            </div>`;
    }

    if (footerEl) {
        // Updated footer with About Us link
        footerEl.innerHTML = `
            <p>&copy; 2025 Pharmaco-Scribe. An Avishkar Project. | 
            <a href="#" id="about-us-link" class="hover:underline font-bold text-[#5C4033]">About Us</a>
            </p>`;
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    // Add modal functionality here since footer is on every page
    const aboutUsLink = document.getElementById('about-us-link');
    const aboutUsModal = document.getElementById('about-us-modal');
    const closeAboutModalBtn = document.getElementById('close-about-modal-btn');

    if (aboutUsLink && aboutUsModal && closeAboutModalBtn) {
        aboutUsLink.addEventListener('click', (e) => {
            e.preventDefault();
            aboutUsModal.classList.remove('hidden');
            aboutUsModal.classList.add('flex');
        });

        closeAboutModalBtn.addEventListener('click', () => {
            aboutUsModal.classList.add('hidden');
            aboutUsModal.classList.remove('flex');
        });

        aboutUsModal.addEventListener('click', (e) => {
            if (e.target.id === 'about-us-modal') {
                aboutUsModal.classList.add('hidden');
                aboutUsModal.classList.remove('flex');
            }
        });
    }
}

// --- REUSABLE MODAL & CONTENT RENDERER ---
function renderTopicContent(contentArray) {
    if (!contentArray || contentArray.length === 0) {
        return '<p class="text-gray-600">No detailed content available for this topic yet.</p>';
    }
    return contentArray.map(item => {
        switch (item.type) {
            case 'h3': return `<h3 class="text-2xl font-bold text-[#C19A6B] mt-6 mb-3 border-b border-[#DCD0C0] pb-2">${item.text}</h3>`;
            case 'h4': return `<h4 class="text-xl font-semibold text-[#5C4033] mt-4 mb-2">${item.text}</h4>`;
            case 'h5': return `<h5 class="text-lg font-semibold text-[#5C4033] mt-3 mb-1">${item.text}</h5>`;
            case 'p': return `<p class="text-gray-700 leading-relaxed mb-4">${item.text}</p>`;
            case 'list': return `<ul class="list-disc list-inside space-y-2 text-gray-700 pl-4 mb-4">${item.items.map(li => `<li>${li}</li>`).join('')}</ul>`;
            default: return '';
        }
    }).join('');
}

function showTopicContentModal(topicData) {
    const modal = document.getElementById('topic-modal');
    if (!modal) return;

    document.getElementById('modal-topic-title').textContent = topicData.topic;
    document.getElementById('modal-topic-book-page').textContent = `From: ${topicData.book}, Page ${topicData.page}`;
    
    const contentContainer = document.getElementById('modal-topic-content-container') || document.getElementById('modal-topic-summary');
    contentContainer.innerHTML = renderTopicContent(topicData.content);

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// --- INDEX/HOME PAGE LOGIC ---
function initIndexPage() {
    const titleEl = document.getElementById('animated-title');
    if (!titleEl) return;

    // The logo is now only in the HTML, so this JS block is simplified.
    const text = "Master Pharmacy, Simplified.";
    titleEl.innerHTML = `<div class="animated-word-container">${text.split(' ').map(word => `<span class="animated-word">${word}</span>`).join(' ')}</div>`;

    const wordSpans = titleEl.querySelectorAll('.animated-word');
    
    wordSpans.forEach((span, index) => {
        span.style.transitionDelay = `${index * 0.15}s`;
    });

    setTimeout(() => {
        wordSpans.forEach(span => {
            span.classList.add('visible');
        });
    }, 100);
}

// --- PHARMACOLOGY PAGE LOGIC ---
function initPharmacologyPage() {
    const bookSelector = document.getElementById('book-selector');
    const modal = document.getElementById('topic-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const indexContainer = document.getElementById('index-container');

    if (typeof pharmacologyData === 'undefined') {
        indexContainer.innerHTML = '<p class="text-red-500 text-center">Error: pharmacology-data.js index file not found.</p>';
        return;
    }
    
    const books = Object.keys(pharmacologyData);
    bookSelector.innerHTML = books.map(book => `<option value="${book}">${book}</option>`).join('');

    function renderIndex(bookName) {
        const sections = pharmacologyData[bookName];

        if (!sections || sections.length === 0) {
            indexContainer.innerHTML = '<p class="text-center text-gray-500 mt-8 text-lg">Content for this reference book is coming soon.</p>';
            return;
        }

        indexContainer.innerHTML = sections.map(section => `
            <div class="bg-[#FDFBF5] p-6 rounded-2xl shadow-lg border border-[#DCD0C0] mb-6">
                <h2 class="text-2xl font-bold text-[#5C4033] mb-4">${section.section}</h2>
                <ul class="space-y-2">
                    ${section.topics.map(topic => `
                        <li><a href="#" class="topic-link text-lg" data-topic-name="${topic.topic}">- ${topic.topic}</a></li>
                    `).join('')}
                </ul>
            </div>`).join('');
        addTopicLinkListeners();
    }

    function addTopicLinkListeners() {
        document.querySelectorAll('.topic-link').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const topicName = e.currentTarget.dataset.topicName;
                const topicData = allTopics.find(t => t.topic === topicName);
                if (topicData) {
                    showTopicContentModal(topicData);
                } else {
                    alert('Detailed content for this topic is not available yet.');
                }
            });
        });
    }

    if(modal && closeModalBtn){
        closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
        modal.addEventListener('click', (e) => (e.target.id === 'topic-modal') && modal.classList.add('hidden'));
    }

    renderIndex(bookSelector.value);
    bookSelector.addEventListener('change', () => renderIndex(bookSelector.value));
}

// --- SEARCH PAGE LOGIC ---
function initSearchPage() {
    const searchInput = document.getElementById('search-input');
    const resultsWrapper = document.getElementById('search-results-wrapper');
    const resultsContainer = document.getElementById('search-results');
    const modal = document.getElementById('topic-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    function performSearch(query) {
        if (!query) {
            resultsWrapper.classList.add('hidden');
            return;
        }
        resultsWrapper.classList.remove('hidden');
        
        const filteredTopics = allTopics.filter(topic =>
            topic.topic.toLowerCase().includes(query.toLowerCase()) ||
            topic.section.toLowerCase().includes(query.toLowerCase())
        );
        
        if (filteredTopics.length === 0) {
            resultsContainer.innerHTML = `<p class="text-center text-gray-500 col-span-full">No topics found matching "${query}".</p>`;
        } else {
            resultsContainer.innerHTML = filteredTopics.map(topic => `
                <div class="bg-[#FDFBF5] p-5 rounded-xl shadow-lg border border-[#DCD0C0]">
                    <a href="#" class="search-result-link text-lg font-bold text-[#5C4033] hover:text-[#C19A6B]" data-topic-name='${topic.topic}'>
                        ${topic.topic}
                    </a>
                    <p class="text-sm text-gray-500 mt-1">${topic.section}</p>
                </div>
            `).join('');
            addSearchResultListeners();
        }
    }

    function addSearchResultListeners() {
        document.querySelectorAll('.search-result-link').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const topicName = e.currentTarget.dataset.topicName;
                const topicData = allTopics.find(t => t.topic === topicName);
                if(topicData) showTopicContentModal(topicData);
            });
        });
    }
    
    searchInput.addEventListener('input', () => performSearch(searchInput.value));
    if(modal && closeModalBtn){
        closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
        modal.addEventListener('click', (e) => (e.target.id === 'topic-modal') && modal.classList.add('hidden'));
    }
}


// --- LEARN PAGE LOGIC ---
function initLearnPage() {
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(item => item.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(tab.dataset.tab);
            tabContents.forEach(content => content.classList.add('hidden'));
            target.classList.remove('hidden');
            target.classList.add('flex');
        });
    });

    const detailedTopics = allTopics.filter(t => t.content && t.content.length > 0);

    // --- Flashcard Logic ---
    const flashcardCard = document.getElementById('flashcard-card');
    const flipBtn = document.getElementById('flip-card-btn');
    const nextBtn = document.getElementById('next-card-btn');
    const questionEl = document.getElementById('flashcard-question');
    const answerEl = document.getElementById('flashcard-answer');
    const answerTopicEl = document.getElementById('flashcard-answer-topic');

    function summarizeContent(contentArray) {
        if (!contentArray || contentArray.length === 0) return "No summary available.";
        const firstParagraph = contentArray.find(item => item.type === 'p');
        if (firstParagraph && firstParagraph.text) {
            const cleanText = firstParagraph.text.replace(/<[^>]*>?/gm, '');
            const sentences = cleanText.split('. ');
            return sentences.length > 1 ? `${sentences[0]}. ${sentences[1]}.` : `${sentences[0]}.`;
        }
        const firstListItem = contentArray.find(item => item.type === 'list');
        if (firstListItem && firstListItem.items && firstListItem.items.length > 0) {
            return firstListItem.items[0].replace(/<[^>]*>?/gm, '').split('.')[0] + '.';
        }
        return "Key details are available in the main index.";
    }
    
    function showNextFlashcard() {
        if (detailedTopics.length === 0) {
            questionEl.textContent = "No detailed content found for flashcards.";
            answerEl.innerHTML = "<p>Please add content to your data files.</p>";
            return;
        }
        
        flashcardCard.classList.remove('flashcard-flipped');
        const currentFlashcard = detailedTopics[Math.floor(Math.random() * detailedTopics.length)];
        const questionType = Math.random() < 0.5 ? 'definition' : 'identify';

        if (questionType === 'definition') {
            questionEl.textContent = `What is the key principle of "${currentFlashcard.topic}"?`;
        } else {
            const clue = summarizeContent(currentFlashcard.content);
            questionEl.textContent = `Which topic is described as: "${clue}"`;
        }
        
        answerEl.textContent = summarizeContent(currentFlashcard.content);
        answerTopicEl.textContent = `Topic: ${currentFlashcard.topic}`;
    }
    
    if (flipBtn) flipBtn.addEventListener('click', () => flashcardCard.classList.toggle('flashcard-flipped'));
    if (nextBtn) nextBtn.addEventListener('click', showNextFlashcard);

    // --- Quiz Logic ---
    const quizQuestionEl = document.getElementById('quiz-question');
    const quizOptionsContainer = document.getElementById('quiz-options');
    const quizResultContainer = document.getElementById('quiz-result');
    const quizMainArea = document.getElementById('quiz-main-area');
    const quizProgressContainer = document.getElementById('quiz-progress-container');
    const quizScoreEl = document.getElementById('quiz-score');
    const restartQuizBtn = document.getElementById('restart-quiz-btn');
    const quizCounter = document.getElementById('quiz-counter');
    const quizProgressBar = document.getElementById('quiz-progress-bar');

    let quizQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    const QUIZ_LENGTH = 10;

    function generateQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        quizQuestions = [];
        const usedTopics = new Set();
        
        while (quizQuestions.length < QUIZ_LENGTH && usedTopics.size < detailedTopics.length) {
            let questionTopic;
            do {
                questionTopic = detailedTopics[Math.floor(Math.random() * detailedTopics.length)];
            } while (usedTopics.has(questionTopic.topic));
            usedTopics.add(questionTopic.topic);

            const options = [questionTopic];
            while (options.length < 4) {
                const randomOption = detailedTopics[Math.floor(Math.random() * detailedTopics.length)];
                if (!options.some(opt => opt.topic === randomOption.topic)) {
                    options.push(randomOption);
                }
            }
            
            quizQuestions.push({
                question: `Which topic best matches the following description: "${summarizeContent(questionTopic.content)}"?`,
                options: options.sort(() => Math.random() - 0.5),
                answer: questionTopic.topic
            });
        }
    }

    function displayQuizQuestion() {
        quizCounter.textContent = `Question ${currentQuestionIndex + 1} / ${QUIZ_LENGTH}`;
        quizProgressBar.style.width = `${((currentQuestionIndex + 1) / QUIZ_LENGTH) * 100}%`;
        
        const q = quizQuestions[currentQuestionIndex];
        quizQuestionEl.textContent = q.question;
        quizOptionsContainer.innerHTML = q.options.map(option =>
            `<button class="quiz-option w-full text-left p-4 border border-[#DCD0C0] bg-white rounded-lg transition-colors hover:bg-[#EFEBE0]">${option.topic}</button>`
        ).join('');
        
        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', handleAnswer);
        });
    }

    function handleAnswer(e) {
        const selectedAnswer = e.target.textContent;
        const correctAnswer = quizQuestions[currentQuestionIndex].answer;
        const options = document.querySelectorAll('.quiz-option');

        options.forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === correctAnswer) btn.classList.add('correct');
            else if (btn.textContent === selectedAnswer) btn.classList.add('incorrect');
        });
        
        if (selectedAnswer === correctAnswer) score++;

        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizQuestions.length) {
                displayQuizQuestion();
            } else {
                finishQuiz();
            }
        }, 1500);
    }

    function finishQuiz() {
        quizMainArea.classList.add('hidden');
        quizProgressContainer.classList.add('hidden');
        quizResultContainer.classList.remove('hidden');
        quizScoreEl.textContent = `Your Final Score: ${score} / ${QUIZ_LENGTH}`;

        const result = { score, total: QUIZ_LENGTH, date: new Date().toLocaleString() };
        currentUser.quizHistory.push(result);
        saveUserData();
    }
    
    function startQuiz() {
        quizResultContainer.classList.add('hidden');
        quizMainArea.classList.remove('hidden');
        quizProgressContainer.classList.remove('hidden');
        generateQuiz();
        if(quizQuestions.length > 0) {
            displayQuizQuestion();
        } else {
            quizMainArea.innerHTML = '<p class="text-center text-gray-500">Not enough content to generate a new quiz.</p>';
        }
    }
    
    if (restartQuizBtn) restartQuizBtn.addEventListener('click', startQuiz);

    // --- Case Study Logic ---
    const caseStudyTitleEl = document.getElementById('case-study-title');
    const caseStudyScenarioEl = document.getElementById('case-study-scenario');
    const caseStudyQuestionEl = document.getElementById('case-study-question');
    const caseStudyOptionsContainer = document.getElementById('case-study-options');
    const caseStudyFeedbackEl = document.getElementById('case-study-feedback');
    const caseStudyExplanationEl = document.getElementById('case-study-explanation');
    const nextCaseBtn = document.getElementById('next-case-btn');
    const caseStudyMainEl = document.getElementById('case-study-main');

    let currentCaseStudy = {};

    function displayCaseStudy() {
        if (typeof caseStudies === 'undefined' || caseStudies.length === 0) {
            caseStudyMainEl.innerHTML = '<p class="text-center text-gray-500">No case studies available.</p>';
            return;
        }

        caseStudyFeedbackEl.classList.add('hidden');
        caseStudyMainEl.classList.remove('hidden');

        currentCaseStudy = caseStudies[Math.floor(Math.random() * caseStudies.length)];
        
        caseStudyTitleEl.textContent = currentCaseStudy.title;
        caseStudyScenarioEl.textContent = currentCaseStudy.scenario;
        caseStudyQuestionEl.textContent = currentCaseStudy.question;
        
        caseStudyOptionsContainer.innerHTML = currentCaseStudy.options.map(option => 
            `<button class="case-study-option w-full text-left p-4 border border-[#DCD0C0] bg-white rounded-lg transition-colors hover:bg-[#EFEBE0]">${option}</button>`
        ).join('');

        document.querySelectorAll('.case-study-option').forEach(btn => {
            btn.addEventListener('click', handleCaseStudyAnswer);
        });
    }

    function handleCaseStudyAnswer(e) {
        const selectedAnswer = e.target.textContent;
        const isCorrect = selectedAnswer === currentCaseStudy.correctAnswer;
        const options = document.querySelectorAll('.case-study-option');

        options.forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === currentCaseStudy.correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedAnswer) {
                btn.classList.add('incorrect');
            }
        });

        caseStudyExplanationEl.innerHTML = `
            <p class="text-2xl font-bold mb-4 ${isCorrect ? 'text-green-600' : 'text-red-600'}">
                ${isCorrect ? 'Correct!' : 'Not Quite.'}
            </p>
            <p class="text-gray-700">${currentCaseStudy.explanation}</p>
        `;
        caseStudyExplanationEl.className = `p-4 rounded-lg text-left ${isCorrect ? 'bg-green-100 border border-green-300' : 'bg-red-100 border border-red-300'}`;
        
        caseStudyFeedbackEl.classList.remove('hidden');
    }

    if (nextCaseBtn) nextCaseBtn.addEventListener('click', displayCaseStudy);

    // Initial Load
    if (detailedTopics.length > 0) {
        showNextFlashcard();
        startQuiz();
        displayCaseStudy();
    } else {
        document.getElementById('flashcards-content').innerHTML = '<p class="text-center text-gray-500">No data available for flashcards.</p>';
        document.getElementById('quiz-content').innerHTML = '<p class="text-center text-gray-500">No data available for a quiz.</p>';
        document.getElementById('case-studies-content').innerHTML = '<p class="text-center text-gray-500">No data available for case studies.</p>';
    }
}


// --- DASHBOARD PAGE LOGIC ---
function initDashboardPage() {
    const historyContainer = document.getElementById('quiz-history-container');
    
    if (!currentUser || !currentUser.quizHistory || currentUser.quizHistory.length === 0) {
        historyContainer.innerHTML = '<p class="text-gray-500">You have not taken any quizzes yet. Go to the "Learn" page to get started!</p>';
    } else {
        const reversedHistory = [...currentUser.quizHistory].reverse();
        historyContainer.innerHTML = reversedHistory.map(result => {
            const percentage = Math.round((result.score / result.total) * 100);
            return `
                <div class="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
                    <div>
                        <p class="text-lg font-bold text-[#5C4033]">Score: ${result.score} / ${result.total}</p>
                        <p class="text-sm text-gray-500">${result.date}</p>
                    </div>
                    <div class="progress-circle-small" role="progressbar" aria-valuenow="${percentage}" style="--final-value: ${percentage}">
                        <span class="progress-text-small">${percentage}%</span>
                    </div>
                </div>
            `;
        }).join('');
    }
}

