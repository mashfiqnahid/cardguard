import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Grid,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useCards } from '../context/CardContext';

const cardColorOptions = [
  { name: 'Purple Dream', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: 'Pink Sunset', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: 'Ocean Blue', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'Green Paradise', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { name: 'Orange Burst', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'Dark Night', gradient: 'linear-gradient(135deg, #434343 0%, #000000 100%)' },
  { name: 'Red Fire', gradient: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)' },
  { name: 'Gold Luxury', gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)' },
];

const AddCardModal = ({ open, onClose }) => {
  const [label, setLabel] = useState('');
  const [selectedColor, setSelectedColor] = useState(cardColorOptions[0].gradient);
  const { addCard } = useCards();

  const handleSubmit = () => {
    if (label.trim()) {
      addCard(label, selectedColor);
      setLabel('');
      setSelectedColor(cardColorOptions[0].gradient);
      onClose();
    }
  };

  const handleClose = () => {
    setLabel('');
    setSelectedColor(cardColorOptions[0].gradient);
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 700, fontSize: '24px' }}>
        Create New Virtual Card
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mb: 3, mt: 1 }}>
          <TextField
            autoFocus
            fullWidth
            label="Card Label"
            placeholder="e.g., For Netflix, Shopping Card"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
              },
            }}
          />
        </Box>

        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Choose Card Color
          </Typography>
          <Grid container spacing={2}>
            {cardColorOptions.map((option) => (
              <Grid item xs={3} key={option.name}>
                <Box
                  onClick={() => setSelectedColor(option.gradient)}
                  sx={{
                    width: '100%',
                    height: '60px',
                    background: option.gradient,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    border: selectedColor === option.gradient ? '4px solid #667eea' : '4px solid transparent',
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                    },
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    textAlign: 'center',
                    mt: 0.5,
                    fontSize: '10px',
                  }}
                >
                  {option.name}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Preview Card */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Preview
          </Typography>
          <Box
            sx={{
              background: selectedColor,
              borderRadius: '16px',
              padding: '20px',
              color: 'white',
              minHeight: '120px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {label || 'Card Label'}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontFamily: 'Courier New, monospace',
                letterSpacing: '2px',
              }}
            >
              **** **** **** ****
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption">**/**</Typography>
              <Typography variant="caption">***</Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button 
          onClick={handleClose}
          sx={{ 
            borderRadius: '12px',
            textTransform: 'none',
            fontWeight: 600,
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!label.trim()}
          startIcon={<Add />}
          sx={{
            borderRadius: '12px',
            textTransform: 'none',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)',
            },
          }}
        >
          Create Card
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddCardModal;
