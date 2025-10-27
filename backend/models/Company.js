import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  email:       { type: String, required: true, lowercase: true, trim: true },
  password:    { type: String, required: true }, // store HASHED
  phoneNumber: { type: String, required: true, trim: true }
}, { _id: true, timestamps: true });

const companySchema = new mongoose.Schema({
  name:               { type: String, required: true, trim: true },
  email:              { type: String, required: true, unique: true, lowercase: true, trim: true },
  registrationNumber: { type: String, required: true, unique: true, trim: true },
  password:           { type: String, required: true },  // company login (hashed)
  employees:          { type: [employeeSchema], default: [] }
}, { timestamps: true });

// optional index to speed up employee lookups by email within a doc
companySchema.index({ _id: 1, "employees.email": 1 });

export default mongoose.model("Company", companySchema);
