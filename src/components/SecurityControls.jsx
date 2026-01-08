import React from 'react';
import { Box, Typography, Switch, Slider, Paper, IconButton, Tooltip } from '@mui/material';
import { AcUnit, Delete } from '@mui/icons-material';
import { useCards } from '../context/CardContext';

const SecurityControls = ({ card }) => {
  const { toggleFreeze, updateSpendingLimit, deleteCard } = useCards();

  const handleLimitChange = (event, newValue) => {
    updateSpendingLimit(card.id, newValue);
  };

  const spendingPercentage = (card.currentSpending / card.spendingLimit) * 100;

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: '16px',
        background: 'white',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Security Controls
        </Typography>
        <Tooltip title="Delete Card">
          <IconButton
            onClick={() => deleteCard(card.id)}
            sx={{
              color: 'error.main',
              '&:hover': {
                backgroundColor: 'error.light',
                color: 'white',
              },
            }}
          >
            <Delete />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Freeze Card Toggle */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AcUnit sx={{ color: card.isFrozen ? 'primary.main' : 'grey.400' }} />
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              Freeze Card
            </Typography>
          </Box>
          <Switch
            checked={card.isFrozen}
            onChange={() => toggleFreeze(card.id)}
            color="primary"
          />
        </Box>
        <Typography variant="caption" color="text.secondary">
          {card.isFrozen 
            ? 'This card is frozen. All transactions will be declined.'
            : 'Card is active and can be used for transactions.'}
        </Typography>
      </Box>

      {/* Spending Limit */}
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>
            Spending Limit
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
            ${card.spendingLimit}
          </Typography>
        </Box>
        
        <Slider
          value={card.spendingLimit}
          onChange={handleLimitChange}
          min={50}
          max={5000}
          step={50}
          marks={[
            { value: 50, label: '$50' },
            { value: 2500, label: '$2.5K' },
            { value: 5000, label: '$5K' },
          ]}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `$${value}`}
          sx={{
            '& .MuiSlider-thumb': {
              width: 20,
              height: 20,
            },
          }}
        />

        {/* Current Spending */}
        <Box sx={{ mt: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Current Spending
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              ${card.currentSpending.toFixed(2)} / ${card.spendingLimit}
            </Typography>
          </Box>
          <Box
            sx={{
              width: '100%',
              height: '8px',
              backgroundColor: 'grey.200',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                width: `${Math.min(spendingPercentage, 100)}%`,
                height: '100%',
                background: spendingPercentage > 80 
                  ? 'linear-gradient(90deg, #f5576c 0%, #f093fb 100%)'
                  : 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                transition: 'width 0.3s ease',
              }}
            />
          </Box>
          {spendingPercentage > 80 && (
            <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
              ⚠️ You've used {spendingPercentage.toFixed(0)}% of your limit
            </Typography>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default SecurityControls;
