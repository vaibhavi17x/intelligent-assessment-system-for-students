# Three-Portal Authentication System - Manual Testing Guide

## Overview
This guide provides comprehensive manual testing procedures for the three-portal authentication system (Student, Teacher, and Admin portals).

## Test Environment Setup

### Prerequisites
1. PostgreSQL database running
2. Node.js 18+ installed
3. Project dependencies installed (`npm install`)

### Database Setup
```bash
# Run database migrations
npm run db:migrate

# Generate Prisma client
npm run db:generate

# Seed database with test accounts
npm run db:seed
```

### Start Servers
```bash
# Terminal 1: Start backend
cd backend
npm run dev:backend

# Terminal 2: Start frontend
cd frontend
npm run dev:frontend
```

### Test Accounts
After running the seed script, the following demo accounts will be created:

| Role | Email | Password |
|------|-------|----------|
| Student | student.demo@example.test | StudentDemo@123 |
| Teacher | teacher.demo@example.test | StudentDemo@123 |
| Admin | admin.demo@example.test | StudentDemo@123 |

Additional test accounts (password: Test1234):
- admin@example.com (Admin)
- teacher1@example.com, teacher2@example.com (Teachers)
- student1@example.com, student2@example.com, student3@example.com (Students)

---

## Test Cases

### Portal Selection Page

#### TEST-001: Portal Selection Page Displays Correctly
- **Objective**: Verify portal selection page shows all three portals
- **Preconditions**: Application running, user logged out
- **Steps**:
  1. Navigate to `http://localhost:5173`
  2. Verify page title: "Intelligent Assessment System"
  3. Verify subtitle: "Select your portal to continue"
  4. Verify three cards displayed: Student Portal, Teacher Portal, Admin Portal
  5. Verify each card has appropriate icon and description
  6. Verify each card has "Enter Portal" button
- **Expected Result**: All three portals displayed with correct icons, descriptions, and buttons
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-002: Portal Navigation
- **Objective**: Verify clicking portal cards navigates to correct login pages
- **Preconditions**: Portal selection page displayed
- **Steps**:
  1. Click Student Portal card
  2. Verify URL changes to `/student/login`
  3. Navigate back to portal selection
  4. Click Teacher Portal card
  5. Verify URL changes to `/teacher/login`
  6. Navigate back to portal selection
  7. Click Admin Portal card
  8. Verify URL changes to `/admin/login`
- **Expected Result**: Each portal navigates to its respective login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

### Student Portal Login Tests

#### TEST-003: Student Login with Valid Credentials
- **Objective**: Verify student can login through student portal
- **Preconditions**: Student account exists, backend running
- **Test Account**: student.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/student/login`
  2. Verify page title: "Student Login"
  3. Verify School icon displayed
  4. Enter email: `student.demo@example.test`
  5. Enter password: `StudentDemo@123`
  6. Click "Sign In" button
  7. Wait for login to complete
- **Expected Result**:
  - Redirected to `/student/dashboard`
  - Dashboard shows "Student Dashboard" header
  - User profile information displayed
  - Student role shown
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-004: Student Login with Invalid Credentials
- **Objective**: Verify login fails with invalid credentials
- **Preconditions**: Student login page displayed
- **Steps**:
  1. Navigate to `/student/login`
  2. Enter email: `student.demo@example.test`
  3. Enter password: `WrongPassword123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected
  - Stay on login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-005: Student Cannot Login Through Teacher Portal
- **Objective**: Verify student role cannot authenticate through teacher portal
- **Preconditions**: Student account exists
- **Test Account**: student.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/teacher/login`
  2. Enter email: `student.demo@example.test`
  3. Enter password: `StudentDemo@123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected to teacher dashboard
  - Stay on teacher login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-006: Student Cannot Login Through Admin Portal
- **Objective**: Verify student role cannot authenticate through admin portal
- **Preconditions**: Student account exists
- **Test Account**: student.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/admin/login`
  2. Enter email: `student.demo@example.test`
  3. Enter password: `StudentDemo@123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected to admin dashboard
  - Stay on admin login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-007: Student Logout
- **Objective**: Verify student can logout successfully
- **Preconditions**: Student logged in
- **Steps**:
  1. On student dashboard, click "Logout" button
  2. Wait for logout to complete
- **Expected Result**:
  - Redirected to portal selection page (`/`)
  - No token in localStorage
  - Cannot access protected routes
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-008: Student Dashboard Access
- **Objective**: Verify student can access their dashboard
- **Preconditions**: Student logged in
- **Steps**:
  1. Navigate to `/student/dashboard`
  2. Verify dashboard displays correctly
  3. Verify profile information shown
  4. Verify quick actions available
- **Expected Result**: Student dashboard displays with profile info and actions
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-009: Student Cannot Access Teacher Dashboard
- **Objective**: Verify student cannot access teacher dashboard
- **Preconditions**: Student logged in
- **Steps**:
  1. As logged-in student, manually navigate to `/teacher/dashboard`
- **Expected Result**:
  - Redirected to student dashboard
  - Error message not shown (silent redirect)
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-010: Student Cannot Access Admin Dashboard
- **Objective**: Verify student cannot access admin dashboard
- **Preconditions**: Student logged in
- **Steps**:
  1. As logged-in student, manually navigate to `/admin/dashboard`
- **Expected Result**:
  - Redirected to student dashboard
  - Error message not shown (silent redirect)
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

### Teacher Portal Login Tests

#### TEST-011: Teacher Login with Valid Credentials
- **Objective**: Verify teacher can login through teacher portal
- **Preconditions**: Teacher account exists, backend running
- **Test Account**: teacher.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/teacher/login`
  2. Verify page title: "Teacher Login"
  3. Verify Person icon displayed
  4. Enter email: `teacher.demo@example.test`
  5. Enter password: `StudentDemo@123`
  6. Click "Sign In" button
  7. Wait for login to complete
- **Expected Result**:
  - Redirected to `/teacher/dashboard`
  - Dashboard shows "Teacher Dashboard" header
  - User profile information displayed
  - Teacher role shown
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-012: Teacher Login with Invalid Credentials
- **Objective**: Verify login fails with invalid credentials
- **Preconditions**: Teacher login page displayed
- **Steps**:
  1. Navigate to `/teacher/login`
  2. Enter email: `teacher.demo@example.test`
  3. Enter password: `WrongPassword123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected
  - Stay on login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-013: Teacher Cannot Login Through Student Portal
- **Objective**: Verify teacher role cannot authenticate through student portal
- **Preconditions**: Teacher account exists
- **Test Account**: teacher.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/student/login`
  2. Enter email: `teacher.demo@example.test`
  3. Enter password: `StudentDemo@123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected to student dashboard
  - Stay on student login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-014: Teacher Cannot Login Through Admin Portal
- **Objective**: Verify teacher role cannot authenticate through admin portal
- **Preconditions**: Teacher account exists
- **Test Account**: teacher.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/admin/login`
  2. Enter email: `teacher.demo@example.test`
  3. Enter password: `StudentDemo@123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected to admin dashboard
  - Stay on admin login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-015: Teacher Logout
- **Objective**: Verify teacher can logout successfully
- **Preconditions**: Teacher logged in
- **Steps**:
  1. On teacher dashboard, click "Logout" button
  2. Wait for logout to complete
- **Expected Result**:
  - Redirected to portal selection page (`/`)
  - No token in localStorage
  - Cannot access protected routes
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-016: Teacher Dashboard Access
- **Objective**: Verify teacher can access their dashboard
- **Preconditions**: Teacher logged in
- **Steps**:
  1. Navigate to `/teacher/dashboard`
  2. Verify dashboard displays correctly
  3. Verify profile information shown
  4. Verify quick actions available
- **Expected Result**: Teacher dashboard displays with profile info and actions
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-017: Teacher Cannot Access Student Dashboard
- **Objective**: Verify teacher cannot access student dashboard
- **Preconditions**: Teacher logged in
- **Steps**:
  1. As logged-in teacher, manually navigate to `/student/dashboard`
- **Expected Result**:
  - Redirected to teacher dashboard
  - Error message not shown (silent redirect)
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-018: Teacher Cannot Access Admin Dashboard
- **Objective**: Verify teacher cannot access admin dashboard
- **Preconditions**: Teacher logged in
- **Steps**:
  1. As logged-in teacher, manually navigate to `/admin/dashboard`
- **Expected Result**:
  - Redirected to teacher dashboard
  - Error message not shown (silent redirect)
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

### Admin Portal Login Tests

#### TEST-019: Admin Login with Valid Credentials
- **Objective**: Verify admin can login through admin portal
- **Preconditions**: Admin account exists, backend running
- **Test Account**: admin.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/admin/login`
  2. Verify page title: "Admin Login"
  3. Verify AdminPanelSettings icon displayed
  4. Enter email: `admin.demo@example.test`
  5. Enter password: `StudentDemo@123`
  6. Click "Sign In" button
  7. Wait for login to complete
- **Expected Result**:
  - Redirected to `/admin/dashboard`
  - Dashboard shows "Admin Dashboard" header
  - User profile information displayed
  - Admin role shown
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-020: Admin Login with Invalid Credentials
- **Objective**: Verify login fails with invalid credentials
- **Preconditions**: Admin login page displayed
- **Steps**:
  1. Navigate to `/admin/login`
  2. Enter email: `admin.demo@example.test`
  3. Enter password: `WrongPassword123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected
  - Stay on login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-021: Admin Cannot Login Through Student Portal
- **Objective**: Verify admin role cannot authenticate through student portal
- **Preconditions**: Admin account exists
- **Test Account**: admin.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/student/login`
  2. Enter email: `admin.demo@example.test`
  3. Enter password: `StudentDemo@123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected to student dashboard
  - Stay on student login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-022: Admin Cannot Login Through Teacher Portal
- **Objective**: Verify admin role cannot authenticate through teacher portal
- **Preconditions**: Admin account exists
- **Test Account**: admin.demo@example.test / StudentDemo@123
- **Steps**:
  1. Navigate to `/teacher/login`
  2. Enter email: `admin.demo@example.test`
  3. Enter password: `StudentDemo@123`
  4. Click "Sign In" button
- **Expected Result**:
  - Error message displayed: "Invalid credentials"
  - Not redirected to teacher dashboard
  - Stay on teacher login page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-023: Admin Logout
- **Objective**: Verify admin can logout successfully
- **Preconditions**: Admin logged in
- **Steps**:
  1. On admin dashboard, click "Logout" button
  2. Wait for logout to complete
- **Expected Result**:
  - Redirected to portal selection page (`/`)
  - No token in localStorage
  - Cannot access protected routes
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-024: Admin Dashboard Access
- **Objective**: Verify admin can access their dashboard
- **Preconditions**: Admin logged in
- **Steps**:
  1. Navigate to `/admin/dashboard`
  2. Verify dashboard displays correctly
  3. Verify profile information shown
  4. Verify quick actions available
- **Expected Result**: Admin dashboard displays with profile info and actions
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-025: Admin Cannot Access Student Dashboard
- **Objective**: Verify admin cannot access student dashboard
- **Preconditions**: Admin logged in
- **Steps**:
  1. As logged-in admin, manually navigate to `/student/dashboard`
- **Expected Result**:
  - Redirected to admin dashboard
  - Error message not shown (silent redirect)
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-026: Admin Cannot Access Teacher Dashboard
- **Objective**: Verify admin cannot access teacher dashboard
- **Preconditions**: Admin logged in
- **Steps**:
  1. As logged-in admin, manually navigate to `/teacher/dashboard`
- **Expected Result**:
  - Redirected to admin dashboard
  - Error message not shown (silent redirect)
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

### Shared Functionality Tests

#### TEST-027: Password Show/Hide Toggle
- **Objective**: Verify password visibility toggle works on all login pages
- **Preconditions**: Any login page displayed
- **Steps**:
  1. Navigate to `/student/login`
  2. Enter password
  3. Click eye icon to show password
  4. Verify password is visible
  5. Click eye icon again to hide password
  6. Verify password is hidden
  7. Repeat for teacher and admin login pages
- **Expected Result**: Password visibility toggles correctly on all portals
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-028: Loading State
- **Objective**: Verify loading state displayed during login
- **Preconditions**: Any login page displayed
- **Steps**:
  1. Navigate to `/student/login`
  2. Enter credentials
  3. Click "Sign In"
  4. Verify button shows "Signing in..." and is disabled
  5. Wait for response
- **Expected Result**: Button shows loading state and is disabled
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-029: Back to Portal Selection Link
- **Objective**: Verify back link works on all login pages
- **Preconditions**: Any login page displayed
- **Steps**:
  1. Navigate to `/student/login`
  2. Click "← Back to Portal Selection"
  3. Verify navigated to `/`
  4. Repeat for teacher and admin login pages
- **Expected Result**: All login pages have working back link to portal selection
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-030: Registration Link (Student Only)
- **Objective**: Verify registration link only on student login page
- **Preconditions**: Login pages displayed
- **Steps**:
  1. Navigate to `/student/login`
  2. Verify "Register here" link exists
  3. Navigate to `/teacher/login`
  4. Verify no registration link (or text says contact admin)
  5. Navigate to `/admin/login`
  6. Verify no registration link (or text says restricted access)
- **Expected Result**: Only student portal has registration link
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

### Backend API Tests (using curl or Postman)

#### TEST-031: Login API with Portal Parameter
- **Objective**: Verify login API accepts and validates portal parameter
- **Preconditions**: Backend running
- **Steps**:
  ```bash
  curl -X POST http://localhost:3001/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"student.demo@example.test","password":"StudentDemo@123","portal":"STUDENT"}'
  ```
- **Expected Result**: 200 OK with token and user data
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-032: Login API with Mismatched Portal
- **Objective**: Verify login API rejects mismatched portal
- **Preconditions**: Backend running
- **Steps**:
  ```bash
  curl -X POST http://localhost:3001/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"student.demo@example.test","password":"StudentDemo@123","portal":"TEACHER"}'
  ```
- **Expected Result**: 401 Unauthorized
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-033: Login API without Portal (Backward Compatibility)
- **Objective**: Verify login API works without portal parameter
- **Preconditions**: Backend running
- **Steps**:
  ```bash
  curl -X POST http://localhost:3001/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"student.demo@example.test","password":"StudentDemo@123"}'
  ```
- **Expected Result**: 200 OK with token and user data
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

### Security Tests

#### TEST-034: Session Expiration
- **Objective**: Verify expired token is rejected
- **Preconditions**: User logged in with valid token
- **Steps**:
  1. Login as student
  2. Manually modify token in localStorage to an expired or invalid token
  3. Try to access `/student/dashboard`
  4. Refresh page
- **Expected Result**: Redirected to portal selection page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-035: Direct URL Access Protection
- **Objective**: Verify protected routes cannot be accessed without authentication
- **Preconditions**: User logged out
- **Steps**:
  1. Navigate to `/student/dashboard` directly
  2. Navigate to `/teacher/dashboard` directly
  3. Navigate to `/admin/dashboard` directly
- **Expected Result**: All redirect to portal selection page
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

#### TEST-036: Browser Refresh Maintains Session
- **Objective**: Verify session persists after page refresh
- **Preconditions**: User logged in
- **Steps**:
  1. Login as student
  2. Navigate to student dashboard
  3. Refresh browser page
- **Expected Result**: User remains logged in on dashboard
- **Actual Result**: ___________________
- **Status**: [ ] PASS [ ] FAIL

---

## Test Summary

### Total Tests: 36
### Passed: ___
### Failed: ___
### Blocked: ___

### Portal-Role Matrix Results

| Account Role | Student Portal | Teacher Portal | Admin Portal |
|--------------|----------------|----------------|--------------|
| STUDENT      | [ ] PASS       | [ ] PASS       | [ ] PASS      |
| TEACHER      | [ ] PASS       | [ ] PASS       | [ ] PASS      |
| ADMIN        | [ ] PASS       | [ ] PASS       | [ ] PASS      |

### Notes and Issues
_______________________________________________________________
_______________________________________________________________
_______________________________________________________________

### Tester Information
- **Tester Name**: ___________________
- **Test Date**: ___________________
- **Environment**: Development / Staging / Production
- **Browser**: ___________________
- **OS**: ___________________
