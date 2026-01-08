import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Box, Typography, IconButton, Chip } from '@mui/material';
import { Visibility, VisibilityOff, AcUnit } from '@mui/icons-material';

const CreditCard = ({ card }) => {
  const [showDetails, setShowDetails] = useState(false);

  const maskCardNumber = (number) => {
    const parts = number.split(' ');
    return `**** **** **** ${parts[3]}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      style={{ width: '100%' }}
    >
      <Box
        sx={{
          background: card.isFrozen 
            ? 'linear-gradient(135deg, #636363 0%, #a2a2a2 100%)'
            : card.color,
          borderRadius: '20px',
          padding: '30px',
          color: 'white',
          position: 'relative',
          minHeight: '220px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: card.isFrozen 
            ? '0 8px 32px rgba(0, 0, 0, 0.3)'
            : '0 8px 32px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s ease',
          filter: card.isFrozen ? 'saturate(0.3)' : 'saturate(1)',
        }}
      >
        {/* Card Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '18px' }}>
            {card.label}
          </Typography>
          {card.isFrozen && (
            <Chip
              icon={<AcUnit sx={{ fontSize: '16px' }} />}
              label="Frozen"
              size="small"
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                fontWeight: 600,
              }}
            />
          )}
        </Box>

        {/* Chip Illustration */}
        <Box
          sx={{
            width: '50px',
            height: '40px',
            background: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
            borderRadius: '8px',
            opacity: 0.8,
          }}
        />

        {/* Card Number */}
        <Box sx={{ my: 2 }}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Courier New, monospace',
              letterSpacing: '2px',
              fontWeight: 500,
            }}
          >
            {showDetails ? card.cardNumber : maskCardNumber(card.cardNumber)}
          </Typography>
        </Box>

        {/* Card Footer */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.7, display: 'block' }}>
              VALID THRU
            </Typography>
            <Typography variant="body1" sx={{ fontFamily: 'Courier New, monospace', fontWeight: 500 }}>
              {showDetails ? card.expiry : '**/**'}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" sx={{ opacity: 0.7, display: 'block' }}>
              CVC
            </Typography>
            <Typography variant="body1" sx={{ fontFamily: 'Courier New, monospace', fontWeight: 500 }}>
              {showDetails ? card.cvc : '***'}
            </Typography>
          </Box>

          <IconButton
            onClick={() => setShowDetails(!showDetails)}
            sx={{
              color: 'white',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
              },
            }}
          >
            {showDetails ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </Box>

        {/* Card Brand Logo */}
        <Box
          sx={{
            position: 'absolute',
            top: '20px',
            right: '30px',
            opacity: 0.3,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontStyle: 'italic',
            }}
          >
            VISA
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

export default CreditCard;
