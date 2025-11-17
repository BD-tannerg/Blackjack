import React, { useState, useEffect } from 'react';
import { startGame, hit, stand } from '../api/gameApi';

const Game = () => {
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [playerValue, setPlayerValue] = useState(0);
  const [dealerValue, setDealerValue] = useState(0);
  const [gameMessage, setGameMessage] = useState('Click "New Game" to start!');
  const [gameOver, setGameOver] = useState(true);
  const [loading, setLoading] = useState(false);

  const getCardImage = (card) => {
    // Convert card format to match asset filenames
    // Backend uses: { suit: 'Hearts', value: 'Ace' }
    // Assets use: ace_of_hearts.png
    const value = card.value.toLowerCase();
    const suit = card.suit.toLowerCase();
    
    try {
      // Use dynamic import for Vite
      return new URL(`../assets/${value}_of_${suit}.png`, import.meta.url).href;
    } catch (error) {
      console.error(`Card image not found: ${value}_of_${suit}.png`);
      return '';
    }
  };

  const handleStartGame = async () => {
    setLoading(true);
    try {
      const data = await startGame();
      setPlayerHand(data.playerHand);
      setDealerHand(data.dealerHand);
      setPlayerValue(data.playerValue);
      setDealerValue(data.dealerValue);
      setGameMessage(data.message);
      setGameOver(false);
    } catch (error) {
      setGameMessage('Error starting game. Make sure backend is running on port 3001.');
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const handleHit = async () => {
    if (gameOver) return;
    setLoading(true);
    try {
      const data = await hit();
      setPlayerHand(data.playerHand);
      setPlayerValue(data.playerValue);
      setGameMessage(data.message);
      if (data.gameOver) {
        setDealerHand(data.dealerHand);
        setDealerValue(data.dealerValue);
        setGameOver(true);
      }
    } catch (error) {
      setGameMessage('Error processing hit. Check backend connection.');
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const handleStand = async () => {
    if (gameOver) return;
    setLoading(true);
    try {
      const data = await stand();
      setPlayerHand(data.playerHand);
      setDealerHand(data.dealerHand);
      setPlayerValue(data.playerValue);
      setDealerValue(data.dealerValue);
      setGameMessage(data.message);
      setGameOver(true);
    } catch (error) {
      setGameMessage('Error processing stand. Check backend connection.');
      console.error('Error:', error);
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#0d5c0d',
      minHeight: '100vh',
      padding: '20px',
      color: 'white'
    }}>
      <h1 style={{ fontSize: '3em', marginBottom: '10px' }}>♠️ Blackjack ♥️</h1>
      <p style={{ 
        fontSize: '1.5em', 
        fontWeight: 'bold',
        backgroundColor: gameOver && gameMessage.includes('win') ? '#2d7a2d' : 
                         gameOver && gameMessage.includes('lose') ? '#8b0000' : '#1a1a1a',
        padding: '15px',
        borderRadius: '10px',
        display: 'inline-block',
        minWidth: '400px'
      }}>
        {gameMessage}
      </p>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '40px',
        marginTop: '30px',
        marginBottom: '30px' 
      }}>
        {/* Dealer's Hand */}
        <div style={{
          backgroundColor: '#1a4d1a',
          padding: '20px',
          borderRadius: '15px',
          minWidth: '300px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{ marginBottom: '15px' }}>Dealer's Hand</h2>
          <p style={{ fontSize: '1.3em', fontWeight: 'bold', marginBottom: '10px' }}>
            Value: {dealerValue}
          </p>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            minHeight: '140px',
            alignItems: 'center'
          }}>
            {dealerHand.length === 0 ? (
              <p style={{ color: '#ccc' }}>No cards yet</p>
            ) : (
              dealerHand.map((card, index) => (
                <img
                  key={index}
                  src={getCardImage(card)}
                  alt={`${card.value} of ${card.suit}`}
                  style={{ 
                    width: '100px', 
                    height: '140px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.5)'
                  }}
                />
              ))
            )}
          </div>
        </div>

        {/* Player's Hand */}
        <div style={{
          backgroundColor: '#1a4d1a',
          padding: '20px',
          borderRadius: '15px',
          minWidth: '300px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{ marginBottom: '15px' }}>Player's Hand</h2>
          <p style={{ fontSize: '1.3em', fontWeight: 'bold', marginBottom: '10px' }}>
            Value: {playerValue}
          </p>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            minHeight: '140px',
            alignItems: 'center'
          }}>
            {playerHand.length === 0 ? (
              <p style={{ color: '#ccc' }}>No cards yet</p>
            ) : (
              playerHand.map((card, index) => (
                <img
                  key={index}
                  src={getCardImage(card)}
                  alt={`${card.value} of ${card.suit}`}
                  style={{ 
                    width: '100px', 
                    height: '140px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.5)'
                  }}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Game Controls */}
      <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '15px' }}>
        <button 
          onClick={handleStartGame}
          disabled={loading}
          style={{
            padding: '15px 30px',
            fontSize: '1.2em',
            fontWeight: 'bold',
            backgroundColor: '#ffd700',
            color: '#000',
            border: 'none',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            transition: 'transform 0.1s',
            opacity: loading ? 0.6 : 1
          }}
          onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
        >
          New Game
        </button>
        
        <button 
          onClick={handleHit}
          disabled={gameOver || loading}
          style={{
            padding: '15px 30px',
            fontSize: '1.2em',
            fontWeight: 'bold',
            backgroundColor: gameOver ? '#666' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: (gameOver || loading) ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            transition: 'transform 0.1s',
            opacity: (gameOver || loading) ? 0.5 : 1
          }}
          onMouseDown={(e) => !gameOver && !loading && (e.target.style.transform = 'scale(0.95)')}
          onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
        >
          Hit
        </button>
        
        <button 
          onClick={handleStand}
          disabled={gameOver || loading}
          style={{
            padding: '15px 30px',
            fontSize: '1.2em',
            fontWeight: 'bold',
            backgroundColor: gameOver ? '#666' : '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: (gameOver || loading) ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            transition: 'transform 0.1s',
            opacity: (gameOver || loading) ? 0.5 : 1
          }}
          onMouseDown={(e) => !gameOver && !loading && (e.target.style.transform = 'scale(0.95)')}
          onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
        >
          Stand
        </button>
      </div>
    </div>
  );
};

export default Game;