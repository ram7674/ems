import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {getAdminSummary } from '../controllers/adminSummary.js'

const router = express.Router();

router.get("/summary", authMiddleware, getAdminSummary);

export default router;