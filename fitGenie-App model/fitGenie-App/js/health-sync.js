function syncSmartwatch() {
    const syncBtn = document.getElementById('sync-watch-btn');
    const originalContent = syncBtn.innerHTML;

    // Start syncing animation
    syncBtn.disabled = true;
    syncBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Syncing...';

    // Simulate API delay
    setTimeout(() => {
        // Generate random but realistic health data
        const newSteps = Math.floor(Math.random() * 5000) + 5000; 
        const heartRate = Math.floor(Math.random() * 20) + 65; // 65 to 85 bpm
        const systolic = Math.floor(Math.random() * 10) + 115;
        const diastolic = Math.floor(Math.random() * 10) + 75;
        const bpString = `${systolic}/${diastolic}`;

        // Update Dashboard UI
        const stepDisplay = document.querySelector('.grid-container .dashboard-card:nth-child(1) .stat-value');
        const hrDisplay = document.getElementById('hr-value');
        const bpDisplay = document.getElementById('bp-value');

        if (stepDisplay) animateValue(stepDisplay, parseInt(stepDisplay.innerText.replace(',', '') || 0), newSteps, 1500);
        if (hrDisplay) animateValue(hrDisplay, parseInt(hrDisplay.innerText) || 0, heartRate, 1000);
        if (bpDisplay) {
            bpDisplay.style.opacity = 0;
            setTimeout(() => {
                bpDisplay.innerText = bpString;
                bpDisplay.style.opacity = 1;
                bpDisplay.style.transition = 'opacity 0.5s ease';
            }, 500);
        }

        // Add a notification or toast
        showSyncToast(`Health data synced successfully!`);

        // Start real-time HR fluctuation simulation
        startHeartRateMonitor(heartRate);

        // Restore button
        syncBtn.disabled = false;
        syncBtn.innerHTML = originalContent;

        // Save to local storage
        localStorage.setItem('watch_steps', newSteps);
        localStorage.setItem('watch_hr', heartRate);
        localStorage.setItem('watch_bp', bpString);
        localStorage.setItem('watch_sync_time', new Date().toISOString());

    }, 2000);
}

function startHeartRateMonitor(baseRate) {
    if (window.hrInterval) clearInterval(window.hrInterval);
    const hrDisplay = document.getElementById('hr-value');
    
    window.hrInterval = setInterval(() => {
        const fluctuation = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const currentRate = baseRate + fluctuation;
        if (hrDisplay) hrDisplay.innerText = currentRate;
    }, 3000);
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        obj.innerHTML = value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function showSyncToast(message) {
    const toast = document.createElement('div');
    toast.className = 'sync-toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 12px 25px;
        border-radius: 30px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS for toast animations if not present
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(style);
