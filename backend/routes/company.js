import express from "express";
import bcrypt from "bcryptjs";
import Company from "../models/Company.js";
import { signToken, requireAuth, requireRole } from "../middlewares/auth.js";
import Summary from "../models/Query.js";

const router = express.Router();

// Generate unique 4-digit registration number
async function generateRegistrationNumber() {
  let regNumber;
  let exists = true;
  
  while (exists) {
    regNumber = Math.floor(1000 + Math.random() * 9000).toString();
    exists = await Company.findOne({ registrationNumber: regNumber });
  }
  
  return regNumber;
}

/* 1) Company register */
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  // Check if email already exists
  const emailExists = await Company.findOne({ email: email.toLowerCase() });
  if (emailExists) return res.status(400).json({ message: "Email already registered" });

  // Generate unique registration number
  const registrationNumber = await generateRegistrationNumber();
  
  const hash = await bcrypt.hash(password, 10);
  const company = await Company.create({ 
    name, 
    email: email.toLowerCase(),
    registrationNumber, 
    password: hash 
  });
  
  // Seed default sample queries for the new company into local MongoDB
  try {
    const defaultSamples = [
      {
        Url_call: "https://example.com/recording.wav",
        Call_data: "User asked about today’s menu and timings",
        Transcript: "User: Hello, what are today’s specials?\\nAgent: We have...",
        Call_Summary: "Menu inquiry with no complaint",
        Complaint_Summary: ""
      }
    ];

    const docs = defaultSamples.map(s => ({
      companyId: company._id,
      Url_call: s.Url_call,
      Call_data: s.Call_data,
      Transcript: s.Transcript,
      Call_Summary: s.Call_Summary,
      Complaint_Summary: s.Complaint_Summary,
      Solved: false
    }));

    await Summary.insertMany(docs);
  } catch (seedErr) {
    // Log but do not fail registration
    console.error("Sample query seeding failed:", seedErr?.message || seedErr);
  }
  
  res.status(201).json({ 
    message: "Company registered successfully",
    registrationNumber: company.registrationNumber
  });
});

/* 2) Company login -> JWT */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const company = await Company.findOne({ email: email.toLowerCase() });
  if (!company) return res.status(400).json({ message: "Company not found" });

  const ok = await bcrypt.compare(password, company.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  const token = signToken({ 
    role: "company", 
    _id: company._id.toString(),
    companyId: company._id.toString(), 
    name: company.name,
    email: company.email,
    sub: company._id.toString() 
  });
  const safe = { _id: company._id, name: company.name, email: company.email, registrationNumber: company.registrationNumber };
  res.json({ token, company: safe });
});

/* 3) Company self info (protected) */
router.get("/me", requireAuth, requireRole("company"), async (req, res) => {
  const c = await Company.findById(req.user.companyId).select("_id name email registrationNumber createdAt employees");
  res.json(c);
});

/* 4) Add an employee under a company (protected: company only) */
router.post("/:companyId/employees", requireAuth, requireRole("company"), async (req, res) => {
  const { companyId } = req.params;
  if (req.user.companyId !== companyId) return res.status(403).json({ message: "Not your company" });

  const { name, phoneNumber } = req.body;
  if (!name || !phoneNumber) return res.status(400).json({ message: "Name and phone number are required" });

  const company = await Company.findById(companyId);
  if (!company) return res.status(404).json({ message: "Company not found" });

  // Generate employee email and password
  const employeeCount = company.employees.length + 1;
  const email = `emp${employeeCount.toString().padStart(3, '0')}@${company.registrationNumber}.com`;
  const password = `emp${employeeCount.toString().padStart(3, '0')}${company.registrationNumber}`;

  const hash = await bcrypt.hash(password, 10);
  company.employees.push({ name, email, password: hash, phoneNumber });
  await company.save();

  const newEmp = company.employees[company.employees.length - 1];
  res.status(201).json({ 
    message: "Employee added successfully", 
    employee: { 
      _id: newEmp._id, 
      name: newEmp.name, 
      email: newEmp.email, 
      phoneNumber: newEmp.phoneNumber,
      password: password // Return the generated password
    } 
  });
});

/* 5) Employee login under a company (embedded lookup) */
router.post("/employee/login", async (req, res) => {
  const { companyRegistrationNumber, email, password } = req.body;
  if (!companyRegistrationNumber || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  const company = await Company.findOne({ registrationNumber: companyRegistrationNumber });
  if (!company) return res.status(400).json({ message: "Company not found" });

  const emp = company.employees.find(e => e.email === email.toLowerCase());
  if (!emp) return res.status(400).json({ message: "Employee not found" });

  const ok = await bcrypt.compare(password, emp.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  const token = signToken({
    role: "employee",
    _id: emp._id.toString(),
    companyId: company._id.toString(),
    employeeId: emp._id.toString(),
    name: emp.name,
    email: emp.email,
    sub: emp._id.toString()
  });

  res.json({
    token,
    employee: {
      _id: emp._id, name: emp.name, email: emp.email, phoneNumber: emp.phoneNumber,
      company: { _id: company._id, name: company.name, registrationNumber: company.registrationNumber }
    }
  });
});

/* 5.1) Get company info by registration number (for employee login page) */
router.get("/:registrationNumber/info", async (req, res) => {
  const { registrationNumber } = req.params;
  
  const company = await Company.findOne({ registrationNumber }).select("name registrationNumber");
  if (!company) return res.status(404).json({ message: "Company not found" });
  
  res.json({ name: company.name, registrationNumber: company.registrationNumber });
});

/* 6) Employee/me (protected: employee only) */
router.get("/employee/me", requireAuth, requireRole("employee"), async (req, res) => {
  const company = await Company.findById(req.user.companyId).select("name registrationNumber employees");
  if (!company) return res.status(404).json({ message: "Company not found" });
  const emp = company.employees.id(req.user.employeeId);
  if (!emp) return res.status(404).json({ message: "Employee not found" });

  res.json({
    _id: emp._id, name: emp.name, email: emp.email, phoneNumber: emp.phoneNumber,
    company: { _id: company._id, name: company.name, registrationNumber: company.registrationNumber }
  });
});

export default router;
    