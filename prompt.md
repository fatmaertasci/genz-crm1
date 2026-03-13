# GEN Z CRM – MASTER SPECIFICATION
Complete AI Build Specification

---

# 1. Project Overview

Build a **modern web-based CRM application** for **customer service tracking and work management**.

The CRM should allow:

- Customer management
- Task management
- Service tracking
- Payment tracking
- Work planning
- Reporting
- Internal notes

The system will initially run **locally** and store data in a **local JSON database file**.

Later the application should be easily deployable to a **web hosting server**.

This CRM will be used by **only 2 users**, so it should be lightweight but structured like a **professional SaaS CRM product**.

---

# 2. Design Style

The UI must follow a **Gen Z inspired modern SaaS dashboard design**.

## Color Palette

Primary Background  
`#0F172A`

Secondary Background  
`#1E293B`

Accent Colors

Purple  
`#8B5CF6`

Indigo  
`#6366F1`

Gradient

Purple → Blue

Text

Primary  
`#F1F5F9`

Secondary  
`#94A3B8`

UI Characteristics

- Dark theme
- Soft shadows
- Rounded corners (12px–16px)
- Minimal interface
- Clean spacing
- Card-based layout
- Modern SaaS dashboard feeling

---

# 3. Technology Stack

Frontend

- React
- Vite
- TailwindCSS
- React Router
- Recharts
- Lucide Icons

Backend

- Node.js
- Express

Database (temporary)

Local JSON file

Example
/data/database.json


Future migration should support

- PostgreSQL
- MySQL

---

# 4. Project Structure
crm-app
│
├ frontend
│ ├ components
│ ├ pages
│ ├ layouts
│ ├ hooks
│ └ services
│
├ backend
│ ├ routes
│ ├ controllers
│ ├ middleware
│ └ server.js
│
├ data
│ └ database.json
│
└ README.md


---

# 5. Application Layout

Main layout structure:

Sidebar Navigation  
Top Navigation Bar  
Main Content Area

---

# 6. Sidebar Navigation

Dashboard  
Customers  
Tasks  
Deals  
Payments  
Reports  
Messages  
Calendar  
Notifications  
Settings

Bottom Section

User profile panel

---

# 7. Dashboard

The dashboard shows system overview.

Widgets

Total Customers  
Active Deals  
Completed Jobs  
Pending Jobs  
Total Payments  
Payments Due (next 30 days)

Charts

Sales Overview  
Monthly Revenue  
Customer Growth

Panels

Recent Customers  
Recent Tasks  
Recent Deals

Task Board Preview

---

# 8. Customers Module

Customer management system.

Customer List Table

Columns

Customer Name  
Email  
Phone  
Status  
Active Services  
Last Activity  
Created Date

Actions

View  
Edit  
Delete

Features

Search customers  
Filter customers  
Add new customer  
Edit customer  
Delete customer

---

# 9. Customer Detail Page

Customer profile includes:

Customer information  
Service history  
Payment history  
Related tasks  
Internal notes

---

# 10. Tasks Module

Task management system.

Kanban board layout.

Columns

To Do  
In Progress  
Completed

Task Fields

Title  
Description  
Assigned user  
Related customer  
Due date  
Priority  
Status

Priority

Low  
Medium  
High

---

# 11. Deals Module

Track service deals or projects.

Deal Fields

Deal name  
Customer  
Deal value  
Status  
Start date  
End date

Deal Status

Lead  
Negotiation  
Active  
Completed  
Lost

---

# 12. Payments Module

Payment tracking system.

Fields

Customer  
Amount  
Status  
Payment date  
Due date  
Payment method

Payment Status

Paid  
Pending  
Overdue

Dashboard widget

Upcoming payments (next 30 days)

---

# 13. Reports Module

Analytics dashboards.

Metrics

Total revenue  
Monthly revenue  
Customer growth  
Completed services  
Active deals

Charts created using **Recharts**.

---

# 14. Messages / Notes Module

Internal communication system.

Each customer can have:

Notes  
Messages  
Internal comments

---

# 15. Calendar Module

Calendar view for:

Tasks  
Meetings  
Deadlines

---

# 16. Notifications System

Notifications for:

Task deadlines  
New customers  
Payment due  
Completed deals

---

# 17. Settings Module

System configuration panel.

Settings

Company name  
Currency  
Theme settings  
User accounts (max 2 users)

---

# 18. Database Structure

Local JSON structure.
{
"customers": [],
"tasks": [],
"deals": [],
"payments": [],
"notes": [],
"users": []
}


Example Customer
{
"id": "cust_001",
"name": "John Doe",
"email": "john@email.com",
"phone": "+123456789",
"status": "active",
"createdAt": "2026-03-10"
}


---

# 19. API Endpoints

Customers
GET /api/customers
POST /api/customers
PUT /api/customers/:id
DELETE /api/customers/:id


Tasks
GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id


Deals
GET /api/deals
POST /api/deals
PUT /api/deals/:id
DELETE /api/deals/:id


Payments
GET /api/payments
POST /api/payments
PUT /api/payments/:id


---

# 20. UI Components

Reusable components required.

Navbar  
Sidebar  
Statistic cards  
Tables  
Kanban board  
Charts  
Forms  
Modals  
Notifications  
Search bars  
Filters

---

# 21. Setup Instructions

Frontend
cd frontend
npm install
npm run dev


Backend
cd backend
npm install
node server.js


---

# 22. Functional Requirements

The AI must generate:

Full project structure  
Frontend UI pages  
Backend API  
API connection to frontend  
Local JSON data storage  
Reusable components  
Clean modular architecture

---

# 23. Deployment Goal

The final result should be a **fully functional CRM web application**.

The system must:

Run locally  
Use local JSON database  
Have modern SaaS dashboard UI  
Be deployable to a hosting server

---

# END OF SPEC