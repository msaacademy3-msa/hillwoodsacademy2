import { Router } from "express";
import Inquiry from "../models/Inquiry.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { studentName, parentName, grade, branch, phone, email, message } =
      req.body;

    if (!studentName || !parentName || !grade || !phone || !email) {
      return res
        .status(400)
        .json({ error: "Please fill in all required admission fields." });
    }

    const inquiry = await Inquiry.create({
      studentName,
      parentName,
      grade,
      branch: branch || "3rd Branch: Hillwoods Academy (Saket Nagar)",
      phone,
      email,
      message: message || "",
    });

    return res.status(201).json(inquiry);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.get("/", requireAdminKey, async (_req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return res.json(inquiries);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.patch("/:id", requireAdminKey, async (req, res) => {
  try {
    const { status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!inquiry) {
      return res.status(404).json({ error: "Inquiry not found." });
    }
    return res.json(inquiry);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

export default router;
