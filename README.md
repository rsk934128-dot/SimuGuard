
# 🛡️ SimuGuard: Cybersecurity Simulation Doctrine

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](.github/workflows/ci.yml)
[![Tests Passed](https://img.shields.io/badge/tests-passing-blue)](.github/workflows/tests.yml)
[![Security Scan](https://img.shields.io/badge/security-passing-orange)](.github/workflows/security.yml)
[![License](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

<p align="center">
  <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&h=600&fit=crop" alt="Cybersecurity Simulation" data-ai-hint="cyber security">
</p>

**A Bilingual Cyber Governance Simulation & Training Framework.**  
**একটি দ্বিভাষিক সাইবার গভর্নেন্স সিমুলেশন এবং প্রশিক্ষণ ফ্রেমওয়ার্ক।**

> “We don’t just simulate risk — we govern it.”

---

## 🚀 Overview / সংক্ষিপ্ত বিবরণ

SimuGuard is a next-generation web application designed to simulate cybersecurity threats in a controlled environment, providing a platform for training, governance, and strategic defense planning. It combines realistic attack scenarios with AI-driven analysis and a regulator-first approach to compliance, making it an essential tool for modern security teams, auditors, and trainees. The entire platform is bilingual (English & Bangla), making it accessible to a wider audience.

SimuGuard একটি অত্যাধুনিক ওয়েব অ্যাপ্লিকেশন যা নিয়ন্ত্রিত পরিবেশে সাইবার নিরাপত্তা হুমকি অনুকরণ করার জন্য ডিজাইন করা হয়েছে। এটি প্রশিক্ষণ, গভর্নেন্স এবং কৌশলগত প্রতিরক্ষা পরিকল্পনার জন্য একটি শক্তিশালী প্ল্যাটফর্ম। বাস্তবসম্মত আক্রমণ পরিস্থিতির সাথে এআই-চালিত বিশ্লেষণ এবং নিয়ন্ত্রক-বান্ধব কমপ্লায়েন্স পদ্ধতির সমন্বয়ে এটি তৈরি, যা আধুনিক নিরাপত্তা দল, নিরীক্ষক এবং প্রশিক্ষণার্থীদের জন্য একটি অপরিহার্য টুল।

---

## ✨ Key Features / প্রধান বৈশিষ্ট্য

- **🌐 Bilingual Interface:** Fully localized in both English and Bangla for training and accessibility.
- **🤖 AI-Powered Simulations:** Run realistic attack scenarios (e.g., ARP Spoofing, Wi-Fi Deauth) and receive dynamic, AI-generated defense suggestions.
- **📊 Governance Dashboard:** A central dashboard featuring a "Governance Matrix" and "AI Detection Logic" for strategic oversight and transparent decision-making.
- **✍️ Immutable Audit Trails:** All simulation activities are logged for compliance, providing a verifiable evidence trail for regulators and internal reviews.
- **🏪 Scenario Marketplace:** A community-driven marketplace where security researchers can publish and sell their own custom attack scenarios.
- **💰 Monetization Ready:** Includes built-in pages for SaaS subscriptions, professional certification programs, and expert-led training services.
- **🔒 Secure Authentication:** Built with Firebase Authentication to ensure secure user access and data protection.

---

## ⚙️ Technology Stack / প্রযুক্তি

- **Frontend:** [Next.js](https://nextjs.org/) 15 (App Router), [React](https://react.dev/) 19, [TypeScript](https://www.typescriptlang.org/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
- **Generative AI:** [Google Gemini](https://deepmind.google/technologies/gemini/) via [Genkit](https://firebase.google.com/docs/genkit)
- **Backend & Auth:** [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **Charting:** [Recharts](https://recharts.org/)
- **Deployment:** Firebase App Hosting

---

## 📌 Simulation Flow / সিমুলেশন ফ্লো

The core of SimuGuard follows a structured, multi-layered simulation flow, ensuring each stage is auditable and aligned with governance objectives.

| Layer       | English              | Bangla              | Investor Signal            |
|-------------|----------------------|---------------------|----------------------------|
| **Attack**  | Threat Model         | আক্রমণ মডেল        | Adversary sophistication   |
| **Network** | Network Topology     | নেটওয়ার্ক টোপোলজি   | Surface area visibility    |
| **Defense** | Controls             | প্রতিরক্ষা নিয়ন্ত্রণ | Control maturity           |
| **Detection** | AI Detection       | সনাক্তকরণ           | Detection coverage         |
| **Response**  | Incident Response   | প্রতিক্রিয়া          | Time-to-contain            |
| **Audit**   | Audit Trail          | অডিট ট্রেইল         | Compliance readiness       |


---

## 🏁 Getting Started / শুরু করার নির্দেশিকা

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    This project is configured for Firebase App Hosting, which handles environment variables automatically. For local development, you may need to create a `.env.local` file with your Firebase project credentials if they are not being picked up automatically.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:9002`.

---

## 🤝 Contributing / অবদান

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for more information on how to get involved.

---

## 🔐 Security Policy / নিরাপত্তা নীতি

Security is our top priority. If you find a vulnerability, please report it responsibly by following our [Security Policy](security.md).

---

## 📄 License / লাইসেন্স

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
