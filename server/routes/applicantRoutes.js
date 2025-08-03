const express = require("express");
const router = express.Router();
const { 
  createApplicant, 
  getApplicants, 
  getApplicantById, 
  deleteApplicant 
} = require("../controllers/applicantController.js");

// Rate limiting middleware
const rateLimit = require("express-rate-limit");

const createApplicantLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: "Too many applications from this IP, please try again after 15 minutes"
  }
});

// Routes
router.post("/applicants", createApplicantLimiter, createApplicant);
router.get("/applicants", getApplicants);
router.get("/applicants/:id", getApplicantById);
router.delete("/applicants/:id", deleteApplicant);

module.exports = router; 