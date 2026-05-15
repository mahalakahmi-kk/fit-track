document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const exerciseNameEl = document.getElementById('exercise-name');
    const confidenceEl = document.getElementById('exercise-confidence');
    const musclesListEl = document.getElementById('target-muscles-list');

    // API State
    let exercisesMap = {}; // name -> { id, muscles }
    let sessionActive = false;
    let sessionId = null;
    let lastDetected = null;
    let lastEventTime = 0;

    // Initialize 3D Viewer
    const threeViewer = new ThreeViewer('three-canvas-container');

    const fallbackExercises = {
        "Squat": ["Quads", "Glutes", "Hamstrings"],
        "Push-up": ["Chest", "Triceps", "Shoulders"],
        "Pull-up": ["Lats", "Biceps", "Back"],
        "Bicep Curl": ["Biceps"]
    };

    // Fetch master data
    fetch('http://10.253.32.218:9090/api/workouts/exercises')
        .then(res => res.json())
        .then(data => {
            if (data && data.length > 0) {
                data.forEach(ex => {
                    exercisesMap[ex.name] = {
                        id: ex.id,
                        muscles: ex.targetMuscles.map(m => m.name)
                    };
                });
            } else {
                // Use fallback if data is empty
                Object.entries(fallbackExercises).forEach(([name, muscles]) => {
                    exercisesMap[name] = { id: null, muscles: muscles };
                });
            }
            console.log("Loaded exercises", exercisesMap);
        })
        .catch(err => {
            console.warn("Could not fetch exercises, using fallback mapping.", err);
            Object.entries(fallbackExercises).forEach(([name, muscles]) => {
                exercisesMap[name] = { id: null, muscles: muscles };
            });
        });

    const onExerciseDetected = (name, confidence) => {
        if (confidence < 0.6) return; // threshold

        // Update UI
        exerciseNameEl.innerText = name;
        confidenceEl.innerText = (confidence * 100).toFixed(0) + '%';

        // Check if map has this exercise
        const exData = exercisesMap[name];
        if (exData) {
            musclesListEl.innerText = exData.muscles.join(', ');
            threeViewer.highlightMuscles(exData.muscles);

            // Throttle backend calls
            const now = Date.now();
            if (sessionActive && (now - lastEventTime > 2000) && lastDetected !== name) {
                lastEventTime = now;
                lastDetected = name;

                fetch('http://10.253.32.218:9090/api/workouts/detection', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sessionId: sessionId,
                        exerciseName: name,
                        confidence: confidence
                    })
                }).catch(e => console.error("Error logging detection", e));
            }
        } else {
            musclesListEl.innerText = 'Unknown';
            threeViewer.highlightMuscles([]);
            lastDetected = null;
        }
    };

    // Initialize Pose Detector
    const video = document.getElementById('webcam-video');
    const canvas = document.getElementById('output_canvas');
    canvas.width = 640;
    canvas.height = 480;

    let detector;
    try {
        detector = new PoseDetector(video, canvas, onExerciseDetected);
    } catch (e) {
        console.error("Failed to initialize MediaPipe", e);
    }

    startBtn.addEventListener('click', () => {
        if (startBtn.innerText === "Start Detection") {
            startBtn.innerText = "Starting...";
            
            // Get user from local storage
            const userJson = localStorage.getItem('fitGenieUser');
            const userEmail = userJson ? JSON.parse(userJson).email : null;

            // Start session in backend
            fetch(`http://10.253.32.218:9090/api/workouts/session${userEmail ? '?userId=' + encodeURIComponent(userEmail) : ''}`, {
                method: 'POST'
            })
                .then(res => res.json())
                .then(data => {
                    sessionId = data.sessionId;
                    sessionActive = true;
                    detector.start();
                    
                    // UI Effects
                    startBtn.innerText = "Stop Session";
                    startBtn.classList.add('bg-danger');
                    document.getElementById('scanner-line').style.display = 'block';
                    document.getElementById('scanning-indicator').style.display = 'flex';
                })
                .catch(err => {
                    console.error("Backend not reachable. Running locally without saves.", err);
                    sessionActive = false;
                    detector.start();
                    startBtn.innerText = "Running (Local)";
                    document.getElementById('scanner-line').style.display = 'block';
                });
        } else {
            // Stop logic
            location.reload(); // Simple reset for demo
        }
    });
});
