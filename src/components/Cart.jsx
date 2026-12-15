
import { useContext } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function Cart() {
  const { cartItem, setCartItem, products, setProducts } =
    useContext(CartContext);

  const totalPrice = cartItem.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cancelShopping = () => {
    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        const cartProduct = cartItem.find(
          (item) => item.id === product.id
        );

        return cartProduct
          ? { ...product, stock: product.stock + cartProduct.quantity }
          : product;
      })
    );

    setCartItem([]);
  };

  return (
    <Box sx={{ width: '90%', maxWidth: 1100, mx: 'auto', my: 5 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Shopping Cart
      </Typography>

      {cartItem.length === 0 ? (
  <Box>
    <Typography sx={{ mb: 2 }}>
      Your cart is empty.
    </Typography>

    <Button
      variant="contained"
      component={Link}
      to="/"
    >
      Continue Shopping
    </Button>
  </Box>
        
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell align="right">Price</TableCell>
                  <TableCell align="right">Quantity</TableCell>
                  <TableCell align="right">Total</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {cartItem.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box
                          component="img"
                          src={item.image}
                          alt={item.name}
                          sx={{ width: 65, height: 65, objectFit: 'cover' }}
                        />
                        {item.name}
                      </Box>
                    </TableCell>

                    <TableCell align="right">
                      {item.price.toLocaleString()}
                    </TableCell>

                    <TableCell align="right">
                      {item.quantity}
                    </TableCell>

                    <TableCell align="right">
                      {(item.price * item.quantity).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3 }}>
            <Typography variant="h6">
              Total: {totalPrice.toLocaleString()} T
            </Typography>

            <Button
              variant="contained"
              color="error"
              onClick={cancelShopping}
            >
              Cancel Shopping
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
}
