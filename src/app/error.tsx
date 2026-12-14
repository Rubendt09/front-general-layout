'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Box
      sx={{
        py: 12,
        gap: 2,
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Typography variant="h3">Something went wrong!</Typography>
      <Typography sx={{ color: 'text.secondary' }}>{error.message}</Typography>
      <Button variant="contained" color="inherit" onClick={reset}>
        Try again
      </Button>
    </Box>
  );
}
