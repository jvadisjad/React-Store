
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';

const LoginCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: '450px',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
}));

export default function Login() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [emailError, setEmailError] = React.useState(false);
  const [passwordError, setPasswordError] = React.useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validPassword = password.length >= 6;

    setEmailError(!validEmail);
    setPasswordError(!validPassword);

    if (validEmail && validPassword) {
      alert('Login Successful!');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
      }}
    >
      <LoginCard>
        <Typography component="h1" variant="h4" textAlign="center">
          Sign in
        </Typography>

        <Typography color="text.secondary" textAlign="center">
          Welcome back to our store
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setEmailError(false);
              }}
              error={emailError}
              helperText={emailError ? 'Enter a valid email address.' : ''}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setPasswordError(false);
              }}
              error={passwordError}
              helperText={
                passwordError
                  ? 'Password must be at least 6 characters.'
                  : ''
              }
            />

            <FormControlLabel
              control={<Checkbox />}
              label="Remember me"
            />

            <Button type="submit" variant="contained" fullWidth size="large">
              Sign in
            </Button>
          </Stack>
        </Box>

        <Typography textAlign="center" variant="body2">
          Don't have an account? Sign up
        </Typography>
      </LoginCard>
    </Box>
  );
}

