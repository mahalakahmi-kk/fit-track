// bmi.js — uses BACKEND_API_BASE defined in auth.js (loaded before this script)

function calculateBMI() {
    const heightCm = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weightBmi").value);

    if (!heightCm || !weight || heightCm <= 0 || weight <= 0) {
        alert("Enter valid height and weight");
        return;
    }

    const height = heightCm / 100;
    const bmi = (weight / (height * height)).toFixed(2);

    let status = "";
    let advice = "";

    if (bmi < 18.5) {
        status = "Underweight";
        advice = "Focus on strength training and healthy calorie intake.";
    } else if (bmi < 25) {
        status = "Normal";
        advice = "Great! Maintain with balanced diet and workouts.";
    } else if (bmi < 30) {
        status = "Overweight";
        advice = "Cardio and calorie deficit workouts recommended.";
    } else {
        status = "Obese";
        advice = "Consult professional and start light workouts.";
    }

    document.getElementById("bmiResult").innerText =
        `Your BMI: ${bmi} (${status})`;

    document.getElementById("bmiAdvice").innerText = advice;

    // Show save button
    document.getElementById("saveBmiBtn").style.display = "block";
}

document.getElementById("saveBmiBtn").addEventListener("click", async () => {
    const heightCm = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weightBmi").value);

    if (!heightCm || !weight || heightCm <= 0 || weight <= 0) {
        alert("Please calculate BMI first.");
        return;
    }

    const heightM = heightCm / 100;
    const bmi = parseFloat((weight / (heightM * heightM)).toFixed(2));

    // Get user email from localStorage
    const userJson = localStorage.getItem("fitGenieUser");
    const userEmail = userJson ? JSON.parse(userJson).email : "";

    try {
        const res = await fetch(`${BACKEND_API_BASE}/bmi/save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                height: heightCm,
                weight: weight,
                bmi: bmi,
                userEmail: userEmail
            })
        });

        if (res.ok) {
            alert("BMI Saved Successfully ✅");

            // Also update the user profile vitals so the dashboard reflects the new BMI
            try {
                await fetch(`${BACKEND_API_BASE}/users/update-vitals`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: userEmail,
                        weight: weight,
                        height: heightM,
                        bmi: bmi
                    })
                });
            } catch (err) {
                console.warn("Could not update user vitals:", err);
            }
        } else {
            const errText = await res.text();
            console.error("Save failed:", errText);
            alert("Save Failed ❌");
        }

    } catch (err) {
        console.error(err);
        alert("Backend not reachable. Make sure the server is running.");
    }
});