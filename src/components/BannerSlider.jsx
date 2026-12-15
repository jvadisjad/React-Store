
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MobileStepper from '@mui/material/MobileStepper';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
const slides = [
  {
    image: '/imags/banner1.jpg',
    title: 'Banner 1',
  },
  {
    image: '/imags/banner2.jpg',
    title: 'Banner 2',
  },
  {
    image: '/imags/banner3.jpg',
    title: 'Banner 3',
  },
];

export default function BannerSlider() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prev) => prev +1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev -1);
  };
  React.useEffect(() => {
  const timer = setInterval(() => {
    setActiveStep((prev) => (prev + 1) % slides.length);
  }, 4000);

  return () => clearInterval(timer);
}, []);

  return (
    <Box sx={{ width: '100%', maxWidth: 1200, mx: 'auto', my: 3 }}>
      <Box
        component="img"
        src={slides[activeStep].image}
        alt={slides[activeStep].title}
      sx={{
  width: '100%',
  height: { xs: 200, sm: 300, md: 420 },
  objectFit: 'cover',
  display: 'block',
  borderRadius: 2,
  bgcolor: '#f5f5f5',
}}
      />

      <MobileStepper
        variant="dots"
        steps={slides.length}
        position="static"
        activeStep={activeStep}
        sx={{ justifyContent: 'space-between' }}
        nextButton={
          <Button
            size="small"
            onClick={handleNext}
            disabled={activeStep === slides.length - 1}
          >
            Next
            {theme.direction === 'rtl' ? (
              <KeyboardArrowLeft />
            ) : (
              <KeyboardArrowRight />
            )}
          </Button>
        }
        backButton={
          <Button
            size="small"
            onClick={handleBack}
            disabled={activeStep === 0}
          >
            {theme.direction === 'rtl' ? (
              <KeyboardArrowRight />
            ) : (
              <KeyboardArrowLeft />
            )}
            Back
          </Button>
        }
      />
    </Box>
  );
}
