import { Router, Request, Response } from "express";
import { requireAuth, AuthenticatedRequest } from "../middleware/requireAuth";

const router = Router();

/**
 * @route GET /api/v1/auth/me
 * @desc Get current authenticated user details
 * @access Private
 */
router.get("/me", requireAuth, (req: AuthenticatedRequest, res: Response) => {
  res.json({
    success: true,
    user: req.user,
  });
});

export const authRoutes = router;
