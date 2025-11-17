const API_URL = 'http://localhost:3001';

export const startGame = async () => {
  const response = await fetch(`${API_URL}/start-game`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};

export const hit = async () => {
  const response = await fetch(`${API_URL}/hit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};

export const stand = async () => {
  const response = await fetch(`${API_URL}/stand`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};