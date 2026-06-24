// Data structure
let appData = {
    syllabus: {
        english: [
            { name: 'Reading Comprehension', completed: false, status: 'medium' },
            { name: 'Cloze Test', completed: false, status: 'medium' },
            { name: 'Error Detection', completed: false, status: 'medium' },
            { name: 'Para Jumbles', completed: false, status: 'medium' },
            { name: 'Fill in the Blanks', completed: false, status: 'medium' },
            { name: 'Sentence Improvement', completed: false, status: 'medium' },
            { name: 'Vocabulary', completed: false, status: 'medium' },
            { name: 'Word Usage', completed: false, status: 'medium' }
        ],
        quant: [
            { name: 'Simplification', completed: false, status: 'medium' },
            { name: 'Approximation', completed: false, status: 'medium' },
            { name: 'Number Series', completed: false, status: 'medium' },
            { name: 'Quadratic Equation', completed: false, status: 'medium' },
            { name: 'Data Interpretation', completed: false, status: 'medium' },
            { name: 'Percentage', completed: false, status: 'medium' },
            { name: 'Profit & Loss', completed: false, status: 'medium' },
            { name: 'Simple Interest', completed: false, status: 'medium' },
            { name: 'Compound Interest', completed: false, status: 'medium' },
            { name: 'Ratio & Proportion', completed: false, status: 'medium' },
            { name: 'Average', completed: false, status: 'medium' },
            { name: 'Time & Work', completed: false, status: 'medium' },
            { name: 'Time Speed Distance', completed: false, status: 'medium' },
            { name: 'Partnership', completed: false, status: 'medium' },
            { name: 'Probability', completed: false, status: 'medium' },
            { name: 'Permutation & Combination', completed: false, status: 'medium' }
        ],
        reasoning: [
            { name: 'Seating Arrangement', completed: false, status: 'medium' },
            { name: 'Puzzles', completed: false, status: 'medium' },
            { name: 'Syllogism', completed: false, status: 'medium' },
            { name: 'Coding Decoding', completed: false, status: 'medium' },
            { name: 'Blood Relations', completed: false, status: 'medium' },
            { name: 'Direction Sense', completed: false, status: 'medium' },
            { name: 'Inequality', completed: false, status: 'medium' },
            { name: 'Alphanumeric Series', completed: false, status: 'medium' },
            { name: 'Input Output', completed: false, status: 'medium' },
            { name: 'Logical Reasoning', completed: false, status: 'medium' }
        ]
    },
    papers: [],
    mocks: [],
    revisions: {
        1: [],
        2: [],
        3: []
    },
    dailyProgress: [],
    streak: 0,
    lastStudyDate: null,
    achievements: {
        '7-day-streak': false,
        '30-day-streak': false,
        'quant-master': false,
        'reasoning-master': false,
        'english-master': false,
        'mock-champion': false
    },
    weeklyTargets: [
        { week: 1, name: 'English Basics & Quant Fundamentals & Reasoning Basics', completed: false, progress: 0 },
        { week: 2, name: 'Intermediate Practice', completed: false, progress: 0 },
        { week: 3, name: 'Advanced Topics', completed: false, progress: 0 },
        { week: 4, name: 'Full Syllabus Completion', completed: false, progress: 0 },
        { week: 5, name: 'Previous Year Papers', completed: false, progress: 0 },
        { week: 6, name: 'Mock Tests + Revision', completed: false, progress: 0 }
    ],
    totalHours: 0
};

let scoreChart, subjectChart, mockScoreChart, mockAccuracyChart;

// Initialize
function init() {
    loadData();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    renderSyllabus();
    renderPapers();
    renderMocks();
    renderRevisions();
    renderWeeklyTargets();
    renderAchievements();
    updateDashboard();
    initCharts();
    updateStreak();
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('paper-date').value = today;
    document.getElementById('mock-date').value = today;
    document.getElementById('revision-date').value = today;
    
    // Initialize theme
    initializeTheme();
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.remove('light-mode', 'dark-mode');
    document.body.classList.add(savedTheme + '-mode');
    updateThemeIcons(savedTheme);
}

function toggleTheme() {
    const isLight = document.body.classList.contains('light-mode');
    const newTheme = isLight ? 'dark' : 'light';
    document.body.classList.remove('light-mode', 'dark-mode');
    document.body.classList.add(newTheme + '-mode');
    localStorage.setItem('theme', newTheme);
    updateThemeIcons(newTheme);
    
    // Reinitialize charts with new theme colors
    if (scoreChart) {
        initCharts();
    }
}

function updateThemeIcons(theme) {
    const icon = theme === 'light' ? 'fa-moon' : 'fa-sun';
    
    const mobileIcon = document.getElementById('theme-icon');
    if (mobileIcon) {
        mobileIcon.className = `fas ${icon}`;
    }
    
    const desktopIcon = document.getElementById('desktop-theme-icon');
    if (desktopIcon) {
        desktopIcon.className = `fas ${icon}`;
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem('sbiPoData');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            appData = { ...appData, ...parsed };
        } catch (e) {
            console.error('Error loading data:', e);
        }
    }
}

// Save data to localStorage
function saveData() {
    try {
        localStorage.setItem('sbiPoData', JSON.stringify(appData));
    } catch (e) {
        console.error('Error saving data:', e);
    }
}

// Show section
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    event.currentTarget.classList.add('active');
    
    // Close sidebar on mobile
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// Update countdown
function updateCountdown() {
    const examDate = new Date('2026-08-01');
    const now = new Date();
    const diff = examDate - now;
    
    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days-remaining').textContent = days;
        
        document.getElementById('countdown').innerHTML = `
            <div class="countdown-box">
                <div style="font-size: 28px; font-weight: 800; color: var(--primary);">${days}</div>
                <div style="font-size: 11px; opacity: 0.7;">Days</div>
            </div>
            <div class="countdown-box">
                <div style="font-size: 28px; font-weight: 800; color: var(--primary);">${hours}</div>
                <div style="font-size: 11px; opacity: 0.7;">Hours</div>
            </div>
            <div class="countdown-box">
                <div style="font-size: 28px; font-weight: 800; color: var(--primary);">${minutes}</div>
                <div style="font-size: 11px; opacity: 0.7;">Minutes</div>
            </div>
            <div class="countdown-box">
                <div style="font-size: 28px; font-weight: 800; color: var(--primary);">${seconds}</div>
                <div style="font-size: 11px; opacity: 0.7;">Seconds</div>
            </div>
        `;
    }
}

// Render syllabus
function renderSyllabus() {
    renderSubject('english-syllabus', 'english');
    renderSubject('quant-syllabus', 'quant');
    renderSubject('reasoning-syllabus', 'reasoning');
}

function renderSubject(containerId, subject) {
    const container = document.getElementById(containerId);
    container.innerHTML = appData.syllabus[subject].map((topic, idx) => `
        <div class="topic-item" onclick="toggleTopic('${subject}', ${idx})">
            <div style="display: flex; align-items: center; gap: 12px;">
                <input type="checkbox" ${topic.completed ? 'checked' : ''} style="width: 22px; height: 22px; cursor: pointer; flex-shrink: 0;" onclick="event.stopPropagation(); toggleTopic('${subject}', ${idx})">
                <span style="text-decoration: ${topic.completed ? 'line-through' : 'none'}; font-size: 15px;">${topic.name}</span>
            </div>
            <select style="width: auto; padding: 6px 10px; font-size: 13px; border-radius: 8px;" onclick="event.stopPropagation()" onchange="changeStatus('${subject}', ${idx}, this.value)">
                <option value="weak" ${topic.status === 'weak' ? 'selected' : ''}>Weak</option>
                <option value="medium" ${topic.status === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="strong" ${topic.status === 'strong' ? 'selected' : ''}>Strong</option>
            </select>
        </div>
    `).join('');
}

function toggleTopic(subject, idx) {
    appData.syllabus[subject][idx].completed = !appData.syllabus[subject][idx].completed;
    saveData();
    renderSyllabus();
    updateDashboard();
    checkAchievements();
}

function changeStatus(subject, idx, status) {
    appData.syllabus[subject][idx].status = status;
    saveData();
    renderSyllabus();
    updateDashboard();
}

// Calculate overall progress
function calculateProgress() {
    const allTopics = [...appData.syllabus.english, ...appData.syllabus.quant, ...appData.syllabus.reasoning];
    const completed = allTopics.filter(t => t.completed).length;
    return Math.round((completed / allTopics.length) * 100);
}

// Calculate subject progress
function calculateSubjectProgress(subject) {
    const topics = appData.syllabus[subject];
    const completed = topics.filter(t => t.completed).length;
    return Math.round((completed / topics.length) * 100);
}

// Add paper
function addPaper() {
    const paper = {
        year: document.getElementById('paper-year').value,
        score: parseInt(document.getElementById('paper-score').value) || 0,
        accuracy: parseInt(document.getElementById('paper-accuracy').value) || 0,
        time: parseInt(document.getElementById('paper-time').value) || 0,
        date: document.getElementById('paper-date').value,
        status: document.getElementById('paper-status').value,
        mistakes: document.getElementById('paper-mistakes').value
    };
    appData.papers.push(paper);
    saveData();
    renderPapers();
    updateDashboard();
    checkAchievements();
    
    document.getElementById('paper-score').value = '';
    document.getElementById('paper-accuracy').value = '';
    document.getElementById('paper-time').value = '';
    document.getElementById('paper-mistakes').value = '';
}

// Render papers
function renderPapers() {
    const tbody = document.getElementById('papers-table');
    tbody.innerHTML = appData.papers.map((paper, idx) => `
        <tr>
            <td>SBI PO ${paper.year}</td>
            <td>${paper.date}</td>
            <td>${paper.score}/100</td>
            <td>${paper.accuracy}%</td>
            <td><span class="badge" style="background: ${paper.status === 'completed' ? 'var(--success)' : 'var(--accent)'}; color: white; font-size: 12px;">${paper.status}</span></td>
            <td><button class="btn btn-danger" style="padding: 8px 12px; font-size: 13px;" onclick="deletePaper(${idx})"><i class="fas fa-trash"></i></button></td>
        </tr>
    `).join('') || '<tr><td colspan="6" style="text-align: center; padding: 24px; opacity: 0.7;">No papers added yet</td></tr>';
}

function deletePaper(idx) {
    appData.papers.splice(idx, 1);
    saveData();
    renderPapers();
    updateDashboard();
}

// Add mock
function addMock() {
    const mock = {
        number: parseInt(document.getElementById('mock-number').value) || appData.mocks.length + 1,
        date: document.getElementById('mock-date').value,
        score: parseInt(document.getElementById('mock-score').value) || 0,
        accuracy: parseInt(document.getElementById('mock-accuracy').value) || 0,
        attempted: parseInt(document.getElementById('mock-attempted').value) || 0,
        wrong: parseInt(document.getElementById('mock-wrong').value) || 0
    };
    appData.mocks.push(mock);
    saveData();
    renderMocks();
    updateDashboard();
    initCharts();
    checkAchievements();
    
    document.getElementById('mock-number').value = '';
    document.getElementById('mock-score').value = '';
    document.getElementById('mock-accuracy').value = '';
    document.getElementById('mock-attempted').value = '';
    document.getElementById('mock-wrong').value = '';
}

// Render mocks
function renderMocks() {
    const tbody = document.getElementById('mocks-table');
    tbody.innerHTML = appData.mocks.map((mock, idx) => `
        <tr>
            <td>#${mock.number}</td>
            <td>${mock.date}</td>
            <td>${mock.score}/100</td>
            <td>${mock.accuracy}%</td>
            <td><button class="btn btn-danger" style="padding: 8px 12px; font-size: 13px;" onclick="deleteMock(${idx})"><i class="fas fa-trash"></i></button></td>
        </tr>
    `).join('') || '<tr><td colspan="5" style="text-align: center; padding: 24px; opacity: 0.7;">No mocks added yet</td></tr>';
}

function deleteMock(idx) {
    appData.mocks.splice(idx, 1);
    saveData();
    renderMocks();
    updateDashboard();
    initCharts();
}

// Add revision
function addRevision() {
    const topic = document.getElementById('revision-topic').value.trim();
    if (!topic) {
        alert('Please enter a topic name');
        return;
    }
    
    const revision = {
        topic: topic,
        date: document.getElementById('revision-date').value,
        completed: true
    };
    const round = document.getElementById('revision-round').value;
    appData.revisions[round].push(revision);
    saveData();
    renderRevisions();
    
    document.getElementById('revision-topic').value = '';
}

// Render revisions
function renderRevisions() {
    for (let i = 1; i <= 3; i++) {
        const container = document.getElementById(`revision-${i}`);
        container.innerHTML = appData.revisions[i].map((rev, idx) => `
            <div class="topic-item">
                <div>
                    <div style="font-weight: 700; font-size: 15px;">${rev.topic}</div>
                    <div style="font-size: 12px; opacity: 0.7; margin-top: 2px;">${rev.date}</div>
                </div>
                <span class="badge" style="background: var(--success); color: white; font-size: 12px;">✓ Completed</span>
            </div>
        `).join('') || '<p style="opacity: 0.7; text-align: center; padding: 24px; font-size: 14px;">No revisions yet</p>';
    }
}

// Render weekly targets
function renderWeeklyTargets() {
    const container = document.getElementById('weekly-targets');
    container.innerHTML = appData.weeklyTargets.map((target, idx) => `
        <div class="week-card">
            <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 8px;">Week ${target.week}</h3>
            <p style="font-size: 14px; opacity: 0.8; margin-bottom: 16px;">${target.name}</p>
            <div style="margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-weight: 600;">
                    <span>Progress</span>
                    <span>${target.progress}%</span>
                </div>
                <div style="background: rgba(0,0,0,0.1); border-radius: 10px; height: 12px; overflow: hidden;">
                    <div style="background: var(--primary); height: 100%; width: ${target.progress}%; border-radius: 10px; transition: width 0.5s;"></div>
                </div>
            </div>
            <div style="display: flex; gap: 8px; justify-content: center;">
                <button class="btn" style="background: var(--secondary); color: white; padding: 10px 18px; font-size: 14px; min-height: auto; width: auto;" onclick="updateWeeklyProgress(${idx}, -10)">-10%</button>
                <button class="btn" style="background: var(--success); color: white; padding: 10px 18px; font-size: 14px; min-height: auto; width: auto;" onclick="updateWeeklyProgress(${idx}, 10)">+10%</button>
            </div>
        </div>
    `).join('');
}

function updateWeeklyProgress(idx, delta) {
    appData.weeklyTargets[idx].progress = Math.max(0, Math.min(100, appData.weeklyTargets[idx].progress + delta));
    if (appData.weeklyTargets[idx].progress === 100) {
        appData.weeklyTargets[idx].completed = true;
    }
    saveData();
    renderWeeklyTargets();
}

// Render achievements
function renderAchievements() {
    const achievementsList = [
        { id: '7-day-streak', icon: '🔥', name: '7 Day Streak', desc: 'Study 7 days in a row' },
        { id: '30-day-streak', icon: '🏆', name: '30 Day Streak', desc: 'Study 30 days in a row' },
        { id: 'quant-master', icon: '🔢', name: 'Quant Master', desc: 'Complete all Quant topics' },
        { id: 'reasoning-master', icon: '🧠', name: 'Reasoning Master', desc: 'Complete all Reasoning topics' },
        { id: 'english-master', icon: '📖', name: 'English Master', desc: 'Complete all English topics' },
        { id: 'mock-champion', icon: '📊', name: 'Mock Champion', desc: 'Attempt 10 mock tests' }
    ];
    
    const container = document.getElementById('achievements-grid');
    container.innerHTML = achievementsList.map(ach => `
        <div style="text-align: center;">
            <div class="achievement-badge ${appData.achievements[ach.id] ? '' : 'locked'}">
                ${ach.icon}
            </div>
            <h4 style="font-weight: 800; margin-top: 12px; font-size: 15px;">${ach.name}</h4>
            <p style="font-size: 12px; opacity: 0.7; margin-top: 4px;">${ach.desc}</p>
        </div>
    `).join('');
}

// Check achievements
function checkAchievements() {
    if (appData.streak >= 7) appData.achievements['7-day-streak'] = true;
    if (appData.streak >= 30) appData.achievements['30-day-streak'] = true;
    if (appData.syllabus.quant.every(t => t.completed)) appData.achievements['quant-master'] = true;
    if (appData.syllabus.reasoning.every(t => t.completed)) appData.achievements['reasoning-master'] = true;
    if (appData.syllabus.english.every(t => t.completed)) appData.achievements['english-master'] = true;
    if (appData.mocks.length >= 10) appData.achievements['mock-champion'] = true;
    saveData();
    renderAchievements();
}

// Update streak
function updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    if (appData.lastStudyDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (appData.lastStudyDate === yesterdayStr) {
            appData.streak++;
        } else if (appData.lastStudyDate !== today) {
            appData.streak = 1;
        }
        appData.lastStudyDate = today;
        saveData();
    }
    checkAchievements();
}

// Save daily progress
function saveDailyProgress() {
    const progress = {
        date: new Date().toISOString().split('T')[0],
        plannedHours: parseFloat(document.getElementById('planned-hours').value) || 0,
        actualHours: parseFloat(document.getElementById('actual-hours').value) || 0,
        quantQuestions: parseInt(document.getElementById('quant-questions').value) || 0,
        reasoningQuestions: parseInt(document.getElementById('reasoning-questions').value) || 0,
        englishSets: parseInt(document.getElementById('english-sets').value) || 0
    };
    appData.dailyProgress.push(progress);
    appData.totalHours += progress.actualHours;
    updateStreak();
    saveData();
    updateDashboard();
    alert('Daily progress saved! 🎉');
}

// Update dashboard
function updateDashboard() {
    document.getElementById('overall-progress').textContent = calculateProgress() + '%';
    document.getElementById('study-streak').textContent = appData.streak;
    document.getElementById('total-hours').textContent = appData.totalHours;
    document.getElementById('topics-completed').textContent = 
        [...appData.syllabus.english, ...appData.syllabus.quant, ...appData.syllabus.reasoning].filter(t => t.completed).length;
    document.getElementById('papers-solved').textContent = appData.papers.filter(p => p.status === 'completed').length;
    document.getElementById('mocks-attempted').textContent = appData.mocks.length;
    
    const avgAccuracy = appData.mocks.length > 0 
        ? Math.round(appData.mocks.reduce((sum, m) => sum + m.accuracy, 0) / appData.mocks.length)
        : 0;
    document.getElementById('avg-accuracy').textContent = avgAccuracy + '%';
    
    const predictedScore = appData.mocks.length > 0 
        ? Math.round(appData.mocks.reduce((sum, m) => sum + m.score, 0) / appData.mocks.length)
        : '--';
    document.getElementById('predicted-score').textContent = predictedScore;
    
    const weakSections = [];
    if (appData.syllabus.english.some(t => t.status === 'weak')) weakSections.push('English');
    if (appData.syllabus.quant.some(t => t.status === 'weak')) weakSections.push('Quant');
    if (appData.syllabus.reasoning.some(t => t.status === 'weak')) weakSections.push('Reasoning');
    document.getElementById('weak-sections').textContent = weakSections.length > 0 ? weakSections.join(', ') : 'None';
}

// Initialize charts
function initCharts() {
    const isDark = document.body.classList.contains('dark-mode');
    const textColor = isDark ? '#f1f5f9' : '#1e293b';
    const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    
    // Destroy existing charts if they exist
    if (scoreChart) scoreChart.destroy();
    if (subjectChart) subjectChart.destroy();
    if (mockScoreChart) mockScoreChart.destroy();
    if (mockAccuracyChart) mockAccuracyChart.destroy();
    
    const mockScores = appData.mocks.map(m => m.score);
    const mockLabels = appData.mocks.map(m => `Mock ${m.number}`);
    
    // Score chart (dashboard)
    const scoreCtx = document.getElementById('scoreChart').getContext('2d');
    scoreChart = new Chart(scoreCtx, {
        type: 'line',
        data: {
            labels: mockLabels.length > 0 ? mockLabels : ['No Data'],
            datasets: [{
                label: 'Score',
                data: mockScores.length > 0 ? mockScores : [0],
                borderColor: '#1e3a8a',
                backgroundColor: 'rgba(30, 58, 138, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        font: { size: 14 }
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: textColor, font: { size: 12 } },
                    grid: { color: gridColor }
                },
                y: {
                    ticks: { color: textColor, font: { size: 12 } },
                    grid: { color: gridColor },
                    min: 0,
                    max: 100
                }
            }
        }
    });
    
    // Subject chart (dashboard)
    const subjectCtx = document.getElementById('subjectChart').getContext('2d');
    subjectChart = new Chart(subjectCtx, {
        type: 'doughnut',
        data: {
            labels: ['English', 'Quant', 'Reasoning'],
            datasets: [{
                data: [
                    calculateSubjectProgress('english'),
                    calculateSubjectProgress('quant'),
                    calculateSubjectProgress('reasoning')
                ],
                backgroundColor: ['#06b6d4', '#1e3a8a', '#f59e0b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        font: { size: 14 },
                        padding: 15
                    }
                }
            }
        }
    });
    
    // Mock score chart
    const mockScoreCtx = document.getElementById('mockScoreChart').getContext('2d');
    mockScoreChart = new Chart(mockScoreCtx, {
        type: 'bar',
        data: {
            labels: mockLabels.length > 0 ? mockLabels : ['No Data'],
            datasets: [{
                label: 'Score',
                data: mockScores.length > 0 ? mockScores : [0],
                backgroundColor: '#1e3a8a',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        font: { size: 14 }
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: textColor, font: { size: 12 } },
                    grid: { color: gridColor }
                },
                y: {
                    ticks: { color: textColor, font: { size: 12 } },
                    grid: { color: gridColor },
                    min: 0,
                    max: 100
                }
            }
        }
    });
    
    // Mock accuracy chart
    const mockAccCtx = document.getElementById('mockAccuracyChart').getContext('2d');
    const mockAccuracies = appData.mocks.map(m => m.accuracy);
    mockAccuracyChart = new Chart(mockAccCtx, {
        type: 'line',
        data: {
            labels: mockLabels.length > 0 ? mockLabels : ['No Data'],
            datasets: [{
                label: 'Accuracy %',
                data: mockAccuracies.length > 0 ? mockAccuracies : [0],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        font: { size: 14 }
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: textColor, font: { size: 12 } },
                    grid: { color: gridColor }
                },
                y: {
                    ticks: { color: textColor, font: { size: 12 } },
                    grid: { color: gridColor },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// Export functions
function exportPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.text('SBI PO 2026 Preparation Report', 20, 25);
    
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 40);
    doc.text(`Overall Progress: ${calculateProgress()}%`, 20, 50);
    doc.text(`Study Streak: ${appData.streak} days`, 20, 60);
    doc.text(`Total Hours: ${appData.totalHours}`, 20, 70);
    doc.text(`Topics Completed: ${[...appData.syllabus.english, ...appData.syllabus.quant, ...appData.syllabus.reasoning].filter(t => t.completed).length}`, 20, 80);
    doc.text(`Papers Solved: ${appData.papers.length}`, 20, 90);
    doc.text(`Mocks Attempted: ${appData.mocks.length}`, 20, 100);
    
    doc.save('sbi-po-preparation-report.pdf');
}

function exportExcel() {
    const wb = XLSX.utils.book_new();
    
    const syllabusData = [
        ['Subject', 'Topic', 'Completed', 'Status'],
        ...appData.syllabus.english.map(t => ['English', t.name, t.completed ? 'Yes' : 'No', t.status]),
        ...appData.syllabus.quant.map(t => ['Quant', t.name, t.completed ? 'Yes' : 'No', t.status]),
        ...appData.syllabus.reasoning.map(t => ['Reasoning', t.name, t.completed ? 'Yes' : 'No', t.status])
    ];
    const ws1 = XLSX.utils.aoa_to_sheet(syllabusData);
    XLSX.utils.book_append_sheet(wb, ws1, 'Syllabus');
    
    const papersData = [
        ['Year', 'Date', 'Score', 'Accuracy', 'Time', 'Status'],
        ...appData.papers.map(p => [p.year, p.date, p.score, p.accuracy, p.time, p.status])
    ];
    const ws2 = XLSX.utils.aoa_to_sheet(papersData);
    XLSX.utils.book_append_sheet(wb, ws2, 'Papers');
    
    const mocksData = [
        ['Mock #', 'Date', 'Score', 'Accuracy', 'Attempted', 'Wrong'],
        ...appData.mocks.map(m => [m.number, m.date, m.score, m.accuracy, m.attempted, m.wrong])
    ];
    const ws3 = XLSX.utils.aoa_to_sheet(mocksData);
    XLSX.utils.book_append_sheet(wb, ws3, 'Mocks');
    
    XLSX.writeFile(wb, 'sbi-po-tracker.xlsx');
}

function printDashboard() {
    window.print();
}

// Initialize on load
window.addEventListener('load', init);
