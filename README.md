# West Way Realty 🌲🏛️
> **A Premium Independent Real Estate Intermediary Portal**

Welcome to **West Way Realty**, a Scandinavian-inspired, minimalist digital advisory platform that connects land sellers, home builders, and apartment developers directly with discerning buyers and investors. Built with a focus on architectural integrity, design transparency, and modern user experiences.

---

## ✨ Features & Architecture

### 1. 🏛️ Japandi & Minimalist Design System
- **Rich Aesthetics**: Tailored typography using Google Fonts (Cormorant Garamond & Inter/Manrope) coupled with smooth animations, editorial layouts, and subtle micro-animations.
- **Glassmorphism**: Elegant blur panels (`luxury-glass`) that float seamlessly above luxury imagery.
- **Dark Mode Sanctuary**: Dual-tone custom theme support (Nordic Light and Absolute Obsidian Dark) triggered on demand.

### 2. 🧭 Interactive Mega Menu
- **Hover Bridge Integration**: Built with custom CSS pseudo-bridges to prevent the classic hover gap bug, maintaining a smooth, flicker-free cursor path from the navigation trigger to the mega menu selections.

### 3. 🤖 AI Chatbot Advisor
- **Contextual Consultation**: Guided chats suggesting premium properties, explaining complex zoning codes, calculating potential ROI/yields, and recommending local brokers based on natural user text entries.

### 4. 🔏 Escrow Contract Draft Generator
- **Intermediary Trust Ledger**: Generates secure contract drafts and escrow agreements with custom buyer/seller entries, legal deed verification warnings, and lawyer approval headers.

### 5. 📂 Statistics & Comparison Drawer
- **Cart-to-Cart Comparison**: Dynamically bookmarks listings for a side-by-side breakdown of space parameters (sq ft, construction stage, year built, rental yields, and tax brackets).

### 6. 🔐 Simulated Role-based Experience
- Includes mock logins for:
  - **Discerning Buyer**: Accesses favorite collections, property notes, and virtual appointments.
  - **Property Owner (Seller)**: Accesses a multi-step property upload wizard with zoning checks.
  - **West Way Agent**: Manage active listings, view client reviews, and respond to incoming chats.
  - **System Administrator**: Monitor global platform analytics and escrow drafts.

---

## 🛠️ Technology Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (Lightning-fast HMR and bundling)
- **Routing**: React Router DOM (Hash Routing for hosting flexibility)
- **Styling**: Modern Tailwind CSS 
- **Icons**: Lucide React
- **State**: React Context API (Global store for theme, favorites, comparison cart, authentication, and notifications)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) installed.

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Koushick04/Real-estae-westway.git
cd Real-estae-westway
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
The compiled production bundle will be created in the `dist` directory.

---

## 📂 Project Structure
```text
Real-estate/
├── public/                # Static assets (icons, images)
├── src/
│   ├── assets/            # Styled templates & mock media
│   ├── components/        # Reusable UI widgets (Navbar, Footer, AIChatbot, etc.)
│   ├── data/              # Mock Database (mockDb.ts with agents, blogs, testimonials)
│   ├── pages/             # Route views (Home, About, Properties, SellProperty, etc.)
│   ├── store/             # Global AppContext state manager
│   ├── App.tsx            # Main router routes mapping
│   ├── index.css          # Tailwind CSS layer declarations & custom keyframes
│   └── main.tsx           # Dom renderer entrypoint
├── index.html             # HTML entry & SEO meta configurations
├── package.json           # Node requirements & dependencies
├── vite.config.ts         # Vite bundler options
└── tsconfig.json          # TypeScript compilers
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
