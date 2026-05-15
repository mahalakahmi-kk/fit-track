const gymWorkouts = [
    // === CHEST ===
    {
        id: 'bench-press',
        name: 'Barbell Bench Press',
        muscleGroup: 'Chest, Shoulders, Triceps',
        sets: 5,
        reps: '10-12',
        weight: '155 lbs',
        youtubeId: 'rT7DgCr-3pg',
        videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg',
        description: 'Lie on a flat bench, grip the barbell slightly wider than shoulder-width. Lower it to your mid-chest and press it back up explosively.'
    },
    {
        id: 'incline-bench',
        name: 'Incline Dumbbell Press',
        muscleGroup: 'Chest, Shoulders',
        sets: 4,
        reps: '10-12',
        weight: '50 lbs',
        youtubeId: '8iPEnn-ltC8',
        videoUrl: 'https://www.youtube.com/embed/8iPEnn-ltC8',
        description: 'Set bench to 30-45 degrees. Press dumbbells up from chest level until arms are fully extended. Targets upper chest.'
    },
    {
        id: 'cable-fly',
        name: 'Cable Chest Fly',
        muscleGroup: 'Chest',
        sets: 3,
        reps: '12-15',
        weight: '25 lbs',
        youtubeId: 'Iwe6AmxVf7o',
        videoUrl: 'https://www.youtube.com/embed/Iwe6AmxVf7o',
        description: 'Stand between cable stations. With slight elbow bend, bring handles together in a hugging motion. Great for chest isolation.'
    },
    {
        id: 'chest-press-machine',
        name: 'Machine Chest Press',
        muscleGroup: 'Chest, Triceps',
        sets: 4,
        reps: '12-15',
        weight: '120 lbs',
        youtubeId: 'xU_7p7S9h-c',
        videoUrl: 'https://www.youtube.com/embed/xU_7p7S9h-c',
        description: 'Sit in the machine, grip the handles and press forward until arms are extended. Controlled movement for chest isolation.'
    },

    // === SHOULDERS ===
    {
        id: 'shoulder-press',
        name: 'Dumbbell Shoulder Press',
        muscleGroup: 'Shoulders, Triceps',
        sets: 4,
        reps: '10',
        weight: '35 lbs',
        youtubeId: 'qEwKCR5JCog',
        videoUrl: 'https://www.youtube.com/embed/qEwKCR5JCog',
        description: 'Sit on a bench with back support. Press dumbbells overhead until arms are fully extended. Core staple for shoulder development.'
    },
    {
        id: 'lateral-raise',
        name: 'Lateral Raises',
        muscleGroup: 'Shoulders',
        sets: 4,
        reps: '12-15',
        weight: '15 lbs',
        youtubeId: '3VcKaXpzqRo',
        videoUrl: 'https://www.youtube.com/embed/3VcKaXpzqRo',
        description: 'Standing with dumbbells at your sides, raise them out to shoulder height with a slight elbow bend. Targets medial deltoid.'
    },
    {
        id: 'front-raise',
        name: 'Dumbbell Front Raises',
        muscleGroup: 'Shoulders',
        sets: 3,
        reps: '12-15',
        weight: '20 lbs',
        youtubeId: '-t7fuZ0KhDA',
        videoUrl: 'https://www.youtube.com/embed/-t7fuZ0KhDA',
        description: 'Raise dumbbells forward to shoulder height with a slight elbow bend. Targets anterior deltoids.'
    },
    {
        id: 'face-pull',
        name: 'Face Pulls',
        muscleGroup: 'Shoulders, Back',
        sets: 4,
        reps: '15-20',
        weight: '30 lbs',
        youtubeId: 'V8dZ39iX91A',
        videoUrl: 'https://www.youtube.com/embed/V8dZ39iX91A',
        description: 'Pull the rope attachment towards your face, pulling the ends apart. Excellent for rear delts and upper back health.'
    },

    // === BACK ===
    {
        id: 'deadlift',
        name: 'Conventional Deadlift',
        muscleGroup: 'Back, Hamstrings, Glutes',
        sets: 4,
        reps: '6-8',
        weight: '275 lbs',
        youtubeId: 'op9kVnSso6Q',
        videoUrl: 'https://www.youtube.com/embed/op9kVnSso6Q',
        description: 'Stand with feet hip-width apart. Hinge at the hips to grip the bar. Keep back straight and pull the weight up. The king of all exercises.'
    },
    {
        id: 'barbell-row',
        name: 'Barbell Bent-Over Row',
        muscleGroup: 'Back, Biceps',
        sets: 4,
        reps: '8-10',
        weight: '135 lbs',
        youtubeId: 'FWJR5Ve8bnQ',
        videoUrl: 'https://www.youtube.com/embed/FWJR5Ve8bnQ',
        description: 'Bend at the waist, keeping back flat. Pull the barbell to your lower chest, squeezing shoulder blades together.'
    },
    {
        id: 'lat-pulldown',
        name: 'Lat Pulldown',
        muscleGroup: 'Back, Biceps',
        sets: 4,
        reps: '10-12',
        weight: '120 lbs',
        youtubeId: 'CAwf7n6Luuc',
        videoUrl: 'https://www.youtube.com/embed/CAwf7n6Luuc',
        description: 'Grip the wide bar, pull it down to your upper chest while leaning slightly back. Squeeze lats at the bottom.'
    },
    {
        id: 'seated-row',
        name: 'Seated Cable Row',
        muscleGroup: 'Back, Biceps',
        sets: 4,
        reps: '10-12',
        weight: '100 lbs',
        youtubeId: 'GZbfZ033f74',
        videoUrl: 'https://www.youtube.com/embed/GZbfZ033f74',
        description: 'Sit at the rowing station, pull the handle toward your abdomen while keeping your back straight and squeezing your shoulder blades.'
    },
    {
        id: 'pull-ups',
        name: 'Pull-Ups',
        muscleGroup: 'Back, Biceps, Core',
        sets: 4,
        reps: '8-12',
        weight: 'Bodyweight',
        youtubeId: 'eGo4IYlbE5g',
        videoUrl: 'https://www.youtube.com/embed/eGo4IYlbE5g',
        description: 'Hang from a bar with overhand grip. Pull yourself up until chin is above the bar. The ultimate back builder.'
    },

    // === ARMS ===
    {
        id: 'bicep-curl',
        name: 'Barbell Bicep Curl',
        muscleGroup: 'Biceps',
        sets: 4,
        reps: '10-12',
        weight: '50 lbs',
        youtubeId: 'kwG2ipFRgFo',
        videoUrl: 'https://www.youtube.com/embed/kwG2ipFRgFo',
        description: 'Stand with barbell at thigh level. Curl the weight up to shoulder height, keeping elbows pinned at your sides.'
    },
    {
        id: 'tricep-pushdown',
        name: 'Tricep Cable Pushdown',
        muscleGroup: 'Triceps',
        sets: 4,
        reps: '12-15',
        weight: '40 lbs',
        youtubeId: '2-LAMcpzODU',
        videoUrl: 'https://www.youtube.com/embed/2-LAMcpzODU',
        description: 'Using a straight or rope attachment, push the cable down from chest level until arms are fully extended. Squeeze triceps at the bottom.'
    },
    {
        id: 'hammer-curl',
        name: 'Hammer Curls',
        muscleGroup: 'Biceps, Forearms',
        sets: 3,
        reps: '10-12',
        weight: '30 lbs',
        youtubeId: 'zC3nLlEvin4',
        videoUrl: 'https://www.youtube.com/embed/zC3nLlEvin4',
        description: 'Hold dumbbells with neutral grip (palms facing each other). Curl up without rotating wrists. Targets brachialis and forearms.'
    },
    {
        id: 'preacher-curl',
        name: 'Preacher Curls',
        muscleGroup: 'Biceps',
        sets: 3,
        reps: '10-12',
        weight: '40 lbs',
        youtubeId: 'fuK3nFvWf8s',
        videoUrl: 'https://www.youtube.com/embed/fuK3nFvWf8s',
        description: 'Use a preacher bench to isolate the biceps. Lower the weight until arms are nearly straight, then curl up.'
    },
    {
        id: 'skull-crusher',
        name: 'Skull Crushers',
        muscleGroup: 'Triceps',
        sets: 4,
        reps: '10-12',
        weight: '50 lbs',
        youtubeId: 'd_Kut5fTHOA',
        videoUrl: 'https://www.youtube.com/embed/d_Kut5fTHOA',
        description: 'Lie on a bench, lower the barbell or dumbbells towards your forehead by bending elbows, then extend back up.'
    },

    // === LEGS ===
    {
        id: 'squat',
        name: 'Barbell Squat',
        muscleGroup: 'Quads, Glutes, Hamstrings',
        sets: 5,
        reps: '8-10',
        weight: '225 lbs',
        youtubeId: 'ultWZbUMPL8',
        videoUrl: 'https://www.youtube.com/embed/ultWZbUMPL8',
        description: 'Rest the barbell on your upper back. Squat down until your thighs are parallel to the floor, then stand back up. Essential compound movement.'
    },
    {
        id: 'romanian-deadlift',
        name: 'Romanian Deadlift (RDL)',
        muscleGroup: 'Hamstrings, Glutes, Back',
        sets: 4,
        reps: '10-12',
        weight: '185 lbs',
        youtubeId: 'jcV76_mHeKs',
        videoUrl: 'https://www.youtube.com/embed/jcV76_mHeKs',
        description: 'Hold a barbell at hip height. Lower it toward your feet by hinging at the hips, keeping a slight bend in knees. Feel the stretch in hamstrings.'
    },
    {
        id: 'leg-extension',
        name: 'Leg Extensions',
        muscleGroup: 'Quads',
        sets: 4,
        reps: '12-15',
        weight: '100 lbs',
        youtubeId: 'm0OAt_O5K0U',
        videoUrl: 'https://www.youtube.com/embed/m0OAt_O5K0U',
        description: 'Sit in the leg extension machine and extend your legs until they are straight. Squeeze your quads at the top.'
    },
    {
        id: 'leg-press',
        name: 'Leg Press',
        muscleGroup: 'Quads, Glutes',
        sets: 4,
        reps: '10-12',
        weight: '360 lbs',
        youtubeId: 'IZxyjW7MPJQ',
        videoUrl: 'https://www.youtube.com/embed/IZxyjW7MPJQ',
        description: 'Sit in the leg press machine. Place feet shoulder-width apart on the platform. Push the weight away while keeping back flat against the pad.'
    },
    {
        id: 'leg-curl',
        name: 'Lying Leg Curl',
        muscleGroup: 'Hamstrings',
        sets: 4,
        reps: '10-12',
        weight: '80 lbs',
        youtubeId: '1Tq3QdYUuHs',
        videoUrl: 'https://www.youtube.com/embed/1Tq3QdYUuHs',
        description: 'Lie face down on the machine. Curl the weight up by bending your knees, squeezing your hamstrings at the top.'
    },
    {
        id: 'calf-raise',
        name: 'Standing Calf Raise',
        muscleGroup: 'Calves',
        sets: 4,
        reps: '15-20',
        weight: '180 lbs',
        youtubeId: 'gwLzBJYoWlI',
        videoUrl: 'https://www.youtube.com/embed/gwLzBJYoWlI',
        description: 'Stand on the calf raise machine with balls of feet on the edge. Rise up on toes, then lower heels below the platform for full stretch.'
    },

    // === ABS ===
    {
        id: 'cable-crunch',
        name: 'Cable Crunch',
        muscleGroup: 'Abs',
        sets: 4,
        reps: '15-20',
        weight: '60 lbs',
        youtubeId: 'AV5PmrJdPvw',
        videoUrl: 'https://www.youtube.com/embed/AV5PmrJdPvw',
        description: 'Kneel in front of a cable machine with rope attachment. Crunch down, bringing elbows toward your knees. Controlled movement throughout.'
    },
    {
        id: 'hanging-leg-raise',
        name: 'Hanging Leg Raise',
        muscleGroup: 'Abs, Hip Flexors',
        sets: 3,
        reps: '12-15',
        weight: 'Bodyweight',
        youtubeId: 'hdng3Nm1x_E',
        videoUrl: 'https://www.youtube.com/embed/hdng3Nm1x_E',
        description: 'Hang from a pull-up bar. Raise legs until they are parallel to the ground or higher. The ultimate lower ab exercise.'
    },
    {
        id: 'cable-woodchopper',
        name: 'Cable Woodchoppers',
        muscleGroup: 'Abs, Obliques',
        sets: 3,
        reps: '15 per side',
        weight: '30 lbs',
        youtubeId: 'p7B_N7-TsuE',
        videoUrl: 'https://www.youtube.com/embed/p7B_N7-TsuE',
        description: 'Set cable to shoulder height. Rotate your torso away from the machine, pulling the cable across your body in a chopping motion.'
    }
];
