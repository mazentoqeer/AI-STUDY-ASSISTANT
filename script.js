// ==========================================
// 1. GLOBAL NAVIGATION & UTILITIES
// ==========================================

function goTo(pagePath) {
    window.location.href = pagePath;
}

// Open, CORS-friendly API endpoint (No token needed, works directly in browser JS)
async function fetchAIResponse(question) {
    const prompt = `You are a helpful study tutor. Keep responses concise and clear: ${question}`;
    const url = `https://text.pollinations.ai/${encodeURIComponent(prompt)}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error Status: ${response.status}`);
        }

        const text = await response.text();
        return text.trim();

    } catch (error) {
        console.error("API Error Details:", error);
        return "Failed to connect to the AI service. Please check your internet connection.";
    }
}

// ================= QUICK AI TUTOR HANDLER =================
function setupQuickAI() {
    const askBtn = document.getElementById('askAI');
    const questionInput = document.getElementById('question');

    if (askBtn && questionInput) {
        askBtn.addEventListener('click', async () => {
            const query = questionInput.value.trim();
            if (!query) {
                alert('Please type a question first!');
                return;
            }

            // Disable button during network request
            askBtn.disabled = true;
            askBtn.textContent = 'Thinking...';

            // 1. Get real answer from Hugging Face
            const answer = await getAIResponse(query);

            // 2. Re-enable button
            askBtn.disabled = false;
            askBtn.textContent = 'Ask AI';

            // 3. Display real answer (Alert or Chat Bubble)
            alert(`AI Response:\n\n${answer}`);
        });
    }
}

// ==========================================
// 4. DASHBOARD STATS (PROGRESS BAR)
// ==========================================

function updateDashboardStats() {
    const tasks = JSON.parse(localStorage.getItem('app_tasks') || '[]');
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-bar + span');

    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressText) progressText.textContent = `${percentage}%`;
}

// ==========================================
// 5. DYNAMIC TIME-BASED GREETING
// ==========================================

function updateGreeting() {
    const greetingElement = document.getElementById('greetingText');
    if (!greetingElement) return;

    const currentHour = new Date().getHours();

    if (currentHour >= 5 && currentHour < 12) {
        greetingElement.textContent = "Good Morning!";
    } else if (currentHour >= 12 && currentHour < 18) {
        greetingElement.textContent = "Good Afternoon!";
    } else {
        greetingElement.textContent = "Good Evening!";
    }
}

// ==========================================
// 6. THEME TOGGLE (LIGHT / DARK MODE)
// ==========================================

const themeBtn = document.getElementById('themeBtn');

// Load saved theme on startup
if (localStorage.getItem('appTheme') === 'dark') {
    document.body.classList.add('dark-theme');
    if (themeBtn) themeBtn.textContent = '☀️';
} else {
    if (themeBtn) themeBtn.textContent = '🌙';
}

// Toggle logic
if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        
        // Switch emoji
        themeBtn.textContent = isDark ? '☀️' : '🌙';
        
        // Save preference
        localStorage.setItem('appTheme', isDark ? 'dark' : 'light');
    });
}

// ==========================================
// 7. INITIALIZE ON PAGE LOAD
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    updateGreeting();
    updateDashboardStats();
    setupQuickAI();
});