const homeWorkouts = [
    {
        id: 'pushups',
        name: 'Standard Push-ups',
        muscleGroup: 'Chest, Shoulders, Triceps',
        sets: 4,
        reps: '15-20',
        youtubeId: 'IODxDxX7oi4',
        videoUrl: 'https://www.youtube.com/embed/IODxDxX7oi4',
        description: 'Start in a plank position with hands slightly wider than shoulders. Lower your body until your chest nearly touches the floor, then push back up explosively.'
    },
    {
        id: 'jump-squats',
        name: 'Jump Squats',
        muscleGroup: 'Quads, Glutes, Calves',
        sets: 4,
        reps: '15',
        youtubeId: 'A-cFYWvaHr0',
        videoUrl: 'https://www.youtube.com/embed/A-cFYWvaHr0',
        description: 'Perform a normal squat, but explode upward into a jump at the top of the movement. Land softly and immediately lower into the next rep.'
    },
    {
        id: 'plank',
        name: 'Forearm Plank',
        muscleGroup: 'Core, Shoulders',
        sets: 3,
        reps: '60 seconds',
        youtubeId: 'ASdvN_XEl_c',
        videoUrl: 'https://www.youtube.com/embed/ASdvN_XEl_c',
        description: 'Support your weight on your forearms and toes. Keep your body in a straight line from head to heels. Engage your core throughout.'
    },
    {
        id: 'lunges',
        name: 'Walking Lunges',
        muscleGroup: 'Quads, Glutes, Hamstrings',
        sets: 4,
        reps: '12 per leg',
        youtubeId: 'QOVaHwm-Q6U',
        videoUrl: 'https://www.youtube.com/embed/QOVaHwm-Q6U',
        description: 'Step forward with one leg and lower your hips until both knees are bent at 90 degrees. Push off your front foot and step into the next lunge.'
    },
    {
        id: 'burpees',
        name: 'Burpees',
        muscleGroup: 'Full Body, Cardio',
        sets: 4,
        reps: '10-12',
        youtubeId: 'dZgVxmf6jkA',
        videoUrl: 'https://www.youtube.com/embed/dZgVxmf6jkA',
        description: 'From standing, drop into a squat, kick feet back into plank, do a push-up, jump feet back in, and explosively jump up. The ultimate full-body exercise.'
    },
    {
        id: 'mountain-climbers',
        name: 'Mountain Climbers',
        muscleGroup: 'Core, Shoulders, Cardio',
        sets: 4,
        reps: '30 seconds',
        youtubeId: 'nmwgirgXLYM',
        videoUrl: 'https://www.youtube.com/embed/nmwgirgXLYM',
        description: 'Start in a plank position. Rapidly drive your knees toward your chest one at a time, like running in place horizontally. Keep core tight.'
    },
    {
        id: 'bodyweight-squat',
        name: 'Prisoner Squats',
        muscleGroup: 'Quads, Glutes',
        sets: 4,
        reps: '20',
        youtubeId: '2Xatshn_76E',
        videoUrl: 'https://www.youtube.com/embed/2Xatshn_76E',
        description: 'Stand with feet shoulder-width apart, hands behind head. Lower your hips back and down like sitting in a chair. Drive through heels to return to standing.'
    },
    {
        id: 'diamond-pushups',
        name: 'Diamond Push-ups',
        muscleGroup: 'Triceps, Chest',
        sets: 3,
        reps: '10-15',
        youtubeId: 'J0DnG1_S3lg',
        videoUrl: 'https://www.youtube.com/embed/J0DnG1_S3lg',
        description: 'Place hands close together forming a diamond shape on the floor. Lower chest to your hands and push back up. Killer tricep builder.'
    },
    {
        id: 'bench-dips',
        name: 'Chair/Bench Dips',
        muscleGroup: 'Triceps, Shoulders, Chest',
        sets: 3,
        reps: '12-15',
        youtubeId: '0326dy_-CzM',
        videoUrl: 'https://www.youtube.com/embed/0326dy_-CzM',
        description: 'Using a sturdy chair or bench, lower your body by bending your elbows until they are at 90 degrees, then push back up.'
    },
    {
        id: 'russian-twists',
        name: 'Russian Twists',
        muscleGroup: 'Abs, Obliques',
        sets: 3,
        reps: '20 per side',
        youtubeId: 'wkD8rjkodUI',
        videoUrl: 'https://www.youtube.com/embed/wkD8rjkodUI',
        description: 'Sit with knees bent and feet off the floor. Twist your torso from side to side, touching the ground with your hands or a weight.'
    },
    {
        id: 'glute-bridges',
        name: 'Glute Bridges',
        muscleGroup: 'Glutes, Hamstrings, Core',
        sets: 4,
        reps: '20',
        youtubeId: 'wPM8icPu6H8',
        videoUrl: 'https://www.youtube.com/embed/wPM8icPu6H8',
        description: 'Lie on your back with knees bent and feet flat. Lift your hips toward the ceiling, squeezing your glutes at the top.'
    },
    {
        id: 'high-knees',
        name: 'High Knees',
        muscleGroup: 'Cardio, Quads, Core',
        sets: 4,
        reps: '45 seconds',
        youtubeId: 'Z_6Vq8_6X_M',
        videoUrl: 'https://www.youtube.com/embed/Z_6Vq8_6X_M',
        description: 'Run in place, driving your knees up toward your chest as high as possible. Keep a fast pace for cardio benefits.'
    },
    {
        id: 'superman',
        name: 'Supermans',
        muscleGroup: 'Back, Glutes',
        sets: 3,
        reps: '15',
        youtubeId: 'z6PJMT2y8GQ',
        videoUrl: 'https://www.youtube.com/embed/z6PJMT2y8GQ',
        description: 'Lie face down, then simultaneously lift your arms, chest, and legs off the floor. Hold for a second and lower.'
    }
];
