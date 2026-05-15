const yogaPoses = [
    {
        "id": 1,
        "name": "Downward-Facing Dog (Adho Mukha Svanasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "Strengthens the whole body, decompresses the spine, and stretches the hamstrings and calves.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/j97SSGzqhxQ"
    },
    {
        "id": 2,
        "name": "Mountain Pose (Tadasana)",
        "image": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
        "description": "The foundation for all standing poses. Improves posture, balance, and focus.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/fO0U9T-2X_M"
    },
    {
        "id": 3,
        "name": "Warrior I (Virabhadrasana I)",
        "image": "https://images.unsplash.com/photo-1599447421416-3414502d18a5?auto=format&fit=crop&w=800&q=80",
        "description": "Builds strength in the legs and core while opening the hips and chest.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/1W9u86ay0qI"
    },
    {
        "id": 4,
        "name": "Warrior II (Virabhadrasana II)",
        "image": "https://images.unsplash.com/photo-1552196564-972d4638a047?auto=format&fit=crop&w=800&q=80",
        "description": "Improves balance, increases stamina, and strengthens the legs and arms.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/6m6S-iXpXv0"
    },
    {
        "id": 5,
        "name": "Warrior III (Virabhadrasana III)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "A powerful balance pose that strengthens the ankles, legs, and back muscles.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/fCid303mR0g"
    },
    {
        "id": 6,
        "name": "Tree Pose (Vrksasana)",
        "image": "https://images.unsplash.com/photo-1510894347713-fc3ad6cb03 pre-format&fit=crop&w=800&q=80",
        "description": "Focuses your mind and improves balance while strengthening the legs.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/wdln9lY7yJo"
    },
    {
        "id": 7,
        "name": "Triangle Pose (Trikonasana)",
        "image": "https://images.unsplash.com/photo-1508672019048-895b877967e1?auto=format&fit=crop&w=800&q=80",
        "description": "Stretches the legs, hips, and spine while opening the chest for deeper breathing.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/S6gB0QHbWFE"
    },
    {
        "id": 8,
        "name": "Bridge Pose (Setu Bandhasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "A gentle backbend that opens the chest, heart, and shoulders while strengthening the back.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/nS889EToAs4"
    },
    {
        "id": 9,
        "name": "Child's Pose (Balasana)",
        "image": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
        "description": "A resting pose that gently stretches the hips, thighs, and ankles while calming the brain.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/2_Y3VCH9N-A"
    },
    {
        "id": 10,
        "name": "Cobra Pose (Bhujangasana)",
        "image": "https://images.unsplash.com/photo-1599447421416-3414502d18a5?auto=format&fit=crop&w=800&q=80",
        "description": "Strengthens the spine and stretches the chest and abdomen. Great for counteracting sitting.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/fOdrW7nfv_8"
    },
    {
        "id": 11,
        "name": "Plank Pose (Phalakasana)",
        "image": "https://images.unsplash.com/photo-1552196564-972d4638a047?auto=format&fit=crop&w=800&q=80",
        "description": "Strengthens the core, arms, and wrists. Essential for building heat and stability.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    {
        "id": 12,
        "name": "Four-Limbed Staff Pose (Chaturanga Dandasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "A core move in Sun Salutations that builds tremendous upper body and core strength.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/5y0oXoU3z0g"
    },
    {
        "id": 13,
        "name": "Upward-Facing Dog (Urdhva Mukha Svanasana)",
        "image": "https://images.unsplash.com/photo-1510894347713-fc3ad6cb03 pre-format&fit=crop&w=800&q=80",
        "description": "Stronger backbend than Cobra. Improves posture and stimulates abdominal organs.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/7V2C_y6uL1w"
    },
    {
        "id": 14,
        "name": "Chair Pose (Utkatasana)",
        "image": "https://images.unsplash.com/photo-1508672019048-895b877967e1?auto=format&fit=crop&w=800&q=80",
        "description": "Strengthens the legs and core while stimulating the heart and abdominal organs.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/40nN5Hw783I"
    },
    {
        "id": 15,
        "name": "Half Moon Pose (Ardha Chandrasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "Improves coordination and balance. Stretches the hamstrings and chest.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/iID6Sg7M0m0"
    },
    {
        "id": 16,
        "name": "Crow Pose (Bakasana)",
        "image": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
        "description": "The baseline arm balance. Strengthens wrists, arms, and core while improving focus.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/2_Y3VCH9N-A"
    },
    {
        "id": 17,
        "name": "Camel Pose (Ustrasana)",
        "image": "https://images.unsplash.com/photo-1599447421416-3414502d18a5?auto=format&fit=crop&w=800&q=80",
        "description": "A deep backbend that opens the entire front of the body and improves spinal flexibility.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/fWnX95H7X2k"
    },
    {
        "id": 18,
        "name": "Boat Pose (Navasana)",
        "image": "https://images.unsplash.com/photo-1552196564-972d4638a047?auto=format&fit=crop&w=800&q=80",
        "description": "Builds significant abdominal and hip flexor strength while teaching balance on the sit-bones.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/A3XmY7m0S00"
    },
    {
        "id": 19,
        "name": "Bow Pose (Dhanurasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "Stretches the whole front of the body while strengthening the back muscles and improving posture.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/E-m_09zT598"
    },
    {
        "id": 20,
        "name": "Pigeon Pose (Eka Pada Rajakapotasana)",
        "image": "https://images.unsplash.com/photo-1510894347713-fc3ad6cb03 pre-format&fit=crop&w=800&q=80",
        "description": "A deep hip opener that helps release tension and stress stored in the pelvic area.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/W_3H_Y7A_cI"
    },
    {
        "id": 21,
        "name": "Eagle Pose (Garudasana)",
        "image": "https://images.unsplash.com/photo-1508672019048-895b877967e1?auto=format&fit=crop&w=800&q=80",
        "description": "Improves balance and concentration while stretching the upper back and shoulders.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/W_3H_Y7A_cI"
    },
    {
        "id": 22,
        "name": "Goddess Pose (Utkata Konasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "Strengthens the legs and glutes while opening the hips and chest. Builds heat quickly.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    {
        "id": 23,
        "name": "Garland Pose (Malasana)",
        "image": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
        "description": "An deep squat that opens the hips and stretches the ankles and lower back.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/fO0U9T-2X_M"
    },
    {
        "id": 24,
        "name": "Side Plank (Vasisthasana)",
        "image": "https://images.unsplash.com/photo-1599447421416-3414502d18a5?auto=format&fit=crop&w=800&q=80",
        "description": "Builds core strength,特にobliques, and improves arm and wrist stability.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    {
        "id": 25,
        "name": "Wild Thing (Camatkarasana)",
        "image": "https://images.unsplash.com/photo-1552196564-972d4638a047?auto=format&fit=crop&w=800&q=80",
        "description": "A heart-opening backbend that builds strength in the shoulders and upper back.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    {
        "id": 26,
        "name": "Lotus Pose (Padmasana)",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "The quintessential meditation posture. Requires significant hip and knee flexibility.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/fO0U9T-2X_M"
    },
    {
        "id": 27,
        "name": "Headstand (Sirsasana)",
        "image": "https://images.unsplash.com/photo-1510894347713-fc3ad6cb03 pre-format&fit=crop&w=800&q=80",
        "description": "The 'King of Poses'. Improves circulation and strengthens the whole body.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    {
        "id": 28,
        "name": "Shoulder Stand (Sarvangasana)",
        "image": "https://images.unsplash.com/photo-1508672019048-895b877967e1?auto=format&fit=crop&w=800&q=80",
        "description": "The 'Queen of Poses'. Calms the nervous system and improves thyroid function.",
        "level": "Advanced",
        "videoUrl": "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    {
        "id": 29,
        "name": "Dolphin Pose",
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
        "description": "Preps for headstand. Strengthens the core, arms, and shoulders while stretching hamstrings.",
        "level": "Intermediate",
        "videoUrl": "https://www.youtube.com/embed/j97SSGzqhxQ"
    },
    {
        "id": 30,
        "name": "Corpse Pose (Savasana)",
        "image": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
        "description": "Total relaxation pose. Essential for integrating the benefits of the practice.",
        "level": "Beginner",
        "videoUrl": "https://www.youtube.com/embed/fO0U9T-2X_M"
    },
    {
        "id": 31,
        "name": "Easy Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=31",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 32,
        "name": "Cat Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=32",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 33,
        "name": "Cow Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=33",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 34,
        "name": "Eagle Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=34",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 35,
        "name": "Dancer's Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=35",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 36,
        "name": "Goddess Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=36",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 37,
        "name": "Lizard Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=37",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 38,
        "name": "Sphinx Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=38",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 39,
        "name": "Locust Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=39",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 40,
        "name": "Fish Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=40",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 41,
        "name": "Wheel Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=41",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 42,
        "name": "Wild Thing",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=42",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 43,
        "name": "Side Plank",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=43",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 44,
        "name": "Gate Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=44",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 45,
        "name": "Pyramid Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=45",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 46,
        "name": "Revolved Triangle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=46",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 47,
        "name": "Revolved Side Angle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=47",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 48,
        "name": "Half Lord of the Fishes",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=48",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 49,
        "name": "Lord of the Dance",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=49",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 50,
        "name": "King Pigeon",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=50",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 51,
        "name": "Monkey Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=51",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 52,
        "name": "Scale Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=52",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 53,
        "name": "Peacock Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=53",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 54,
        "name": "Crane Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=54",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 55,
        "name": "Firefly Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=55",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 56,
        "name": "Eight-Angle Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=56",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 57,
        "name": "Shoulder Stand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=57",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 58,
        "name": "Plow Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=58",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 59,
        "name": "Headstand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=59",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 60,
        "name": "Handstand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=60",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 61,
        "name": "Forearm Stand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=61",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 62,
        "name": "Scorpion Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=62",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 63,
        "name": "Tortoise Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=63",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 64,
        "name": "Sleeping Vishnu",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=64",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 65,
        "name": "Infinity Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=65",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 66,
        "name": "Heron Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=66",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 67,
        "name": "Marichi's Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=67",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 68,
        "name": "Noose Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=68",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 69,
        "name": "Lion Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=69",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 70,
        "name": "Frog Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=70",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 71,
        "name": "Thunderbolt Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=71",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 72,
        "name": "Knees-to-Chest",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=72",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 73,
        "name": "Supine Twist",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=73",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 74,
        "name": "Supported Headstand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=74",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 75,
        "name": "Half Frog",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=75",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 76,
        "name": "Half Camel",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=76",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 77,
        "name": "Wide-Angle Seated Forward Bend",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=77",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 78,
        "name": "Reclining Bound Angle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=78",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 79,
        "name": "Legs-Up-The-Wall",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=79",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 80,
        "name": "Thread the Needle",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=80",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 81,
        "name": "Puppy Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=81",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 82,
        "name": "Dolphin Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=82",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 83,
        "name": "Reclining Hand-to-Big-Toe",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=83",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 84,
        "name": "Half Monkey",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=84",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 85,
        "name": "Standing Split",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=85",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 86,
        "name": "Extended Hand-to-Big-Toe",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=86",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 87,
        "name": " revolved abdomen",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=87",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 88,
        "name": "Reclining Hero",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=88",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 89,
        "name": "Supported Bridge",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=89",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 90,
        "name": "Half Bow",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=90",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 91,
        "name": "Intense Side Stretch",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=91",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 92,
        "name": "Revolved Half Moon",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=92",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 93,
        "name": "Side Crane",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=93",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 94,
        "name": "Ear Pressure Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=94",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 95,
        "name": "Embryo Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=95",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 96,
        "name": "Lotus in Shoulder Stand",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=96",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 97,
        "name": "Upward Plank",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=97",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 98,
        "name": "Four-Limbed Staff",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=98",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Intermediate",
        "videoUrl": "https://www.w3schools.com/html/movie.mp4"
    },
    {
        "id": 99,
        "name": "Constructive Rest",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=99",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Advanced",
        "videoUrl": "https://www.w3schools.com/html/mov_bbb.mp4"
    },
    {
        "id": 100,
        "name": "Wind-Relieving Pose",
        "image": "https://loremflickr.com/320/240/yoga,pose?lock=100",
        "description": "A fundamental yoga practice focusing on alignment and breath.",
        "level": "Beginner"
    }
];