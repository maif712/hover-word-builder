# ✨ Hover Word Builder

A sleek, interactive React application that lets users build words by hovering over or tapping letter keys. Designed with a premium glassmorphic dark theme, juicy micro-interactions, and satisfying visual feedback to create a delightful user experience.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🚀 Features

- ⚡ **Charge-to-Type UX**: Hovering over a letter fills a subtle progress bar (500ms) before adding it, providing clear visual feedback and preventing accidental inputs.
- 🎯 **Exclusive Pop Animation**: Only the most recently added letter triggers a bouncy, glowing emerald "pop" animation, making every keystroke feel impactful.
- 🌟 **Dynamic Display Feedback**: The text display area pulses with a soft green glow and border highlight on every successful addition.
- 📱 **Mobile Friendly**: Includes an `onClick` fallback so mobile and tablet users can simply tap letters to add them instantly without waiting for the hover delay.
- 🎨 **Premium UI/UX**: Features glassmorphism, ambient background glows, 3D-like tactile keycap buttons, and a blinking terminal cursor.

## 🛠️ Tech Stack

- **React**: For state management and component rendering.
- **Tailwind CSS**: For rapid, utility-first styling and responsive design.
- **Custom CSS Animations**: For the bouncy pop effect, blinking cursor, and gradient animations.

## 📦 Installation & Setup

To get a local copy up and running, follow these simple steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/hover-word-builder.git
   cd hover-word-builder

   npm install
# or
yarn install

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

npm run dev
# or
npm start

Open http://localhost:5173
 (or 3000 depending on your setup) in your browser to see the app.

 🎮 How to Use

    Desktop: Move your mouse cursor over any letter in the grid. Watch the subtle fill animation. Once the 500ms "charge" is complete, the letter will be added to the display with a satisfying pop.
    Mobile/Touch: Simply tap any letter to add it to the display instantly.
    Clear: Click the "Clear" button at the bottom right to reset the word and animations

🎨 Customization
    Want to make it your own? Tweak these values in the code:

    Charge Time: Change the 500 in setTimeout(..., 500) inside handleHover to make it faster or slower.
    Colors: Modify the Tailwind classes (e.g., change emerald-500 to rose-500 or amber-500) to completely change the theme accent.
    Animation Physics: Adjust the cubic-bezier values in the .animate-pop CSS class to make the bounce more or less exaggerated

Made with ❤️ and React.