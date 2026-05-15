function initSettings() {
    const userJson = localStorage.getItem("fitGenieUser");
    if (userJson) {
        const user = JSON.parse(userJson);
        document.getElementById("editName").value = user.displayName || "";
        document.getElementById("editEmail").value = user.email || "";
    }

    // Load Records
    document.getElementById("recWeight").value = localStorage.getItem("vitalWeight") || "";
    document.getElementById("recHeight").value = localStorage.getItem("vitalHeight") || "";
    document.getElementById("recAge").value = localStorage.getItem("vitalAge") || "";
    document.getElementById("recGoal").value = localStorage.getItem("userGoal") || "Muscle Gain";

    // Mark current theme
    const currentTheme = localStorage.getItem("selectedTheme") || "default";
    const options = document.querySelectorAll('.theme-option');
    options.forEach(opt => {
        if (currentTheme === 'default' && opt.classList.contains('theme-green')) opt.classList.add('active');
        if (currentTheme === 'cyber' && opt.classList.contains('theme-purple')) opt.classList.add('active');
        if (currentTheme === 'arctic' && opt.classList.contains('theme-blue')) opt.classList.add('active');
        if (currentTheme === 'midnight' && opt.classList.contains('theme-indigo')) opt.classList.add('active');
    });
}

function saveProfile() {
    const newName = document.getElementById("editName").value;
    const userJson = localStorage.getItem("fitGenieUser");
    if (userJson) {
        const user = JSON.parse(userJson);
        user.displayName = newName;
        localStorage.setItem("fitGenieUser", JSON.stringify(user));
        alert("Profile Updated Successfully!");
        location.reload();
    }
}

function saveHealthRecords() {
    const weight = document.getElementById("recWeight").value;
    const height = document.getElementById("recHeight").value;
    const age = document.getElementById("recAge").value;
    const goal = document.getElementById("recGoal").value;

    localStorage.setItem("vitalWeight", weight);
    localStorage.setItem("vitalHeight", height);
    localStorage.setItem("vitalAge", age);
    localStorage.setItem("userGoal", goal);

    alert("Health Status Records Updated!");
}

function setTheme(theme, el) {
    localStorage.setItem("selectedTheme", theme);
    
    // UI Update
    document.querySelectorAll('.theme-option').forEach(opt => opt.classList.remove('active'));
    el.classList.add('active');

    // Apply immediately
    if (theme === "default") {
        document.body.className = "";
    } else {
        document.body.className = `theme-${theme}`;
    }
    
    // We also need to add it to the body of other pages, 
    // which auth.js already handles on load.
}

window.onload = () => {
    initSettings();
};
