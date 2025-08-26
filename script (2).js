// Global Variables
let currentUser = null;
let currentLanguage = 'ar';
let currentTheme = 'light';
let players = [];
let trainingSessions = [];
let trainingPrograms = [];

// Default Players Data
const defaultPlayers = [
    {
        id: 1,
        name: "محمد مختاري",
        age: 22,
        technical: { passing: 12, shooting: 18, dribbling: 15, ball_control: 17 },
        physical: { speed: 20, strength: 6, endurance: 18, agility: 20 },
        tactical: { positioning: 14, decision_making: 10, teamwork: 15, vision: 13 },
        mental: { concentration: 9, confidence: 15, composure: 10, work_rate: 18 }
    },
    {
        id: 2,
        name: "سعدون سيف",
        age: 25,
        technical: { passing: 6, shooting: 10, dribbling: 1, ball_control: 9 },
        physical: { speed: 12, strength: 15, endurance: 10, agility: 8 },
        tactical: { positioning: 7, decision_making: 5, teamwork: 10, vision: 3 },
        mental: { concentration: 11, confidence: 7, composure: 5, work_rate: 10 }
    },
    {
        id: 3,
        name: "سعدون عبد الرؤوف",
        age: 24,
        technical: { passing: 9, shooting: 5, dribbling: 7, ball_control: 10 },
        physical: { speed: 10, strength: 12, endurance: 8, agility: 11 },
        tactical: { positioning: 4, decision_making: 6, teamwork: 9, vision: 5 },
        mental: { concentration: 10, confidence: 8, composure: 7, work_rate: 11 }
    },
    {
        id: 4,
        name: "بن رابح محمد",
        age: 23,
        technical: { passing: 14, shooting: 12, dribbling: 16, ball_control: 13 },
        physical: { speed: 15, strength: 10, endurance: 14, agility: 17 },
        tactical: { positioning: 12, decision_making: 11, teamwork: 13, vision: 10 },
        mental: { concentration: 13, confidence: 12, composure: 11, work_rate: 14 }
    },
    {
        id: 5,
        name: "بن رابح محمد نور الإسلام",
        age: 21,
        technical: { passing: 10, shooting: 11, dribbling: 8, ball_control: 10 },
        physical: { speed: 13, strength: 10, endurance: 12, agility: 15 },
        tactical: { positioning: 9, decision_making: 8, teamwork: 10, vision: 7 },
        mental: { concentration: 10, confidence: 9, composure: 10, work_rate: 12 }
    }
];

// Training Programs Data
const defaultPrograms = {
    technical: [
        {
            id: 1,
            title: "خطة تحسين التحكم بالكرة",
            goal: "التحكم الجيد بالكرة تحت الضغط",
            exercises: "التمرير من لمسة واحدة، تمارين الروندو، وتدريبات فردية باستخدام الأقماع",
            keyPoints: "اللمسة الأولى الصحيحة، استخدام كلا القدمين، وتغيير الاتجاه",
            category: "technical"
        },
        {
            id: 2,
            title: "خطة تطوير التمرير",
            goal: "الدقة والسرعة في التمرير",
            exercises: "تمريرات قصيرة وطويلة، تمرير الكرة المتحركة، والتمرير في المثلثات",
            keyPoints: "النظر إلى زميلك، استخدام الجزء الداخلي والخارجي للقدم، وقوة التمريرة",
            category: "technical"
        },
        {
            id: 3,
            title: "خطة إتقان التسديد",
            goal: "زيادة دقة وقوة التسديد",
            exercises: "التسديد من مسافات مختلفة، التسديد بعد الجري، وتسديد الكرات العرضية",
            keyPoints: "وضع الجسم الصحيح، التركيز على المرمى، ومتابعة الكرة بعد التسديد",
            category: "technical"
        }
    ],
    physical: [
        {
            id: 4,
            title: "خطة تحسين السرعة",
            goal: "زيادة السرعة القصوى والسرعة في تغيير الاتجاه",
            exercises: "الجري السريع لمسافات قصيرة، الجري بين الأقماع، والركض بالتسارع والتباطؤ",
            keyPoints: "الراحة الكافية بين التمارين، التركيز على التقنية الصحيحة",
            category: "physical"
        },
        {
            id: 5,
            title: "خطة تطوير التحمل",
            goal: "القدرة على اللعب بكفاءة لفترة طويلة",
            exercises: "الجري لمسافات متوسطة وطويلة، وتمرين الجري المتقطع",
            keyPoints: "التنفس الصحيح، والتدرج في زيادة المسافات",
            category: "physical"
        }
    ],
    tactical: [
        {
            id: 6,
            title: "خطة تطوير الدفاع الجماعي",
            goal: "الضغط على الخصم وإغلاق المساحات",
            exercises: "تمارين 4 ضد 4 في مساحة محددة، والتدريب على التغطية والدفاع في العمق",
            keyPoints: "التواصل بين اللاعبين، والتحرك كوحدة واحدة",
            category: "tactical"
        },
        {
            id: 7,
            title: "خطة تحسين الهجوم المنسق",
            goal: "بناء الهجمات من الخلف والوصول إلى المرمى",
            exercises: "تمارين بناء الهجمة من الدفاع إلى الهجوم، والتدرب على اللعب الثلاثي",
            keyPoints: "التمرير السريع، والتحرك بدون كرة",
            category: "tactical"
        }
    ],
    mental: [
        {
            id: 8,
            title: "خطة بناء الثقة الفردية",
            goal: "تعزيز ثقة كل لاعب بنفسه",
            exercises: "تمارين النجاح السريع، وتوجيه الدعم اللفظي",
            keyPoints: "الاحتفال بالنجاحات الفردية، وتقديم الدعم في حالة الفشل",
            category: "mental"
        },
        {
            id: 9,
            title: "خطة تعزيز الروح الجماعية",
            goal: "بناء علاقات قوية وتفاهم بين اللاعبين",
            exercises: "ألعاب جماعية خارج الملعب، وتدريبات تتطلب التعاون المطلق",
            keyPoints: "التواصل المستمر، وتحديد أهداف جماعية",
            category: "mental"
        }
    ]
};

// Translations
const translations = {
    ar: {
        platform_title: 'منصة إدارة الفرق الرياضية',
        login: 'تسجيل الدخول',
        register: 'إنشاء حساب',
        logout: 'تسجيل الخروج',
        welcome: 'مرحباً',
        overview: 'نظرة عامة',
        players: 'إدارة اللاعبين',
        schedule: 'الجدول التدريبي',
        analysis: 'تحليل الفريق',
        programs: 'البرامج التدريبية',
        reports: 'التقارير',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        full_name: 'الاسم الكامل',
        certificate: 'الشهادة',
        age_category: 'الفئة العمرية',
        save: 'حفظ',
        cancel: 'إلغاء',
        add_player: 'إضافة لاعب جديد',
        total_players: 'عدد اللاعبين',
        avg_attendance: 'متوسط الحضور',
        weekly_training: 'تدريبات هذا الأسبوع',
        avg_rating: 'متوسط التقييم',
        technical: 'تقني',
        physical: 'بدني',
        tactical: 'تكتيكي',
        mental: 'نفسي'
    },
    en: {
        platform_title: 'Sports Team Management Platform',
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        welcome: 'Welcome',
        overview: 'Overview',
        players: 'Players Management',
        schedule: 'Training Schedule',
        analysis: 'Team Analysis',
        programs: 'Training Programs',
        reports: 'Reports',
        email: 'Email',
        password: 'Password',
        full_name: 'Full Name',
        certificate: 'Certificate',
        age_category: 'Age Category',
        save: 'Save',
        cancel: 'Cancel',
        add_player: 'Add New Player',
        total_players: 'Total Players',
        avg_attendance: 'Average Attendance',
        weekly_training: 'Weekly Training',
        avg_rating: 'Average Rating',
        technical: 'Technical',
        physical: 'Physical',
        tactical: 'Tactical',
        mental: 'Mental'
    }
};

// Utility Functions
function generateId() {
    return Date.now() + Math.random();
}

function translate(key) {
    return translations[currentLanguage][key] || key;
}

function updateLanguage() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        element.textContent = translate(key);
    });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Authentication Functions
function login(email, password) {
    if (email && password) {
        currentUser = {
            id: generateId(),
            email: email,
            name: 'مدرب تجريبي'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        showSection('dashboard');
        showNotification('تم تسجيل الدخول بنجاح');
        loadDashboardData();
        return true;
    }
    return false;
}

function register(userData) {
    if (userData.email && userData.password && userData.name) {
        currentUser = {
            id: generateId(),
            ...userData
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        showSection('dashboard');
        showNotification('تم إنشاء الحساب بنجاح');
        loadDashboardData();
        return true;
    }
    return false;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showSection('home');
    showNotification('تم تسجيل الخروج بنجاح');
}

function updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    const welcomeText = document.getElementById('welcome-text');
    
    if (currentUser) {
        authButtons.style.display = 'none';
        userMenu.classList.remove('hidden');
        welcomeText.textContent = `مرحباً ${currentUser.name}`;
    } else {
        authButtons.style.display = 'flex';
        userMenu.classList.add('hidden');
    }
}

// Section Management
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Tab Management
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const targetTab = document.getElementById(tabId + '-tab');
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Load specific tab data
    if (tabId === 'analysis') {
        updateTeamAnalysis();
    } else if (tabId === 'programs') {
        loadPrograms('technical');
    }
}

// Player Management
function addPlayer(playerData) {
    const newPlayer = {
        id: generateId(),
        ...playerData
    };
    players.push(newPlayer);
    localStorage.setItem('players', JSON.stringify(players));
    renderPlayers();
    updateStats();
    showNotification('تم إضافة اللاعب بنجاح');
}

function editPlayer(playerId, playerData) {
    const playerIndex = players.findIndex(p => p.id === playerId);
    if (playerIndex !== -1) {
        players[playerIndex] = { ...players[playerIndex], ...playerData };
        localStorage.setItem('players', JSON.stringify(players));
        renderPlayers();
        updateStats();
        showNotification('تم تحديث بيانات اللاعب بنجاح');
    }
}

function deletePlayer(playerId) {
    if (confirm('هل أنت متأكد من حذف هذا اللاعب؟')) {
        players = players.filter(p => p.id !== playerId);
        localStorage.setItem('players', JSON.stringify(players));
        renderPlayers();
        updateStats();
        showNotification('تم حذف اللاعب بنجاح');
    }
}

function renderPlayers() {
    const playersGrid = document.getElementById('players-grid');
    if (!playersGrid) return;
    
    playersGrid.innerHTML = '';
    players.forEach(player => {
        const playerCard = createPlayerCard(player);
        playersGrid.appendChild(playerCard);
    });
}

function createPlayerCard(player) {
    const card = document.createElement('div');
    card.className = 'player-card';
    
    const techAvg = calculateCategoryAverage(player.technical);
    const physAvg = calculateCategoryAverage(player.physical);
    const tactAvg = calculateCategoryAverage(player.tactical);
    const mentalAvg = calculateCategoryAverage(player.mental);
    
    card.innerHTML = `
        <div class="player-header">
            <div class="player-name">${player.name}</div>
            <div class="player-age">${player.age} سنة</div>
        </div>
        <div class="player-stats">
            <div class="stat-item">
                <span class="stat-label">تقني</span>
                <span class="stat-value">${techAvg.toFixed(1)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">بدني</span>
                <span class="stat-value">${physAvg.toFixed(1)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">تكتيكي</span>
                <span class="stat-value">${tactAvg.toFixed(1)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">ذهني</span>
                <span class="stat-value">${mentalAvg.toFixed(1)}</span>
            </div>
        </div>
        <div class="player-actions">
            <button class="btn btn-primary btn-small" onclick="viewPlayerDetails(${player.id})">
                عرض التفاصيل
            </button>
            <button class="btn btn-secondary btn-small" onclick="editPlayerModal(${player.id})">
                تعديل
            </button>
            <button class="btn btn-error btn-small" onclick="deletePlayer(${player.id})">
                حذف
            </button>
        </div>
    `;
    
    return card;
}

function calculateCategoryAverage(category) {
    const values = Object.values(category);
    return values.reduce((sum, val) => sum + val, 0) / values.length;
}

function viewPlayerDetails(playerId) {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    
    const modal = document.getElementById('player-details-modal');
    const content = document.getElementById('player-details-content');
    
    content.innerHTML = generatePlayerDetailsHTML(player);
    
    setTimeout(() => {
        createPlayerRadarChart(player);
    }, 100);
    
    openModal('player-details-modal');
}

function generatePlayerDetailsHTML(player) {
    return `
        <div class="player-details">
            <div class="player-header-detail">
                <h2>${player.name}</h2>
                <p>العمر: ${player.age} سنة</p>
            </div>
            <div class="player-radar-container">
                <canvas id="player-radar-chart" width="400" height="400"></canvas>
            </div>
            <div class="player-stats-detailed">
                <div class="stats-category">
                    <h3>المهارات التقنية</h3>
                    <div class="stats-list">
                        <div class="stat-bar">
                            <span>التمرير</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.technical.passing * 5}%"></div>
                            </div>
                            <span>${player.technical.passing}</span>
                        </div>
                        <div class="stat-bar">
                            <span>التسديد</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.technical.shooting * 5}%"></div>
                            </div>
                            <span>${player.technical.shooting}</span>
                        </div>
                        <div class="stat-bar">
                            <span>المراوغة</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.technical.dribbling * 5}%"></div>
                            </div>
                            <span>${player.technical.dribbling}</span>
                        </div>
                        <div class="stat-bar">
                            <span>التحكم بالكرة</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.technical.ball_control * 5}%"></div>
                            </div>
                            <span>${player.technical.ball_control}</span>
                        </div>
                    </div>
                </div>
                <div class="stats-category">
                    <h3>الصفات البدنية</h3>
                    <div class="stats-list">
                        <div class="stat-bar">
                            <span>السرعة</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.physical.speed * 5}%"></div>
                            </div>
                            <span>${player.physical.speed}</span>
                        </div>
                        <div class="stat-bar">
                            <span>القوة</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.physical.strength * 5}%"></div>
                            </div>
                            <span>${player.physical.strength}</span>
                        </div>
                        <div class="stat-bar">
                            <span>التحمل</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.physical.endurance * 5}%"></div>
                            </div>
                            <span>${player.physical.endurance}</span>
                        </div>
                        <div class="stat-bar">
                            <span>الرشاقة</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.physical.agility * 5}%"></div>
                            </div>
                            <span>${player.physical.agility}</span>
                        </div>
                    </div>
                </div>
                <div class="stats-category">
                    <h3>الجوانب التكتيكية</h3>
                    <div class="stats-list">
                        <div class="stat-bar">
                            <span>التموضع</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.tactical.positioning * 5}%"></div>
                            </div>
                            <span>${player.tactical.positioning}</span>
                        </div>
                        <div class="stat-bar">
                            <span>اتخاذ القرار</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.tactical.decision_making * 5}%"></div>
                            </div>
                            <span>${player.tactical.decision_making}</span>
                        </div>
                        <div class="stat-bar">
                            <span>اللعب الجماعي</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.tactical.teamwork * 5}%"></div>
                            </div>
                            <span>${player.tactical.teamwork}</span>
                        </div>
                        <div class="stat-bar">
                            <span>الرؤية</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.tactical.vision * 5}%"></div>
                            </div>
                            <span>${player.tactical.vision}</span>
                        </div>
                    </div>
                </div>
                <div class="stats-category">
                    <h3>الجوانب الذهنية</h3>
                    <div class="stats-list">
                        <div class="stat-bar">
                            <span>التركيز</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.mental.concentration * 5}%"></div>
                            </div>
                            <span>${player.mental.concentration}</span>
                        </div>
                        <div class="stat-bar">
                            <span>الثقة</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.mental.confidence * 5}%"></div>
                            </div>
                            <span>${player.mental.confidence}</span>
                        </div>
                        <div class="stat-bar">
                            <span>الهدوء</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.mental.composure * 5}%"></div>
                            </div>
                            <span>${player.mental.composure}</span>
                        </div>
                        <div class="stat-bar">
                            <span>الالتزام</span>
                            <div class="bar">
                                <div class="fill" style="width: ${player.mental.work_rate * 5}%"></div>
                            </div>
                            <span>${player.mental.work_rate}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="player-actions-detail">
                <button class="btn btn-primary" onclick="generatePlayerReport(${player.id})">
                    إنشاء تقرير PDF
                </button>
                <button class="btn btn-secondary" onclick="editPlayerModal(${player.id})">
                    تعديل البيانات
                </button>
                <button class="btn btn-secondary" onclick="closeModal('player-details-modal')">
                    إغلاق
                </button>
            </div>
        </div>
    `;
}

function createPlayerRadarChart(player) {
    const ctx = document.getElementById('player-radar-chart');
    if (!ctx) return;
    
    const techAvg = calculateCategoryAverage(player.technical);
    const physAvg = calculateCategoryAverage(player.physical);
    const tactAvg = calculateCategoryAverage(player.tactical);
    const mentalAvg = calculateCategoryAverage(player.mental);
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['تقني', 'بدني', 'تكتيكي', 'ذهني'],
            datasets: [{
                label: player.name,
                data: [techAvg, physAvg, tactAvg, mentalAvg],
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                borderColor: 'rgba(37, 99, 235, 1)',
                pointBackgroundColor: 'rgba(37, 99, 235, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(37, 99, 235, 1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    suggestedMax: 20,
                    ticks: {
                        stepSize: 5
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function editPlayerModal(playerId) {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    
    // Fill form with player data
    document.getElementById('player-name').value = player.name;
    document.getElementById('player-age').value = player.age;
    
    // Technical ratings
    Object.keys(player.technical).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = player.technical[key];
            updateRatingValue(input);
        }
    });
    
    // Physical ratings
    Object.keys(player.physical).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = player.physical[key];
            updateRatingValue(input);
        }
    });
    
    // Tactical ratings
    Object.keys(player.tactical).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = player.tactical[key];
            updateRatingValue(input);
        }
    });
    
    // Mental ratings
    Object.keys(player.mental).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = player.mental[key];
            updateRatingValue(input);
        }
    });
    
    // Update modal title and form handler
    document.getElementById('player-modal-title').textContent = 'تعديل بيانات اللاعب';
    
    // Store player ID for form submission
    document.getElementById('player-form').dataset.editingId = playerId;
    
    closeModal('player-details-modal');
    openModal('player-modal');
}

function updateRatingValue(slider) {
    const valueDisplay = slider.nextElementSibling;
    if (valueDisplay && valueDisplay.classList.contains('rating-value')) {
        valueDisplay.textContent = slider.value;
    }
}

// Training Management
function addTrainingSession(sessionData) {
    const newSession = {
        id: generateId(),
        ...sessionData
    };
    trainingSessions.push(newSession);
    localStorage.setItem('trainingSessions', JSON.stringify(trainingSessions));
    renderTrainingSessions();
    showNotification('تم إضافة التدريب بنجاح');
}

function renderTrainingSessions() {
    const trainingList = document.getElementById('training-list');
    if (!trainingList) return;
    
    trainingList.innerHTML = '';
    trainingSessions.forEach(session => {
        const sessionElement = createTrainingSessionElement(session);
        trainingList.appendChild(sessionElement);
    });
}

function createTrainingSessionElement(session) {
    const element = document.createElement('div');
    element.className = 'training-item';
    
    const typeClass = `training-type-${session.type}`;
    
    element.innerHTML = `
        <div class="training-info">
            <h4>${formatDate(session.date)} - ${session.time}</h4>
            <div class="training-meta">
                <span class="training-type-badge ${typeClass}">${getTrainingTypeText(session.type)}</span>
                <span>المدة: ${session.duration} دقيقة</span>
            </div>
            ${session.notes ? `<p>${session.notes}</p>` : ''}
        </div>
        <div class="training-actions">
            <button class="btn btn-secondary btn-small" onclick="editTrainingSession(${session.id})">
                تعديل
            </button>
            <button class="btn btn-error btn-small" onclick="deleteTrainingSession(${session.id})">
                حذف
            </button>
        </div>
    `;
    
    return element;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG');
}

function getTrainingTypeText(type) {
    const types = {
        technical: 'تقني',
        physical: 'بدني',
        tactical: 'تكتيكي',
        mental: 'نفسي'
    };
    return types[type] || type;
}

function deleteTrainingSession(sessionId) {
    if (confirm('هل أنت متأكد من حذف هذا التدريب؟')) {
        trainingSessions = trainingSessions.filter(s => s.id !== sessionId);
        localStorage.setItem('trainingSessions', JSON.stringify(trainingSessions));
        renderTrainingSessions();
        showNotification('تم حذف التدريب بنجاح');
    }
}

// Analysis Functions
function updateTeamAnalysis() {
    if (players.length === 0) return;
    
    // Calculate team averages
    const teamAverages = calculateTeamAverages();
    
    // Create team averages chart
    createTeamAveragesChart(teamAverages);
    
    // Update top players
    updateTopPlayers();
    
    // Update strengths and weaknesses
    updateStrengthsWeaknesses(teamAverages);
    
    // Update comparison selects
    updateComparisonSelects();
}

function calculateTeamAverages() {
    const totals = {
        technical: 0,
        physical: 0,
        tactical: 0,
        mental: 0
    };
    
    players.forEach(player => {
        totals.technical += calculateCategoryAverage(player.technical);
        totals.physical += calculateCategoryAverage(player.physical);
        totals.tactical += calculateCategoryAverage(player.tactical);
        totals.mental += calculateCategoryAverage(player.mental);
    });
    
    return {
        technical: totals.technical / players.length,
        physical: totals.physical / players.length,
        tactical: totals.tactical / players.length,
        mental: totals.mental / players.length
    };
}

function createTeamAveragesChart(averages) {
    const ctx = document.getElementById('team-averages-chart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['تقني', 'بدني', 'تكتيكي', 'ذهني'],
            datasets: [{
                label: 'متوسط الفريق',
                data: [averages.technical, averages.physical, averages.tactical, averages.mental],
                backgroundColor: [
                    'rgba(37, 99, 235, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ],
                borderColor: [
                    'rgba(37, 99, 235, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(239, 68, 68, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 20
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function updateTopPlayers() {
    const topPlayersDiv = document.getElementById('top-players');
    if (!topPlayersDiv) return;
    
    const categories = ['technical', 'physical', 'tactical', 'mental'];
    const categoryNames = ['تقني', 'بدني', 'تكتيكي', 'ذهني'];
    
    let html = '';
    
    categories.forEach((category, index) => {
        const topPlayer = getTopPlayerInCategory(category);
        if (topPlayer) {
            const average = calculateCategoryAverage(topPlayer.player[category]);
            html += `
                <div class="top-player-item">
                    <h4>أفضل لاعب ${categoryNames[index]}</h4>
                    <p><strong>${topPlayer.player.name}</strong></p>
                    <p>التقييم: ${average.toFixed(1)}</p>
                </div>
            `;
        }
    });
    
    topPlayersDiv.innerHTML = html;
}

function getTopPlayerInCategory(category) {
    if (players.length === 0) return null;
    
    let topPlayer = players[0];
    let topAverage = calculateCategoryAverage(topPlayer[category]);
    
    players.forEach(player => {
        const average = calculateCategoryAverage(player[category]);
        if (average > topAverage) {
            topAverage = average;
            topPlayer = player;
        }
    });
    
    return { player: topPlayer, average: topAverage };
}

function updateStrengthsWeaknesses(averages) {
    const strengthsDiv = document.getElementById('strengths-weaknesses');
    if (!strengthsDiv) return;
    
    const categories = [
        { name: 'تقني', value: averages.technical, key: 'technical' },
        { name: 'بدني', value: averages.physical, key: 'physical' },
        { name: 'تكتيكي', value: averages.tactical, key: 'tactical' },
        { name: 'ذهني', value: averages.mental, key: 'mental' }
    ];
    
    categories.sort((a, b) => b.value - a.value);
    
    const strongest = categories[0];
    const weakest = categories[categories.length - 1];
    
    strengthsDiv.innerHTML = `
        <div class="strength-weakness-item strength">
            <h4>💪 نقطة القوة</h4>
            <p><strong>${strongest.name}</strong></p>
            <p>المتوسط: ${strongest.value.toFixed(1)}</p>
        </div>
        <div class="strength-weakness-item weakness">
            <h4>⚠️ نقطة الضعف</h4>
            <p><strong>${weakest.name}</strong></p>
            <p>المتوسط: ${weakest.value.toFixed(1)}</p>
        </div>
        <div class="recommendation">
            <h4>💡 التوصية</h4>
            <p>ركز على تطوير الجانب ${weakest.name} من خلال البرامج التدريبية المخصصة</p>
        </div>
    `;
}

function updateComparisonSelects() {
    const player1Select = document.getElementById('player1-select');
    const player2Select = document.getElementById('player2-select');
    const individualSelect = document.getElementById('individual-player-select');
    
    if (!player1Select || !player2Select) return;
    
    // Clear existing options
    player1Select.innerHTML = '<option value="">اختر اللاعب الأول</option>';
    player2Select.innerHTML = '<option value="">اختر اللاعب الثاني</option>';
    
    if (individualSelect) {
        individualSelect.innerHTML = '<option value="">اختر اللاعب</option>';
    }
    
    // Add player options
    players.forEach(player => {
        const option1 = new Option(player.name, player.id);
        const option2 = new Option(player.name, player.id);
        player1Select.add(option1);
        player2Select.add(option2);
        
        if (individualSelect) {
            const option3 = new Option(player.name, player.id);
            individualSelect.add(option3);
        }
    });
}

function comparePlayers() {
    const player1Id = parseInt(document.getElementById('player1-select').value);
    const player2Id = parseInt(document.getElementById('player2-select').value);
    
    if (!player1Id || !player2Id) {
        showNotification('يرجى اختيار لاعبين للمقارنة', 'error');
        return;
    }
    
    if (player1Id === player2Id) {
        showNotification('يرجى اختيار لاعبين مختلفين', 'error');
        return;
    }
    
    const player1 = players.find(p => p.id === player1Id);
    const player2 = players.find(p => p.id === player2Id);
    
    if (!player1 || !player2) {
        showNotification('خطأ في العثور على اللاعبين', 'error');
        return;
    }
    
    createComparisonChart(player1, player2);
}

function createComparisonChart(player1, player2) {
    const ctx = document.getElementById('comparison-chart');
    if (!ctx) return;
    
    const p1Averages = [
        calculateCategoryAverage(player1.technical),
        calculateCategoryAverage(player1.physical),
        calculateCategoryAverage(player1.tactical),
        calculateCategoryAverage(player1.mental)
    ];
    
    const p2Averages = [
        calculateCategoryAverage(player2.technical),
        calculateCategoryAverage(player2.physical),
        calculateCategoryAverage(player2.tactical),
        calculateCategoryAverage(player2.mental)
    ];
    
    ctx.style.display = 'block';
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['تقني', 'بدني', 'تكتيكي', 'ذهني'],
            datasets: [{
                label: player1.name,
                data: p1Averages,
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                borderColor: 'rgba(37, 99, 235, 1)',
                pointBackgroundColor: 'rgba(37, 99, 235, 1)',
            }, {
                label: player2.name,
                data: p2Averages,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: 'rgba(239, 68, 68, 1)',
                pointBackgroundColor: 'rgba(239, 68, 68, 1)',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    suggestedMax: 20,
                    ticks: {
                        stepSize: 5
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Training Programs
function loadPrograms(category = 'technical') {
    const programsGrid = document.getElementById('programs-grid');
    if (!programsGrid) return;
    
    const programs = defaultPrograms[category] || [];
    programsGrid.innerHTML = '';
    
    programs.forEach(program => {
        const programCard = createProgramCard(program);
        programsGrid.appendChild(programCard);
    });
}

function createProgramCard(program) {
    const card = document.createElement('div');
    card.className = 'program-card';
    card.onclick = () => showProgramDetails(program);
    
    card.innerHTML = `
        <div class="program-category">${getCategoryName(program.category)}</div>
        <h3 class="program-title">${program.title}</h3>
        <p class="program-goal">${program.goal}</p>
    `;
    
    return card;
}

function getCategoryName(category) {
    const names = {
        technical: 'تقني',
        physical: 'بدني',
        tactical: 'تكتيكي',
        mental: 'نفسي'
    };
    return names[category] || category;
}

function showProgramDetails(program) {
    const modal = document.getElementById('program-modal');
    const detailsDiv = document.getElementById('program-details');
    
    detailsDiv.innerHTML = `
        <div class="program-detail">
            <div class="program-header">
                <span class="program-category-badge">${getCategoryName(program.category)}</span>
                <h2>${program.title}</h2>
            </div>
            <div class="program-section">
                <h3>🎯 الهدف</h3>
                <p>${program.goal}</p>
            </div>
            <div class="program-section">
                <h3>🏃‍♂️ التمارين</h3>
                <p>${program.exercises}</p>
            </div>
            <div class="program-section">
                <h3>⭐ النقاط المهمة</h3>
                <p>${program.keyPoints}</p>
            </div>
            <div class="program-actions">
                <button class="btn btn-primary" onclick="addToMyPrograms(${program.id})">
                    إضافة لبرامجي
                </button>
                <button class="btn btn-secondary" onclick="downloadProgram(${program.id})">
                    تحميل PDF
                </button>
                <button class="btn btn-secondary" onclick="closeModal('program-modal')">
                    إغلاق
                </button>
            </div>
        </div>
    `;
    
    openModal('program-modal');
}

function addToMyPrograms(programId) {
    showNotification('تم إضافة البرنامج لبرامجك الشخصية');
}

function downloadProgram(programId) {
    showNotification('سيتم تحميل البرنامج قريباً');
}

// Statistics and Dashboard
function updateStats() {
    const totalPlayersEl = document.getElementById('total-players');
    const avgRatingEl = document.getElementById('avg-rating');
    
    if (totalPlayersEl) {
        totalPlayersEl.textContent = players.length;
    }
    
    if (avgRatingEl && players.length > 0) {
        const totalRating = players.reduce((sum, player) => {
            const techAvg = calculateCategoryAverage(player.technical);
            const physAvg = calculateCategoryAverage(player.physical);
            const tactAvg = calculateCategoryAverage(player.tactical);
            const mentalAvg = calculateCategoryAverage(player.mental);
            return sum + (techAvg + physAvg + tactAvg + mentalAvg) / 4;
        }, 0);
        
        avgRatingEl.textContent = (totalRating / players.length).toFixed(1);
    }
    
    // Update overview chart
    updateOverviewChart();
}

function updateOverviewChart() {
    const ctx = document.getElementById('overview-chart');
    if (!ctx || players.length === 0) return;
    
    const averages = calculateTeamAverages();
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['تقني', 'بدني', 'تكتيكي', 'ذهني'],
            datasets: [{
                data: [averages.technical, averages.physical, averages.tactical, averages.mental],
                backgroundColor: [
                    'rgba(37, 99, 235, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ],
                borderColor: [
                    'rgba(37, 99, 235, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(239, 68, 68, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Report Generation
function generatePlayerReport(playerId) {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    
    showNotification('جاري إنشاء التقرير...');
    
    // Simulate PDF generation
    setTimeout(() => {
        showNotification('تم إنشاء التقرير بنجاح');
    }, 2000);
}

function generateTeamReport() {
    showNotification('جاري إنشاء تقرير الفريق...');
    
    setTimeout(() => {
        showNotification('تم إنشاء تقرير الفريق بنجاح');
    }, 2000);
}

function generateAttendanceReport() {
    const fromDate = document.getElementById('attendance-from').value;
    const toDate = document.getElementById('attendance-to').value;
    
    if (!fromDate || !toDate) {
        showNotification('يرجى تحديد تاريخ البداية والنهاية', 'error');
        return;
    }
    
    showNotification('جاري إنشاء تقرير الحضور...');
    
    setTimeout(() => {
        showNotification('تم إنشاء تقرير الحضور بنجاح');
    }, 2000);
}

function generateAnalysisReport() {
    showNotification('جاري إنشاء التقرير التحليلي...');
    
    setTimeout(() => {
        showNotification('تم إنشاء التقرير التحليلي بنجاح');
    }, 2000);
}

// Theme and Language Functions
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.textContent = currentTheme === 'light' ? '🌙' : '☀️';
    }
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    document.documentElement.setAttribute('lang', currentLanguage);
    document.documentElement.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('language', currentLanguage);
    
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.textContent = currentLanguage === 'ar' ? 'English' : 'العربية';
    }
    
    updateLanguage();
}

// Data Loading and Initialization
function loadDashboardData() {
    // Load saved data
    const savedPlayers = localStorage.getItem('players');
    const savedSessions = localStorage.getItem('trainingSessions');
    const savedUser = localStorage.getItem('currentUser');
    const savedTheme = localStorage.getItem('theme');
    const savedLanguage = localStorage.getItem('language');
    
    if (savedPlayers) {
        players = JSON.parse(savedPlayers);
    } else {
        players = [...defaultPlayers];
        localStorage.setItem('players', JSON.stringify(players));
    }
    
    if (savedSessions) {
        trainingSessions = JSON.parse(savedSessions);
    }
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
    
    if (savedTheme) {
        currentTheme = savedTheme;
        document.documentElement.setAttribute('data-theme', currentTheme);
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.textContent = currentTheme === 'light' ? '🌙' : '☀️';
        }
    }
    
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        document.documentElement.setAttribute('lang', currentLanguage);
        document.documentElement.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
        const langBtn = document.getElementById('lang-toggle');
        if (langBtn) {
            langBtn.textContent = currentLanguage === 'ar' ? 'English' : 'العربية';
        }
    }
    
    // Render data
    renderPlayers();
    renderTrainingSessions();
    updateStats();
    updateLanguage();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 1500);
    
    // Load dashboard data
    loadDashboardData();
    
    // Auth buttons
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const logoutBtn = document.getElementById('logout-btn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openModal('login-modal'));
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', () => openModal('register-modal'));
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // Theme and language toggles
    const themeToggle = document.getElementById('theme-toggle');
    const langToggle = document.getElementById('lang-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Click outside modal to close
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            if (login(email, password)) {
                closeModal('login-modal');
                this.reset();
            } else {
                showNotification('خطأ في البيانات', 'error');
            }
        });
    }
    
    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const userData = {
                name: document.getElementById('reg-name').value,
                email: document.getElementById('reg-email').value,
                password: document.getElementById('reg-password').value,
                certificate: document.getElementById('reg-certificate').value,
                category: document.getElementById('reg-category').value
            };
            
            if (register(userData)) {
                closeModal('register-modal');
                this.reset();
            } else {
                showNotification('خطأ في البيانات', 'error');
            }
        });
    }
    
    // Tab navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            showTab(tabId);
        });
    });
    
    // Player form
    const playerForm = document.getElementById('player-form');
    if (playerForm) {
        playerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const playerData = {
                name: document.getElementById('player-name').value,
                age: parseInt(document.getElementById('player-age').value),
                technical: {
                    passing: parseInt(document.getElementById('passing').value),
                    shooting: parseInt(document.getElementById('shooting').value),
                    dribbling: parseInt(document.getElementById('dribbling').value),
                    ball_control: parseInt(document.getElementById('ball_control').value)
                },
                physical: {
                    speed: parseInt(document.getElementById('speed').value),
                    strength: parseInt(document.getElementById('strength').value),
                    endurance: parseInt(document.getElementById('endurance').value),
                    agility: parseInt(document.getElementById('agility').value)
                },
                tactical: {
                    positioning: parseInt(document.getElementById('positioning').value),
                    decision_making: parseInt(document.getElementById('decision_making').value),
                    teamwork: parseInt(document.getElementById('teamwork').value),
                    vision: parseInt(document.getElementById('vision').value)
                },
                mental: {
                    concentration: parseInt(document.getElementById('concentration').value),
                    confidence: parseInt(document.getElementById('confidence').value),
                    composure: parseInt(document.getElementById('composure').value),
                    work_rate: parseInt(document.getElementById('work_rate').value)
                }
            };
            
            const editingId = this.dataset.editingId;
            if (editingId) {
                editPlayer(parseInt(editingId), playerData);
                delete this.dataset.editingId;
                document.getElementById('player-modal-title').textContent = 'إضافة لاعب جديد';
            } else {
                addPlayer(playerData);
            }
            
            closeModal('player-modal');
            this.reset();
            
            // Reset all rating displays
            document.querySelectorAll('.rating-value').forEach(display => {
                display.textContent = '10';
            });
            document.querySelectorAll('input[type="range"]').forEach(slider => {
                slider.value = 10;
            });
        });
    }
    
    // Add player button
    const addPlayerBtn = document.getElementById('add-player-btn');
    if (addPlayerBtn) {
        addPlayerBtn.addEventListener('click', () => {
            document.getElementById('player-modal-title').textContent = 'إضافة لاعب جديد';
            delete document.getElementById('player-form').dataset.editingId;
            openModal('player-modal');
        });
    }
    
    // Rating sliders
    document.querySelectorAll('input[type="range"]').forEach(slider => {
        slider.addEventListener('input', function() {
            updateRatingValue(this);
        });
    });
    
    // Training form
    const trainingForm = document.getElementById('training-form');
    if (trainingForm) {
        trainingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const sessionData = {
                date: document.getElementById('training-date').value,
                time: document.getElementById('training-time').value,
                type: document.getElementById('training-type').value,
                duration: parseInt(document.getElementById('training-duration').value),
                notes: document.getElementById('training-notes').value
            };
            
            addTrainingSession(sessionData);
            closeModal('training-modal');
            this.reset();
        });
    }
    
    // Add training button
    const addTrainingBtn = document.getElementById('add-training-btn');
    if (addTrainingBtn) {
        addTrainingBtn.addEventListener('click', () => openModal('training-modal'));
    }
    
    // Program category buttons
    document.querySelectorAll('.program-tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.program-tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            loadPrograms(category);
        });
    });
    
    // Comparison button
    const compareBtn = document.getElementById('compare-btn');
    if (compareBtn) {
        compareBtn.addEventListener('click', comparePlayers);
    }
    
    // Report buttons
    const generateIndividualReportBtn = document.getElementById('generate-individual-report');
    if (generateIndividualReportBtn) {
        generateIndividualReportBtn.addEventListener('click', function() {
            const playerId = document.getElementById('individual-player-select').value;
            if (playerId) {
                generatePlayerReport(parseInt(playerId));
            } else {
                showNotification('يرجى اختيار لاعب', 'error');
            }
        });
    }
    
    const generateTeamReportBtn = document.getElementById('generate-team-report');
    if (generateTeamReportBtn) {
        generateTeamReportBtn.addEventListener('click', generateTeamReport);
    }
    
    const generateAttendanceReportBtn = document.getElementById('generate-attendance-report');
    if (generateAttendanceReportBtn) {
        generateAttendanceReportBtn.addEventListener('click', generateAttendanceReport);
    }
    
    const generateAnalysisReportBtn = document.getElementById('generate-analysis-report');
    if (generateAnalysisReportBtn) {
        generateAnalysisReportBtn.addEventListener('click', generateAnalysisReport);
    }
    
    // Show dashboard if user is logged in
    if (currentUser) {
        showSection('dashboard');
    }
});

