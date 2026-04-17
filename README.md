# 🚀 Intelligent CRM Lead Management System

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-blue?logo=express)
![React](https://img.shields.io/badge/React-18.x-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff?logo=vite)
![Airtable](https://img.shields.io/badge/Airtable-API-18b8fe?logo=airtable)
![Discord](https://img.shields.io/badge/Discord-Webhook-5865f2?logo=discord)
![macOS](https://img.shields.io/badge/macOS-Compatible-black?logo=apple)

---

## 📋 Overview

An intelligent **CRM Lead Management System** that automates lead scoring, prioritization, and notifications.

👉 High-value leads are instantly highlighted and notified via **Email + Discord**, ensuring faster response and better conversion.

---

## ✨ Features

- 🎯 Automated Lead Scoring (0–30)
- 📧 Email alerts for high-priority leads
- 💬 Discord real-time notifications
- 🗄️ Airtable as CRM database
- ⚡ React dashboard for managing leads
- 🔄 Follow-up tracking system

---

## 🎯 Lead Scoring Logic

| Priority | Condition | Score | Action |
|----------|----------|-------|--------|
| 🔴 High  | Name + Email + Phone | 30 | Email + Discord |
| 🟡 Medium| Name + Email | 20 | Discord |
| 🟢 Low   | Name only | 10 | Discord |

---

## 🏗️ Architecture

Frontend (React + Vite)  
⬇  
Backend (Node.js + Express)  
⬇  
Airtable (DB) + Gmail (Email) + Discord (Notifications)

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express
- Airtable API
- Nodemailer
- Axios

### Frontend
- React (Vite)
- CSS

### Integrations
- Discord Webhooks
- Gmail SMTP
- Airtable API

---

## 📁 Project Structure

project/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── app.js
├── frontend/
│   ├── src/components/
│   └── App.jsx
└── README.md

---

## 🚀 Setup

### 1. Clone

git clone https://github.com/yourusername/airtable-crm-lead-management.git  
cd airtable-crm-lead-management  

---

### 2. Install Dependencies

cd backend && npm install  
cd ../frontend && npm install  

---

### 3. Environment Variables

Create `backend/.env`

AIRTABLE_TOKEN=your_token  
BASE_ID=your_base_id  
TABLE_NAME=Leads  

OWNER_EMAIL=your_email@gmail.com  
EMAIL_USER=your_email@gmail.com  
EMAIL_APP_PASSWORD=your_app_password  

DISCORD_WEBHOOK_URL=your_webhook  

---

### 4. Airtable Setup

- Create a base
- Create table: **Leads**
- Fields:
  - Name (text)
  - Email (email)
  - Phone (phone)
  - Status (text)
  - FollowUpDate (date)

---

### 5. Run Application

Backend:

cd backend  
node app.js  

Frontend:

cd frontend  
npm run dev  

---

## 📡 API

POST /api/lead → Create lead  
GET /api/leads → Get all leads  
GET /api/followups → Get follow-ups  

---

## 📊 Database Schema

| Field | Type |
|------|------|
| Name | Text |
| Email | Email |
| Phone | Phone |
| Status | Text |
| FollowUpDate | Date |

---

## 🚧 Future Improvements

- Authentication & roles  
- Analytics dashboard  
- Bulk upload (CSV)  
- SMS notifications  
- Lead assignment  

---

## 👤 Author

Aryan Sinha  
GitHub: @aryansinha1818  
[![LinkedIn](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aryan-sinha-877698212/)\
[![Gmail](https://img.shields.io/badge/gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:aryan.sinha1818@gmail.com)
