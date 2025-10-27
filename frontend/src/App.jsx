import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CompanyRegister from "./pages/CompanyRegister";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyDashboard from "./pages/CompanyDashboard";
import AddEmployee from "./pages/AddEmployee";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/company/register" element={<CompanyRegister />} />
        <Route path="/company/login" element={<CompanyLogin />} />
        <Route path="/company/:companyId/dashboard" element={
          <ProtectedRoute requiredRole="company"><CompanyDashboard /></ProtectedRoute>
        } />
        <Route path="/company/:companyId/add-employee" element={
          <ProtectedRoute requiredRole="company"><AddEmployee /></ProtectedRoute>
        } />

        <Route path="/employee/login" element={<EmployeeLogin />} />
        <Route path="/:companyRegistrationNumber/employee/login" element={<EmployeeLogin />} />
        <Route path="/employee/dashboard" element={
          <ProtectedRoute requiredRole="employee"><EmployeeDashboard /></ProtectedRoute>
        } />

        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

