import React from 'react';
import { Container, Typography, Box, Button, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

const PortalSelection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 8, mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Intelligent Assessment System
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 6 }}>
          Select your portal to continue
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
              }}
              onClick={() => navigate('/student/login')}
            >
              <CardContent sx={{ textAlign: 'center', py: 6 }}>
                <SchoolIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" component="h2" gutterBottom>
                  Student Portal
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Take assessments, submit assignments, view your results
                </Typography>
                <Button
                  variant="contained"
                  color="success"
                  sx={{ mt: 3 }}
                  onClick={() => navigate('/student/login')}
                >
                  Enter Portal
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
              }}
              onClick={() => navigate('/teacher/login')}
            >
              <CardContent sx={{ textAlign: 'center', py: 6 }}>
                <PersonIcon sx={{ fontSize: 80, color: 'warning.main', mb: 2 }} />
                <Typography variant="h5" component="h2" gutterBottom>
                  Teacher Portal
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Create assessments, review submissions, manage students
                </Typography>
                <Button
                  variant="contained"
                  color="warning"
                  sx={{ mt: 3 }}
                  onClick={() => navigate('/teacher/login')}
                >
                  Enter Portal
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
              }}
              onClick={() => navigate('/admin/login')}
            >
              <CardContent sx={{ textAlign: 'center', py: 6 }}>
                <AdminPanelSettingsIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
                <Typography variant="h5" component="h2" gutterBottom>
                  Admin Portal
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage users, configure system, view analytics
                </Typography>
                <Button
                  variant="contained"
                  color="error"
                  sx={{ mt: 3 }}
                  onClick={() => navigate('/admin/login')}
                >
                  Enter Portal
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default PortalSelection;
