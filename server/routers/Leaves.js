import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

import { AddEmployeeLeave, getLeave, getAllLeave, getLeaveById, updateLeaveStatus, getLeavesByEmployeeId } from '../controllers/leaveController.js'

const router = express.Router();

//employee
router.post("/add", authMiddleware, AddEmployeeLeave); // add employee leave
router.get("/", authMiddleware, getLeave);      // Employee – own leaves


// Admin
router.get("/all", authMiddleware, getAllLeave);
router.get("/:id", authMiddleware, getLeaveById);
router.put("/update/:id", authMiddleware, updateLeaveStatus);
router.get("/employee/:id", authMiddleware, getLeavesByEmployeeId);



export default router;