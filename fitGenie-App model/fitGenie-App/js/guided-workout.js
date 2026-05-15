const workouts = [
    { name: "Push Ups", duration: 15, elementId: "card-push-ups" }, // 15 seconds for testing instead of a full minute
    { name: "Squats", duration: 15, elementId: "card-squats" },
    { name: "Plank", duration: 15, elementId: "card-plank" },
    { name: "Jumping Jacks", duration: 15, elementId: "card-jumping-jacks" }
];

let currentWorkoutIndex = 0;
let isWorkoutActive = false;
let workoutTimer = null;

const statusDiv = document.getElementById("workoutStatus");

function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
}

function startGuidedWorkout() {
    if (isWorkoutActive) return;

    isWorkoutActive = true;
    currentWorkoutIndex = 0;

    speak("Starting your guided home workout. Get ready!");

    // Give 3 seconds to get ready before starting the first exercise
    setTimeout(playNextWorkout, 3000);
}

function playNextWorkout() {
    if (currentWorkoutIndex >= workouts.length) {
        finishWorkout();
        return;
    }

    const currentExercise = workouts[currentWorkoutIndex];

    // Highlight the current exercise card visually
    workouts.forEach(w => document.getElementById(w.elementId).style.border = "none");
    document.getElementById(currentExercise.elementId).style.border = "4px solid #ff5722";

    statusDiv.innerText = `Current Exercise: ${currentExercise.name}`;

    speak(`Let's go. ${currentExercise.name}. Start!`);

    let timeLeft = currentExercise.duration;

    workoutTimer = setInterval(() => {
        timeLeft--;

        statusDiv.innerText = `Current Exercise: ${currentExercise.name} - ${timeLeft}s remaining`;

        if (timeLeft === 5) {
            speak("Only 5 seconds left. Keep pushing!");
        }

        if (timeLeft <= 0) {
            clearInterval(workoutTimer);
            speak(`Stop. Great job on ${currentExercise.name}.`);
            currentWorkoutIndex++;
            setTimeout(playNextWorkout, 3000); // 3 seconds rest between exercises
        }
    }, 1000);
}

function finishWorkout() {
    isWorkoutActive = false;
    statusDiv.innerText = "Workout Complete!";
    speak("Congratulations! You have completed your home workout. Logging your progress now.");

    // Clear highlights
    workouts.forEach(w => document.getElementById(w.elementId).style.border = "none");

    logProgress();
}

function logProgress() {
    let progressData = JSON.parse(localStorage.getItem("progressData")) || [];
    const today = new Date().toLocaleDateString();

    progressData.push({
        date: today,
        weight: progressData.length > 0 ? progressData[progressData.length - 1].weight : 70, // Retain last weight or default
        calories: 150 // Estimate for this workout
    });

    localStorage.setItem("progressData", JSON.stringify(progressData));

    setTimeout(() => {
        alert("Workout Logged Successfully!");
        window.location.href = "progress.html";
    }, 2000);
}
