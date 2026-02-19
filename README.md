# ReFit 👗♻️

**Wear. Share. Repeat.**

ReFit is a modern, sustainable fashion re-commerce platform connecting communities to donate and discover pre-loved clothing. Built with **React** and powered by **Google Gemini AI**, ReFit solves the problem of textile waste by making it effortless to find local donation centers or individuals who need specific items.

---

## 🚀 Features

### 1. **Smart Onboarding & Authentication**
*   **Gmail Validation**: Secure login restricting access to verified email formats.
*   **Profile Customization**: Users set their location, family size, height, and preferred clothing size during setup. This data drives the AI recommendation engine.

### 2. **AI-Powered Exploration (`/explore`)**
*   **Intelligent Matching**: Uses **Google Gemini 2.5 Flash** to analyze the user's profile against available inventory to highlight "Best Matches".
*   **Smart Sorting**: Items are automatically sorted by relevance to the user's needs.
*   **Detailed Views**: Users can view high-quality images, condition reports, and donor ratings before requesting an item.

### 3. **Seamless Donation Flow (`/donate`)**
*   **Easy Listing**: A streamlined form to upload product photos, descriptions, and categories.
*   **Instant Preview**: Real-time image preview before submission.
*   **Gamification**: Every donation boosts the user's "Impact Score" and Leaderboard ranking.

### 4. **Community Inbox (`/inbox`)**
*   **Request Management**: A dedicated hub to track "Sent" requests and manage "Received" requests from others.
*   **Actionable Status**: Users can **Accept** or **Decline** requests with a single click.
*   **Status Indicators**: Visual badges for Pending, Accepted, and Declined states.

### 5. **"Clothy" - The AI Fashion Assistant**
*   **Persona**: A trendy, fashion-savvy chatbot powered by Gemini AI.
*   ** Capabilities**:
    *   Provides styling tips based on available items.
    *   Helps users navigate the app.
    *   Discusses sustainability and fabric care.
*   **UI**: Floating chat interface accessible from any screen.

### 6. **Gamified Leaderboard**
*   **Top Donors**: Real-time visualization of the most active community members using **Recharts**.
*   **Badges**: Users earn titles like "Style Icon" or "Community Hero" based on their contribution volume.

---

## 🛠️ Tech Stack

*   **Frontend**: React 18, TypeScript, Vite
*   **Styling**: Tailwind CSS (Custom "Electric Cyan & Violet" theme)
*   **AI**: Google GenAI SDK (`@google/genai`) - Model: `gemini-2.5-flash`
*   **Icons**: Lucide React
*   **Charts**: Recharts
*   **Animation**: CSS3 Transitions & Keyframes

---

## 📦 Installation & Setup

Follow these steps to run ReFit locally on your machine.

### 1. Prerequisites
*   Node.js (v18 or higher)
*   A Google Gemini API Key (Get one at [aistudio.google.com](https://aistudiocdn.google.com))

### 2. Clone & Install
```bash
# Clone the repository (if applicable) or create a new folder
npm create vite@latest refit -- --template react-ts

# Navigate to directory
cd refit

# Install dependencies
npm install lucide-react recharts @google/genai
```

### 3. Configure Environment
Create a file named `.env` in the root directory and add your API Key:

```env
VITE_API_KEY=your_actual_api_key_here
```

### 4. Run the App
```bash
npm run dev
```
Open your browser to `http://localhost:5173`.

---
## 🤝 Contributing

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

**Built for a greener future.** 🌍
Thank you
