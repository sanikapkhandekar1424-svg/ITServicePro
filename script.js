/* ==========================================
   ITServicePro - IT Services Management Portal
   Frontend application using HTML, CSS and JS
   Data storage: Browser LocalStorage
========================================== */

const STORAGE_KEY = "itServiceProData";
const THEME_KEY = "itServiceProTheme";

const defaultData = {
  services: [
    {
      id: 1,
      name: "Desktop Support",
      category: "Technical Support",
      description: "Troubleshooting, operating system support and desktop maintenance.",
      price: "₹500 / hour",
      sla: "4 Hours"
    },
    {
      id: 2,
      name: "Network Management",
      category: "Network",
      description: "Network monitoring, configuration and connectivity troubleshooting.",
      price: "₹1,200 / hour",
      sla: "2 Hours"
    },
    {
      id: 3,
      name: "Cloud Services",
      category: "Cloud",
      description: "Cloud setup, migration, storage and infrastructure support.",
      price: "₹2,000 / service",
      sla: "6 Hours"
    },
    {
      id: 4,
      name: "Cybersecurity",
      category: "Security",
      description: "Security assessment, endpoint protection and incident support.",
      price: "₹2,500 / service",
      sla: "1 Hour"
    },
    {
      id: 5,
      name: "Mobile Device Management",
      category: "Device Management",
      description: "Mobile device setup, configuration and policy management.",
      price: "₹800 / device",
      sla: "8 Hours"
    },
    {
      id: 6,
      name: "Data Backup & Recovery",
      category: "Data Services",
      description: "Backup planning, recovery assistance and data restoration.",
      price: "₹1,500 / service",
      sla: "4 Hours"
    }
  ],

  tickets: [
    {
      id: 1001,
      title: "Email server not working",
      description: "Users are unable to send or receive emails.",
      client: "Tech Solutions",
      priority: "Critical",
      status: "Open",
      assigned: "Rahul Sharma",
      created: new Date().toISOString()
    },
    {
      id: 1002,
      title: "Software installation",
      description: "Install approved design software on two systems.",
      client: "Global Systems",
      priority: "Medium",
      status: "In Progress",
      assigned: "Priya Patel",
      created: new Date().toISOString()
    },
    {
      id: 1003,
      title: "Network connectivity issue",
      description: "Intermittent connectivity in the accounts department.",
      client: "Bright Enterprises",
      priority: "High",
      status: "Open",
      assigned: "Amit Verma",
      created: new Date().toISOString()
    },
    {
      id: 1004,
      title: "Data recovery assistance",
      description: "Recover files from a damaged workstation.",
      client: "Tech Solutions",
      priority: "High",
      status: "Resolved",
      assigned: "Neha Singh",
      created: new Date().toISOString()
    },
    {
      id: 1005,
      title: "Laptop maintenance",
      description: "Routine maintenance and system health check.",
      client: "Digital World",
      priority: "Low",
      status: "In Progress",
      assigned: "Rahul Sharma",
      created: new Date().toISOString()
    }
  ],

  requests: [
    {
      id: 2001,
      title: "New employee email account",
      client: "Tech Solutions",
      date: "2026-12-18",
      status: "Pending"
    },
    {
      id: 2002,
      title: "VPN access request",
      client: "Global Systems",
      date: "2026-12-17",
      status: "Approved"
    },
    {
      id: 2003,
      title: "Additional cloud storage",
      client: "Bright Enterprises",
      date: "2026-12-16",
      status: "Pending"
    }
  ],

  assets: [
    {
      id: 3001,
      name: "Dell Latitude 5440",
      category: "Laptop",
      assigned: "Rahul Sharma",
      status: "Assigned"
    },
    {
      id: 3002,
      name: "HP LaserJet Pro",
      category: "Printer",
      assigned: "Tech Solutions",
      status: "Available"
    },
    {
      id: 3003,
      name: "Cisco Router 2900",
      category: "Networking",
      assigned: "Global Systems",
      status: "In Use"
    },
    {
      id: 3004,
      name: "Samsung Monitor 24-inch",
      category: "Monitor",
      assigned: "Priya Patel",
      status: "Assigned"
    }
  ],

  clients: [
    {
      id: 4001,
      company: "Tech Solutions",
      contact: "Aarav Mehta",
      email: "aarav@techsolutions.example",
      phone: "+91 98765 43210"
    },
    {
      id: 4002,
      company: "Global Systems",
      contact: "Isha Shah",
      email: "isha@globalsystems.example",
      phone: "+91 98765 12340"
    },
    {
      id: 4003,
      company: "Bright Enterprises",
      contact: "Rohan Kulkarni",
      email: "rohan@bright.example",
      phone: "+91 98220 45678"
    },
    {
      id: 4004,
      company: "Digital World",
      contact: "Ananya Rao",
      email: "ananya@digitalworld.example",
      phone: "+91 97654 32109"
    }
  ],

  articles: [
    {
      id: 5001,
      title: "How to reset your password",
      category: "Account Help",
      summary: "Follow these steps to reset your account password safely.",
      content: "Open the sign-in page and select Forgot Password. Enter your registered email address and follow the reset link. Choose a strong password that you have not used before."
    },
    {
      id: 5002,
      title: "Troubleshooting Wi-Fi connectivity",
      category: "Networking",
      summary: "Simple checks to resolve common wireless connection problems.",
      content: "Check that Wi-Fi is enabled, restart the router if permitted, and reconnect to the correct network. If the issue continues, record the device name and error message and create a support ticket."
    },
    {
      id: 5003,
      title: "Requesting software access",
      category: "Service Requests",
      summary: "Learn how to request installation or access to approved software.",
      content: "Submit a service request with the software name, business purpose and device details. The support team will verify approval and contact you with the next steps."
    },
    {
      id: 5004,
      title: "Protecting company data",
      category: "Security",
      summary: "Best practices for keeping business information secure.",
      content: "Use multi-factor authentication, lock your device when away, avoid unknown attachments and store company files only in approved locations. Report suspicious activity immediately."
    }
  ]
};


/* ==========================================
   DATA STORAGE
========================================== */

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && typeof saved === "object") {
      const merged = clone(defaultData);

      Object.keys(merged).forEach(key => {
        if (Array.isArray(saved[key])) {
          merged[key] = saved[key];
        }
      });

      return merged;
    }
  } catch (error) {
    console.warn("Saved data could not be loaded. Defaults will be used.", error);
  }

  return clone(defaultData);
}

let data = loadData();
let ticketChart = null;
let toastTimer = null;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function statusClass(value) {
  return String(value).replace(/\s+/g, "-");
}

function statusBadge(value) {
  return `<span class="status ${statusClass(value)}">${escapeHTML(value)}</span>`;
}

function nextId(items) {
  return items.length
    ? Math.max(...items.map(item => Number(item.id) || 0)) + 1
    : Date.now();
}

function askRequired(label, current = "") {
  const value = prompt(label, current);

  if (value === null) {
    return null;
  }

  if (!value.trim()) {
    alert("This field is required.");
    return undefined;
  }

  return value.trim();
}


/* ==========================================
   DASHBOARD
========================================== */

function updateDashboard() {
  const total = data.tickets.length;

  const resolved = data.tickets.filter(ticket =>
    ["Resolved", "Closed"].includes(ticket.status)
  ).length;

  const open = data.tickets.filter(ticket =>
    ["Open", "In Progress", "On Hold"].includes(ticket.status)
  ).length;

  document.getElementById("totalTickets").textContent = total;
  document.getElementById("openTickets").textContent = open;
  document.getElementById("resolvedTickets").textContent = resolved;
  document.getElementById("totalClients").textContent = data.clients.length;

  document.getElementById("resolutionRate").textContent =
    (total ? Math.round(resolved / total * 100) : 0) + "%";

  const within = Math.max(0, resolved + Math.floor(open * 0.75));
  const percent = total ? Math.round(within / total * 100) : 100;

  document.getElementById("slaPercent").textContent = percent + "%";
  document.getElementById("slaProgress").style.width = percent + "%";
  document.getElementById("slaWithin").textContent = within + " tickets";
  document.getElementById("slaReview").textContent =
    Math.max(0, total - within) + " tickets";

  renderRecentActivity();
}

function renderRecentActivity() {
  const rows = [...data.tickets]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  document.getElementById("recentActivity").innerHTML = rows.length
    ? rows.map(ticket => `
      <tr>
        <td class="ticket-id">#${escapeHTML(ticket.id)}</td>
        <td>${escapeHTML(ticket.client)}</td>
        <td>
          <span class="priority ${escapeHTML(ticket.priority)}">
            ${escapeHTML(ticket.priority)}
          </span>
        </td>
        <td>${statusBadge(ticket.status)}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="4">No tickets available.</td></tr>`;
}


/* ==========================================
   SERVICE CATALOG
========================================== */

function renderServices() {
  const icons = ["⌘", "⌁", "☁", "◇", "▣", "◈"];

  document.getElementById("serviceList").innerHTML =
    data.services.map((service, index) => `
      <article class="service-card">
        <div class="service-symbol">${icons[index % icons.length]}</div>
        <h3>${escapeHTML(service.name)}</h3>
        <p>${escapeHTML(service.description)}</p>

        <div class="service-meta">
          <span>Starting price</span>
          <strong>${escapeHTML(service.price)}</strong>
        </div>

        <div class="service-meta">
          <span>Response SLA</span>
          <strong>${escapeHTML(service.sla)}</strong>
        </div>
      </article>
    `).join("");
}


/* ==========================================
   TICKET MANAGEMENT
========================================== */

function renderTickets() {
  const search = (
    document.getElementById("ticketSearch")?.value || ""
  ).toLowerCase();

  const status = document.getElementById("ticketStatusFilter")?.value || "";
  const priority = document.getElementById("ticketPriorityFilter")?.value || "";

  const filtered = data.tickets.filter(ticket => {
    const text = [
      ticket.id,
      ticket.title,
      ticket.description,
      ticket.client,
      ticket.assigned
    ].join(" ").toLowerCase();

    return text.includes(search)
      && (!status || ticket.status === status)
      && (!priority || ticket.priority === priority);
  });

  document.getElementById("ticketTable").innerHTML = filtered.length
    ? filtered.map(ticket => `
      <tr>
        <td class="ticket-id">#${escapeHTML(ticket.id)}</td>
        <td><strong>${escapeHTML(ticket.title)}</strong></td>
        <td>${escapeHTML(ticket.client)}</td>

        <td>
          <span class="priority ${escapeHTML(ticket.priority)}">
            ${escapeHTML(ticket.priority)}
          </span>
        </td>

        <td>${statusBadge(ticket.status)}</td>
        <td>${escapeHTML(ticket.assigned || "Unassigned")}</td>

        <td>
          <div class="action-group">
            <button class="small-btn" onclick="changeTicketStatus(${Number(ticket.id)})">Update</button>
            <button class="small-btn" onclick="editTicket(${Number(ticket.id)})">Edit</button>
            <button class="small-btn danger" onclick="deleteTicket(${Number(ticket.id)})">Delete</button>
          </div>
        </td>
      </tr>
    `).join("")
    : `<tr><td colspan="7">No matching tickets found.</td></tr>`;
}

function openTicketPrompt() {
  const title = askRequired("Enter ticket title:");

  if (title === null || title === undefined) return;

  const description = prompt("Enter ticket description:") || "";

  const client = askRequired("Enter client/company name:");

  if (client === null || client === undefined) return;

  const priority = prompt(
    "Priority: Critical, High, Medium, Low or Informational",
    "Medium"
  );

  if (priority === null) return;

  const valid = ["Critical", "High", "Medium", "Low", "Informational"];

  const chosen = valid.find(item =>
    item.toLowerCase() === priority.trim().toLowerCase()
  );

  if (!chosen) {
    alert("Please enter a valid priority.");
    return;
  }

  const assigned = prompt(
    "Assign technician (or leave blank):",
    "Unassigned"
  );

  if (assigned === null) return;

  data.tickets.push({
    id: nextId(data.tickets),
    title,
    description,
    client,
    priority: chosen,
    status: "Open",
    assigned: assigned.trim() || "Unassigned",
    created: new Date().toISOString()
  });

  saveData();
  renderTickets();
  updateDashboard();
  updateChart();

  showToast("Ticket created successfully.");
}

function editTicket(id) {
  const ticket = data.tickets.find(item => item.id === id);

  if (!ticket) return;

  const title = askRequired("Update ticket title:", ticket.title);

  if (title === null || title === undefined) return;

  const client = askRequired("Update client/company:", ticket.client);

  if (client === null || client === undefined) return;

  const description = prompt(
    "Update description:",
    ticket.description || ""
  );

  if (description === null) return;

  const priority = prompt(
    "Priority: Critical, High, Medium, Low or Informational",
    ticket.priority
  );

  if (priority === null) return;

  const valid = ["Critical", "High", "Medium", "Low", "Informational"];

  const chosen = valid.find(item =>
    item.toLowerCase() === priority.trim().toLowerCase()
  );

  if (!chosen) {
    alert("Invalid priority.");
    return;
  }

  const assigned = prompt(
    "Assigned technician:",
    ticket.assigned || "Unassigned"
  );

  if (assigned === null) return;

  ticket.title = title;
  ticket.client = client;
  ticket.description = description;
  ticket.priority = chosen;
  ticket.assigned = assigned.trim() || "Unassigned";

  saveData();
  renderTickets();
  updateDashboard();
  updateChart();

  showToast("Ticket updated successfully.");
}

function changeTicketStatus(id) {
  const ticket = data.tickets.find(item => item.id === id);

  if (!ticket) return;

  const statuses = [
    "Open",
    "In Progress",
    "On Hold",
    "Resolved",
    "Closed"
  ];

  const current = statuses.indexOf(ticket.status);

  ticket.status = statuses[(current + 1) % statuses.length];

  saveData();
  renderTickets();
  updateDashboard();
  updateChart();

  showToast(`Ticket #${id} status: ${ticket.status}`);
}

function deleteTicket(id) {
  const ticket = data.tickets.find(item => item.id === id);

  if (!ticket) return;

  if (!confirm(`Delete ticket #${id} - ${ticket.title}?`)) {
    return;
  }

  data.tickets = data.tickets.filter(item => item.id !== id);

  saveData();
  renderTickets();
  updateDashboard();
  updateChart();

  showToast("Ticket deleted.");
}


/* ==========================================
   SERVICE REQUEST MANAGEMENT
========================================== */

function renderRequests() {
  const tbody = document.getElementById("requestTable");

  tbody.innerHTML = data.requests.length
    ? data.requests.map(request => `
      <tr>
        <td class="ticket-id">#${escapeHTML(request.id)}</td>
        <td>${escapeHTML(request.title)}</td>
        <td>${escapeHTML(request.client)}</td>
        <td>${escapeHTML(request.date)}</td>
        <td>${statusBadge(request.status)}</td>

        <td>
          <div class="action-group">
            <button class="small-btn green" onclick="setRequestStatus(${Number(request.id)}, 'Approved')">Approve</button>
            <button class="small-btn" onclick="setRequestStatus(${Number(request.id)}, 'Rejected')">Reject</button>
            <button class="small-btn" onclick="editRequest(${Number(request.id)})">Edit</button>
            <button class="small-btn danger" onclick="deleteRequest(${Number(request.id)})">Delete</button>
          </div>
        </td>
      </tr>
    `).join("")
    : `<tr><td colspan="6">No service requests found.</td></tr>`;
}

function addRequest() {
  const title = askRequired("Enter request title:");

  if (title === null || title === undefined) return;

  const client = askRequired("Enter client/company:");

  if (client === null || client === undefined) return;

  data.requests.push({
    id: nextId(data.requests),
    title,
    client,
    date: new Date().toISOString().slice(0, 10),
    status: "Pending"
  });

  saveData();
  renderRequests();

  showToast("Service request added.");
}

function editRequest(id) {
  const request = data.requests.find(item => item.id === id);

  if (!request) return;

  const title = askRequired("Update request title:", request.title);

  if (title === null || title === undefined) return;

  const client = askRequired("Update client/company:", request.client);

  if (client === null || client === undefined) return;

  request.title = title;
  request.client = client;

  saveData();
  renderRequests();

  showToast("Request updated.");
}

function setRequestStatus(id, status) {
  const request = data.requests.find(item => item.id === id);

  if (!request) return;

  request.status = status;

  saveData();
  renderRequests();

  showToast(`Request ${status.toLowerCase()}.`);
}

function deleteRequest(id) {
  if (!confirm("Delete this service request?")) return;

  data.requests = data.requests.filter(item => item.id !== id);

  saveData();
  renderRequests();

  showToast("Request deleted.");
}


/* ==========================================
   ASSET MANAGEMENT
========================================== */

function renderAssets() {
  document.getElementById("assetTable").innerHTML =
    data.assets.length
      ? data.assets.map(asset => `
        <tr>
          <td class="ticket-id">#${escapeHTML(asset.id)}</td>
          <td>${escapeHTML(asset.name)}</td>
          <td>${escapeHTML(asset.category)}</td>
          <td>${escapeHTML(asset.assigned)}</td>
          <td>${statusBadge(asset.status)}</td>

          <td>
            <div class="action-group">
              <button class="small-btn" onclick="editAsset(${Number(asset.id)})">Edit</button>
              <button class="small-btn danger" onclick="deleteAsset(${Number(asset.id)})">Delete</button>
            </div>
          </td>
        </tr>
      `).join("")
      : `<tr><td colspan="6">No assets found.</td></tr>`;
}

function addAsset() {
  const name = askRequired("Enter asset name:");

  if (name === null || name === undefined) return;

  const category = askRequired("Enter asset category:");

  if (category === null || category === undefined) return;

  const assigned = prompt(
    "Assigned to (person/company):",
    "Available"
  );

  if (assigned === null) return;

  const status = prompt(
    "Asset status: Assigned, Available or In Use",
    "Available"
  );

  if (status === null) return;

  data.assets.push({
    id: nextId(data.assets),
    name,
    category,
    assigned: assigned.trim() || "Available",
    status: status.trim() || "Available"
  });

  saveData();
  renderAssets();

  showToast("Asset added.");
}

function editAsset(id) {
  const asset = data.assets.find(item => item.id === id);

  if (!asset) return;

  const name = askRequired("Asset name:", asset.name);

  if (name === null || name === undefined) return;

  const category = askRequired("Category:", asset.category);

  if (category === null || category === undefined) return;

  const assigned = prompt("Assigned to:", asset.assigned);

  if (assigned === null) return;

  const status = prompt("Status:", asset.status);

  if (status === null) return;

  asset.name = name;
  asset.category = category;
  asset.assigned = assigned.trim();
  asset.status = status.trim();

  saveData();
  renderAssets();

  showToast("Asset updated.");
}

function deleteAsset(id) {
  if (!confirm("Delete this asset?")) return;

  data.assets = data.assets.filter(item => item.id !== id);

  saveData();
  renderAssets();

  showToast("Asset deleted.");
}


/* ==========================================
   CLIENT MANAGEMENT
========================================== */

function renderClients() {
  document.getElementById("clientTable").innerHTML =
    data.clients.length
      ? data.clients.map(client => `
        <tr>
          <td class="ticket-id">#${escapeHTML(client.id)}</td>
          <td><strong>${escapeHTML(client.company)}</strong></td>
          <td>${escapeHTML(client.contact)}</td>
          <td>${escapeHTML(client.email)}</td>
          <td>${escapeHTML(client.phone)}</td>

          <td>
            <div class="action-group">
              <button class="small-btn" onclick="editClient(${Number(client.id)})">Edit</button>
              <button class="small-btn danger" onclick="deleteClient(${Number(client.id)})">Delete</button>
            </div>
          </td>
        </tr>
      `).join("")
      : `<tr><td colspan="6">No clients found.</td></tr>`;
}

function addClient() {
  const company = askRequired("Company name:");

  if (company === null || company === undefined) return;

  const contact = askRequired("Contact person:");

  if (contact === null || contact === undefined) return;

  const email = askRequired("Email address:");

  if (email === null || email === undefined) return;

  const phone = askRequired("Phone number:");

  if (phone === null || phone === undefined) return;

  data.clients.push({
    id: nextId(data.clients),
    company,
    contact,
    email,
    phone
  });

  saveData();
  renderClients();
  updateDashboard();

  showToast("Client added.");
}

function editClient(id) {
  const client = data.clients.find(item => item.id === id);

  if (!client) return;

  const company = askRequired("Company name:", client.company);

  if (company === null || company === undefined) return;

  const contact = askRequired("Contact person:", client.contact);

  if (contact === null || contact === undefined) return;

  const email = askRequired("Email:", client.email);

  if (email === null || email === undefined) return;

  const phone = askRequired("Phone:", client.phone);

  if (phone === null || phone === undefined) return;

  Object.assign(client, {
    company,
    contact,
    email,
    phone
  });

  saveData();
  renderClients();
  updateDashboard();

  showToast("Client updated.");
}

function deleteClient(id) {
  if (!confirm("Delete this client?")) return;

  data.clients = data.clients.filter(item => item.id !== id);

  saveData();
  renderClients();
  updateDashboard();

  showToast("Client deleted.");
}


/* ==========================================
   KNOWLEDGE BASE
========================================== */

function renderArticles() {
  const search = (
    document.getElementById("articleSearch")?.value || ""
  ).toLowerCase();

  const filtered = data.articles.filter(article =>
    [
      article.title,
      article.category,
      article.summary,
      article.content
    ].join(" ").toLowerCase().includes(search)
  );

  document.getElementById("articleList").innerHTML =
    filtered.length
      ? filtered.map(article => `
        <article class="article-card">
          <div class="article-category">${escapeHTML(article.category)}</div>
          <h3>${escapeHTML(article.title)}</h3>
          <p>${escapeHTML(article.summary)}</p>

          <div class="action-group">
            <button class="small-btn" onclick="viewArticle(${Number(article.id)})">Read article</button>
            <button class="small-btn" onclick="editArticle(${Number(article.id)})">Edit</button>
            <button class="small-btn danger" onclick="deleteArticle(${Number(article.id)})">Delete</button>
          </div>
        </article>
      `).join("")
      : `<p class="muted">No matching articles found.</p>`;
}

function addArticle() {
  const title = askRequired("Article title:");

  if (title === null || title === undefined) return;

  const category = askRequired("Article category:");

  if (category === null || category === undefined) return;

  const summary = askRequired("Short summary:");

  if (summary === null || summary === undefined) return;

  const content = askRequired("Article content:");

  if (content === null || content === undefined) return;

  data.articles.push({
    id: nextId(data.articles),
    title,
    category,
    summary,
    content
  });

  saveData();
  renderArticles();

  showToast("Article added.");
}

function editArticle(id) {
  const article = data.articles.find(item => item.id === id);

  if (!article) return;

  const title = askRequired("Article title:", article.title);

  if (title === null || title === undefined) return;

  const category = askRequired("Category:", article.category);

  if (category === null || category === undefined) return;

  const summary = askRequired("Summary:", article.summary);

  if (summary === null || summary === undefined) return;

  const content = askRequired("Article content:", article.content);

  if (content === null || content === undefined) return;

  Object.assign(article, {
    title,
    category,
    summary,
    content
  });

  saveData();
  renderArticles();

  showToast("Article updated.");
}

function viewArticle(id) {
  const article = data.articles.find(item => item.id === id);

  if (article) {
    alert(`${article.title}\n\n${article.content}`);
  }
}

function deleteArticle(id) {
  if (!confirm("Delete this knowledge article?")) return;

  data.articles = data.articles.filter(item => item.id !== id);

  saveData();
  renderArticles();

  showToast("Article deleted.");
}


/* ==========================================
   REPORTS AND CHART
========================================== */

function updateChart() {
  const canvas = document.getElementById("ticketChart");

  if (!canvas || typeof Chart === "undefined") return;

  const labels = [
    "Open",
    "In Progress",
    "On Hold",
    "Resolved",
    "Closed"
  ];

  const counts = labels.map(status =>
    data.tickets.filter(ticket => ticket.status === status).length
  );

  if (ticketChart) {
    ticketChart.destroy();
  }

  ticketChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels,

      datasets: [{
        label: "Number of tickets",
        data: counts,

        backgroundColor: [
          "#F2A541",
          "#4F83E8",
          "#9B7AE8",
          "#31B77A",
          "#7C8DA8"
        ],

        borderRadius: 7,
        maxBarThickness: 48
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false
        }
      },

      scales: {
        y: {
          beginAtZero: true,

          ticks: {
            precision: 0
          },

          grid: {
            color: "rgba(130,145,170,.13)"
          }
        },

        x: {
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function exportTicketsCSV() {
  const headers = [
    "Ticket ID",
    "Title",
    "Description",
    "Client",
    "Priority",
    "Status",
    "Assigned Technician"
  ];

  const rows = data.tickets.map(ticket => [
    ticket.id,
    ticket.title,
    ticket.description,
    ticket.client,
    ticket.priority,
    ticket.status,
    ticket.assigned
  ]);

  const csv = [headers, ...rows]
    .map(row =>
      row.map(value =>
        `"${String(value ?? "").replace(/"/g, '""')}"`
      ).join(",")
    )
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "ITServicePro_Tickets.csv";

  link.click();

  URL.revokeObjectURL(url);

  showToast("CSV report downloaded.");
}


/* ==========================================
   INITIALIZATION AND EVENT LISTENERS
========================================== */

function initializeApp() {

  document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

  if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark-mode");
  }

  renderServices();
  renderTickets();
  renderRequests();
  renderAssets();
  renderClients();
  renderArticles();

  updateDashboard();
  updateChart();

  // Ticket search and filters
  document.getElementById("ticketSearch")
    .addEventListener("input", renderTickets);

  document.getElementById("ticketStatusFilter")
    .addEventListener("change", renderTickets);

  document.getElementById("ticketPriorityFilter")
    .addEventListener("change", renderTickets);

  // Knowledge base search
  document.getElementById("articleSearch")
    .addEventListener("input", renderArticles);

  // Module buttons
  document.getElementById("addTicketBtn")
    .addEventListener("click", openTicketPrompt);

  document.getElementById("addRequestBtn")
    .addEventListener("click", addRequest);

  document.getElementById("addAssetBtn")
    .addEventListener("click", addAsset);

  document.getElementById("addClientBtn")
    .addEventListener("click", addClient);

  document.getElementById("addArticleBtn")
    .addEventListener("click", addArticle);

  document.getElementById("exportReportBtn")
    .addEventListener("click", exportTicketsCSV);

  // Dark mode
  document.getElementById("themeBtn")
    .addEventListener("click", () => {

      document.body.classList.toggle("dark-mode");

      localStorage.setItem(
        THEME_KEY,
        document.body.classList.contains("dark-mode")
          ? "dark"
          : "light"
      );
    });

  // Mobile menu
  document.getElementById("menuBtn")
    .addEventListener("click", () => {
      document.getElementById("sidebar")
        .classList.toggle("open");
    });

  // Sidebar navigation
  document.querySelectorAll(".nav-link")
    .forEach(link => {

      link.addEventListener("click", () => {

        document.querySelectorAll(".nav-link")
          .forEach(item => item.classList.remove("active"));

        link.classList.add("active");

        document.getElementById("sidebar")
          .classList.remove("open");

        document.getElementById("pageHeading").textContent =
          link.textContent.trim();
      });
    });

  // Notification button
  document.getElementById("notificationBtn")
    .addEventListener("click", () => {
      alert("You are all caught up. New ticket activity will appear here in a future version.");
    });

  // Set initial page heading
  document.getElementById("pageHeading").textContent =
    location.hash
      ? document.querySelector(`.nav-link[href="${location.hash}"]`)?.textContent.trim() || "Dashboard"
      : "Dashboard";
}

document.addEventListener("DOMContentLoaded", initializeApp);