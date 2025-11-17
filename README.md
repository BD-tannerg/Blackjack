# ♠️ Blackjack Game ♥️

A fully functional blackjack game built with React (frontend) and Node.js/Express (backend). Features real card images, proper blackjack rules, and an intuitive user interface.

![Blackjack Game](https://img.shields.io/badge/Game-Blackjack-success)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)

## 🎮 Features

- **Authentic Blackjack Gameplay**: Follow standard casino blackjack rules
- **Real Card Graphics**: 52 high-quality card images
- **Smart Dealer AI**: Dealer automatically draws to 17
- **Hand Value Calculation**: Accurate scoring with proper Ace handling (1 or 11)
- **Win/Loss Detection**: Automatic game outcome determination
- **Responsive UI**: Beautiful green felt table design
- **Game Controls**: Hit, Stand, and New Game buttons
- **Visual Feedback**: Color-coded messages for wins, losses, and ties

## 🏗️ Project Structure

```
Blackjack/
├── backend/                 # Node.js/Express server
│   ├── index.js            # Server and API endpoints
│   ├── gameLogic.js        # Blackjack game logic
│   └── package.json        # Backend dependencies
│
├── frontend/               # React application
│   ├── src/
│   │   ├── components/
│   │   │   └── Game.jsx   # Main game component
│   │   ├── api/
│   │   │   └── gameApi.js # API client
│   │   ├── assets/        # Card images (52 cards)
│   │   ├── App.jsx        # Root component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/BD-tannerg/Blackjack.git
   cd Blackjack
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

You need to run both the backend and frontend servers:

1. **Start the backend server** (Terminal 1)
   ```bash
   cd backend
   node index.js
   ```
   The backend will run on `http://localhost:3001`

2. **Start the frontend development server** (Terminal 2)
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173` to play the game!

## 🎯 How to Play

1. Click **"New Game"** to start a new round
2. You'll be dealt two cards, and the dealer will show one card
3. Choose your action:
   - **Hit**: Draw another card
   - **Stand**: Keep your current hand and end your turn
4. Try to get as close to 21 as possible without going over
5. The dealer will draw cards until reaching 17 or higher
6. Win by having a higher hand than the dealer without busting!

## 🎲 Game Rules

- **Card Values**:
  - Number cards (2-10): Face value
  - Face cards (J, Q, K): 10 points
  - Ace: 1 or 11 points (automatically calculated)

- **Winning Conditions**:
  - Your hand is closer to 21 than the dealer's
  - Dealer busts (goes over 21)
  
- **Losing Conditions**:
  - You bust (go over 21)
  - Dealer's hand is closer to 21 than yours

- **Push (Tie)**:
  - Both you and the dealer have the same hand value

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1**: UI framework
- **Vite**: Build tool and dev server
- **CSS**: Inline styling for game interface

### Backend
- **Node.js**: Runtime environment
- **Express 5.1.0**: Web framework
- **CORS**: Cross-origin resource sharing

## 📡 API Endpoints

### POST `/start-game`
Starts a new game and deals initial cards.

**Response:**
```json
{
  "playerHand": [...],
  "dealerHand": [...],
  "playerValue": 15,
  "dealerValue": 10,
  "gameOver": false,
  "message": "Game started! Your turn."
}
```

### POST `/hit`
Deals an additional card to the player.

**Response:**
```json
{
  "playerHand": [...],
  "dealerHand": [...],
  "playerValue": 18,
  "dealerValue": 10,
  "gameOver": false,
  "message": "Your turn."
}
```

### POST `/stand`
Ends the player's turn and completes the dealer's hand.

**Response:**
```json
{
  "playerHand": [...],
  "dealerHand": [...],
  "playerValue": 18,
  "dealerValue": 19,
  "gameOver": true,
  "message": "Dealer wins!",
  "winner": "dealer"
}
```

## 🎨 Screenshots

The game features:
- Green felt table background
- High-quality card images
- Color-coded win/loss messages
- Responsive button states
- Real-time hand value display

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Tanner Gascon**
- GitHub: [@BD-tannerg](https://github.com/BD-tannerg)

## 🙏 Acknowledgments

- Card images from standard playing card deck
- Built with modern web technologies
- Inspired by classic casino blackjack

---

**Enjoy the game! 🎰**