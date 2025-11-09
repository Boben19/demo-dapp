import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

const Home = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to the NFT Marketplace
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          The one-stop shop for all your NFT needs.
        </Typography>
        <Button variant="contained" component={Link} to="/marketplace" sx={{ mt: 3, mb: 2 }}>
          Explore Marketplace
        </Button>
      </Box>
    </Container>
  );
};

export default Home;
