const foodDatabase = {
    // Fruits
    "apple": { calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    "banana": { calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
    "orange": { calories: 47, protein: 0.9, carbs: 12, fats: 0.1 },
    "strawberry": { calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3 },
    "grapes": { calories: 69, protein: 0.7, carbs: 18, fats: 0.2 },
    "watermelon": { calories: 30, protein: 0.6, carbs: 7.6, fats: 0.2 },
    "mango": { calories: 60, protein: 0.8, carbs: 15, fats: 0.4 },
    "pineapple": { calories: 50, protein: 0.5, carbs: 13, fats: 0.1 },
    "blueberries": { calories: 57, protein: 0.7, carbs: 14, fats: 0.3 },
    "kiwi": { calories: 61, protein: 1.1, carbs: 15, fats: 0.5 },

    // Vegetables
    "broccoli": { calories: 34, protein: 2.8, carbs: 6.6, fats: 0.4 },
    "spinach": { calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4 },
    "carrot": { calories: 41, protein: 0.9, carbs: 10, fats: 0.2 },
    "tomato": { calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
    "cucumber": { calories: 15, protein: 0.7, carbs: 3.6, fats: 0.1 },
    "bell pepper": { calories: 20, protein: 0.9, carbs: 4.6, fats: 0.2 },
    "onion": { calories: 40, protein: 1.1, carbs: 9, fats: 0.1 },
    "garlic": { calories: 149, protein: 6.4, carbs: 33, fats: 0.5 },
    "potato": { calories: 77, protein: 2, carbs: 17, fats: 0.1 },
    "sweet potato": { calories: 86, protein: 1.6, carbs: 20, fats: 0.1 },
    "cauliflower": { calories: 25, protein: 1.9, carbs: 5, fats: 0.3 },

    // Proteins
    "chicken breast": { calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    "chicken thigh": { calories: 209, protein: 26, carbs: 0, fats: 11 },
    "beef (lean)": { calories: 250, protein: 26, carbs: 0, fats: 15 },
    "salmon": { calories: 208, protein: 20, carbs: 0, fats: 13 },
    "egg": { calories: 155, protein: 13, carbs: 1.1, fats: 11 },
    "tofu": { calories: 76, protein: 8, carbs: 1.9, fats: 4.8 },
    "tuna": { calories: 132, protein: 28, carbs: 0, fats: 1.3 },
    "shrimp": { calories: 99, protein: 24, carbs: 0.2, fats: 0.3 },
    "turkey breast": { calories: 135, protein: 30, carbs: 0, fats: 0.7 },
    "pork chop": { calories: 242, protein: 27, carbs: 0, fats: 14 },

    // Grains & Legumes
    "rice (white)": { calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    "rice (brown)": { calories: 111, protein: 2.6, carbs: 23, fats: 0.9 },
    "oats": { calories: 389, protein: 17, carbs: 66, fats: 6.9 },
    "quinoa": { calories: 120, protein: 4.4, carbs: 21, fats: 1.9 },
    "lentils": { calories: 116, protein: 9, carbs: 20, fats: 0.4 },
    "chickpeas": { calories: 164, protein: 8.9, carbs: 27, fats: 2.6 },
    "black beans": { calories: 132, protein: 8.9, carbs: 24, fats: 0.5 },
    "whole wheat bread": { calories: 247, protein: 13, carbs: 41, fats: 3.4 },

    // Dairy & Fats
    "milk (full fat)": { calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3 },
    "greek yogurt": { calories: 59, protein: 10, carbs: 3.6, fats: 0.4 },
    "cheese (cheddar)": { calories: 402, protein: 25, carbs: 1.3, fats: 33 },
    "avocado": { calories: 160, protein: 2, carbs: 9, fats: 15 },
    "almonds": { calories: 579, protein: 21, carbs: 22, fats: 50 },
    "walnuts": { calories: 654, protein: 15, carbs: 14, fats: 65 },
    "peanut butter": { calories: 588, protein: 25, carbs: 20, fats: 50 },
    "olive oil": { calories: 884, protein: 0, carbs: 0, fats: 100 },
    "butter": { calories: 717, protein: 0.9, carbs: 0.1, fats: 81 }
};

// Mode State
let currentMode = 'search';
let objectDetector = null;
let runningMode = "IMAGE";
let scannerStream = null;
let lastVideoTime = -1;

function setMode(mode) {
    currentMode = mode;
    document.getElementById('search-section').style.display = mode === 'search' ? 'block' : 'none';
    document.getElementById('scanner-section').style.display = mode === 'scan' ? 'block' : 'none';
    
    document.getElementById('searchModeBtn').classList.toggle('active', mode === 'search');
    document.getElementById('scanModeBtn').classList.toggle('active', mode === 'scan');

    if (mode === 'search') stopScanner();
}

async function startScanner() {
    const video = document.getElementById('scanner-video');
    try {
        scannerStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = scannerStream;
        
        // Initialize MediaPipe Object Detector if not already
        if (!objectDetector) {
            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
            );
            objectDetector = await ObjectDetector.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: `https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite`,
                    delegate: "GPU"
                },
                scoreThreshold: 0.5,
                runningMode: "VIDEO"
            });
        }
        
        requestAnimationFrame(predictWebcam);
    } catch (err) {
        console.error("Scanner Access Denied", err);
        alert("Camera access is required for the scanner.");
    }
}

function stopScanner() {
    if (scannerStream) {
        scannerStream.getTracks().forEach(track => track.stop());
        scannerStream = null;
    }
}

async function predictWebcam() {
    const video = document.getElementById('scanner-video');
    const canvasElement = document.getElementById('scanner-canvas');
    const canvasCtx = canvasElement.getContext('2d');

    if (video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        if (objectDetector) {
            const result = objectDetector.detectForVideo(video, performance.now());
            
            canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
            
            if (result.detections.length > 0) {
                // Pick the first food-like detection (simplified for demo)
                const detection = result.detections[0];
                const category = detection.categories[0].categoryName;
                
                // Draw detection box
                const { originX, originY, width, height } = detection.boundingBox;
                canvasCtx.strokeStyle = "#00e676";
                canvasCtx.lineWidth = 4;
                canvasCtx.strokeRect(originX, originY, width, height);

                // Auto-trigger identification
                if (foodDatabase[category.toLowerCase()]) {
                    document.getElementById("foodSearch").value = category;
                    detectNutrition();
                }
            }
        }
    }

    if (scannerStream) {
        requestAnimationFrame(predictWebcam);
    }
}

async function detectNutrition() {
    const searchInput = document.getElementById("foodSearch").value.trim().toLowerCase();
    const errorMsg = document.getElementById("errorMsg");
    const resultCard = document.getElementById("nutritionResult");

    errorMsg.style.display = "none";
    resultCard.style.display = "none";

    if (!searchInput) return;

    // 1. Local Search (Static DB)
    let matchedFood = null;
    let foodKeyName = "";

    for (const [key, value] of Object.entries(foodDatabase)) {
        if (key.includes(searchInput) || searchInput.includes(key)) {
            matchedFood = value;
            foodKeyName = key;
            break;
        }
    }

    // 2. Mock "Large Data" API Search if local fails
    if (!matchedFood) {
        matchedFood = await fetchExternalNutrition(searchInput);
        if (matchedFood) foodKeyName = searchInput;
    }

    if (matchedFood) {
        currentFoodData = { ...matchedFood, name: foodKeyName };
        document.getElementById("foodName").innerText = foodKeyName;
        document.getElementById("foodQuantity").value = 100;
        updateCalculatedNutrition();
        resultCard.style.display = "block";
    } else {
        errorMsg.innerText = `Could not find "${searchInput}". Try "Apple", "Banana", or "Cheese".`;
        errorMsg.style.display = "block";
    }
}

async function fetchExternalNutrition(query) {
    // Simulated API call to Edamam/Nutritionix
    // In production, you would fetch from: https://api.edamam.com/api/food-database/v2/parser
    console.log(`Searching global database for: ${query}...`);
    
    // Simulate finding data for complex items
    const globalMocks = {
        "pizza": { calories: 266, protein: 11, carbs: 33, fats: 10 },
        "burger": { calories: 295, protein: 17, carbs: 24, fats: 14 },
        "pasta": { calories: 131, protein: 5, carbs: 25, fats: 1.1 },
        "steak": { calories: 271, protein: 25, carbs: 0, fats: 19 },
        "sushi": { calories: 143, protein: 4, carbs: 28, fats: 1 }
    };

    return globalMocks[query] || null;
}

function updateCalculatedNutrition() {
    if (!currentFoodData) return;

    const quantity = parseFloat(document.getElementById("foodQuantity").value) || 0;
    const multiplier = quantity / 100;

    document.getElementById("caloriesValue").innerText = Math.round(currentFoodData.calories * multiplier);
    document.getElementById("proteinValue").innerText = `${(currentFoodData.protein * multiplier).toFixed(1)}g`;
    document.getElementById("carbsValue").innerText = `${(currentFoodData.carbs * multiplier).toFixed(1)}g`;
    document.getElementById("fatsValue").innerText = `${(currentFoodData.fats * multiplier).toFixed(1)}g`;
}

async function addToLog() {
    if (!currentFoodData) return;

    const quantity = parseFloat(document.getElementById("foodQuantity").value) || 0;
    const calories = Math.round(currentFoodData.calories * (quantity / 100));
    
    const userJson = localStorage.getItem('fitGenieUser');
    const userEmail = userJson ? JSON.parse(userJson).email : "guest@fittrack.com";

    const logData = {
        userEmail: userEmail,
        foodName: currentFoodData.name,
        calories: calories
    };

    try {
        const response = await fetch('http://10.253.32.218:9090/api/calories/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(logData)
        });

        if (response.ok) {
            alert(`Logged ${quantity}g of ${currentFoodData.name} (${calories} kcal)`);
            fetchHistory();
        } else {
            throw new Error('Failed to save log');
        }
    } catch (error) {
        console.error('Error logging calories:', error);
        alert('Saved locally (demo). Backend sync failed.');
    }
}

async function fetchHistory() {
    const userJson = localStorage.getItem('fitGenieUser');
    const userEmail = userJson ? JSON.parse(userJson).email : "guest@fittrack.com";

    try {
        const res = await fetch(`http://10.253.32.218:9090/api/calories/today?email=${encodeURIComponent(userEmail)}`);
        if (res.ok) {
            const data = await res.json();
            updateHistoryUI(data.logs || []);
        }
    } catch (e) {
        console.error("Failed to fetch history", e);
    }
}

function updateHistoryUI(logs) {
    const historyList = document.getElementById("historyList");
    if (!historyList) return;
    
    if (logs.length === 0) {
        historyList.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 20px;">No recent logs found.</div>';
        return;
    }

    historyList.innerHTML = logs.map(log => `
        <div class="history-item">
            <div>
                <div class="history-details">${log.foodName}</div>
                <div class="history-date">${log.consumeTime || 'Just now'}</div>
            </div>
            <div class="text-primary" style="font-weight: bold;">+${log.calories} kcal</div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', fetchHistory);
