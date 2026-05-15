const chatBox = document.getElementById("chatBox");
const aiOrb = document.getElementById("aiOrb");
const userInput = document.getElementById("userInput");

// State
let currentGoal = 'Muscle Gain';
let waterIntake = 1.2;
const waterGoal = 3.0;
let voiceEnabled = true;

// Expert Knowledge DB
const expertCore = {
    diets: {
        'keto': {
            desc: "High-fat, low-carb diet designed to achieve ketosis.",
            macros: "70% Fat, 25% Protein, 5% Carbs",
            foods: ["Avocado", "Salmon", "Eggs", "Nuts", "Butter"],
            tip: "Electrolytes are key during the first 2 weeks!"
        },
        'vegan': {
            desc: "Plant-based nutrition focus.",
            macros: "55% Carbs, 25% Protein, 20% Fats",
            foods: ["Tofu", "Lentils", "Quinoa", "Spinach", "Chia Seeds"],
            tip: "Supplement B12 for optimal energy."
        },
        'bulking': {
            desc: "Focus on muscle hypertrophy through caloric surplus.",
            macros: "45% Carbs, 30% Protein, 25% Fats",
            foods: ["Chicken", "Rice", "Oats", "Protein Shakes", "Peanut Butter"],
            tip: "Progressive overload is 100% required."
        }
    },
    recovery: {
        'sleep': "Aim for 7-9 hours of deep sleep. Human Growth Hormone (HGH) peaks during REM sleep.",
        'hydration': "Drink 35ml of water per kg of body weight. Dehydration reduces strength by 10-15%.",
        'stretching': "Perform dynamic stretches before workouts and static stretches after."
    }
};

function init() {
    updateMacroDashboard();
    // Pre-populate with a greeting
    setTimeout(() => {
        addMessage("<b>Super AI Fitness Mentor activated.</b><br>I am ready to optimize your body. Ask me for a specific 5-day split, a keto meal plan, or how to reach peak performance.", "bot");
    }, 500);
}

function setGoal(goal) {
    currentGoal = goal;
    document.querySelectorAll('.goal-chip').forEach(chip => {
        chip.classList.toggle('active', chip.innerText === goal);
    });
    addMessage(`Goal updated to: <b>${goal}</b>. I will now recalibrate your advice for maximum results.`, "bot");
    updateMacroDashboard();
}

function addWater() {
    waterIntake = Math.min(waterGoal, waterIntake + 0.25);
    document.getElementById("waterLimit").innerText = `${waterIntake.toFixed(1)} / ${waterGoal.toFixed(1)} L`;
    if (waterIntake >= waterGoal) {
        addMessage("Hydration target achieved! Your metabolic efficiency is now optimized.", "bot");
    }
}

function updateMacroDashboard() {
    const goals = {
        'Muscle Gain': { p: 180, c: 350, f: 80 },
        'Fat Loss': { p: 160, c: 150, f: 60 },
        'Maintenance': { p: 140, c: 250, f: 70 }
    };
    const target = goals[currentGoal];
    document.getElementById("pVal").innerText = `0/${target.p}g`;
    document.getElementById("cVal").innerText = `0/${target.c}g`;
    document.getElementById("fVal").innerText = `0/${target.f}g`;
    
    // Reset bars
    document.getElementById("pBar").style.width = "5%";
    document.getElementById("cBar").style.width = "5%";
    document.getElementById("fBar").style.width = "5%";
}

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${sender}`;
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = text;
    msgDiv.appendChild(bubble);
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    if (sender === "bot" && voiceEnabled) speak(text);
}

function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    userInput.value = "";
    aiOrb.classList.add("listening");
    
    setTimeout(() => {
        const response = getAIResponse(text.toLowerCase());
        aiOrb.classList.remove("listening");
        aiOrb.classList.add("speaking");
        addMessage(response, "bot");
        setTimeout(() => aiOrb.classList.remove("speaking"), 2500);
    }, 1200);
}

function getAIResponse(msg) {
    // 1. Complex Workout Split Requests
    if (msg.includes("split") || msg.includes("routine") || msg.includes("plan")) {
        return `<h3>Pro Multi-Day Split (${currentGoal})</h3>
        <table class="ai-table">
            <tr><th>Day</th><th>Workout Focus</th><th>Intensity</th></tr>
            <tr><td>Mon</td><td>Chest & Tri (Push)</td><td>High</td></tr>
            <tr><td>Tue</td><td>Back & Bi (Pull)</td><td>High</td></tr>
            <tr><td>Wed</td><td>Active Recovery (Stretch/Walk)</td><td>Low</td></tr>
            <tr><td>Thu</td><td>Legs (Quads Focus)</td><td>Elite</td></tr>
            <tr><td>Fri</td><td>Shoulders & Arms</td><td>Moderate</td></tr>
        </table>
        <div class="pro-tip">Maintain a 2-second eccentric phase for maximum hypertrophy.</div>`;
    }

    // 2. Nutrition / Diet Plans
    if (msg.includes("diet") || msg.includes("meal") || msg.includes("keto") || msg.includes("vegan")) {
        let dc = expertCore.diets['bulking'];
        if (msg.includes("keto")) dc = expertCore.diets['keto'];
        if (msg.includes("vegan")) dc = expertCore.diets['vegan'];
        
        return `<h3>Master Nutrition Plan: ${dc.desc}</h3>
        <p>Target Macros: <b>${dc.macros}</b></p>
        <table class="ai-table">
            <tr><th>Meal</th><th>Recommended Foods</th></tr>
            <tr><td>Breakfast</td><td>${dc.foods[0]} + ${dc.foods[4] || 'Eggs'}</td></tr>
            <tr><td>Lunch</td><td>${dc.foods[1]} + Green Veggies</td></tr>
            <tr><td>Dinner</td><td>${dc.foods[2]} + ${dc.foods[3]}</td></tr>
        </table>
        <div class="pro-tip">${dc.tip}</div>`;
    }

    // 3. Recovery & Anatomy
    if (msg.includes("recover") || msg.includes("sleep") || msg.includes("water") || msg.includes("stretch")) {
        let advice = expertCore.recovery.sleep;
        if (msg.includes("water")) advice = expertCore.recovery.hydration;
        if (msg.includes("stretch")) advice = expertCore.recovery.stretching;
        return `<h3>Premium Recovery Advice</h3><p>${advice}</p><div class="pro-tip">Recovery is where the actual growth happens. Never skip it.</div>`;
    }
    
    // 4. Results / Specific Results
    if (msg.includes("results") || msg.includes("perfect") || msg.includes("fast")) {
        return `To achieve <b>Perfect Results</b>, we must hyper-optimize 3 pillars:<br>
        1. <b>Sleep:</b> 8 hours min.<br>
        2. <b>Nutrition:</b> 2g Protein per kg.<br>
        3. <b>Intensity:</b> Train to failure.<br>
        What is your current priority? I can build a specific path for you.`;
    }

    if (msg.includes("hello") || msg.includes("hi")) {
        return "System Online. I am your Super AI Coach. I can plan your entire physical transformation. What is your goal today?";
    }

    return "I can help you with expert Workout Splits, Nutrition Plans, or Recovery Protocols. Try asking for a 'Keto Meal Plan' or an 'Elite Workout Routine'.";
}

function startVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.onstart = () => aiOrb.classList.add("listening");
    recognition.onresult = (e) => {
        userInput.value = e.results[0][0].transcript;
        handleSend();
    };
    recognition.onend = () => aiOrb.classList.remove("listening");
    recognition.start();
}

function toggleVoiceOutput() {
    voiceEnabled = !voiceEnabled;
    const btn = document.getElementById("voiceToggle");
    btn.innerHTML = voiceEnabled ? '<i class="fas fa-volume-up"></i> Voice: ON' : '<i class="fas fa-volume-mute"></i> Voice: OFF';
    if (!voiceEnabled) window.speechSynthesis.cancel();
}

function speak(text) {
    const cleanText = text.replace(/<[^>]*>?/gm, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    window.speechSynthesis.speak(utterance);
}

userInput.addEventListener("keypress", (e) => { if (e.key === "Enter") handleSend(); });
window.onload = init;