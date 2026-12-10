import { Router, Response, NextFunction } from 'express';

import { prisma } from '../lib/database';
import { AppError, ErrorType } from '../middleware/errorHandler';
import { AuthRequest, authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/authorization';
import { logger } from '../lib/logger';
import { authService } from '../services/auth/authService';
import { z } from 'zod';

const router = Router();

// Validation schemas
const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().min(1, 'Last name is required').max(100),
  role: z.enum(['STUDENT', 'TEACHER', 'ADMIN']),
});

const updateUserStatusSchema = z.object({
  isActive: z.boolean(),
});

const updateUserRoleSchema = z.object({
  role: z.enum(['STUDENT', 'TEACHER', 'ADMIN']),
});

/**
 * GET /api/v1/admin/users
 * List all users (Admin only)
 */
router.get(
  '/users',
  authenticate,
  requireAdmin,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { role, isActive } = req.query;

      const where: Record<string, unknown> = {};
      if (role) {
        where.role = role;
      }
      if (isActive !== undefined) {
        where.isActive = isActive === 'true';
      }

      const users = await prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: 'desc' },
      });

      logger.authEvent('Admin listed users', {
        adminId: req.user?.id,
        count: users.length,
      });

      res.status(200).json({
        success: true,
        data: { users },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/v1/admin/users/:id
 * Get user by ID (Admin only)
 */
router.get(
  '/users/:id',
  authenticate,
  requireAdmin,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      if (!user) {
        throw new AppError(ErrorType.NOT_FOUND_ERROR, 'User not found', 404);
      }

      logger.authEvent('Admin viewed user', {
        adminId: req.user?.id,
        userId: id,
      });

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * POST /api/v1/admin/users
 * Create a new user (Admin only)
 */
router.post(
  '/users',
  authenticate,
  requireAdmin,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const body = createUserSchema.parse(req.body);

      const existingUser = await prisma.user.findUnique({
        where: { email: body.email },
      });

      if (existingUser) {
        throw new AppError(
          ErrorType.BUSINESS_RULE_ERROR,
          'Email already registered',
          409
        );
      }

      const hashedPassword = await authService.hashPassword(body.password);

      const user = await prisma.user.create({
        data: {
          email: body.email,
          password: hashedPassword,
          firstName: body.firstName,
          lastName: body.lastName,
          role: body.role,
          isActive: true,
        },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
        },
      });

      logger.authEvent('Admin created user', {
        adminId: req.user?.id,
        userId: user.id,
        role: user.role,
      });

      res.status(201).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/v1/admin/users/:id/status
 * Update user status (Admin only)
 */
router.put(
  '/users/:id/status',
  authenticate,
  requireAdmin,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const body = updateUserStatusSchema.parse(req.body);

      if (id === req.user?.id) {
        throw new AppError(
          ErrorType.BUSINESS_RULE_ERROR,
          'Cannot deactivate your own account',
          400
        );
      }

      const user = await prisma.user.findUnique({
        where: { id },
      });

      if (!user) {
        throw new AppError(ErrorType.NOT_FOUND_ERROR, 'User not found', 404);
      }

      const updatedUser = await prisma.user.update({
        where: { id },
        data: { isActive: body.isActive },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      logger.authEvent('Admin updated user status', {
        adminId: req.user?.id,
        userId: id,
        isActive: body.isActive,
      });

      res.status(200).json({
        success: true,
        data: { user: updatedUser },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/v1/admin/users/:id/role
 * Update user role (Admin only)
 */
router.put(
  '/users/:id/role',
  authenticate,
  requireAdmin,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const body = updateUserRoleSchema.parse(req.body);

      if (id === req.user?.id) {
        throw new AppError(
          ErrorType.BUSINESS_RULE_ERROR,
          'Cannot change your own role',
          400
        );
      }

      const user = await prisma.user.findUnique({
        where: { id },
      });

      if (!user) {
        throw new AppError(ErrorType.NOT_FOUND_ERROR, 'User not found', 404);
      }

      const updatedUser = await prisma.user.update({
        where: { id },
        data: { role: body.role },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      logger.authEvent('Admin updated user role', {
        adminId: req.user?.id,
        userId: id,
        newRole: body.role,
      });

      res.status(200).json({
        success: true,
        data: { user: updatedUser },
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/v1/admin/users/:id
 * Delete user (Admin only)
 */
router.delete(
  '/users/:id',
  authenticate,
  requireAdmin,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      if (id === req.user?.id) {
        throw new AppError(
          ErrorType.BUSINESS_RULE_ERROR,
          'Cannot delete your own account',
          400
        );
      }

      const user = await prisma.user.findUnique({
        where: { id },
      });

      if (!user) {
        throw new AppError(ErrorType.NOT_FOUND_ERROR, 'User not found', 404);
      }

      await prisma.user.delete({
        where: { id },
      });

      logger.authEvent('Admin deleted user', {
        adminId: req.user?.id,
        userId: id,
      });

      res.status(200).json({
        success: true,
        data: { message: 'User deleted successfully' },
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
