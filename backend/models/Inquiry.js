import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    parentName: {
      type: String,
      required: [true, "Parent/Guardian name is required"],
      trim: true,
    },
    grade: {
      type: String,
      required: [true, "Grade is required"],
      trim: true,
    },
    branch: {
      type: String,
      default: "3rd Branch: Hillwoods Academy (Saket Nagar)",
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["New Inquiry", "Contacted", "Visit Scheduled", "Enrolled"],
      default: "New Inquiry",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
