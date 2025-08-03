const Applicant = require("../models/Applicant.js");

// Create a new applicant
exports.createApplicant = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    // Check if applicant with this email already exists
    const existingApplicant = await Applicant.findOne({ email: email.toLowerCase() });
    if (existingApplicant) {
      return res.status(400).json({
        success: false,
        message: "An applicant with this email already exists"
      });
    }

    const applicant = new Applicant({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role
    });

    await applicant.save();

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: applicant
    });
  } catch (error) {
    console.error("Error creating applicant:", error);
    
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later."
    });
  }
};

// Get all applicants
exports.getApplicants = async (req, res) => {
  try {
    const applicants = await Applicant.find()
      .sort({ createdAt: -1 })
      .select("name email role createdAt");

    res.status(200).json({
      success: true,
      count: applicants.length,
      data: applicants
    });
  } catch (error) {
    console.error("Error fetching applicants:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch applicants. Please try again later."
    });
  }
};

// Get applicant by ID
exports.getApplicantById = async (req, res) => {
  try {
    const applicant = await Applicant.findById(req.params.id);
    
    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "Applicant not found"
      });
    }

    res.status(200).json({
      success: true,
      data: applicant
    });
  } catch (error) {
    console.error("Error fetching applicant:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch applicant. Please try again later."
    });
  }
};

// Delete applicant by ID
exports.deleteApplicant = async (req, res) => {
  try {
    const applicant = await Applicant.findByIdAndDelete(req.params.id);
    
    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "Applicant not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Applicant deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting applicant:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete applicant. Please try again later."
    });
  }
}; 