import React from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  Box,
} from '@mui/material';
import {
  ShoppingCart,
  Movie,
  DirectionsCar,
  Restaurant,
  SportsEsports,
  Store,
} from '@mui/icons-material';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Shopping':
      return <ShoppingCart />;
    case 'Entertainment':
      return <Movie />;
    case 'Transportation':
      return <DirectionsCar />;
    case 'Food & Drink':
      return <Restaurant />;
    case 'Gaming':
      return <SportsEsports />;
    default:
      return <Store />;
  }
};

const getCategoryColor = (category) => {
  const colors = {
    Shopping: '#667eea',
    Entertainment: '#f093fb',
    Transportation: '#4facfe',
    'Food & Drink': '#43e97b',
    Gaming: '#fa709a',
  };
  return colors[category] || '#764ba2';
};

const TransactionsList = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: '16px',
          background: 'white',
          textAlign: 'center',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Recent Transactions
        </Typography>
        <Typography variant="body2" color="text.secondary">
          No transactions yet
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: '16px',
        background: 'white',
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Recent Transactions
      </Typography>

      <List sx={{ p: 0 }}>
        {transactions.map((transaction, index) => (
          <ListItem
            key={transaction.id}
            sx={{
              borderRadius: '12px',
              mb: index < transactions.length - 1 ? 1 : 0,
              backgroundColor: 'grey.50',
              '&:hover': {
                backgroundColor: 'grey.100',
              },
              transition: 'background-color 0.2s',
            }}
          >
            <ListItemAvatar>
              <Avatar
                sx={{
                  backgroundColor: getCategoryColor(transaction.category),
                  color: 'white',
                }}
              >
                {getCategoryIcon(transaction.category)}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {transaction.merchant}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontWeight: 700, color: 'error.main' }}
                  >
                    -${transaction.amount}
                  </Typography>
                </Box>
              }
              secondary={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                  <Chip
                    label={transaction.category}
                    size="small"
                    sx={{
                      height: '20px',
                      fontSize: '11px',
                      backgroundColor: `${getCategoryColor(transaction.category)}20`,
                      color: getCategoryColor(transaction.category),
                      fontWeight: 600,
                    }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {transaction.date}
                  </Typography>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default TransactionsList;
