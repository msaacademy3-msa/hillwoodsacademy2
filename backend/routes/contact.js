import { Router } from "express";
import Contact from "../models/Contact.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, email, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Name, email, and message are required." });
    }

    const contact = await Contact.create({
      name,
      phone: phone || "",
      email,
      message,
    });

    return res.status(201).json(contact);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.get("/", requireAdminKey, async (_req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
