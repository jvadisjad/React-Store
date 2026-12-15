import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: '#171717',
        color: '#FFFFFF',
        padding: 4,
        textAlign: 'center',
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        Store
      </Typography>
      <Typography 
      variant="h6"
      sx={{color:'#D32F2F',mt:2}}
    >
      Contact Us
      <Typography variant="body2" sx={{mt:1}}>
        Email: jvadisjad@gmail.com
      </Typography>
      <Typography variant="body2" sx={{mt:1}}>
         Phone: 9963271354
      </Typography>
     </Typography>
    </Box>
  );
}