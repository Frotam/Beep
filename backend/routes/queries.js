import express from "express";
import Summary from "../models/Query.js";
import { requireAuth } from "../middlewares/auth.js";

const router = express.Router();

// Seed sample queries for the authenticated company
router.post("/sample", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({ message: "Access denied. Company only." });
    }

    const { samples = [] } = req.body || {};

    // Provide a default sample if none provided
    const toInsert = (Array.isArray(samples) && samples.length ? samples : [
      {
        Url_call: "https://example.com/recording.wav",
        Call_data: "User asked about today’s menu and timings",
        Transcript: "User: Hello, what are today’s specials?\nAgent: We have...",
        Call_Summary: "Menu inquiry with no complaint"
      }
    ]).map((s) => ({
      companyId: req.user.companyId,
      Url_call: s.Url_call,
      Call_data: s.Call_data,
      Transcript: s.Transcript,
      Call_Summary: s.Call_Summary,
      Complaint_Summary: s.Complaint_Summary || "",
      Solved: false
    }));

    const created = await Summary.insertMany(toInsert);

    // Notify via socket for live update
    const io = req.app.get('io');
    created.forEach(q => io.emit('newQuery', { query: q, message: "New query received" }));

    res.status(201).json({ message: "Sample queries seeded", count: created.length, queries: created });
  } catch (error) {
    console.error("Error seeding sample queries:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get all unsolved queries (for employees)
router.get("/unsolved", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Access denied. Employees only." });
    }

    const queries = await Summary.find({ Solved: false, companyId: req.user.companyId })
      .sort({ createdAt: -1 })
      .select('-closedBy');

    res.json(queries);
  } catch (error) {
    console.error("Error fetching unsolved queries:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get all queries (for admin/company view)
router.get("/all", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({ message: "Access denied. Company only." });
    }

    const queries = await Summary.find({ companyId: req.user.companyId })
      .sort({ createdAt: -1 });

    res.json(queries);
  } catch (error) {
    console.error("Error fetching all queries:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Close a query
router.patch("/:queryId/close", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Access denied. Employees only." });
    }

    const { queryId } = req.params;
    const query = await Summary.findById(queryId);

    if (!query) {
      return res.status(404).json({ message: "Query not found" });
    }

    if (query.Solved) {
      return res.status(400).json({ message: "Query is already closed" });
    }

    // Update query as solved
    query.Solved = true;
    query.closedBy = {
      employeeId: req.user._id,
      employeeName: req.user.name,
      closedAt: new Date()
    };

    await query.save();

    // Emit real-time update to all connected clients
    const io = req.app.get('io');
    io.emit('queryClosed', { 
      queryId, 
      closedBy: req.user.name,
      message: `Query closed by ${req.user.name}`
    });

    res.json({ 
      message: "Query closed successfully",
      closedBy: req.user.name
    });
  } catch (error) {
    console.error("Error closing query:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get query details
router.get("/:queryId", requireAuth, async (req, res) => {
  try {
    const { queryId } = req.params;
    const query = await Summary.findById(queryId);

    if (!query) {
      return res.status(404).json({ message: "Query not found" });
    }

    res.json(query);
  } catch (error) {
    console.error("Error fetching query details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Create a new query (company can create; goes to Atlas if connected)
router.post("/", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "company") {
      return res.status(403).json({ message: "Access denied. Company only." });
    }

    const { Url_call, Call_data, Transcript, Call_Summary } = req.body;
    if (!Url_call || !Call_data || !Transcript || !Call_Summary) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newQuery = await Summary.create({
      companyId: req.user.companyId,
      Url_call,
      Call_data,
      Transcript,
      Call_Summary,
      Solved: false
    });

    const io = req.app.get('io');
    io.emit('newQuery', { query: newQuery, message: "New query received" });

    res.status(201).json(newQuery);
  } catch (error) {
    console.error("Error creating query:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
