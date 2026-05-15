const fs = require('fs');

const basePoses = [
    "Downward-Facing Dog", "Mountain Pose", "Warrior I", "Warrior II", "Warrior III",
    "Tree Pose", "Triangle Pose", "Bridge Pose", "Child's Pose", "Cobra Pose",
    "Plank Pose", "Chaturanga", "Upward-Facing Dog", "Chair Pose", "Half Moon Pose",
    "Crow Pose", "Camel Pose", "Boat Pose", "Bow Pose", "Pigeon Pose",
    "Seated Forward Bend", "Standing Forward Bend", "Extended Side Angle", "Garland Pose", "Cow Face Pose",
    "Hero Pose", "Staff Pose", "Happy Baby Pose", "Corpse Pose", "Lotus Pose",
    "Easy Pose", "Cat Pose", "Cow Pose", "Eagle Pose", "Dancer's Pose",
    "Goddess Pose", "Lizard Pose", "Sphinx Pose", "Locust Pose", "Fish Pose",
    "Wheel Pose", "Wild Thing", "Side Plank", "Gate Pose", "Pyramid Pose",
    "Revolved Triangle", "Revolved Side Angle", "Half Lord of the Fishes", "Lord of the Dance", "King Pigeon",
    "Monkey Pose", "Scale Pose", "Peacock Pose", "Crane Pose", "Firefly Pose",
    "Eight-Angle Pose", "Shoulder Stand", "Plow Pose", "Headstand", "Handstand",
    "Forearm Stand", "Scorpion Pose", "Tortoise Pose", "Sleeping Vishnu", "Infinity Pose",
    "Heron Pose", "Marichi's Pose", "Noose Pose", "Lion Pose", "Frog Pose",
    "Thunderbolt Pose", "Knees-to-Chest", "Supine Twist", "Supported Headstand", "Half Frog",
    "Half Camel", "Wide-Angle Seated Forward Bend", "Reclining Bound Angle", "Legs-Up-The-Wall", "Thread the Needle",
    "Puppy Pose", "Dolphin Pose", "Reclining Hand-to-Big-Toe", "Half Monkey", "Standing Split",
    "Extended Hand-to-Big-Toe", " revolved abdomen", "Reclining Hero", "Supported Bridge", "Half Bow",
    "Intense Side Stretch", "Revolved Half Moon", "Side Crane", "Ear Pressure Pose", "Embryo Pose",
    "Lotus in Shoulder Stand", "Upward Plank", "Four-Limbed Staff", "Constructive Rest", "Wind-Relieving Pose"
];

const poses = basePoses.map((name, index) => {
    return {
        id: index + 1,
        name: name,
        image: `https://loremflickr.com/320/240/yoga,pose?lock=${index + 1}`,
        description: `A fundamental yoga practice focusing on alignment and breath.`,
        level: index % 3 === 0 ? "Beginner" : index % 3 === 1 ? "Intermediate" : "Advanced"
    };
});

fs.writeFileSync('js/yoga-data.js', `const yogaPoses = ${JSON.stringify(poses, null, 4)};`);
console.log('Successfully generated 100 yoga poses.');
