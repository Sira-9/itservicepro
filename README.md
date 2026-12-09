# 💻 ITServicePro – IT Services Portal

A frontend-only IT services portal for managing services, support tickets, service requests, assets and clients in one place. Built as part of a free web development internship project. No backend or database is used. All data lives in JavaScript arrays.

## 🔗 Live Demo & Video

- **Live Demo:** https://YOUR-USERNAME.github.io/ITServicePro/
- **YouTube Demo:** https://youtu.be/YOUR-VIDEO-ID

**Demo login:** enter any email and password, then pick a role (Admin, Technician or Client).

## 📸 Screenshots

| Dashboard | Ticket Management |
|-----------|-------------------|
| ![Dashboard](screenshots/dashboard.png) | ![Tickets](screenshots/tickets.png) |

| Service Catalog | Reports & Analytics |
|-----------------|---------------------|
| ![Service Catalog](screenshots/services.png) | ![Reports](screenshots/reports.png) |

## Features

**Core**
- Service Catalog with pricing and SLA times
- Ticket Management (create, view, update, delete)
- Service Request submission
- Asset Management
- Client Management with ticket and request history
- Knowledge Base with articles and FAQs
- Reports & Analytics (Chart.js)
- Admin Dashboard
- Login / Register with roles (Admin, Technician, Client)

**Bonus**
- SLA tracking (on track / breached)
- Ticket assignment to technicians
- Simulated email notifications
- Dark mode toggle
- Ticket analytics dashboard

## Role Access

| Role | Access |
|------|--------|
| Admin | Everything, including deleting services and assets |
| Technician | Dashboard, tickets, requests, assets, clients, knowledge base, reports |
| Client | Dashboard, service catalog, tickets, requests, knowledge base |

## Tech Stack

- HTML5 – structure
- CSS3 – styling and responsive layout (CSS variables for light and dark themes)
- JavaScript (vanilla) – data, rendering and interactivity
- [Chart.js](https://www.chartjs.org/) – analytics charts (loaded from CDN)

## Project Structure

```
ITServicePro/
├── index.html   # Page shell: login screen, sidebar, top bar
├── screenshots/ # Images used in this README
├── style.css    # Theme, layout, components, responsive rules
└── script.js    # Sample data, page renderers, forms, routing
```

## How to Use

No installation or cloning needed. Open the **Live Demo** link above, log in with any email and password, and pick a role. Chart.js and the Inter font load from the web, so you need an internet connection.

## Data Storage

Services, tickets, requests, assets, clients and articles are stored in JavaScript arrays in `script.js`. Changes last until the page is reloaded. To persist data, `localStorage` can be added.

## Design

- Colors: Blue `#2563EB`, White `#FFFFFF`, Light Blue `#DBEAFE`
- Layout: sidebar with icons, top navigation bar
- Responsive on desktop, tablet and mobile

## Author

Your Name – Web Development Internship Project
