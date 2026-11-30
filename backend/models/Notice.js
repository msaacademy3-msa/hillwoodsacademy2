import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Notice title is required"],
      trim: true,
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    badge: {
      type: String,
      default: "Notice",
      trim: true,
    },
    date: {
      type: String,
      default: () => new Date().toISOString().split("T")[0],
    },
    content: {
      type: String,
      required: [true, "Notice content is required"],
      trim: true,
    },
    link: {
      type: String,
      default: "",
      trim: true,
    },
    linkText: {
      type: String,
      default: "",
      trim: true,
    },
    isUrgent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Notice", noticeSchema);
