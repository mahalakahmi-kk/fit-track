class PoseDetector {
    constructor(videoElement, canvasElement, onResultCallback) {
        this.videoElement = videoElement;
        this.canvasElement = canvasElement;
        this.canvasCtx = canvasElement.getContext('2d');
        this.onResultCallback = onResultCallback;

        this.pose = new Pose({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
            }
        });
        this.pose.setOptions({
            modelComplexity: 1,
            smoothLandmarks: true,
            enableSegmentation: false,
            smoothSegmentation: false,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });
        this.pose.onResults(this.onResults.bind(this));

        this.camera = new Camera(this.videoElement, {
            onFrame: async () => {
                await this.pose.send({ image: this.videoElement });
            },
            width: 640,
            height: 480
        });
    }

    start() {
        this.camera.start();
    }

    onResults(results) {
        this.canvasCtx.save();
        this.canvasCtx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);

        if (results.poseLandmarks) {
            drawConnectors(this.canvasCtx, results.poseLandmarks, POSE_CONNECTIONS,
                { color: '#00FF00', lineWidth: 4 });
            drawLandmarks(this.canvasCtx, results.poseLandmarks,
                { color: '#FF0000', lineWidth: 2 });

            this.detectExercise(results.poseLandmarks);
        }
        this.canvasCtx.restore();
    }

    calculateAngle(a, b, c) {
        const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
        let angle = Math.abs(radians * 180.0 / Math.PI);
        if (angle > 180.0) angle = 360 - angle;
        return angle;
    }

    detectExercise(landmarks) {
        // Essential Landmarks
        const leftShoulder = landmarks[11];
        const rightShoulder = landmarks[12];
        const leftElbow = landmarks[13];
        const rightElbow = landmarks[14];
        const leftWrist = landmarks[15];
        const rightWrist = landmarks[16];
        const leftHip = landmarks[23];
        const rightHip = landmarks[24];
        const leftKnee = landmarks[25];
        const rightKnee = landmarks[26];
        const leftAnkle = landmarks[27];
        const rightAnkle = landmarks[28];

        let detected = "None";
        let confidence = 0.0;

        // 1. Squat Detection (Knee Angle < 100)
        const leftKneeAngle = this.calculateAngle(leftHip, leftKnee, leftAnkle);
        const rightKneeAngle = this.calculateAngle(rightHip, rightKnee, rightAnkle);

        // 2. Push-up Detection (Inside the frame, shoulders low, elbows bent)
        const leftElbowAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);
        const rightElbowAngle = this.calculateAngle(rightShoulder, rightElbow, rightWrist);

        if (leftKneeAngle < 110 && rightKneeAngle < 110) {
            detected = "Squat";
            confidence = Math.min(0.95, (140 - ((leftKneeAngle + rightKneeAngle) / 2)) / 50 + 0.5);
        } else if (leftWrist.y > leftShoulder.y && leftElbowAngle < 120) {
            // Check if vertical or horizontal (simplistic)
            if (Math.abs(leftShoulder.x - leftHip.x) > 0.1) {
                detected = "Push-up";
                confidence = 0.8;
            } else {
                detected = "Bicep Curl";
                confidence = 0.7;
            }
        } else if (leftWrist.y < leftShoulder.y && rightWrist.y < rightShoulder.y) {
            detected = "Pull-up";
            confidence = 0.85;
        }

        if (this.onResultCallback) {
            this.onResultCallback(detected, confidence);
        }
    }
}
