# Moyo Web - Modern Fintech App

A beautiful, responsive frontend application inspired by Moniepoint's design language. Built with Next.js, React, and Tailwind CSS.

## Features

✨ **Modern Design**
- Coral/salmon color scheme (#FF6B5B)
- Smooth curves and wave elements
- Mobile-first responsive layout

💳 **Core Screens**
- Welcome/Onboarding screen
- Dashboard with balance display
- Quick action buttons
- Transaction history
- Dark/Light mode support

🚀 **Tech Stack**
- Next.js 14
- React 18
- Tailwind CSS 3
- Lucide Icons
- TypeScript

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/moyosoreogundele/moyo.web.git
cd moyo.web

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
moyo.web/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── WelcomeScreen.tsx   # Welcome/onboarding
│   ├── Dashboard.tsx       # Main dashboard
│   ├── QuickActions.tsx    # Action buttons
│   └── TransactionCard.tsx # Transaction display
├── tailwind.config.js      # Tailwind configuration
└── package.json            # Dependencies
```

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: '#FF6B5B',        // Main brand color
  'primary-dark': '#E85A4B',
  'primary-light': '#FFB3AA',
}
```

### Typography
Customize fonts in `app/globals.css`

## Features to Add

- [ ] User authentication
- [ ] Real API integration
- [ ] Send money flow
- [ ] Bill payment
- [ ] Investment features
- [ ] Dark mode toggle
- [ ] Settings page
- [ ] Notifications

## License

MIT
