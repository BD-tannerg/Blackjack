const express = require('express');
const cors = require('cors');
const BlackjackGame = require('./gameLogic');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

let game = new BlackjackGame();

app.get('/', (req, res) => {
  res.send('Welcome to the Blackjack Backend!');
});

app.post('/start-game', (req, res) => {
  game = new BlackjackGame();
  game.startGame();
  const state = game.getGameState();
  res.json({
    playerHand: state.playerHand,
    dealerHand: [state.dealerHand[0]], // Only show first dealer card
    dealerHandHidden: state.dealerHand,
    playerValue: state.playerValue,
    dealerValue: game.calculateHandValue([state.dealerHand[0]]),
    gameOver: false,
    message: 'Game started! Your turn.'
  });
});

app.post('/hit', (req, res) => {
  game.dealCard(game.playerHand);
  const playerValue = game.calculateHandValue(game.playerHand);
  
  if (playerValue > 21) {
    res.json({
      playerHand: game.playerHand,
      dealerHand: game.dealerHand,
      playerValue: playerValue,
      dealerValue: game.calculateHandValue(game.dealerHand),
      gameOver: true,
      message: 'Bust! You lose.',
      winner: 'dealer'
    });
  } else {
    res.json({
      playerHand: game.playerHand,
      dealerHand: [game.dealerHand[0]],
      dealerHandHidden: game.dealerHand,
      playerValue: playerValue,
      dealerValue: game.calculateHandValue([game.dealerHand[0]]),
      gameOver: false,
      message: 'Your turn.'
    });
  }
});

app.post('/stand', (req, res) => {
  // Dealer draws until 17 or higher
  while (game.calculateHandValue(game.dealerHand) < 17) {
    game.dealCard(game.dealerHand);
  }
  
  const playerValue = game.calculateHandValue(game.playerHand);
  const dealerValue = game.calculateHandValue(game.dealerHand);
  
  let message = '';
  let winner = '';
  
  if (dealerValue > 21) {
    message = 'Dealer busts! You win!';
    winner = 'player';
  } else if (playerValue > dealerValue) {
    message = 'You win!';
    winner = 'player';
  } else if (playerValue < dealerValue) {
    message = 'Dealer wins!';
    winner = 'dealer';
  } else {
    message = 'Push! It\'s a tie.';
    winner = 'tie';
  }
  
  res.json({
    playerHand: game.playerHand,
    dealerHand: game.dealerHand,
    playerValue: playerValue,
    dealerValue: dealerValue,
    gameOver: true,
    message: message,
    winner: winner
  });
});

app.listen(port, () => {
  console.log(`Backend server is running at http://localhost:${port}`);
});