let progressData = JSON.parse(localStorage.getItem("progressData")) || [];

const ctx = document.getElementById("progressChart");

let chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: progressData.map(p => p.date),
        datasets: [{
            label: "Weight (kg)",
            data: progressData.map(p => p.weight),
            borderWidth: 2,
            tension: 0.4
        }]
    }
});

function addProgress() {

    const weight = document.getElementById("weight").value;
    const calories = document.getElementById("calories").value;

    if (!weight || !calories) {
        alert("Enter both weight and calories");
        return;
    }

    const today = new Date().toLocaleDateString();

    progressData.push({
        date: today,
        weight,
        calories
    });

    localStorage.setItem("progressData", JSON.stringify(progressData));

    updateChart();
    updateHistory();

    document.getElementById("weight").value = "";
    document.getElementById("calories").value = "";
}

function updateChart() {
    chart.data.labels = progressData.map(p => p.date);
    chart.data.datasets[0].data = progressData.map(p => p.weight);
    chart.update();
}

function updateHistory() {
    const list = document.getElementById("historyList");
    list.innerHTML = "";

    progressData.forEach(p => {
        const li = document.createElement("li");
        li.innerText = `${p.date} — Weight: ${p.weight}kg, Calories: ${p.calories}`;
        list.appendChild(li);
    });
}

updateHistory();