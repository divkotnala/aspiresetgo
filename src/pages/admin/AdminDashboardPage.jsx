import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';

const AdminDashboardPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography component="h2" variant="h6" color="primary" gutterBottom>
              Pending Tutors
            </Typography>
            <Typography component="p" variant="h4">
              12
            </Typography>
            <Typography color="text.secondary" sx={{ flex: 1 }}>
              awaiting verification
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
           <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography component="h2" variant="h6" color="primary" gutterBottom>
              Active Students
            </Typography>
            <Typography component="p" variant="h4">
              150
            </Typography>
            <Typography color="text.secondary" sx={{ flex: 1 }}>
              currently enrolled
            </Typography>
          </Paper>
        </Grid>
         <Grid item xs={12} md={4}>
           <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography component="h2" variant="h6" color="primary" gutterBottom>
              Open Requests
            </Typography>
            <Typography component="p" variant="h4">
              8
            </Typography>
            <Typography color="text.secondary" sx={{ flex: 1 }}>
              home tuitions to be matched
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboardPage;