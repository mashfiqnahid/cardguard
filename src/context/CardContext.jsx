import React, { createContext, useContext, useState } from 'react';

const CardContext = createContext();

export const useCards = () => {
  const context = useContext(CardContext);
  if (!context) {
    throw new Error('useCards must be used within CardProvider');
  }
  return context;
};

const generateCardNumber = () => {
  const parts = [];
  for (let i = 0; i < 4; i++) {
    parts.push(Math.floor(1000 + Math.random() * 9000));
  }
  return parts.join(' ');
};

const generateCVC = () => {
  return Math.floor(100 + Math.random() * 900).toString();
};

const generateExpiry = () => {
  const month = Math.floor(1 + Math.random() * 12).toString().padStart(2, '0');
  const year = (new Date().getFullYear() + Math.floor(1 + Math.random() * 5)).toString().slice(-2);
  return `${month}/${year}`;
};

const generateTransactions = (cardId) => {
  const merchants = [
    { name: 'Amazon', category: 'Shopping' },
    { name: 'Netflix', category: 'Entertainment' },
    { name: 'Spotify', category: 'Entertainment' },
    { name: 'Uber', category: 'Transportation' },
    { name: 'Starbucks', category: 'Food & Drink' },
    { name: 'Apple Store', category: 'Shopping' },
    { name: 'Steam', category: 'Gaming' },
  ];

  const count = Math.floor(2 + Math.random() * 4);
  return Array.from({ length: count }, (_, i) => {
    const merchant = merchants[Math.floor(Math.random() * merchants.length)];
    return {
      id: `${cardId}-tx-${i}`,
      merchant: merchant.name,
      category: merchant.category,
      amount: (Math.random() * 100 + 5).toFixed(2),
      date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    };
  });
};

export const CardProvider = ({ children }) => {
  const [cards, setCards] = useState([
    {
      id: '1',
      label: 'Main Card',
      cardNumber: '4532 7891 2345 6789',
      expiry: '12/28',
      cvc: '123',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      isFrozen: false,
      spendingLimit: 1000,
      currentSpending: 245.67,
      transactions: generateTransactions('1'),
    },
    {
      id: '2',
      label: 'For Netflix',
      cardNumber: '5425 2334 3010 9298',
      expiry: '09/27',
      cvc: '456',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      isFrozen: false,
      spendingLimit: 50,
      currentSpending: 15.99,
      transactions: generateTransactions('2'),
    },
  ]);

  const addCard = (label, color) => {
    const newCard = {
      id: Date.now().toString(),
      label,
      cardNumber: generateCardNumber(),
      expiry: generateExpiry(),
      cvc: generateCVC(),
      color,
      isFrozen: false,
      spendingLimit: 500,
      currentSpending: 0,
      transactions: [],
    };
    setCards([...cards, newCard]);
  };

  const toggleFreeze = (cardId) => {
    setCards(cards.map(card => 
      card.id === cardId ? { ...card, isFrozen: !card.isFrozen } : card
    ));
  };

  const updateSpendingLimit = (cardId, newLimit) => {
    setCards(cards.map(card =>
      card.id === cardId ? { ...card, spendingLimit: newLimit } : card
    ));
  };

  const deleteCard = (cardId) => {
    setCards(cards.filter(card => card.id !== cardId));
  };

  return (
    <CardContext.Provider value={{
      cards,
      addCard,
      toggleFreeze,
      updateSpendingLimit,
      deleteCard,
    }}>
      {children}
    </CardContext.Provider>
  );
};
