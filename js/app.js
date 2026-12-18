const manualUser = {
    id: Date.now(),
    firstName: "Art",
    lastName: "Canolli",
    email: "teacher@gmail.com",
    password: "123456",
    role: "Admin"
};
const manualDevices = [
    {
        id: 1001,
        name: "HP ProBook 450 G8",
        category: "Kompjuterë",
        serial: "HP2026001",
        status: "Ne perdorim"
    },
    {
        id: 1002,
        name: "Dell OptiPlex 7090",
        category: "Kompjuterë",
        serial: "DE2026002",
        status: "Ne perdorim"
    },
    {
        id: 1003,
        name: "Logitech Mouse",
        category: "Pajisje periferike",
        serial: "LG2026003",
        status: "E demtuar"
    },
    {
        id: 1004,
        name: "TP-Link Router",
        category: "Rrjet",
        serial: "TP2026004",
        status: "Ne perdorim"
    },
    {
        id: 1005,
        name: "Samsung Monitor",
        category: "Pajisje periferike",
        serial: "SM2026005",
        status: "Jashte perdorimit"
    }
];
const manualReports = [
    {
        id: 2001,
        deviceId: 1003,
        deviceName: "Logitech Mouse",
        userName: "Arta Krasniqi",
        description: "Mausi nuk funksionon si duhet.",
        date: "15.12.2026",
        status: "Ne pritje"
    },
    {
        id: 2002,
        deviceId: 1002,
        deviceName: "Dell OptiPlex 7090",
        userName: "Besnik Gashi",
        description: "Kompjuteri ka problem me ndezjen.",
        date: "16.12.2026",
        status: "Zgjidhur"
    },
    {
        id: 2003,
        deviceId: 1005,
        deviceName: "Samsung Monitor",
        userName: "Arta Krasniqi",
        description: "Monitori nuk shfaq figurë.",
        date: "17.12.2026",
        status: "Ne pritje"
    }
];

let savedReports = JSON.parse(localStorage.getItem("reports")) || [];

manualReports.forEach(report => {
    if (!savedReports.some(item => item.id === report.id)) {
        savedReports.push(report);
    }
});

localStorage.setItem("reports", JSON.stringify(savedReports));
const manualRequests = [
    {
        id: 3001,
        userName: "Arta Krasniqi",
        deviceName: "HP ProBook 450 G8",
        quantity: 2,
        reason: "Nevojiten dy kompjuterë për laborator.",
        status: "Ne pritje"
    },
    {
        id: 3002,
        userName: "Besnik Gashi",
        deviceName: "Samsung Monitor",
        quantity: 3,
        reason: "Nevojiten monitorë shtesë.",
        status: "Aprovuar"
    },
    {
        id: 3003,
        userName: "Drita Berisha",
        deviceName: "Logitech Mouse",
        quantity: 5,
        reason: "Nevojiten mausë për nxënësit.",
        status: "Refuzuar"
    }
];

let savedRequests = JSON.parse(localStorage.getItem("requests")) || [];

manualRequests.forEach(request => {
    if (!savedRequests.some(item => item.id === request.id)) {
        savedRequests.push(request);
    }
});

localStorage.setItem("requests", JSON.stringify(savedRequests));

let savedDevices = JSON.parse(localStorage.getItem("devices")) || [];

manualDevices.forEach(device => {
    if (!savedDevices.some(item => item.id === device.id)) {
        savedDevices.push(device);
    }
});

localStorage.setItem("devices", JSON.stringify(savedDevices));

let savedUsers = JSON.parse(localStorage.getItem("users")) || [];

if (!savedUsers.some(user => user.email === manualUser.email)) {
    savedUsers.push(manualUser);
    localStorage.setItem("users", JSON.stringify(savedUsers));
}
const defaultCategories = [
    { id: 1, name: "Kompjuterë", description: "Kompjuterë dhe laptopë" },
    { id: 2, name: "Pajisje periferike", description: "Maus, tastiera dhe monitorë" },
    { id: 3, name: "Rrjet", description: "Pajisje të rrjetit" }
];

let categories = JSON.parse(localStorage.getItem("categories")) || defaultCategories;
let devices = JSON.parse(localStorage.getItem("devices")) || [];
let reports = JSON.parse(localStorage.getItem("reports")) || [];
let requests = JSON.parse(localStorage.getItem("requests")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {
    window.location.href = "login.html";
    throw new Error("Përdoruesi nuk është kyçur.");
}

const role = loggedInUser.role;

let editingDeviceId = null;
let statusChart = null;
let categoryChart = null;
let reportChart = null;
let requestChart = null;

const userNameElement = document.getElementById("userName");
const userRoleElement = document.getElementById("userRole");

if (userNameElement) {
    userNameElement.textContent =
        loggedInUser.firstName + " " + loggedInUser.lastName;
}

if (userRoleElement) {
    userRoleElement.textContent = role;
}

if (role !== "Admin") {
    document.querySelectorAll(".admin-only").forEach(element => {
        element.style.display = "none";
    });

    const menuCategories = document.getElementById("menuCategories");
    const menuUsers = document.getElementById("menuUsers");

    if (menuCategories) menuCategories.style.display = "none";
    if (menuUsers) menuUsers.style.display = "none";

    const categoryForm = document.getElementById("categoryForm");
    const userForm = document.getElementById("userForm");
    const deviceForm = document.getElementById("deviceForm");
    const showDeviceForm = document.getElementById("showDeviceForm");

    if (categoryForm) categoryForm.style.display = "none";
    if (userForm) userForm.style.display = "none";
    if (deviceForm) deviceForm.style.display = "none";
    if (showDeviceForm) showDeviceForm.style.display = "none";
}

if (role === "Drejtor") {
    const reportForm = document.getElementById("reportForm");
    const requestForm = document.getElementById("requestForm");

    if (reportForm) reportForm.style.display = "none";
    if (requestForm) requestForm.style.display = "none";
}

function saveData() {
    localStorage.setItem("categories", JSON.stringify(categories));
    localStorage.setItem("devices", JSON.stringify(devices));
    localStorage.setItem("reports", JSON.stringify(reports));
    localStorage.setItem("requests", JSON.stringify(requests));
    localStorage.setItem("users", JSON.stringify(users));
}

function createCell(value) {
    const td = document.createElement("td");
    td.textContent = value ?? "";
    return td;
}

function createButton(text, className, action, id) {
    const button = document.createElement("button");
    button.textContent = text;
    button.className = className;
    button.dataset.action = action;
    button.dataset.id = id;
    return button;
}

function getTableBody(id) {
    return document.getElementById(id);
}

function renderNavigation() {
    const links = document.querySelectorAll("aside a");

    links.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            const sectionId = link.getAttribute("href").slice(1);
            const section = document.getElementById(sectionId);

            if (!section) return;

            if (
                role !== "Admin" &&
                (sectionId === "categories" || sectionId === "users")
            ) {
                return;
            }

            document.querySelectorAll("main section").forEach(section => {
                section.classList.remove("active");
            });

            section.classList.add("active");

            links.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
        });
    });

    document.querySelector('aside a[href="#dashboard"]')?.click();
}

function openSection(id) {
    if (
        role !== "Admin" &&
        (id === "categories" || id === "users")
    ) {
        return;
    }

    document.querySelectorAll("main section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(id)?.classList.add("active");

    document.querySelectorAll("aside a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
    });
}

document.getElementById("dashboardInventoryBtn")?.addEventListener("click", () => {
    openSection("inventory");
});

function fillSelect(id, items, placeholder) {
    const select = document.getElementById(id);
    if (!select) return;

    const previous = select.value;

    select.replaceChildren(new Option(placeholder, ""));

    items.forEach(item => {
        select.add(new Option(item.name, item.name));
    });

    select.value = previous;
}

function updateDeviceSelects() {
    ["reportDevice", "requestDevice"].forEach(id => {
        const select = document.getElementById(id);
        if (!select) return;

        const previous = select.value;

        select.replaceChildren(new Option("Zgjedh pajisjen", ""));

        devices.forEach(device => {
            select.add(new Option(
                `${device.name} - ${device.serial}`,
                device.id
            ));
        });

        select.value = previous;
    });
}

function renderCategories() {
    const list = document.getElementById("categoryList");

    if (list) {
        list.replaceChildren();

        categories.forEach(category => {
            const li = document.createElement("li");
            const name = document.createElement("span");

            name.textContent = `${category.name} - ${category.description}`;
            li.appendChild(name);

            if (role === "Admin") {
                li.appendChild(
                    createButton("Fshij", "delete-btn", "delete-category", category.id)
                );
            }

            list.appendChild(li);
        });
    }

    fillSelect("deviceCategory", categories, "Zgjedh kategorinë");
    fillSelect("filterCategory", categories, "Të gjitha kategoritë");
}

function getStatusLabel(status) {
    const labels = {
        "Ne perdorim": "Në përdorim",
        "Jashte perdorimit": "Jashtë përdorimit",
        "E demtuar": "E dëmtuar",
        "Ne pritje": "Në pritje",
        "Zgjidhur": "Zgjidhur",
        "Aprovuar": "Aprovuar",
        "Refuzuar": "Refuzuar"
    };

    return labels[status] || status || "";
}

function renderDevices() {
    const table = getTableBody("deviceTable");
    if (!table) return;

    table.replaceChildren();

    const search = document.getElementById("searchInput")?.value.toLowerCase() || "";
    const category = document.getElementById("filterCategory")?.value || "";
    const status = document.getElementById("filterStatus")?.value || "";

    const filteredDevices = devices.filter(device =>
        (device.name.toLowerCase().includes(search) ||
        device.serial.toLowerCase().includes(search)) &&
        (!category || device.category === category) &&
        (!status || device.status === status)
    );

    filteredDevices.forEach(device => {
        const row = document.createElement("tr");

        [
            device.name,
            device.category,
            device.serial,
            getStatusLabel(device.status)
        ].forEach(value => row.appendChild(createCell(value)));

        if (role === "Admin") {
            const actions = document.createElement("td");
            actions.className = "action-buttons";

            actions.append(
                createButton("Ndrysho", "edit-btn", "edit-device", device.id),
                createButton("Fshij", "delete-btn", "delete-device", device.id)
            );

            row.appendChild(actions);
        }

        table.appendChild(row);
    });

    const inventoryCount = document.getElementById("inventoryCount");

    if (inventoryCount) {
        inventoryCount.textContent = `${filteredDevices.length} pajisje`;
    }

    updateStatistics();
    updateDeviceSelects();
    updateCharts();
    renderRecentDevices();
}

function renderRecentDevices() {
    const table = getTableBody("recentDevicesTable");
    if (!table) return;

    table.replaceChildren();

    const recentDevices = [...devices].slice(-5).reverse();

    recentDevices.forEach(device => {
        const row = document.createElement("tr");

        [
            device.name,
            device.category,
            device.serial,
            getStatusLabel(device.status)
        ].forEach(value => row.appendChild(createCell(value)));

        table.appendChild(row);
    });

    if (recentDevices.length === 0) {
        const row = document.createElement("tr");
        const cell = createCell("Nuk ka ende pajisje të regjistruara.");
        cell.colSpan = 4;
        row.appendChild(cell);
        table.appendChild(row);
    }
}

function updateStatistics() {
    const stats = {
        totalDevices: devices.length,
        activeDevices: devices.filter(d => d.status === "Ne perdorim").length,
        damagedDevices: devices.filter(d => d.status === "E demtuar").length,
        inactiveDevices: devices.filter(d => d.status === "Jashte perdorimit").length
    };

    Object.entries(stats).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });
}

function renderReports() {
    const table = getTableBody("reportTable");
    if (!table) return;

    table.replaceChildren();

    reports.forEach(report => {
        const row = document.createElement("tr");

        [
            report.deviceName,
            report.userName || "Nuk është regjistruar",
            report.description,
            report.date || "Nuk është regjistruar",
            getStatusLabel(report.status)
        ].forEach(value => row.appendChild(createCell(value)));

        if (role === "Admin") {
            const actions = document.createElement("td");

            if (report.status !== "Zgjidhur") {
                actions.appendChild(
                    createButton("Zgjidhur", "edit-btn", "resolve-report", report.id)
                );
            }

            row.appendChild(actions);
        }

        table.appendChild(row);
    });
}

function renderRequests() {
    const table = getTableBody("requestTable");
    if (!table) return;

    table.replaceChildren();

    requests.forEach(request => {
        const row = document.createElement("tr");

        [
            request.userName || "Nuk është regjistruar",
            request.deviceName,
            request.quantity,
            request.reason,
            getStatusLabel(request.status)
        ].forEach(value => row.appendChild(createCell(value)));

        if (role === "Admin") {
            const actions = document.createElement("td");
            actions.className = "action-buttons";

            if (request.status === "Ne pritje") {
                actions.append(
                    createButton("Aprovo", "edit-btn", "approve-request", request.id),
                    createButton("Refuzo", "delete-btn", "reject-request", request.id)
                );
            }

            row.appendChild(actions);
        }

        table.appendChild(row);
    });
}

function renderUsers() {
    const table = getTableBody("userTable");
    if (!table) return;

    table.replaceChildren();

    users.forEach(user => {
        const row = document.createElement("tr");

        [
            user.firstName,
            user.lastName,
            user.email,
            user.role
        ].forEach(value => row.appendChild(createCell(value)));

        if (role === "Admin") {
            const actions = document.createElement("td");

            actions.appendChild(
                createButton("Fshij", "delete-btn", "delete-user", user.id)
            );

            row.appendChild(actions);
        }

        table.appendChild(row);
    });
}

function createChart(canvasId, type, labels, values, colors) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === "undefined") return null;

    return new Chart(canvas, {
        type,
        data: {
            labels,
            datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 0,
                borderRadius: type === "bar" ? 6 : 0,
                hoverOffset: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: type !== "bar",
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        padding: 18,
                        font: {
                            size: 11
                        }
                    }
                }
            },
            scales: type === "bar" ? {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    },
                    grid: {
                        color: "#edf0f4"
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            } : {}
        }
    });
}

function updateChart(chart, labels, values) {
    if (!chart) return;

    chart.data.labels = labels;
    chart.data.datasets[0].data = values;
    chart.update();
}

function initializeCharts() {
    statusChart = createChart(
        "statusChart",
        "doughnut",
        ["Në përdorim", "Jashtë përdorimit", "Të dëmtuara"],
        [0, 0, 0],
        ["#15966a", "#d99124", "#d94343"]
    );

    categoryChart = createChart(
        "categoryChart",
        "bar",
        [],
        [],
        ["#2463a6"]
    );

    reportChart = createChart(
        "reportChart",
        "doughnut",
        ["Në pritje", "Zgjidhur"],
        [0, 0],
        ["#d99124", "#15966a"]
    );

    requestChart = createChart(
        "requestChart",
        "doughnut",
        ["Në pritje", "Aprovuar", "Refuzuar"],
        [0, 0, 0],
        ["#d99124", "#15966a", "#d94343"]
    );

    updateCharts();
}

function updateCharts() {
    updateChart(
        statusChart,
        ["Në përdorim", "Jashtë përdorimit", "Të dëmtuara"],
        [
            devices.filter(d => d.status === "Ne perdorim").length,
            devices.filter(d => d.status === "Jashte perdorimit").length,
            devices.filter(d => d.status === "E demtuar").length
        ]
    );

    updateChart(
        categoryChart,
        categories.map(category => category.name),
        categories.map(category =>
            devices.filter(device => device.category === category.name).length
        )
    );

    updateChart(
        reportChart,
        ["Në pritje", "Zgjidhur"],
        [
            reports.filter(report => report.status !== "Zgjidhur").length,
            reports.filter(report => report.status === "Zgjidhur").length
        ]
    );

    updateChart(
        requestChart,
        ["Në pritje", "Aprovuar", "Refuzuar"],
        [
            requests.filter(request => request.status === "Ne pritje").length,
            requests.filter(request => request.status === "Aprovuar").length,
            requests.filter(request => request.status === "Refuzuar").length
        ]
    );
}

document.getElementById("deviceForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (role !== "Admin") return;

    const name = document.getElementById("deviceName").value.trim();
    const category = document.getElementById("deviceCategory").value;
    const serial = document.getElementById("serialNumber").value.trim();
    const status = document.getElementById("deviceStatus").value;

    if (!name || !category || !serial || !status) {
        alert("Plotësoni të gjitha fushat.");
        return;
    }

    if (devices.some(d =>
        d.serial.toLowerCase() === serial.toLowerCase() &&
        d.id !== editingDeviceId
    )) {
        alert("Kjo pajisje ekziston tashmë.");
        return;
    }

    if (editingDeviceId !== null) {
        const device = devices.find(d => d.id === editingDeviceId);

        if (device) {
            Object.assign(device, { name, category, serial, status });
        }

        editingDeviceId = null;
    } else {
        devices.push({
            id: Date.now(),
            name,
            category,
            serial,
            status
        });
    }

    saveData();
    renderDevices();
    event.target.reset();
    event.target.style.display = "none";
});

document.getElementById("showDeviceForm")?.addEventListener("click", () => {
    if (role !== "Admin") return;

    editingDeviceId = null;

    const form = document.getElementById("deviceForm");
    form.reset();
    form.hidden = false;
    form.style.display = "flex";
});

document.getElementById("cancelDeviceForm")?.addEventListener("click", () => {
    editingDeviceId = null;

    const form = document.getElementById("deviceForm");
    form.reset();
    form.hidden = true;
    form.style.display = "none";
});

document.getElementById("categoryForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (role !== "Admin") return;

    const name = document.getElementById("categoryName").value.trim();
    const description = document.getElementById("categoryDescription").value.trim();

    if (!name || !description) {
        alert("Plotësoni të gjitha fushat.");
        return;
    }

    if (categories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
        alert("Kjo kategori ekziston tashmë.");
        return;
    }

    categories.push({
        id: Date.now(),
        name,
        description
    });

    saveData();
    renderCategories();
    renderDevices();
    event.target.reset();
});

document.getElementById("reportForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (role === "Drejtor") return;

    const device = devices.find(d =>
        d.id === Number(document.getElementById("reportDevice").value)
    );

    const description = document.getElementById("damageDescription").value.trim();

    if (!device || !description) {
        alert("Plotësoni të gjitha fushat.");
        return;
    }

    reports.push({
        id: Date.now(),
        deviceId: device.id,
        deviceName: device.name,
        userName: loggedInUser.firstName + " " + loggedInUser.lastName,
        description,
        date: new Date().toLocaleDateString("sq-AL"),
        status: "Ne pritje"
    });

    device.status = "E demtuar";

    saveData();
    renderReports();
    renderDevices();
    updateCharts();
    event.target.reset();

    alert("Raportimi u regjistrua me sukses.");
});

document.getElementById("requestForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (role === "Drejtor") return;

    const device = devices.find(d =>
        d.id === Number(document.getElementById("requestDevice").value)
    );

    const quantity = Number(document.getElementById("requestQuantity").value);
    const reason = document.getElementById("requestReason").value.trim();

    if (!device || !Number.isInteger(quantity) || quantity < 1 || !reason) {
        alert("Kontrolloni të dhënat e kërkesës.");
        return;
    }

    requests.push({
        id: Date.now(),
        userName: loggedInUser.firstName + " " + loggedInUser.lastName,
        deviceName: device.name,
        quantity,
        reason,
        status: "Ne pritje"
    });

    saveData();
    renderRequests();
    updateCharts();
    event.target.reset();

    alert("Kërkesa u dërgua me sukses.");
});

document.getElementById("userForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (role !== "Admin") return;

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const password = document.getElementById("userPassword").value;
    const userRole = document.getElementById("userRoleSelect").value;

    if (!firstName || !lastName || !email || !password || !userRole) {
        alert("Plotësoni të gjitha fushat.");
        return;
    }

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert("Ky email ekziston tashmë.");
        return;
    }

    users.push({
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        role: userRole
    });

    saveData();
    renderUsers();
    event.target.reset();

    alert("Përdoruesi u shtua me sukses.");
});

document.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button || role !== "Admin") return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "delete-device") {
        const device = devices.find(d => d.id === id);
        if (!device) return;

        if (
            reports.some(r => r.deviceId === id || r.deviceName === device.name) ||
            requests.some(r => r.deviceName === device.name)
        ) {
            alert("Kjo pajisje nuk mund të fshihet sepse ka raportime ose kërkesa të lidhura me të.");
            return;
        }

        if (!confirm("A jeni të sigurt që dëshironi ta fshini këtë pajisje?")) return;

        devices = devices.filter(d => d.id !== id);

        saveData();
        renderDevices();
    }

    if (action === "edit-device") {
        const device = devices.find(d => d.id === id);
        if (!device) return;

        editingDeviceId = id;

        document.getElementById("deviceName").value = device.name;
        document.getElementById("deviceCategory").value = device.category;
        document.getElementById("serialNumber").value = device.serial;
        document.getElementById("deviceStatus").value = device.status;

        const form = document.getElementById("deviceForm");
        form.hidden = false;
        form.style.display = "flex";

        openSection("inventory");
    }

    if (action === "delete-category") {
        const category = categories.find(c => c.id === id);
        if (!category) return;

        if (devices.some(d => d.category === category.name)) {
            alert("Kjo kategori ka pajisje të regjistruara.");
            return;
        }

        categories = categories.filter(c => c.id !== id);

        saveData();
        renderCategories();
        renderDevices();
    }

    if (action === "resolve-report") {
        const report = reports.find(r => r.id === id);
        if (!report) return;

        report.status = "Zgjidhur";

        saveData();
        renderReports();
        updateCharts();
    }

    if (action === "approve-request" || action === "reject-request") {
        const request = requests.find(r => r.id === id);
        if (!request) return;

        request.status =
            action === "approve-request" ? "Aprovuar" : "Refuzuar";

        saveData();
        renderRequests();
        updateCharts();
    }

    if (action === "delete-user") {
        if (id === loggedInUser.id) {
            alert("Nuk mund ta fshini llogarinë me të cilën jeni kyçur.");
            return;
        }

        if (!users.some(u => u.id === id)) return;

        if (!confirm("A jeni të sigurt që dëshironi ta fshini këtë përdorues?")) return;

        users = users.filter(u => u.id !== id);

        saveData();
        renderUsers();
    }
});

document.getElementById("searchInput")?.addEventListener("input", renderDevices);
document.getElementById("filterCategory")?.addEventListener("change", renderDevices);
document.getElementById("filterStatus")?.addEventListener("change", renderDevices);

document.getElementById("logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
});

function initializeApp() {
    renderNavigation();
    renderCategories();
    renderDevices();
    renderReports();
    renderRequests();

    if (role === "Admin") {
        renderUsers();
    }

    initializeCharts();
    updateStatistics();
    renderRecentDevices();
}

initializeApp();
