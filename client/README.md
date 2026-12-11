# Fixora - Crowdsourced Civic & Grama Panchayath Platform
> **Smart India Hackathon (SIH25031)**  
> Complete responsive frontend located in `client/`.

---

## 🏛️ 3 Distinct System Interfaces

Fixora provides three isolated, role-specific interfaces:

### 1. Citizen / User Interface (`/citizen` or `/user`)
- **Strict User Privacy Isolation:** The citizen **ONLY sees reports filed by their own account**. Reports submitted by other citizens or in other wards are hidden to protect privacy.
- **My Reports Dashboard:** Stat counters, personal impact index, and progress tracking for the citizen's personal complaints.
- **My Reports Tracking Map:** Interactive Leaflet map plotting pins of **strictly the citizen's own submitted reports** with real-time status badges.
- **File a Civic Complaint (Sub-45s):** 4-step wizard with direct camera capture, GPS geotag, and multilingual voice input in Kannada, Hindi, Telugu, Tamil, English, etc.

### 2. Grama Panchayath Interface (`/panchayat`)
- **Village Administration Console:** Tailored for the **Panchayat Development Officer (PDO), Secretary, and Sarpanch** to manage village grievances.
- **Grama Wards Coverage:** Ward 1 (Grama Chawadi & Temple Area), Ward 2 (Govt School & Anganwadi), Ward 3 (Village Market & Bus Stand), Ward 4 (Lake Bund & Borewell), etc.
- **Rural Civic Categories:** Drinking water pipeline breaks, borewell breakdown, village waste dumps, clogged masonry drains, broken solar streetlights, open hazardous pits.
- **Field Worker Dispatch:** Assign sanitary leads, plumbers, and rural electricians.
- **Mandatory Photographic Proof:** PDOs upload before/after photographic proof with timestamps before marking tickets resolved.
- **Grama Panchayath Village Map:** Live geospatial view of all village complaints.

### 3. District Administration Portal (`/admin`)
- **Executive Command Center:** For District Collectors and Smart City Nodal Officers.
- **Cross-Panchayat Benchmarking:** Resolution velocity, volume, and SLA compliance across 18 Grama Panchayats.
- **Panchayat Ward Vulnerability Matrix:** High-complaint hotspot detection for budget and resource allocation.
- **Audit Reports:** 1-click export of grievance audits.

---

## 📱 100% View on Desktop & Mobile

- **100% Viewport Height & Width:** Configured with `w-full min-h-screen`, `html, body, #root { width: 100%; min-height: 100%; overflow-x: hidden; }`.
- **Desktop:** Full-width expanded view with spacious sidebars and responsive cards.
- **Mobile Devices:** Edge-to-edge touch targets, fixed bottom tab navigation bar (`pb-safe`), collapsible drawers, and zero horizontal scrolling.

---

## 🚀 Running the Client

```bash
# Navigate to client directory
cd client

# Install dependencies (already installed)
npm install

# Start Vite dev server
npm run dev

# Production build
npm run build
```

---

## 🔑 1-Click Persona Switcher

Available in the top navigation bar or login screen:

| Role | Name | Email | Password | Default Portal |
|---|---|---|---|---|
| **User / Citizen** | Aarav Sharma | `aarav.sharma@example.com` | `password123` | `/citizen` (Only sees own reports) |
| **Grama Panchayath (PDO)** | Smt. Manjula Patil | `panchayat.secretary@gov.in` | `password123` | `/panchayat` (Village complaints & proof) |
| **District Admin (IAS)** | Dr. Pooja Malhotra | `admin.collector@gov.in` | `password123` | `/admin` (District cross-panchayat telemetry) |
