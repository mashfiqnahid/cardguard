# 💳 CardGuard - Virtual Card Manager

A modern, secure dashboard for managing virtual credit cards with spending limits and instant freeze capabilities.

🌐 **[Live Demo](https://cardguard.mashfiqnahid.workers.dev/)**

## ✨ Features

### 🎴 Card Carousel
- **Visual Credit Cards**: Beautiful gradient-styled cards that look like real plastic cards
- **Masked Details**: Card numbers shown as `**** **** **** 4242` by default
- **Reveal Button**: Toggle to unmask and view full card details (16-digit number, expiry, CVC)

### 🔒 Security Controls
- **Instant Freeze**: Toggle switch to freeze/unfreeze cards with visual feedback
- **Spending Limits**: Interactive slider to set custom spending limits ($50 - $5000)
- **Usage Tracking**: Visual progress bar showing current spending vs. limit
- **Alerts**: Warning when 80%+ of spending limit is reached

### 📊 Transaction History
- **Recent Transactions**: List of purchases made with each card
- **Category Icons**: Visual categorization (Shopping, Entertainment, Food, etc.)
- **Amount & Date**: Clear display of transaction details

### ➕ Create New Cards
- **Quick Creation**: Modal dialog for easy card generation
- **Custom Labels**: Name your cards (e.g., "For Netflix", "Shopping Card")
- **Color Selection**: Choose from 8 beautiful gradient color schemes
- **Live Preview**: See your card design before creating

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **UI Library**: Material-UI (MUI) v5
- **Icons**: MUI Icons
- **Animations**: Framer Motion
- **State Management**: React Context API
- **Package Manager**: Yarn

## 📦 Installation

1. **Install Dependencies**:
   ```bash
   yarn install
   ```

2. **Start Development Server**:
   ```bash
   yarn dev
   ```

3. **Build for Production**:
   ```bash
   yarn build
   ```

4. **Preview Production Build**:
   ```bash
   yarn preview
   ```

## 🚀 Quick Start

1. The app comes with 2 sample cards pre-loaded
2. Click the **+ button** (bottom right) to create a new virtual card
3. Select a card from the carousel to view its details
4. Use the **Toggle Switch** to freeze/unfreeze cards
5. Adjust **Spending Limits** with the slider
6. Click the **eye icon** on cards to reveal/hide sensitive details

## 📁 Project Structure

```
cardguard/
├── src/
│   ├── components/
│   │   ├── CreditCard.jsx          # Card display component
│   │   ├── SecurityControls.jsx    # Freeze & limit controls
│   │   ├── TransactionsList.jsx    # Transaction history
│   │   └── AddCardModal.jsx        # New card creation modal
│   ├── context/
│   │   └── CardContext.jsx         # Global state management
│   ├── App.jsx                     # Main dashboard
│   ├── main.jsx                    # App entry point
│   └── index.css                   # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Features in Detail

### Card Colors Available
1. Purple Dream
2. Pink Sunset
3. Ocean Blue
4. Green Paradise
5. Orange Burst
6. Dark Night
7. Red Fire
8. Gold Luxury

### Transaction Categories
- 🛒 Shopping
- 🎬 Entertainment
- 🚗 Transportation
- 🍕 Food & Drink
- 🎮 Gaming

## 🔐 Security Note

This is a **frontend demonstration project**. In a production environment:
- Never store real card details in frontend code
- Use proper backend API integration
- Implement real authentication & authorization
- Encrypt sensitive data
- Follow PCI DSS compliance standards

## 📝 Future Enhancements

- [ ] Backend integration with real card API
- [ ] User authentication
- [ ] Card usage analytics & charts
- [ ] Email notifications for transactions
- [ ] Export transaction history
- [ ] Multi-currency support
- [ ] Recurring payment management

## 👤 Author

Developed By <a href="https://github.com/mashfiqnahid">Mashfiqur Rahman</a>

## 📄 License

MIT

---

Made with ❤️ using React + Vite + MUI
