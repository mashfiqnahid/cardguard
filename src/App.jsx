import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Container,
  Box,
  Typography,
  Grid,
  Fab,
  AppBar,
  Toolbar,
  IconButton,
} from '@mui/material';
import { Add, CreditCard as CreditCardIcon } from '@mui/icons-material';
import { CardProvider, useCards } from './context/CardContext';
import CreditCard from './components/CreditCard';
import SecurityControls from './components/SecurityControls';
import TransactionsList from './components/TransactionsList';
import AddCardModal from './components/AddCardModal';

const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
    },
    secondary: {
      main: '#764ba2',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const Dashboard = () => {
  const { cards } = useCards();
  const [selectedCardIndex, setSelectedCardIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const selectedCard = cards[selectedCardIndex] || null;

  return (
    <>
      <AppBar position="static" elevation={0} sx={{ background: 'transparent', mb: 4 }}>
        <Toolbar>
          <CreditCardIcon sx={{ mr: 2, fontSize: 32, color: 'white' }} />
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 700, color: 'white' }}>
            CardGuard
          </Typography>
          <Typography variant="body2" sx={{ color: 'white', opacity: 0.9 }}>
            Virtual Card Manager
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {cards.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              background: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '20px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            }}
          >
            <CreditCardIcon sx={{ fontSize: 80, color: 'grey.300', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
              No Cards Yet
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Create your first virtual card to get started
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {/* Left Column - Card Carousel */}
            <Grid item xs={12} md={5}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'white', mb: 2 }}>
                  Your Cards ({cards.length})
                </Typography>

                {/* Card Selector */}
                <Box sx={{ display: 'flex', gap: 2, mb: 3, overflowX: 'auto', pb: 2 }}>
                  {cards.map((card, index) => (
                    <Box
                      key={card.id}
                      onClick={() => setSelectedCardIndex(index)}
                      sx={{
                        minWidth: '100px',
                        height: '60px',
                        background: card.isFrozen
                          ? 'linear-gradient(135deg, #636363 0%, #a2a2a2 100%)'
                          : card.color,
                        borderRadius: '12px',
                        cursor: 'pointer',
                        border: selectedCardIndex === index ? '3px solid white' : '3px solid transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '12px',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.3)',
                        },
                      }}
                    >
                      {card.label}
                    </Box>
                  ))}
                </Box>

                {/* Selected Card Display */}
                {selectedCard && <CreditCard card={selectedCard} />}
              </Box>
            </Grid>

            {/* Right Column - Controls & Transactions */}
            <Grid item xs={12} md={7}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  {selectedCard && <SecurityControls card={selectedCard} />}
                </Grid>
                <Grid item xs={12}>
                  {selectedCard && <TransactionsList transactions={selectedCard.transactions} />}
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        )}

        {/* Floating Action Button */}
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => setModalOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)',
            },
            width: 64,
            height: 64,
          }}
        >
          <Add sx={{ fontSize: 32 }} />
        </Fab>

        {/* Add Card Modal */}
        <AddCardModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Container>
    </>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CardProvider>
        <Dashboard />
      </CardProvider>
    </ThemeProvider>
  );
}

export default App;
