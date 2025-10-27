import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ 
        maxWidth: 800, 
        margin: "0 auto", 
        textAlign: "center"
      }}>
        <h1 style={{ 
          color: "white", 
          marginBottom: "10px",
          fontSize: "2.5rem",
          fontWeight: "700",
          textShadow: "0 2px 4px rgba(0,0,0,0.3)"
        }}>
          Company Employee Management System
        </h1>
        
        <p style={{ 
          color: "rgba(255,255,255,0.9)", 
          fontSize: "1.2rem",
          marginBottom: "50px",
          fontWeight: "300"
        }}>
          Streamline your workforce management with our comprehensive solution
        </p>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "1fr 1fr", 
          gap: "30px",
          marginTop: "40px"
        }}>
          {/* Company Section */}
          <div style={{ 
            padding: "40px 30px", 
            backgroundColor: "rgba(255,255,255,0.95)", 
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)"
          }}>
            <div style={{
              width: "60px",
              height: "60px",
              backgroundColor: "#4f46e5",
              borderRadius: "50%",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "24px"
            }}>
              🏢
            </div>
            <h2 style={{ color: "#1f2937", marginBottom: "20px", fontSize: "1.8rem" }}>For Companies</h2>
            <p style={{ color: "#6b7280", marginBottom: "30px", lineHeight: "1.6" }}>
              Register your company and efficiently manage your employees with our intuitive platform
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <button 
                onClick={() => navigate("/company/register")}
                style={{ 
                  padding: "15px 25px", 
                  backgroundColor: "#4f46e5", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "12px", 
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 15px rgba(79, 70, 229, 0.3)"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 6px 20px rgba(79, 70, 229, 0.4)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 15px rgba(79, 70, 229, 0.3)";
                }}
              >
                Register Company
              </button>
              <button 
                onClick={() => navigate("/company/login")}
                style={{ 
                  padding: "15px 25px", 
                  backgroundColor: "#10b981", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "12px", 
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 15px rgba(16, 185, 129, 0.3)"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.4)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 15px rgba(16, 185, 129, 0.3)";
                }}
              >
                Company Login
              </button>
            </div>
          </div>

          {/* Employee Section */}
          <div style={{ 
            padding: "40px 30px", 
            backgroundColor: "rgba(255,255,255,0.95)", 
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)"
          }}>
            <div style={{
              width: "60px",
              height: "60px",
              backgroundColor: "#f59e0b",
              borderRadius: "50%",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "24px"
            }}>
              👥
            </div>
            <h2 style={{ color: "#1f2937", marginBottom: "20px", fontSize: "1.8rem" }}>For Employees</h2>
            <p style={{ color: "#6b7280", marginBottom: "30px", lineHeight: "1.6" }}>
              Access your personalized dashboard and manage your work information
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <button 
                onClick={() => navigate("/employee/login")}
                style={{ 
                  padding: "15px 25px", 
                  backgroundColor: "#f59e0b", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "12px", 
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 15px rgba(245, 158, 11, 0.3)"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 6px 20px rgba(245, 158, 11, 0.4)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 15px rgba(245, 158, 11, 0.3)";
                }}
              >
                Employee Login
              </button>
              <div style={{ 
                padding: "12px", 
                backgroundColor: "#fef3c7", 
                borderRadius: "8px",
                fontSize: "14px",
                color: "#92400e",
                border: "1px solid #fde68a"
              }}>
                <strong>💡 Tip:</strong> Use your company's specific login URL
              </div>
            </div>
          </div>
        </div>

        <div style={{ 
          marginTop: "50px", 
          padding: "30px", 
          backgroundColor: "rgba(255,255,255,0.1)", 
          borderRadius: "20px",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.2)"
        }}>
          <h3 style={{ color: "white", marginTop: 0, marginBottom: "20px", fontSize: "1.5rem" }}>How it works</h3>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
            gap: "20px",
            textAlign: "left"
          }}>
            <div style={{ color: "rgba(255,255,255,0.9)", lineHeight: "1.6" }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>1️⃣</div>
              <strong>Companies</strong> register and get a unique 4-digit registration number
            </div>
            <div style={{ color: "rgba(255,255,255,0.9)", lineHeight: "1.6" }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>2️⃣</div>
              <strong>Companies</strong> add employees with auto-generated email and password
            </div>
            <div style={{ color: "rgba(255,255,255,0.9)", lineHeight: "1.6" }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>3️⃣</div>
              <strong>Employees</strong> use their company's specific login URL with credentials
            </div>
            <div style={{ color: "rgba(255,255,255,0.9)", lineHeight: "1.6" }}>
              <div style={{ fontSize: "2rem", marginBottom: "10px" }}>4️⃣</div>
              <strong>Employees</strong> access their personalized dashboard
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
