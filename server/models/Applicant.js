const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    minlength: [2, "Name must be at least 2 characters long"],
    maxlength: [50, "Name cannot exceed 50 characters"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email address"]
  },
  role: {
    type: String,
    required: [true, "Role is required"],
    enum: {
      values: ["Intern", "Volunteer"],
      message: "Role must be either 'Intern' or 'Volunteer'"
    }
  }
}, {
  timestamps: true
});

// Index for better query performance (only createdAt since email is already unique)
applicantSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Applicant", applicantSchema); 