import { useState, useEffect } from "react";
import { addEmployee, getActor, logout } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const { companyId } = useParams();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState(null);

  useEffect(() => {
    const actor = getActor();
    if (!actor || actor.role !== "company" || actor._id !== companyId) {
      logout(); 
      nav("/company/login", { replace: true });
    }
  }, [companyId, nav]);

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    setIsLoading(true);
    setGeneratedCredentials(null);
    
    try {
      const response = await addEmployee({ companyId, name, phoneNumber });
      setMsg("✅ " + response.message);
      setGeneratedCredentials(response.employee);
      
      // Clear form
      setName("");
      setPhoneNumber("");
      
    } catch(e) {
      setMsg("❌ " + e.message);
    } finally {
      setIsLoading(false);
    }
  }

  function goBack() {
    nav(`/company/${companyId}/dashboard`);
  }

  return (
    <div style={{ 
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ 
        maxWidth: 600, 
        margin: "0 auto",
        backgroundColor: "rgba(255,255,255,0.95)",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        backdropFilter: "blur(10px)"
      }}>
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "30px"
        }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{
              width: "60px",
              height: "60px",
              backgroundColor: "#10b981",
              borderRadius: "50%",
              marginRight: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "24px"
            }}>
              👤
            </div>
            <div>
              <h2 style={{ color: "#1f2937", margin: 0, fontSize: "1.8rem", fontWeight: "700" }}>
                Add New Employee
              </h2>
              <p style={{ color: "#6b7280", margin: 0, fontSize: "1rem" }}>
                Create a new employee account
              </p>
            </div>
          </div>
          <button 
            onClick={goBack}
            style={{ 
              padding: "10px 20px", 
              backgroundColor: "#6b7280", 
              color: "white", 
              border: "none", 
              borderRadius: "12px", 
              cursor: "pointer",
              fontSize: "0.9rem",
              fontWeight: "600",
              transition: "all 0.3s ease"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 4px 15px rgba(107, 114, 128, 0.3)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            ← Back to Dashboard
          </button>
        </div>

        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ 
              display: "block", 
              marginBottom: "8px", 
              color: "#374151",
              fontWeight: "600",
              fontSize: "0.9rem"
            }}>
              Employee Name
            </label>
            <input
              type="text"
              placeholder="Enter employee's full name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              style={{ 
                width: "100%",
                padding: "15px", 
                borderRadius: "12px", 
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                boxSizing: "border-box"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#10b981";
                e.target.style.boxShadow = "0 0 0 3px rgba(16, 185, 129, 0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e5e7eb";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
          
          <div>
            <label style={{ 
              display: "block", 
              marginBottom: "8px", 
              color: "#374151",
              fontWeight: "600",
              fontSize: "0.9rem"
            }}>
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter employee's phone number"
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
              required
              style={{ 
                width: "100%",
                padding: "15px", 
                borderRadius: "12px", 
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                boxSizing: "border-box"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#10b981";
                e.target.style.boxShadow = "0 0 0 3px rgba(16, 185, 129, 0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e5e7eb";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
          
          <button 
            type="submit"
            disabled={isLoading}
            style={{ 
              padding: "16px", 
              backgroundColor: "#10b981", 
              color: "white", 
              border: "none", 
              borderRadius: "12px", 
              cursor: isLoading ? "not-allowed" : "pointer",
              opacity: isLoading ? 0.7 : 1,
              fontSize: "1.1rem",
              fontWeight: "600",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(16, 185, 129, 0.3)",
              marginTop: "10px"
            }}
            onMouseOver={(e) => {
              if (!isLoading) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.4)";
              }
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 15px rgba(16, 185, 129, 0.3)";
            }}
          >
            {isLoading ? "Adding Employee..." : "Add Employee"}
          </button>
        </form>

        {msg && (
          <div style={{ 
            marginTop: "25px", 
            padding: "15px", 
            borderRadius: "12px",
            backgroundColor: msg.includes("✅") ? "#d1fae5" : "#fee2e2",
            color: msg.includes("✅") ? "#065f46" : "#991b1b",
            border: `1px solid ${msg.includes("✅") ? "#a7f3d0" : "#fecaca"}`,
            fontSize: "0.95rem"
          }}>
            {msg}
          </div>
        )}

        {generatedCredentials && (
          <div style={{ 
            marginTop: "25px", 
            padding: "25px", 
            backgroundColor: "#eff6ff", 
            border: "2px solid #bfdbfe", 
            borderRadius: "16px"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                backgroundColor: "#3b82f6",
                borderRadius: "50%",
                marginRight: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "20px"
              }}>
                ✅
              </div>
              <h3 style={{ color: "#1e40af", margin: 0, fontSize: "1.3rem", fontWeight: "600" }}>
                Employee Credentials Generated
              </h3>
            </div>
            
            <div style={{ display: "grid", gap: "15px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", backgroundColor: "rgba(255,255,255,0.7)", borderRadius: "8px" }}>
                <span style={{ color: "#374151", fontWeight: "600" }}>Name:</span>
                <span style={{ color: "#1f2937", fontWeight: "500" }}>{generatedCredentials.name}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", backgroundColor: "rgba(255,255,255,0.7)", borderRadius: "8px" }}>
                <span style={{ color: "#374151", fontWeight: "600" }}>Email:</span>
                <code style={{ 
                  backgroundColor: "#f3f4f6", 
                  padding: "6px 10px", 
                  borderRadius: "6px",
                  fontWeight: "600",
                  color: "#3b82f6",
                  fontFamily: "monospace"
                }}>
                  {generatedCredentials.email}
                </code>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", backgroundColor: "rgba(255,255,255,0.7)", borderRadius: "8px" }}>
                <span style={{ color: "#374151", fontWeight: "600" }}>Password:</span>
                <code style={{ 
                  backgroundColor: "#f3f4f6", 
                  padding: "6px 10px", 
                  borderRadius: "6px",
                  fontWeight: "600",
                  color: "#059669",
                  fontFamily: "monospace"
                }}>
                  {generatedCredentials.password}
                </code>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", backgroundColor: "rgba(255,255,255,0.7)", borderRadius: "8px" }}>
                <span style={{ color: "#374151", fontWeight: "600" }}>Phone:</span>
                <span style={{ color: "#1f2937", fontWeight: "500" }}>{generatedCredentials.phoneNumber}</span>
              </div>
            </div>
            
            <div style={{ 
              marginTop: "20px", 
              padding: "15px", 
              backgroundColor: "#fef3c7", 
              border: "1px solid #fde68a", 
              borderRadius: "8px",
              color: "#92400e"
            }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ marginRight: "8px" }}>⚠️</span>
                <strong>Important:</strong>
              </div>
              <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: "1.5" }}>
                Please save these credentials and share them with the employee. They will need these to log in to their dashboard.
              </p>
            </div>
            
            <div style={{ 
              marginTop: "20px", 
              display: "flex", 
              gap: "15px", 
              justifyContent: "center" 
            }}>
              <button 
                onClick={() => {
                  setGeneratedCredentials(null);
                  setMsg("");
                }}
                style={{ 
                  padding: "12px 24px", 
                  backgroundColor: "#10b981", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "12px", 
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "600",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 15px rgba(16, 185, 129, 0.3)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "none";
                }}
              >
                Add Another Employee
              </button>
              <button 
                onClick={goBack}
                style={{ 
                  padding: "12px 24px", 
                  backgroundColor: "#6b7280", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "12px", 
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "600",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 15px rgba(107, 114, 128, 0.3)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "none";
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
