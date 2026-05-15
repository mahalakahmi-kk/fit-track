const micBtn = document.getElementById("micBtn");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser");
}

const recognition = new SpeechRecognition();
recognition.lang = "en-US";

micBtn.addEventListener("click", () => {
    micBtn.classList.add("listening");
    recognition.start();
});

recognition.onresult = (event) => {
    const speechText = event.results[0][0].transcript.toLowerCase();
    console.log("You said:", speechText);

    handleCommand(speechText);

    micBtn.classList.remove("listening");
};

recognition.onerror = () => {
    micBtn.classList.remove("listening");
};

function speak(text) {
    const msg = new SpeechSynthesisUtterance(text);
    msg.rate = 1;
    msg.pitch = 1;
    window.speechSynthesis.speak(msg);
}

function handleCommand(command) {

    if (command.includes("hello")) {
        speak("Hello! I am your AI fitness assistant.");

    } else if (command.includes("gym")) {
        speak("Opening gym workouts.");
        window.location.href = "dashboard.html";

    } else if (command.includes("yoga")) {
        speak("Showing yoga section soon.");

    } else if (command.includes("workout")) {
        speak("Let me suggest a workout for you.");

    } else {
        speak("Sorry, I did not understand. Please try again.");
    }
}