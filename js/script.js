
// ========================================
// SENTINELX - CYBERSECURITY DASHBOARD
// ========================================


// 1. CURRENT DATE

const dateElement = document.getElementById("currentDate");

function updateDate() {
    const now = new Date();

    dateElement.textContent = now.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

updateDate();


// 2. DARK / LIGHT THEME

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☀" : "☾";

    localStorage.setItem("sentinelTheme", isLight ? "light" : "dark");

    updateChartTheme();
});

// Restore saved theme

if (localStorage.getItem("sentinelTheme") === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☀";
}


// 3. THREAT ACTIVITY CHART

const threatCanvas = document.getElementById("threatChart");

const threatChart = new Chart(threatCanvas, {
    type: "line",

    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

        datasets: [
            {
                label: "Threats Detected",
                data: [12, 19, 15, 28, 22, 35, 26],

                borderColor: "#4388ff",
                backgroundColor: "rgba(67, 136, 255, 0.12)",
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 3,
                pointBackgroundColor: "#4388ff"
            },

            {
                label: "Suspicious Activity",
                data: [8, 12, 9, 17, 14, 21, 16],

                borderColor: "#ffad55",
                backgroundColor: "transparent",
                tension: 0.4,
                borderWidth: 2,
                pointRadius: 3
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                labels: {
                    color: "#8493aa",
                    usePointStyle: true,
                    boxWidth: 8,
                    font: { size: 10 }
                }
            }
        },

        scales: {
            x: {
                grid: { display: false },
                ticks: { color: "#8493aa", font: { size: 10 } }
            },

            y: {
                beginAtZero: true,
                grid: { color: "rgba(132,147,170,0.12)" },
                ticks: { color: "#8493aa", font: { size: 10 } }
            }
        }
    }
});


// 4. THREAT DISTRIBUTION CHART

const distributionCanvas = document.getElementById("distributionChart");

const distributionChart = new Chart(distributionCanvas, {
    type: "doughnut",

    data: {
        labels: ["Safe", "Suspicious", "Critical"],

        datasets: [{
            data: [72, 20, 8],

            backgroundColor: [
                "#20c997",
                "#ffad55",
                "#ff5c70"
            ],

            borderWidth: 0,
            hoverOffset: 8
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",

        plugins: {
            legend: { display: false }
        }
    }
});


// 5. UPDATE CHART THEME

function updateChartTheme() {
    const isLight = document.body.classList.contains("light-theme");

    const textColor = isLight ? "#75839a" : "#8493aa";
    const gridColor = isLight
        ? "rgba(30,50,80,0.09)"
        : "rgba(132,147,170,0.12)";

    threatChart.options.scales.x.ticks.color = textColor;
    threatChart.options.scales.y.ticks.color = textColor;
    threatChart.options.scales.y.grid.color = gridColor;

    threatChart.options.plugins.legend.labels.color = textColor;

    threatChart.update();
}


// 6. CHART DATE FILTER

const chartFilter = document.getElementById("chartFilter");

chartFilter.addEventListener("change", () => {
    const days = Number(chartFilter.value);

    const labels = [];

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);

        labels.push(date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short"
        }));
    }

    const threatData = [];
    const suspiciousData = [];

    for (let i = 0; i < days; i++) {
        threatData.push(Math.floor(Math.random() * 35) + 5);
        suspiciousData.push(Math.floor(Math.random() * 20) + 3);
    }

    threatChart.data.labels = labels;

    threatChart.data.datasets[0].data = threatData;
    threatChart.data.datasets[1].data = suspiciousData;

    threatChart.update();
});


// 7. SIMULATED IP BLOCKING

const ipInput = document.getElementById("ipInput");
const blockButton = document.getElementById("blockIPButton");
const blockMessage = document.getElementById("blockMessage");

const blockedIPList = new Set();

let blockedCount = 36;


// Validate IPv4 address

function isValidIP(ip) {
    const parts = ip.split(".");

    if (parts.length !== 4) return false;

    return parts.every(part => {
        if (!/^\d{1,3}$/.test(part)) return false;

        const number = Number(part);

        return number >= 0 && number <= 255;
    });
}


// Simulate IP blocking

blockButton.addEventListener("click", () => {
    const ip = ipInput.value.trim();

    if (!ip) {
        showBlockMessage("Please enter an IP address.", "error");
        return;
    }

    if (!isValidIP(ip)) {
        showBlockMessage("Invalid IPv4 address. Try again.", "error");
        return;
    }

    if (blockedIPList.has(ip)) {
        showBlockMessage("This IP is already blocked.", "error");
        return;
    }

    blockedIPList.add(ip);
    blockedCount++;

    document.getElementById("blockedIPs").textContent = blockedCount;
    document.getElementById("protectionCount").textContent = blockedCount;

    showBlockMessage("Successfully simulated blocking: " + ip, "success");

    addBlockedIPAlert(ip);
    addThreatRow(ip);

    ipInput.value = "";
});

function showBlockMessage(message, type) {
    blockMessage.textContent = message;

    blockMessage.style.color =
        type === "success" ? "#20c997" : "#ff5c70";
}


// 8. ADD BLOCKING ALERT

function addBlockedIPAlert(ip) {
    const alertList = document.getElementById("alertList");

    const alert = document.createElement("div");

    alert.className = "alert-item";

    const icon = document.createElement("div");
    icon.className = "alert-symbol red-bg";
    icon.textContent = "!";

    const content = document.createElement("div");

    const heading = document.createElement("strong");
    heading.textContent = "IP Blocking Simulated";

    const description = document.createElement("p");
    description.textContent = ip + " added to demo block list.";

    const time = document.createElement("small");
    time.textContent = "Just now";

    content.append(heading, description, time);
    alert.append(icon, content);

    alertList.prepend(alert);

    document.querySelector(".alert-count").textContent = "New Alert";
}


// 9. ADD NEW THREAT TABLE ROW

function addThreatRow(ip) {
    const table = document.getElementById("threatTable");

    const row = document.createElement("tr");

    const values = [
        ip,
        "Simulated IP Block",
        "95/100",
        "Critical",
        "Just now"
    ];

    values.forEach((value, index) => {
        const cell = document.createElement("td");

        if (index === 3) {
            const badge = document.createElement("span");
            badge.className = "badge critical";
            badge.textContent = value;
            cell.appendChild(badge);
        } else {
            cell.textContent = value;
        }

        row.appendChild(cell);
    });

    table.prepend(row);

    document.getElementById("totalEvents").textContent =
        (12840 + blockedIPList.size).toLocaleString("en-IN");
}


// 10. EXPORT SECURITY REPORT

document.getElementById("downloadReport").addEventListener("click", () => {

    const rows = [
        ["SentinelX Security Report"],
        ["Generated At", new Date().toLocaleString()],
        [],
        ["IP Address", "Activity", "Risk Score", "Severity", "Time"]
    ];

    const tableRows = document.querySelectorAll("#threatTable tr");

    tableRows.forEach(row => {
        const cells = Array.from(row.querySelectorAll("td"));

        rows.push(cells.map(cell => cell.textContent.trim()));
    });

    rows.push([]);
    rows.push(["Simulated Blocked IPs"]);

    blockedIPList.forEach(ip => {
        rows.push([ip]);
    });

    const csv = rows.map(row =>
        row.map(value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"'
        ).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "SentinelX-Security-Report.csv";

    link.click();

    URL.revokeObjectURL(url);
});


// 11. VIEW ALL THREATS

document.getElementById("viewThreats").addEventListener("click", () => {
    document.getElementById("threatTable").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// 12. SIDEBAR NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));

        link.classList.add("active");
    });
});


// 13. INITIALIZE DASHBOARD

console.log("SentinelX Dashboard Initialized Successfully!");
console.log("Monitoring Mode: Demo / Simulation");
console.log("Threat Detection: Sample Data");
console.log("IP Protection: Simulation Only");
