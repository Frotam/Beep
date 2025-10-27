import { useState } from "react";
import { companyLogin, getActor } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CompanyLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    setIsLoading(true);
    
    try {
      await companyLogin({ email, password });
      const actor = getActor();
      nav(`/company/${actor._id}/dashboard`, { replace: true });
    } catch(e) {
      setMsg("❌ " + e.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{ 
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ 
        maxWidth: 450, 
        margin: "0 auto",
        backgroundColor: "rgba(255,255,255,0.95)",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        backdropFilter: "blur(10px)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{
            width: "80px",
            height: "80px",
            backgroundColor: "#10b981",
            borderRadius: "50%",
            margin: "0 auto 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "32px"
          }}>
            🔐
          </div>
          <h2 style={{ 
            color: "#1f2937", 
            margin: 0,
            fontSize: "2rem",
            fontWeight: "700"
          }}>
            Company Login
          </h2>
          <p style={{ 
            color: "#6b7280", 
            marginTop: "10px",
            fontSize: "1rem"
          }}>
            Welcome back! Please sign in to your account
          </p>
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
              Company Email
            </label>
            <input 
              type="email"
              placeholder="Enter your company email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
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
              Password
            </label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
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
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        
        {msg && (
          <div style={{ 
            marginTop: "25px", 
            padding: "15px", 
            borderRadius: "12px",
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            border: "1px solid #fecaca",
            fontSize: "0.95rem"
          }}>
            {msg}
          </div>
        )}
        
        <div style={{ 
          textAlign: "center", 
          marginTop: "30px",
          paddingTop: "20px",
          borderTop: "1px solid #e5e7eb"
        }}>
          <p style={{ color: "#6b7280", margin: 0 }}>
            Don't have an account?{" "}
            <a 
              href="/company/register" 
              style={{ 
                color: "#10b981", 
                textDecoration: "none",
                fontWeight: "600"
              }}
            >
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
