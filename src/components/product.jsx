
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useContext, useState } from 'react';
import { CartContext } from './CartContext';

export default function Products() {
  const { products, addToCart } = useContext(CartContext);

  const [quantities, setQuantities] = useState({});

  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] ?? 1;

    const success = addToCart(product, quantity);

    if (success) {
      setQuantities((prev) => ({
        ...prev,
        [product.id]: 1,
      }));
    }
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          sm: 'repeat(4, minmax(0, 1fr))',
          md: 'repeat(4, minmax(0, 1fr))',
        },
        gap: { xs: 2, md: 4},
        p: { xs: 2, md: 2 },
        width:'100%',
        maxWidth: 1600,
        mx: 'auto',
      
      }}

    >
      {products.map((product) => {
        const quantity = quantities[product.id] ?? 1;

        return (
          <Card
            key={product.id}
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 3,
              overflow: 'hidden',
              boxShadow: 2,
              transition: 'all 0.3s ease',

              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: 6,
                
              },
            }}
          >
            <CardMedia
              component="img"
              image={product.image}
              alt={product.name}
              sx={{
                height: 370,
                width: '100%',
              }}
            />

            <CardContent sx={{ flexGrow: 1 }}>
              <Typography gutterBottom variant="h6" fontWeight="bold">
                {product.name}
              </Typography>

              <Typography variant="body1" fontWeight="bold" sx={{ mb: 1 }}>
                {product.price.toLocaleString()} t
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: product.stock > 0 ? 'success.main' : 'error.main',
                }}
              >
                {product.stock > 0
                  ? `In Stock: ${product.stock}`
                  : 'Out of Stock'}
              </Typography>
            </CardContent>

            <CardActions
              sx={{
                p: 2,
                pt: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
              }}
            >
              <ButtonGroup
                variant="outlined"
                size="small"
                fullWidth
                aria-label="Product quantity"
              >
                <Button
                  disabled={product.stock <= 0 || quantity <= 1}
                  onClick={() =>
                    setQuantities((prev) => ({
                      ...prev,
                      [product.id]: quantity - 1,
                    }))
                  }
                >
                  <RemoveIcon fontSize="small" />
                </Button>

                <Button
                  disabled
                  sx={{
                    color: 'text.primary !important',
                    opacity: '1 !important',
                    minWidth: '45px',
                  }}
                >
                  {quantity}
                </Button>

                <Button
                  disabled={product.stock <= 0 || quantity >= product.stock}
                  onClick={() =>
                    setQuantities((prev) => ({
                      ...prev,
                      [product.id]: quantity + 1,
                    }))
                  }
                >
                  <AddIcon fontSize="small" />
                </Button>
              </ButtonGroup>

              <Button
                variant="contained"
                fullWidth
                disabled={product.stock <= 0}
                onClick={() => handleAddToCart(product)}
                sx={{
                  borderRadius: 2,
                  py: 1.2,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  boxShadow: 'none',
                  backgroundColor: '#D32F2F',

                  '&:hover': {
                    backgroundColor: '#B71C1C',
                    boxShadow: 'none',
                  },

                  '&.Mui-disabled': {
                    backgroundColor: '#e0e0e0',
                    color: '#888',
                  },
                }}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </CardActions>
          </Card>
        );
      })}
    </Box>
  );
}
