import { Router } from "express";
import Notice from "../models/Notice.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    return res.json(notices);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post("/", requireAdminKey, async (req, res) => {
  try {
    const { title, category, badge, date, content, link, linkText, isUrgent } =
      req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ error: "Title and notice content are required." });
    }

    const notice = await Notice.create({
      title,
      category: category || "General",
      badge: badge || "Notice",
      date: date || new Date().toISOString().split("T")[0],
      content,
      link: link || "",
      linkText: linkText || "",
      isUrgent: Boolean(isUrgent),
    });

    return res.status(201).json(notice);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", requireAdminKey, async (req, res) => {
  try {
    const deleted = await Notice.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Notice not found." });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

export default router;
