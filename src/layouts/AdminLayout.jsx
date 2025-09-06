import React from 'react';
import { Outlet, Link as RouterLink } from 'react-router-dom';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, CssBaseline } from '@mui/material';
import { Dashboard as DashboardIcon, People as PeopleIcon, Assignment as AssignmentIcon, Book as BookIcon, MonetizationOn as MonetizationOnIcon } from '@mui/icons-material'; // 1. Import new icon

const drawerWidth = 240;

const AdminLayout = () => {
  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin' },
    { text: 'Tutor Management', icon: <PeopleIcon />, path: '/admin/tutors' },
    { text: 'Tuition Requests', icon: <AssignmentIcon />, path: '/admin/requests' },
    { text: 'Content Management', icon: <BookIcon />, path: '/admin/content' },
    { text: 'Financials', icon: <MonetizationOnIcon />, path: '/admin/financials' }, // 2. Add new menu item
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px`, backgroundColor: '#1a2035' }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            AspireSetGO Admin Console
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#1a2035',
            color: '#fff',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar />
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton component={RouterLink} to={item.path}>
                <ListItemIcon sx={{ color: '#D4AF37' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;