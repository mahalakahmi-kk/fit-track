// Global Constants
const BACKEND_API_BASE = "http://localhost:9090/api";
const GOOGLE_CLIENT_ID = "248114011042-tvpcgsm839pj1lj41nv8dkaa4gaug6e6.apps.googleusercontent.com";

// Global Theme Logic
function applyTheme() {
    const savedTheme = localStorage.getItem("selectedTheme") || "default";
    if (savedTheme !== "default") {
        document.body.className = `theme-${savedTheme}`;
    } else {
        document.body.className = "";
    }
}
applyTheme();

// PWA Service Worker Registration
let deferredPrompt;
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('SW Registered', reg))
            .catch(err => console.log('SW Registration Failed', err));
    });
}

// Handle PWA Installation for Maximum Portability
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later.
    deferredPrompt = e;
    // Update UI notify the user they can install the PWA
    const installBanner = document.getElementById('installBanner');
    const installBtn = document.getElementById('installBtn');
    
    if (installBanner) {
        installBanner.style.display = 'flex';
        
        installBtn.addEventListener('click', async () => {
            // Hide the app provided install promotion
            installBanner.style.display = 'none';
            // Show the install prompt
            deferredPrompt.prompt();
            // Wait for the user to respond to the prompt
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response to the install prompt: ${outcome}`);
            // We've used the prompt, and can't use it again until next beforeinstallprompt event.
            deferredPrompt = null;
        });
    }
});

// Initialize Google Identity Services
window.onload = function () {
    const btnContainer = document.getElementById("googleBtnContainer");
    const mockBtn = document.getElementById("mockGoogleBtn");
    
    if (btnContainer && GOOGLE_CLIENT_ID !== "YOUR_GOOGLE_CLIENT_ID") {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleCredentialResponse
        });
        google.accounts.id.renderButton(
            btnContainer,
            { theme: "outline", size: "large", text: "continue_with", width: 280 }
        );
        if (mockBtn) mockBtn.style.display = "none";
    }
};

window.handleCredentialResponse = async function (response) {
    const base64Url = response.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const responsePayload = JSON.parse(decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));
    
    await loginToBackend({
        name: responsePayload.name,
        email: responsePayload.email,
        photoUrl: responsePayload.picture
    });
};

async function loginToBackend(userData) {
    try {
        const res = await fetch(`${BACKEND_API_BASE}/users/google-login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });
        if (res.ok) {
            const dbUser = await res.json();
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("fitGenieUser", JSON.stringify({
                id: dbUser.id,
                displayName: dbUser.name,
                email: dbUser.email,
                photoURL: dbUser.photoUrl || userData.photoUrl
            }));
            window.location.href = "dashboard.html";
        }
    } catch (err) { console.error(err); }
}

window.loginUser = async function () {
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;
    try {
        const res = await fetch(`${BACKEND_API_BASE}/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        if (res.ok && await res.text() === "Login success") {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("fitGenieUser", JSON.stringify({ displayName: "Athlete", email }));
            window.location.href = "dashboard.html";
        }
    } catch (err) { console.error(err); }
};

window.logoutUser = function (e) {
    if (e) e.preventDefault();
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("fitGenieUser");
    window.location.href = "login.html";
};

window.signInWithGoogle = async function () {
    console.log("Using mock Google Sign-In for development...");
    // Mock user data for testing purposes
    const mockUserData = {
        name: "Test User",
        email: "testuser@example.com",
        photoUrl: "https://ui-avatars.com/api/?name=Test+User&background=random"
    };
    
    // You can also just simulate a successful login without backend
    // but here we try the backend route just like real Google login
    await loginToBackend(mockUserData);
};

window.toggleDropdown = function() {
    const dropdown = document.getElementById("profileDropdown");
    if (dropdown) dropdown.classList.toggle("show");
};

// Mobile Navigation Toggle
window.toggleSidebar = function(event) {
    if (event) event.stopPropagation();
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) sidebar.classList.toggle("active");
};

// Initialize listeners on DOM load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthState();
    updateHeaderUI();
    applyTheme();

    // Attach click listener directly to hamburger button for better reliability
    const hamburger = document.querySelector(".hamburger-btn");
    if (hamburger) {
        hamburger.addEventListener('click', (e) => {
            toggleSidebar(e);
        });
    }
});

function updateHeaderUI() {
    const userJson = localStorage.getItem("fitGenieUser");
    if (userJson) {
        const user = JSON.parse(userJson);
        const nameEl = document.getElementById("userName");
        const avEl = document.getElementById("avatarTrigger");
        if (nameEl) nameEl.innerText = user.displayName || "Athlete";
        if (avEl && user.displayName) avEl.innerText = user.displayName[0].toUpperCase();
    }
}

function checkAuthState() {
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";
    const page = window.location.pathname.split("/").pop() || "index.html";
    const publicPages = ["login.html", "register.html", "index.html", ""];
    if (isLoggedIn && (page === "login.html" || page === "register.html")) {
        window.location.href = "dashboard.html";
    } else if (!isLoggedIn && !publicPages.includes(page)) {
        window.location.href = "login.html";
    }
}

window.onclick = function(e) {
    // Dropdown handling
    if (!e.target.closest('.avatar')) {
        const dropdown = document.getElementById("profileDropdown");
        if (dropdown) dropdown.classList.remove('show');
    }
    
    // Sidebar outside-click handling
    const sidebar = document.querySelector(".sidebar");
    const hamburger = document.querySelector(".hamburger-btn");
    
    if (sidebar && sidebar.classList.contains("active")) {
        // If click is NOT inside sidebar AND NOT on the hamburger button
        if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
            sidebar.classList.remove("active");
        }
    }
};