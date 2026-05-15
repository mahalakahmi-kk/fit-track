document.addEventListener('DOMContentLoaded', () => {
    // Only run if we are actually logged in
    const userJson = localStorage.getItem("fitGenieUser");
    if (!userJson) return;

    const user = JSON.parse(userJson);
    const userEmail = user.email;

    // Elements
    const form = document.getElementById('calorie-form');
    const chartCtx = document.getElementById('calorieChart');
    const kpiCalToday = document.getElementById('kpi-cal-today');
    const bmiKpi = document.getElementById('bmi-value-kpi');
    const bmiDisplay = document.getElementById('bmi-display-value');
    const bmiCategory = document.getElementById('bmi-category');
    const vitalsModal = document.getElementById('vitalsModal');
    const bmiSuggestion = document.getElementById('bmi-suggestion');
    const calorieSuggestion = document.getElementById('calorieHealthSuggestion');

    const recommendedCalories = 2500; // Mock recommendation
    let weeklyCalorieData = [0, 0, 0, 0, 0, 0, 0]; // Mon - Sun
    let calorieChartInstance = null;

    // Fetch Initial Data
    fetchInitialData();

    async function fetchInitialData() {
        try {
            // 1. Fetch User Profile
            const profileRes = await fetch(`${BACKEND_API_BASE}/users/profile?email=${encodeURIComponent(userEmail)}`);
            if (profileRes.ok) {
                const profile = await profileRes.json();
                if (profile && (!profile.height || !profile.weight)) {
                    vitalsModal.style.display = 'block';
                } else if (profile && profile.bmi) {
                    updateBmiUI(profile.bmi);
                }
            }

            // 2. Fetch Today's Calories
            const rootDomain = BACKEND_API_BASE.replace('/users', '/calories'); // if logic needs adjustment based on auth.js
            const todayRes = await fetch(`${BACKEND_API_BASE}/calories/today?email=${encodeURIComponent(userEmail)}`);
            if (todayRes.ok) {
                const todayData = await todayRes.json();
                const totalToday = todayData.totalCalories || 0;
                kpiCalToday.textContent = totalToday;

                if (totalToday > recommendedCalories) {
                    calorieSuggestion.textContent = `You consumed ${totalToday - recommendedCalories} calories above your target today.`;
                    calorieSuggestion.className = 'health-suggestion warning';
                } else {
                    calorieSuggestion.textContent = `You have ${recommendedCalories - totalToday} calories remaining today.`;
                    calorieSuggestion.className = 'health-suggestion success';
                }
            }

            // 3. Fetch Week's Calories for Chart
            const weekRes = await fetch(`${BACKEND_API_BASE}/calories/week?email=${encodeURIComponent(userEmail)}`);
            if (weekRes.ok) {
                const weekData = await weekRes.json();

                // Group by day of week
                const logs = weekData.logs || [];
                const daySums = new Array(7).fill(0);

                logs.forEach(log => {
                    if (log.consumeDate) {
                        const dateObj = new Date(log.consumeDate);
                        // Convert 0 (Sun) - 6 (Sat) to 0 (Mon) - 6 (Sun)
                        let dayIndex = dateObj.getDay() - 1;
                        if (dayIndex === -1) dayIndex = 6;
                        daySums[dayIndex] += log.calories;
                    }
                });

                weeklyCalorieData = daySums;
                renderChart();
            }

        } catch (error) {
            console.error("Error fetching tracking data:", error);
        }
    }

    function renderChart() {
        if (!chartCtx) return;

        if (calorieChartInstance) {
            calorieChartInstance.destroy();
        }

        calorieChartInstance = new Chart(chartCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Calories Consumed',
                    data: weeklyCalorieData,
                    backgroundColor: 'rgba(16, 185, 129, 0.7)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 1,
                    borderRadius: 4
                },
                {
                    label: 'Target',
                    data: [recommendedCalories, recommendedCalories, recommendedCalories, recommendedCalories, recommendedCalories, recommendedCalories, recommendedCalories],
                    type: 'line',
                    borderColor: 'rgba(239, 68, 68, 0.8)',
                    borderDash: [5, 5],
                    fill: false,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a3a3a3'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#a3a3a3'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }

    function updateBmiUI(bmi) {
        let category = 'Unknown';
        let colorClass = 'text-main';

        if (bmi < 18.5) { category = 'Underweight'; colorClass = 'text-warning'; }
        else if (bmi >= 18.5 && bmi < 24.9) { category = 'Normal'; colorClass = 'text-success'; }
        else if (bmi >= 25 && bmi < 29.9) { category = 'Overweight'; colorClass = 'text-warning'; }
        else { category = 'Obese'; colorClass = 'text-danger'; }

        bmiKpi.textContent = bmi.toFixed(1);
        bmiDisplay.textContent = bmi.toFixed(1);
        bmiDisplay.className = colorClass;

        bmiCategory.textContent = category;
        bmiCategory.className = `bmi-category-label ${colorClass}`;

        document.getElementById('bmi-kpi-subtitle').textContent = category;

        // Give a rudimentary suggestion
        if (bmi > 25) {
            bmiSuggestion.textContent = "Your BMI is slightly elevated. Consider maintaining a caloric deficit.";
        } else {
            bmiSuggestion.textContent = "You are maintaining a healthy BMI range.";
        }
    }

    // Modal helpers
    window.promptInitialVitals = function () {
        vitalsModal.style.display = 'block';
    }

    window.submitVitals = async function () {
        const weight = parseFloat(document.getElementById('vitalWeight').value);
        const height = parseFloat(document.getElementById('vitalHeight').value);

        if (!weight || !height) {
            alert("Please enter both weight and height.");
            return;
        }

        const bmi = weight / (height * height);

        try {
            const res = await fetch(`${BACKEND_API_BASE}/users/update-vitals`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: userEmail,
                    weight: weight,
                    height: height,
                    bmi: bmi
                })
            });

            if (res.ok) {
                vitalsModal.style.display = 'none';
                updateBmiUI(bmi);
            }
        } catch (error) {
            console.error("Failed to update vitals", error);
            alert("Error saving vitals.");
        }
    }

    // Form Submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const foodName = document.getElementById('foodName').value;
            const caloriesCount = parseInt(document.getElementById('caloriesCount').value, 10);

            if (!foodName || isNaN(caloriesCount)) return;

            try {
                // Post to API
                const res = await fetch(`${BACKEND_API_BASE}/calories/add`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        userEmail: userEmail,
                        foodName: foodName,
                        calories: caloriesCount,
                        consumeDate: new Date().toISOString().split('T')[0]
                    })
                });

                if (res.ok) {
                    form.reset();
                    // Show success feedback
                    if (calorieSuggestion) {
                        calorieSuggestion.textContent = `✅ "${foodName}" (${caloriesCount} kcal) logged successfully!`;
                        calorieSuggestion.className = 'health-suggestion success';
                    }
                    // Refetch data to update chart and KPI
                    fetchInitialData();
                } else {
                    const errText = await res.text();
                    console.error("Calorie save failed:", errText);
                    if (calorieSuggestion) {
                        calorieSuggestion.textContent = '❌ Failed to save. Please try again.';
                        calorieSuggestion.className = 'health-suggestion warning';
                    }
                }

            } catch (error) {
                console.error("Failed to add calories", error);
                if (calorieSuggestion) {
                    calorieSuggestion.textContent = '❌ Backend not reachable. Make sure the server is running.';
                    calorieSuggestion.className = 'health-suggestion warning';
                }
            }
        });
    }
});
