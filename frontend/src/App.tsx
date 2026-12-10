import { Routes, Route } from 'react-router-dom';
import { useAuth } from './contexts/useAuth';
import PortalSelection from './pages/PortalSelection';
import StudentLogin from './pages/StudentLogin';
import TeacherLogin from './pages/TeacherLogin';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import TeacherRegister from './pages/TeacherRegister';
import AdminRegister from './pages/AdminRegister';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ChangePassword from './pages/ChangePassword';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { Container, Typography, Box, CircularProgress } from '@mui/material';

function App() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Routes>
      {/* Portal Selection */}
      <Route path="/" element={<PortalSelection />} />

      {/* Login Portals */}
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/teacher/login" element={<TeacherLogin />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Registration Portals */}
      <Route path="/register" element={<Register />} />
      <Route path="/teacher/register" element={<TeacherRegister />} />
      <Route path="/admin/register" element={<AdminRegister />} />

      {/* Role-Specific Dashboards */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute requiredRoles={['STUDENT']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute requiredRoles={['TEACHER']}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute requiredRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Shared Pages */}
      <Route
        path="/change-password"
        element={
          <ProtectedRoute>
            <ChangePassword />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Legacy route for backward compatibility */}
      <Route path="/login" element={<PortalSelection />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route
        path="*"
        element={
          <Container maxWidth="lg">
            <Box sx={{ mt: 4, mb: 4 }}>
              <Typography variant="h4" component="h1" gutterBottom>
                Intelligent Assessment System
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Three-Portal Authentication System
              </Typography>
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  System Status
                </Typography>
                <Typography variant="body2">
                  Frontend: React + TypeScript + Material-UI - Configured
                </Typography>
                <Typography variant="body2">
                  Backend: Express.js + TypeScript - Configured
                </Typography>
                <Typography variant="body2">
                  Database: PostgreSQL + Prisma - Schema Defined
                </Typography>
                <Typography variant="body2">
                  Architecture: Layered architecture with clear boundaries - Defined
                </Typography>
                <Typography variant="body2">
                  Authentication: JWT-based authentication - Implemented
                </Typography>
                <Typography variant="body2">
                  Authorization: Role-based access control - Implemented
                </Typography>
                <Typography variant="body2">
                  Three-Portal System: Student, Teacher, Admin - Implemented
                </Typography>
              </Box>
            </Box>
          </Container>
        }
      />
    </Routes>
  );
}

export default App;
