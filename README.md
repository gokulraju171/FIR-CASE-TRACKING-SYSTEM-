# FIR History & Case Tracking System

> **Purpose:** A public-by-default, privacy-preserving platform for filing FIRs, checking previous FIR history, and tracking case progress — with role-based dashboards for citizens and police.

## 🚀 Features

### Citizen Features
- File FIR with media upload capabilities
- Receive acknowledgements and reference IDs
- Search limited previous FIR history (legally permitted scope)
- Real-time status tracking and hearing reminders
- Shareable reference IDs

### Police Features
- Intake triage with SLA timers
- Chargesheet tracker
- Repeat-offender/link analysis
- Station/zone heatmaps
- Role-based access (IO, SHOs, DCPs, Admin)

### Admin Features
- Policy configurations (visibility, retention, masking)
- Audit logs and security monitoring
- Keys rotation and rate limits
- IP allowlists and access control

## 🏗️ Architecture

**Flow:** Citizens/Police → Web/Mobile → API (NestJS) → PostgreSQL + MongoDB → (optional) Blockchain anchor

## 🛠️ Tech Stack

- **Frontend:** Next.js (React), TailwindCSS; Flutter for mobile
- **Backend:** NestJS (Node 20+), REST/GraphQL, BullMQ (queues)
- **Data:** PostgreSQL (users, roles, cases), MongoDB (FIR text, media refs), Redis (caching/queues)
- **Blockchain (optional):** Polygon/Ethereum — store FIR content hash + timestamp
- **Infra:** Docker, Nginx, AWS/Azure/NIC; CI via GitHub Actions

## 📊 Data Model

### PostgreSQL (Tables)
- `users(id, name, phone, aadhar_hash, role, created_at)`
- `cases(id, fir_no, ps_code, status, accused_ref, complainant_ref, created_at, updated_at)`
- `events(id, case_id, type, note, ts)`

### MongoDB (Collections)
- `fir_texts: { case_id, raw_text, nlp_tags, attachments:[{url, type}] }`
- `audit_logs: { actor_id, action, target, ts, ip }`

## 🔐 Security & Privacy

- **PII minimization**; store **hashes** for Aadhaar & sensitive IDs
- **Masking by default** (e.g., last 4 digits, partial names where policy requires)
- **At-rest** encryption (Postgres TDE / disk LUKS) & **in‑transit** TLS
- **Tamper evidence:** On‑chain hash of (`case_id + canonical_json + timestamp`)
- **Audits:** every read/write logged; anomaly alerts via SIEM

## ♿ Accessibility

- Meets **WCAG 2.2 AA**: keyboard operable, ARIA labels, sufficient contrast, screen‑reader flows
- Full Hindi/English + i18n framework (add more locales)

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- Flutter (for mobile development)

### 1. Clone and Setup
```bash
git clone <repository-url>
cd fir-system
```

### 2. Copy Environment Variables
```bash
cp .env.example .env
```

### 3. Start Databases
```bash
cd infra
docker compose up -d
```

### 4. Install & Run API
```bash
cd ../api
npm install
npm run start:dev
```

### 5. Install & Run Web App
```bash
cd ../web
npm install
npm run dev
```

### 6. Install & Run Mobile App (Optional)
```bash
cd ../mobile
flutter pub get
flutter run
```

## 📁 Project Structure

```
fir-system/
├── api/                 # NestJS backend service
├── web/                # Next.js web application
├── mobile/             # Flutter mobile application
├── infra/              # Docker compose, nginx configs
├── README.md           # This file
└── .env.example        # Environment variables template
```

## 📋 API Endpoints

```
POST   /api/v1/fir            # file FIR
GET    /api/v1/fir/:id        # status (RBAC-scoped)
GET    /api/v1/history        # limited previous history lookup
POST   /api/v1/auth/otp       # citizen login via OTP
GET    /api/v1/analytics/ps   # police heatmap/metrics
```

## 🎯 Roadmap

- **MVP:** Filing, status, OTP login, police intake, basic history lookup
- **V1.1:** Heatmaps, repeat‑offender graph, multilingual UI, on‑chain anchoring
- **V1.2:** Court schedule sync, notifications, advanced analytics

## 📄 License

MIT License - See LICENSE file for details

## 👥 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

---

**Author:** G. Raju
