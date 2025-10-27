import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCompanyInfo, getActor, logout, getAllQueries, createQuery } from "../services/api";
 
import { io } from "socket.io-client";

// Feedback Chart (Interactive Pie)
function FeedbackChart({ data, width = 250, height = 250, onSelect }) {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;
  let currentAngle = 0;

  const colors = {
    Positive: "#10b981",
    Good: "#22c55e",
    Neutral: "#6b7280",
    Average: "#f59e0b",
    Negative: "#ef4444",
    Bad: "#dc2626"
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={width} height={height} style={{ margin: '0 auto', cursor: 'pointer' }}>
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const angle = (percentage / 100) * 360;
          const radius = Math.min(width, height) / 2 - 10;
          const centerX = width / 2;
          const centerY = height / 2;

          const startAngle = currentAngle;
          const endAngle = currentAngle + angle;

          const startX = centerX + radius * Math.cos((startAngle - 90) * Math.PI / 180);
          const startY = centerY + radius * Math.sin((startAngle - 90) * Math.PI / 180);
          const endX = centerX + radius * Math.cos((endAngle - 90) * Math.PI / 180);
          const endY = centerY + radius * Math.sin((endAngle - 90) * Math.PI / 180);

          const largeArcFlag = angle > 180 ? 1 : 0;

          const pathData = [
            `M ${centerX} ${centerY}`,
            `L ${startX} ${startY}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            'Z'
          ].join(' ');

          currentAngle += angle;

          return (
            <path
              key={index}
              d={pathData}
              fill={colors[item.label] || '#3b82f6'}
              stroke="#ffffff"
              strokeWidth="2"
              onClick={() => onSelect && onSelect(item.label)}
            />
          );
        })}

        <circle
          cx={width / 2}
          cy={height / 2}
          r="28"
          fill="white"
          stroke="#e5e7eb"
          strokeWidth="2"
        />
        <text
          x={width / 2}
          y={height / 2 - 4}
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          fill="#374151"
        >
          {total}
        </text>
        <text
          x={width / 2}
          y={height / 2 + 10}
          textAnchor="middle"
          fontSize="10"
          fill="#6b7280"
        >
          Reviews
        </text>
      </svg>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '14px', 
        marginTop: '12px',
        flexWrap: 'wrap'
      }}>
        {data.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect && onSelect(item.label)}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              border: '1px solid #e5e7eb',
              background: '#ffffff',
              borderRadius: '9999px',
              padding: '6px 10px',
              cursor: 'pointer'
            }}
          >
            <span style={{
              width: '10px',
              height: '10px',
              backgroundColor: colors[item.label] || '#3b82f6',
              borderRadius: '50%'
            }} />
            <span style={{ fontSize: '0.85rem', color: '#374151' }}>
              {item.label}: {item.value}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Pie Chart Component
function PieChart({ data, width = 200, height = 200 }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;
  
  const colors = ['#10b981', '#f59e0b']; // Green for closed, Orange for open
  
  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={width} height={height} style={{ margin: '0 auto' }}>
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const angle = (percentage / 100) * 360;
          const radius = Math.min(width, height) / 2 - 10;
          const centerX = width / 2;
          const centerY = height / 2;
          
          const startAngle = currentAngle;
          const endAngle = currentAngle + angle;
          
          const startX = centerX + radius * Math.cos((startAngle - 90) * Math.PI / 180);
          const startY = centerY + radius * Math.sin((startAngle - 90) * Math.PI / 180);
          const endX = centerX + radius * Math.cos((endAngle - 90) * Math.PI / 180);
          const endY = centerY + radius * Math.sin((endAngle - 90) * Math.PI / 180);
          
          const largeArcFlag = angle > 180 ? 1 : 0;
          
          const pathData = [
            `M ${centerX} ${centerY}`,
            `L ${startX} ${startY}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            'Z'
          ].join(' ');
          
          currentAngle += angle;
          
          return (
            <path
              key={index}
              d={pathData}
              fill={colors[index]}
              stroke="#ffffff"
              strokeWidth="2"
            />
          );
        })}
        
        {/* Center circle */}
        <circle
          cx={width / 2}
          cy={height / 2}
          r="30"
          fill="white"
          stroke="#e5e7eb"
          strokeWidth="2"
        />
        
        {/* Center text */}
        <text
          x={width / 2}
          y={height / 2 - 5}
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#374151"
        >
          {total}
        </text>
        <text
          x={width / 2}
          y={height / 2 + 10}
          textAnchor="middle"
          fontSize="10"
          fill="#6b7280"
        >
          Total
        </text>
      </svg>
      
      {/* Legend */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        marginTop: '15px',
        flexWrap: 'wrap'
      }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              backgroundColor: colors[index],
              borderRadius: '50%'
            }}></div>
            <span style={{ fontSize: '0.9rem', color: '#374151' }}>
              {item.label}: {item.value} ({((item.value / total) * 100).toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Bar Chart Component for Keywords
function BarChart({ data, title, height = 300 }) {
  const maxValue = Math.max(...data.map(item => item.value));
  
  return (
    <div style={{ textAlign: 'center' }}>
      <h3 style={{ color: "#374151", margin: "0 0 20px 0", fontSize: "1.1rem" }}>
        {title}
      </h3>
      <div style={{ height: height, display: 'flex', alignItems: 'end', justifyContent: 'center', gap: '8px' }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '60px' }}>
            <div style={{
              width: '50px',
              height: `${(item.value / maxValue) * (height - 60)}px`,
              backgroundColor: item.color || '#3b82f6',
              borderRadius: '4px 4px 0 0',
              marginBottom: '8px',
              transition: 'all 0.3s ease'
            }}></div>
            <div style={{ 
              fontSize: '0.8rem', 
              color: '#6b7280', 
              fontWeight: '600',
              transform: 'rotate(-45deg)',
              transformOrigin: 'top left',
              whiteSpace: 'nowrap'
            }}>
              {item.label}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '4px' }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Doughnut Chart Component for Call Types
function DoughnutChart({ data, width = 200, height = 200 }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;
  
  const colors = ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
  
  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={width} height={height} style={{ margin: '0 auto' }}>
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const angle = (percentage / 100) * 360;
          const radius = Math.min(width, height) / 2 - 20;
          const centerX = width / 2;
          const centerY = height / 2;
          
          const startAngle = currentAngle;
          const endAngle = currentAngle + angle;
          
          const startX = centerX + radius * Math.cos((startAngle - 90) * Math.PI / 180);
          const startY = centerY + radius * Math.sin((startAngle - 90) * Math.PI / 180);
          const endX = centerX + radius * Math.cos((endAngle - 90) * Math.PI / 180);
          const endY = centerY + radius * Math.sin((endAngle - 90) * Math.PI / 180);
          
          const largeArcFlag = angle > 180 ? 1 : 0;
          
          const pathData = [
            `M ${startX} ${startY}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            'Z'
          ].join(' ');
          
          currentAngle += angle;
          
          return (
            <path
              key={index}
              d={pathData}
              fill={colors[index % colors.length]}
              stroke="#ffffff"
              strokeWidth="3"
            />
          );
        })}
        
        {/* Center text */}
        <text
          x={width / 2}
          y={height / 2 - 5}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="#374151"
        >
          {total}
        </text>
        <text
          x={width / 2}
          y={height / 2 + 10}
          textAnchor="middle"
          fontSize="10"
          fill="#6b7280"
        >
          Calls
        </text>
      </svg>
      
      {/* Legend */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '15px', 
        marginTop: '15px',
        flexWrap: 'wrap'
      }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '10px',
              height: '10px',
              backgroundColor: colors[index % colors.length],
              borderRadius: '50%'
            }}></div>
            <span style={{ fontSize: '0.8rem', color: '#374151' }}>
              {item.label}: {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper function to extract keywords from text
function extractKeywords(text, maxKeywords = 10) {
  if (!text) return [];
  
  // Remove common words and punctuation
  const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'mine', 'yours', 'his', 'hers', 'ours', 'theirs', 'call', 'said', 'want', 'need', 'get', 'got', 'going', 'come', 'came', 'make', 'made', 'time', 'day', 'today', 'now', 'here', 'there', 'where', 'when', 'why', 'how', 'what', 'who', 'which', 'just', 'very', 'really', 'much', 'many', 'some', 'any', 'all', 'every', 'each', 'no', 'not', 'yes', 'ok', 'okay', 'well', 'good', 'bad', 'great', 'nice', 'fine', 'sure', 'right', 'left', 'up', 'down', 'out', 'in', 'over', 'under', 'above', 'below', 'before', 'after', 'during', 'while', 'since', 'until', 'till', 'from', 'into', 'through', 'during', 'before', 'after', 'above', 'below', 'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 'can', 'will', 'just', 'don', 'should', 'now'];
  
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !commonWords.includes(word));
  
  // Count word frequency
  const wordCount = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  // Sort by frequency and return top keywords
  return Object.entries(wordCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, maxKeywords)
    .map(([word, count]) => ({ word, count }));
}

// Helper function to categorize call types
function categorizeCallType(callData, callSummary) {
  const text = (callData + ' ' + callSummary).toLowerCase();
  
  if (text.includes('menu') && (text.includes('complaint') || text.includes('issue') || text.includes('problem'))) {
    return 'Menu + Complaint';
  } else if (text.includes('menu') || text.includes('order') || text.includes('food') || text.includes('dish')) {
    return 'Menu Inquiry';
  } else if (text.includes('complaint') || text.includes('issue') || text.includes('problem') || text.includes('wrong') || text.includes('bad') || text.includes('poor')) {
    return 'Complaint';
  } else if (text.includes('reservation') || text.includes('booking') || text.includes('table')) {
    return 'Reservation';
  } else {
    return 'General Inquiry';
  }
}

export default function CompanyDashboard() {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [socket, setSocket] = useState(null);
  const [showCreateQuery, setShowCreateQuery] = useState(false);
  const [showAudioPlayer, setShowAudioPlayer] = useState({});
  const [activeTab, setActiveTab] = useState("dashboard"); // New state for navigation
  const [selectedSentiment, setSelectedSentiment] = useState(null);
  const [newQuery, setNewQuery] = useState({
    Url_call: "",
    Call_data: "",
    Transcript: "",
    Call_Summary: ""
  });

  useEffect(() => {
    const actor = getActor();
    if (!actor || actor.role !== "company" || actor._id !== companyId) {
      navigate("/company/login");
      return;
    }

    loadCompanyInfo();
    setupSocket();
  }, [companyId, navigate]);

  const setupSocket = () => {
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);

    newSocket.on('newQuery', (data) => {
      console.log('New query received:', data);
      loadQueries();
    });

    newSocket.on('queryClosed', (data) => {
      console.log('Query closed:', data);
      loadQueries(); // Reload to update status
    });

    return () => newSocket.close();
  };

  async function loadCompanyInfo() {
    try {
      const companyData = await getCompanyInfo();
      console.log("[Atlas] company info:", companyData);
      setCompany(companyData);
      await loadQueries();
    } catch (err) {
      setError("Failed to load company information");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function loadQueries() {
    try {
      const queriesData = await getAllQueries();
      console.log("[Atlas] all queries:", queriesData);
      setQueries(queriesData);
    } catch (err) {
      console.error("Error loading queries:", err);
    }
  }

  async function handleCreateQuery(e) {
    e.preventDefault();
    try {
      const created = await createQuery(newQuery);
      console.log("[Atlas] created query response:", created);
      setNewQuery({
        Url_call: "",
        Call_data: "",
        Transcript: "",
        Call_Summary: ""
      });
      setShowCreateQuery(false);
      await loadQueries();
    } catch (err) {
      console.error("Error creating query:", err);
      alert("Failed to create query. Please try again.");
    }
  }

  function handleAddEmployee() {
    navigate(`/company/${companyId}/add-employee`);
  }

  function handleLogout() {
    if (socket) socket.close();
    logout();
    navigate("/company/login");
  }

  if (loading) {
    return (
      <div style={{ 
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{
          backgroundColor: "rgba(255,255,255,0.95)",
          padding: "30px 50px",
          borderRadius: "20px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)"
        }}>
          <div style={{
            width: "60px",
            height: "60px",
            border: "4px solid #e5e7eb",
            borderTop: "4px solid #4f46e5",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 20px"
          }}></div>
          <p style={{ color: "#374151", margin: 0, fontSize: "1.1rem" }}>Loading dashboard...</p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{ 
          maxWidth: 500,
          margin: "0 auto",
          backgroundColor: "rgba(255,255,255,0.95)",
          borderRadius: "20px",
          padding: "40px",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)"
        }}>
          <div style={{
            width: "80px",
            height: "80px",
            backgroundColor: "#ef4444",
            borderRadius: "50%",
            margin: "0 auto 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "32px"
          }}>
            ⚠️
          </div>
          <h2 style={{ color: "#1f2937", marginBottom: "20px" }}>Error Loading Dashboard</h2>
          <p style={{ color: "#6b7280", marginBottom: "30px" }}>{error}</p>
          <button 
            onClick={() => navigate("/company/login")}
            style={{ 
              padding: "12px 24px", 
              backgroundColor: "#4f46e5", 
              color: "white", 
              border: "none", 
              borderRadius: "12px", 
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "600"
            }}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ 
        maxWidth: 1200, 
        margin: "0 auto"
      }}>
        {/* Header */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "30px",
          padding: "20px 30px",
          backgroundColor: "rgba(255,255,255,0.95)",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)"
        }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{
              width: "60px",
              height: "60px",
              backgroundColor: "#4f46e5",
              borderRadius: "50%",
              marginRight: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "24px"
            }}>
              🏢
            </div>
            <div>
              <h1 style={{ color: "#1f2937", margin: 0, fontSize: "2rem", fontWeight: "700" }}>
                Company Dashboard
              </h1>
              <p style={{ color: "#6b7280", margin: 0, fontSize: "1rem" }}>
                Welcome back, {company?.name} • {queries.length} total queries
              </p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{ 
              padding: "12px 24px", 
              backgroundColor: "#ef4444", 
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
              e.target.style.boxShadow = "0 6px 20px rgba(239, 68, 68, 0.3)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            Logout
          </button>
                 </div>

         {company && (
           <>
             {/* Navigation Navbar */}
             <div style={{ 
               padding: "20px 30px", 
               backgroundColor: "rgba(255,255,255,0.95)", 
               borderRadius: "20px",
               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
               backdropFilter: "blur(10px)",
               marginBottom: "25px"
             }}>
               <div style={{ 
                 display: "flex", 
                 justifyContent: "center", 
                 gap: "10px",
                 flexWrap: "wrap"
               }}>
                 <button 
                   onClick={() => setActiveTab("dashboard")}
                   style={{ 
                     padding: "12px 24px", 
                     backgroundColor: activeTab === "dashboard" ? "#4f46e5" : "#f3f4f6", 
                     color: activeTab === "dashboard" ? "white" : "#374151", 
                     border: "none", 
                     borderRadius: "12px", 
                     cursor: "pointer",
                     fontSize: "1rem",
                     fontWeight: "600",
                     transition: "all 0.3s ease",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px"
                   }}
                   onMouseOver={(e) => {
                     if (activeTab !== "dashboard") {
                       e.target.style.backgroundColor = "#e5e7eb";
                     }
                   }}
                   onMouseOut={(e) => {
                     if (activeTab !== "dashboard") {
                       e.target.style.backgroundColor = "#f3f4f6";
                     }
                   }}
                 >
                   📊 Dashboard
                 </button>
                 
                 <button 
                   onClick={() => setActiveTab("insights")}
                   style={{ 
                     padding: "12px 24px", 
                     backgroundColor: activeTab === "insights" ? "#4f46e5" : "#f3f4f6", 
                     color: activeTab === "insights" ? "white" : "#374151", 
                     border: "none", 
                     borderRadius: "12px", 
                     cursor: "pointer",
                     fontSize: "1rem",
                     fontWeight: "600",
                     transition: "all 0.3s ease",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px"
                   }}
                   onMouseOver={(e) => {
                     if (activeTab !== "insights") {
                       e.target.style.backgroundColor = "#e5e7eb";
                     }
                   }}
                   onMouseOut={(e) => {
                     if (activeTab !== "insights") {
                       e.target.style.backgroundColor = "#f3f4f6";
                     }
                   }}
                 >
                   🔍 Insights & Analytics
                 </button>
                 
                 <button 
                   onClick={() => setActiveTab("company")}
                   style={{ 
                     padding: "12px 24px", 
                     backgroundColor: activeTab === "company" ? "#4f46e5" : "#f3f4f6", 
                     color: activeTab === "company" ? "white" : "#374151", 
                     border: "none", 
                     borderRadius: "12px", 
                     cursor: "pointer",
                     fontSize: "1rem",
                     fontWeight: "600",
                     transition: "all 0.3s ease",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px"
                   }}
                   onMouseOver={(e) => {
                     if (activeTab !== "company") {
                       e.target.style.backgroundColor = "#e5e7eb";
                     }
                   }}
                   onMouseOut={(e) => {
                     if (activeTab !== "company") {
                       e.target.style.backgroundColor = "#f3f4f6";
                     }
                   }}
                 >
                   🏢 Company Info
                 </button>
                 
                 <button 
                   onClick={() => setActiveTab("queries")}
                   style={{ 
                     padding: "12px 24px", 
                     backgroundColor: activeTab === "queries" ? "#4f46e5" : "#f3f4f6", 
                     color: activeTab === "queries" ? "white" : "#374151", 
                     border: "none", 
                     borderRadius: "12px", 
                     cursor: "pointer",
                     fontSize: "1rem",
                     fontWeight: "600",
                     transition: "all 0.3s ease",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px"
                   }}
                   onMouseOver={(e) => {
                     if (activeTab !== "queries") {
                       e.target.style.backgroundColor = "#e5e7eb";
                     }
                   }}
                   onMouseOut={(e) => {
                     if (activeTab !== "queries") {
                       e.target.style.backgroundColor = "#f3f4f6";
                     }
                   }}
                 >
                   📋 Query Management
                 </button>
               </div>
             </div>

                           <div style={{ display: "grid", gap: "25px" }}>
               {/* Dashboard Tab - Main Overview */}
               {activeTab === "dashboard" && (
                 <>
                   {/* Query Statistics Card with Pie Chart */}
                   <div style={{ 
                     padding: "30px", 
                     backgroundColor: "rgba(255,255,255,0.95)", 
                     borderRadius: "20px",
                     boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                     backdropFilter: "blur(10px)"
                   }}>
                     <h2 style={{ color: "#1f2937", marginTop: 0, marginBottom: "25px", fontSize: "1.5rem", fontWeight: "600", textAlign: "center" }}>
                       📊 Query Statistics Overview
                     </h2>
               
               <div style={{ 
                 display: "grid", 
                 gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
                 gap: "30px",
                 alignItems: "center"
               }}>
                 {/* Pie Chart */}
                 <div style={{ 
                   padding: "20px", 
                   backgroundColor: "#f8fafc", 
                   borderRadius: "15px",
                   border: "2px solid #e5e7eb"
                 }}>
                   <h3 style={{ color: "#374151", margin: "0 0 20px 0", fontSize: "1.2rem", textAlign: "center" }}>
                     Query Distribution
                   </h3>
                   <PieChart 
                     data={[
                       { 
                         label: "Closed Queries", 
                         value: queries.filter(q => q.Solved).length 
                       },
                       { 
                         label: "Open Queries", 
                         value: queries.filter(q => !q.Solved).length 
                       }
                     ]}
                     width={250}
                     height={250}
                   />
                 </div>
                 
                 {/* Statistics Cards */}
                 <div style={{ display: "grid", gap: "15px" }}>
                   <div style={{ 
                     padding: "20px", 
                     backgroundColor: "#f0fdf4", 
                     borderRadius: "12px",
                     border: "2px solid #bbf7d0",
                     textAlign: "center"
                   }}>
                     <div style={{ fontSize: "2rem", marginBottom: "10px" }}>✅</div>
                     <div style={{ color: "#166534", fontSize: "1.5rem", fontWeight: "700" }}>
                       {queries.filter(q => q.Solved).length}
                     </div>
                     <div style={{ color: "#059669", fontSize: "1rem", fontWeight: "600" }}>
                       Closed Queries
                     </div>
                   </div>
                   
                   <div style={{ 
                     padding: "20px", 
                     backgroundColor: "#fef3c7", 
                     borderRadius: "12px",
                     border: "2px solid #fde68a",
                     textAlign: "center"
                   }}>
                     <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🔴</div>
                     <div style={{ color: "#92400e", fontSize: "1.5rem", fontWeight: "700" }}>
                       {queries.filter(q => !q.Solved).length}
                     </div>
                     <div style={{ color: "#b45309", fontSize: "1rem", fontWeight: "600" }}>
                       Open Queries
                     </div>
                   </div>
                   
                   <div style={{ 
                     padding: "20px", 
                     backgroundColor: "#eff6ff", 
                     borderRadius: "12px",
                     border: "2px solid #bfdbfe",
                     textAlign: "center"
                   }}>
                     <div style={{ fontSize: "2rem", marginBottom: "10px" }}>📊</div>
                     <div style={{ color: "#1e40af", fontSize: "1.5rem", fontWeight: "700" }}>
                       {queries.length}
                     </div>
                     <div style={{ color: "#3b82f6", fontSize: "1rem", fontWeight: "600" }}>
                       Total Queries
                     </div>
                   </div>
                 </div>
               </div>
               
               {/* Progress Bar */}
               {queries.length > 0 && (
                 <div style={{ marginTop: "25px" }}>
                   <div style={{ 
                     display: "flex", 
                     justifyContent: "space-between", 
                     alignItems: "center",
                     marginBottom: "10px"
                   }}>
                     <span style={{ color: "#374151", fontSize: "1rem", fontWeight: "600" }}>
                       Resolution Rate
                     </span>
                     <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
                       {((queries.filter(q => q.Solved).length / queries.length) * 100).toFixed(1)}%
                     </span>
                   </div>
                   <div style={{ 
                     width: "100%", 
                     height: "12px", 
                     backgroundColor: "#e5e7eb", 
                     borderRadius: "6px",
                     overflow: "hidden"
                   }}>
                     <div style={{ 
                       width: `${(queries.filter(q => q.Solved).length / queries.length) * 100}%`,
                       height: "100%", 
                       backgroundColor: "#10b981",
                       borderRadius: "6px",
                       transition: "width 0.5s ease"
                     }}></div>
                   </div>
                 </div>
                                )}
               </div>
                 </>
               )}

               {/* Insights Tab - Analytics & Keywords */}
               {activeTab === "insights" && (
                 <>
                   {/* Insights Dashboard Card */}
              <div style={{ 
                padding: "30px", 
                backgroundColor: "rgba(255,255,255,0.95)", 
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                backdropFilter: "blur(10px)"
              }}>
                <h2 style={{ color: "#1f2937", marginTop: 0, marginBottom: "25px", fontSize: "1.5rem", fontWeight: "600", textAlign: "center" }}>
                  🔍 Customer Insights & Analytics
                </h2>
                
                {/* Feedback Analysis */}
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
                  gap: "30px",
                  marginBottom: "30px"
                }}>
                  <div style={{ 
                    padding: "20px", 
                    backgroundColor: "#f8fafc", 
                    borderRadius: "15px",
                    border: "2px solid #e5e7eb"
                  }}>
                    <h3 style={{ color: "#374151", margin: "0 0 16px 0", fontSize: "1.2rem", textAlign: "center" }}>
                      🧠 Feedback Sentiment Overview
                    </h3>
                    {(() => {
                      const feedbackDistribution = [
                        { label: 'Positive', value: 24 },
                        { label: 'Good', value: 18 },
                        { label: 'Neutral', value: 12 },
                        { label: 'Average', value: 10 },
                        { label: 'Negative', value: 7 },
                        { label: 'Bad', value: 5 }
                      ];
                      return (
                        <FeedbackChart 
                          data={feedbackDistribution}
                          width={260}
                          height={260}
                          onSelect={(label) => setSelectedSentiment(label)}
                        />
                      );
                    })()}
                  </div>

                  <div style={{ 
                    padding: "20px", 
                    backgroundColor: "#ffffff", 
                    borderRadius: "15px",
                    border: "2px solid #e5e7eb"
                  }}>
                    <h3 style={{ color: "#374151", margin: "0 0 10px 0", fontSize: "1.2rem" }}>
                      🗒️ {selectedSentiment ? `${selectedSentiment} Reviews` : 'Click a sentiment to view reviews'}
                    </h3>
                    <div style={{ display: 'grid', gap: '10px', maxHeight: '320px', overflowY: 'auto' }}>
                      {(() => {
                        const reviewsBySentiment = {
                          Positive: [
                            'Fantastic service and quick resolution!',
                            'Loved the prompt support. Highly recommend.',
                            'Team was very courteous and helpful.'
                          ],
                          Good: [
                            'Overall a good experience.',
                            'Helpful staff, would use again.',
                            'Resolved within a reasonable time.'
                          ],
                          Neutral: [
                            'It was okay, nothing special.',
                            'Average response time; issue fixed.',
                            'Neither good nor bad.'
                          ],
                          Average: [
                            'Could be faster, but got the job done.',
                            'Service met expectations, room for improvement.'
                          ],
                          Negative: [
                            'Slow response and unclear communication.',
                            'Had to follow up multiple times.'
                          ],
                          Bad: [
                            'Very poor service, issue still unresolved.',
                            'Unacceptable delays and no updates.'
                          ]
                        };
                        const list = selectedSentiment ? (reviewsBySentiment[selectedSentiment] || []) : [];
                        return list.length === 0 ? (
                          <div style={{ color: '#6b7280', fontSize: '0.95rem' }}>No reviews to display.</div>
                        ) : (
                          list.map((review, idx) => (
                            <div key={idx} style={{
                              padding: '12px',
                              backgroundColor: '#f9fafb',
                              border: '1px solid #e5e7eb',
                              borderRadius: '8px',
                              color: '#374151'
                            }}>
                              {review}
                            </div>
                          ))
                        );
                      })()}
                    </div>
                  </div>
                </div>

                {/* Call Type Analysis */}
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
                  gap: "30px",
                  marginBottom: "30px"
                }}>
                  <div style={{ 
                    padding: "20px", 
                    backgroundColor: "#f8fafc", 
                    borderRadius: "15px",
                    border: "2px solid #e5e7eb"
                  }}>
                    <DoughnutChart 
                      data={(() => {
                        const callTypes = {};
                        queries.forEach(query => {
                          const type = categorizeCallType(query.Call_data, query.Call_Summary);
                          callTypes[type] = (callTypes[type] || 0) + 1;
                        });
                        return Object.entries(callTypes).map(([type, count]) => ({
                          label: type,
                          value: count
                        }));
                      })()}
                      width={250}
                      height={250}
                    />
                  </div>
                  
                  <div style={{ 
                    padding: "20px", 
                    backgroundColor: "#f8fafc", 
                    borderRadius: "15px",
                    border: "2px solid #e5e7eb"
                  }}>
                    <h3 style={{ color: "#374151", margin: "0 0 20px 0", fontSize: "1.2rem", textAlign: "center" }}>
                      📊 Call Type Distribution
                    </h3>
                    <div style={{ display: "grid", gap: "10px" }}>
                      {(() => {
                        const callTypes = {};
                        queries.forEach(query => {
                          const type = categorizeCallType(query.Call_data, query.Call_Summary);
                          callTypes[type] = (callTypes[type] || 0) + 1;
                        });
                        return Object.entries(callTypes).map(([type, count]) => (
                          <div key={type} style={{ 
                            display: "flex", 
                            justifyContent: "space-between", 
                            alignItems: "center",
                            padding: "10px",
                            backgroundColor: "#ffffff",
                            borderRadius: "8px",
                            border: "1px solid #e5e7eb"
                          }}>
                            <span style={{ color: "#374151", fontWeight: "600" }}>{type}</span>
                            <span style={{ 
                              color: "#4f46e5", 
                              fontWeight: "700",
                              backgroundColor: "#eef2ff",
                              padding: "4px 8px",
                              borderRadius: "6px"
                            }}>
                              {count}
                            </span>
                          </div>
                        ));
                      })()}
                    </div>
                  </div>
                </div>

                {/* Keyword Analysis */}
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", 
                  gap: "30px",
                  marginBottom: "30px"
                }}>
                  <div style={{ 
                    padding: "20px", 
                    backgroundColor: "#f8fafc", 
                    borderRadius: "15px",
                    border: "2px solid #e5e7eb"
                  }}>
                    <BarChart 
                      data={(() => {
                        const allText = queries.map(q => q.Call_data + ' ' + q.Call_Summary).join(' ');
                        const keywords = extractKeywords(allText, 8);
                        return keywords.map((kw, index) => ({
                          label: kw.word,
                          value: kw.count,
                          color: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#84cc16'][index % 8]
                        }));
                      })()}
                      title="🔤 Most Common Keywords"
                      height={250}
                    />
                  </div>
                  
                  <div style={{ 
                    padding: "20px", 
                    backgroundColor: "#f8fafc", 
                    borderRadius: "15px",
                    border: "2px solid #e5e7eb"
                  }}>
                    <BarChart 
                      data={(() => {
                        const complaintQueries = queries.filter(q => 
                          categorizeCallType(q.Call_data, q.Call_Summary).includes('Complaint')
                        );
                        const allComplaintText = complaintQueries.map(q => q.Call_data + ' ' + q.Call_Summary).join(' ');
                        const keywords = extractKeywords(allComplaintText, 8);
                        return keywords.map((kw, index) => ({
                          label: kw.word,
                          value: kw.count,
                          color: ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#14b8a6'][index % 8]
                        }));
                      })()}
                      title="⚠️ Complaint Keywords"
                      height={250}
                    />
                  </div>
                </div>

                {/* Restaurant-Specific Insights */}
                <div style={{ 
                  padding: "25px", 
                  backgroundColor: "#f0fdf4", 
                  borderRadius: "15px",
                  border: "2px solid #bbf7d0",
                  marginBottom: "30px"
                }}>
                  <h3 style={{ color: "#166534", margin: "0 0 20px 0", fontSize: "1.3rem", textAlign: "center" }}>
                    🍽️ Restaurant Performance Insights
                  </h3>
                  
                  <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
                    gap: "20px"
                  }}>
                    <div style={{ 
                      padding: "15px", 
                      backgroundColor: "#ffffff", 
                      borderRadius: "10px",
                      border: "1px solid #bbf7d0",
                      textAlign: "center"
                    }}>
                      <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🍕</div>
                      <div style={{ color: "#166534", fontSize: "1.5rem", fontWeight: "700" }}>
                        {queries.filter(q => 
                          categorizeCallType(q.Call_data, q.Call_Summary) === 'Menu Inquiry'
                        ).length}
                      </div>
                      <div style={{ color: "#059669", fontSize: "1rem", fontWeight: "600" }}>
                        Menu Inquiries
                      </div>
                    </div>
                    
                    <div style={{ 
                      padding: "15px", 
                      backgroundColor: "#ffffff", 
                      borderRadius: "10px",
                      border: "1px solid #bbf7d0",
                      textAlign: "center"
                    }}>
                      <div style={{ fontSize: "2rem", marginBottom: "10px" }}>📞</div>
                      <div style={{ color: "#166534", fontSize: "1.5rem", fontWeight: "700" }}>
                        {queries.filter(q => 
                          categorizeCallType(q.Call_data, q.Call_Summary) === 'Reservation'
                        ).length}
                      </div>
                      <div style={{ color: "#059669", fontSize: "1rem", fontWeight: "600" }}>
                        Reservations
                      </div>
                    </div>
                    
                    <div style={{ 
                      padding: "15px", 
                      backgroundColor: "#ffffff", 
                      borderRadius: "10px",
                      border: "1px solid #bbf7d0",
                      textAlign: "center"
                    }}>
                      <div style={{ fontSize: "2rem", marginBottom: "10px" }}>⚠️</div>
                      <div style={{ color: "#166534", fontSize: "1.5rem", fontWeight: "700" }}>
                        {queries.filter(q => 
                          categorizeCallType(q.Call_data, q.Call_Summary).includes('Complaint')
                        ).length}
                      </div>
                      <div style={{ color: "#059669", fontSize: "1rem", fontWeight: "600" }}>
                        Complaints
                      </div>
                    </div>
                    
                    <div style={{ 
                      padding: "15px", 
                      backgroundColor: "#ffffff", 
                      borderRadius: "10px",
                      border: "1px solid #bbf7d0",
                      textAlign: "center"
                    }}>
                      <div style={{ fontSize: "2rem", marginBottom: "10px" }}>📊</div>
                      <div style={{ color: "#166534", fontSize: "1.5rem", fontWeight: "700" }}>
                        {queries.length > 0 ? 
                          ((queries.filter(q => q.Solved).length / queries.length) * 100).toFixed(1) : 0
                        }%
                      </div>
                      <div style={{ color: "#059669", fontSize: "1rem", fontWeight: "600" }}>
                        Resolution Rate
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actionable Insights */}
                <div style={{ 
                  padding: "25px", 
                  backgroundColor: "#fef3c7", 
                  borderRadius: "15px",
                  border: "2px solid #fde68a"
                }}>
                  <h3 style={{ color: "#92400e", margin: "0 0 20px 0", fontSize: "1.3rem", textAlign: "center" }}>
                    💡 Actionable Insights
                  </h3>
                  
                  <div style={{ display: "grid", gap: "15px" }}>
                    {(() => {
                      const insights = [];
                      const callTypes = {};
                      queries.forEach(query => {
                        const type = categorizeCallType(query.Call_data, query.Call_Summary);
                        callTypes[type] = (callTypes[type] || 0) + 1;
                      });
                      
                      const complaintCount = callTypes['Complaint'] || 0;
                      const menuComplaintCount = callTypes['Menu + Complaint'] || 0;
                      const totalComplaints = complaintCount + menuComplaintCount;
                      
                      if (totalComplaints > queries.length * 0.3) {
                        insights.push("🚨 High complaint rate detected. Consider reviewing service quality and staff training.");
                      }
                      
                      if (menuComplaintCount > 0) {
                        insights.push("🍽️ Menu-related complaints identified. Review menu items and pricing strategy.");
                      }
                      
                      const resolutionRate = queries.length > 0 ? (queries.filter(q => q.Solved).length / queries.length) * 100 : 0;
                      if (resolutionRate < 80) {
                        insights.push("⏰ Low resolution rate. Consider improving response time and query handling process.");
                      }
                      
                      const reservationCount = callTypes['Reservation'] || 0;
                      if (reservationCount > queries.length * 0.4) {
                        insights.push("📅 High reservation demand. Consider expanding booking capacity or improving online booking system.");
                      }
                      
                      if (insights.length === 0) {
                        insights.push("✅ All metrics are within normal ranges. Keep up the good work!");
                      }
                      
                      return insights.map((insight, index) => (
                        <div key={index} style={{ 
                          padding: "15px", 
                          backgroundColor: "#ffffff", 
                          borderRadius: "10px",
                          border: "1px solid #fde68a",
                          color: "#92400e"
                        }}>
                          {insight}
                        </div>
                      ));
                    })()}
                  </div>
                                 </div>
               </div>
                 </>
               )}

               {/* Company Tab - Company Info & Employee Management */}
               {activeTab === "company" && (
                 <>
                   {/* Company Information Card */}
            <div style={{ 
              padding: "30px", 
              backgroundColor: "rgba(255,255,255,0.95)", 
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              backdropFilter: "blur(10px)"
            }}>
              <h2 style={{ color: "#1f2937", marginTop: 0, marginBottom: "25px", fontSize: "1.5rem", fontWeight: "600" }}>
                Company Information
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Company Name</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600" }}>{company.name}</div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Email</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600" }}>{company.email}</div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Registration Number</div>
                  <div style={{ 
                    color: "#4f46e5", 
                    fontSize: "1.1rem", 
                    fontWeight: "700",
                    backgroundColor: "#eef2ff",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    display: "inline-block"
                  }}>
                    {company.registrationNumber}
                  </div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Registered On</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600" }}>
                                         {new Date(company.createdAt).toLocaleDateString()}
                   </div>
                 </div>
               </div>
                         </div>
                 </>
               )}

               {/* Queries Tab - Query Management */}
               {activeTab === "queries" && (
                 <>
                   {/* Employee Management Card */}
            <div style={{ 
              padding: "30px", 
              backgroundColor: "rgba(255,255,255,0.95)", 
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "25px"
              }}>
                <h2 style={{ color: "#1f2937", margin: 0, fontSize: "1.5rem", fontWeight: "600" }}>
                  Employee Management
                </h2>
                <button 
                  onClick={handleAddEmployee}
                  style={{ 
                    padding: "12px 24px", 
                    backgroundColor: "#10b981", 
                    color: "white", 
                    border: "none", 
                    borderRadius: "12px", 
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: "600",
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.3)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  <span>+</span> Add Employee
                </button>
              </div>

              <div style={{ 
                padding: "15px", 
                backgroundColor: "#f0fdf4", 
                borderRadius: "12px",
                marginBottom: "20px",
                border: "1px solid #bbf7d0"
              }}>
                <div style={{ color: "#166534", fontSize: "1.1rem", fontWeight: "600" }}>
                  Total Employees: <span style={{ color: "#10b981" }}>{company.employees.length}</span>
                </div>
              </div>

              {company.employees.length > 0 && (
                <div>
                  <h3 style={{ color: "#374151", marginBottom: "15px", fontSize: "1.2rem" }}>Employee List</h3>
                  <div style={{ 
                    maxHeight: "400px", 
                    overflowY: "auto",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px"
                  }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead style={{ backgroundColor: "#f9fafb" }}>
                        <tr>
                          <th style={{ padding: "15px", textAlign: "left", borderBottom: "1px solid #e5e7eb", color: "#374151", fontWeight: "600" }}>Name</th>
                          <th style={{ padding: "15px", textAlign: "left", borderBottom: "1px solid #e5e7eb", color: "#374151", fontWeight: "600" }}>Email</th>
                          <th style={{ padding: "15px", textAlign: "left", borderBottom: "1px solid #e5e7eb", color: "#374151", fontWeight: "600" }}>Phone</th>
                        </tr>
                      </thead>
                      <tbody>
                        {company.employees.map((employee, index) => (
                          <tr key={employee._id} style={{ backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9fafb" }}>
                            <td style={{ padding: "15px", borderBottom: "1px solid #e5e7eb", color: "#1f2937" }}>{employee.name}</td>
                            <td style={{ padding: "15px", borderBottom: "1px solid #e5e7eb", color: "#4f46e5", fontFamily: "monospace" }}>{employee.email}</td>
                            <td style={{ padding: "15px", borderBottom: "1px solid #e5e7eb", color: "#1f2937" }}>{employee.phoneNumber}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Query Management Card */}
            <div style={{ 
              padding: "30px", 
              backgroundColor: "rgba(255,255,255,0.95)", 
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "25px"
              }}>
                <h2 style={{ color: "#1f2937", margin: 0, fontSize: "1.5rem", fontWeight: "600" }}>
                  Query Management ({queries.length})
                </h2>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button 
                    onClick={() => setShowCreateQuery(!showCreateQuery)}
                    style={{ 
                      padding: "12px 24px", 
                      backgroundColor: "#8b5cf6", 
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
                      e.target.style.boxShadow = "0 6px 20px rgba(139, 92, 246, 0.3)";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    {showCreateQuery ? 'Cancel' : '+ Create Query'}
                  </button>
                </div>
              </div>

              {showCreateQuery && (
                <div style={{ 
                  padding: "25px", 
                  backgroundColor: "#f8fafc", 
                  borderRadius: "12px",
                  marginBottom: "20px",
                  border: "2px solid #e5e7eb"
                }}>
                  <h3 style={{ color: "#374151", margin: "0 0 20px 0", fontSize: "1.2rem" }}>
                    Create New Query
                  </h3>
                  <form onSubmit={handleCreateQuery} style={{ display: "grid", gap: "15px" }}>
                    <div>
                      <label style={{ display: "block", marginBottom: "5px", color: "#374151", fontWeight: "600" }}>
                        Call Recording URL
                      </label>
                      <input
                        type="url"
                        value={newQuery.Url_call}
                        onChange={(e) => setNewQuery(prev => ({ ...prev, Url_call: e.target.value }))}
                        required
                        style={{ 
                          width: "100%", 
                          padding: "12px", 
                          borderRadius: "8px", 
                          border: "2px solid #e5e7eb",
                          fontSize: "0.9rem"
                        }}
                        placeholder="https://example.com/recording.wav"
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "5px", color: "#374151", fontWeight: "600" }}>
                        Call Data
                      </label>
                      <textarea
                        value={newQuery.Call_data}
                        onChange={(e) => setNewQuery(prev => ({ ...prev, Call_data: e.target.value }))}
                        required
                        rows="3"
                        style={{ 
                          width: "100%", 
                          padding: "12px", 
                          borderRadius: "8px", 
                          border: "2px solid #e5e7eb",
                          fontSize: "0.9rem",
                          resize: "vertical"
                        }}
                        placeholder="User information and call details..."
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "5px", color: "#374151", fontWeight: "600" }}>
                        Call Summary
                      </label>
                      <textarea
                        value={newQuery.Call_Summary}
                        onChange={(e) => setNewQuery(prev => ({ ...prev, Call_Summary: e.target.value }))}
                        required
                        rows="2"
                        style={{ 
                          width: "100%", 
                          padding: "12px", 
                          borderRadius: "8px", 
                          border: "2px solid #e5e7eb",
                          fontSize: "0.9rem",
                          resize: "vertical"
                        }}
                        placeholder="Brief summary of the call..."
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "5px", color: "#374151", fontWeight: "600" }}>
                        Full Transcript
                      </label>
                      <textarea
                        value={newQuery.Transcript}
                        onChange={(e) => setNewQuery(prev => ({ ...prev, Transcript: e.target.value }))}
                        required
                        rows="4"
                        style={{ 
                          width: "100%", 
                          padding: "12px", 
                          borderRadius: "8px", 
                          border: "2px solid #e5e7eb",
                          fontSize: "0.9rem",
                          resize: "vertical"
                        }}
                        placeholder="Complete transcript of the conversation..."
                      />
                    </div>
                    <button 
                      type="submit"
                      style={{ 
                        padding: "12px 24px", 
                        backgroundColor: "#10b981", 
                        color: "white", 
                        border: "none", 
                        borderRadius: "8px", 
                        cursor: "pointer",
                        fontSize: "1rem",
                        fontWeight: "600"
                      }}
                    >
                      Create Query
                    </button>
                  </form>
                </div>
              )}

              {queries.length === 0 ? (
                <div style={{ 
                  textAlign: "center", 
                  padding: "40px 20px",
                  color: "#6b7280"
                }}>
                  <div style={{ fontSize: "3rem", marginBottom: "15px" }}>📋</div>
                  <h3 style={{ margin: "0 0 10px 0", color: "#374151" }}>No Queries Yet</h3>
                  <p style={{ margin: 0, fontSize: "1rem" }}>
                    Create your first query to get started with query management.
                  </p>
                </div>
              ) : (
                <div style={{ display: "grid", gap: "15px" }}>
                  {queries.map((query) => (
                    <div key={query._id} style={{ 
                      padding: "20px", 
                      backgroundColor: query.Solved ? "#f0fdf4" : "#fef3c7", 
                      borderRadius: "12px",
                      border: `2px solid ${query.Solved ? "#bbf7d0" : "#fde68a"}`
                    }}>
                      <div style={{ 
                        display: "flex", 
                        justifyContent: "space-between", 
                        alignItems: "flex-start"
                      }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ 
                            display: "flex", 
                            alignItems: "center", 
                            gap: "10px",
                            marginBottom: "10px"
                          }}>
                            <span style={{ 
                              padding: "4px 8px", 
                              borderRadius: "6px", 
                              fontSize: "0.8rem",
                              fontWeight: "600",
                              backgroundColor: query.Solved ? "#dcfce7" : "#fef3c7",
                              color: query.Solved ? "#166534" : "#92400e"
                            }}>
                              {query.Solved ? "✅ Closed" : "🔴 Open"}
                            </span>
                            <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                              {new Date(query.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <h4 style={{ color: "#1f2937", margin: "0 0 8px 0", fontSize: "1.1rem" }}>
                            {query.Call_Summary}
                          </h4>
                          <p style={{ color: "#4b5563", margin: "0 0 10px 0", fontSize: "0.9rem" }}>
                            {query.Call_data}
                          </p>
                          {query.Solved && query.closedBy && (
                            <div style={{ 
                              fontSize: "0.8rem", 
                              color: "#059669",
                              backgroundColor: "#dcfce7",
                              padding: "6px 10px",
                              borderRadius: "6px",
                              display: "inline-block"
                            }}>
                              Closed by {query.closedBy.employeeName} on {new Date(query.closedBy.closedAt).toLocaleString()}
                            </div>
                          )}
                        </div>
                        <button 
                          onClick={() => setShowAudioPlayer(prev => ({ ...prev, [query._id]: !prev[query._id] }))}
                          style={{ 
                            padding: "8px 16px", 
                            backgroundColor: "#3b82f6", 
                            color: "white", 
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "0.9rem",
                            fontWeight: "600",
                            cursor: "pointer",
                            transition: "all 0.3s ease"
                          }}
                          onMouseOver={(e) => {
                            e.target.style.backgroundColor = "#2563eb";
                            e.target.style.transform = "translateY(-1px)";
                          }}
                          onMouseOut={(e) => {
                            e.target.style.backgroundColor = "#3b82f6";
                            e.target.style.transform = "translateY(0)";
                          }}
                        >
                          🔊 {showAudioPlayer[query._id] ? 'Hide' : 'Show'} Audio Player
                        </button>
                      </div>
                      
                      {/* Audio Player Section */}
                      {showAudioPlayer[query._id] && (
                        <div style={{ 
                          padding: "15px", 
                          backgroundColor: "#eff6ff", 
                          borderRadius: "8px",
                          border: "1px solid #bfdbfe",
                          marginTop: "15px"
                        }}>
                          <h4 style={{ color: "#1e40af", margin: "0 0 10px 0", fontSize: "1rem" }}>
                            🔊 Call Recording
                          </h4>
                          <audio 
                            controls 
                            style={{ width: "100%", marginBottom: "10px" }}
                            preload="metadata"
                          >
                            <source src={query.Url_call} type="audio/wav" />
                            <source src={query.Url_call} type="audio/mpeg" />
                            Your browser does not support the audio element.
                          </audio>
                          <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                            <a 
                              href={query.Url_call} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              style={{ color: "#3b82f6", textDecoration: "none" }}
                            >
                              📥 Download Recording
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Important Notice */}
            <div style={{ 
              padding: "25px", 
              backgroundColor: "#fef3c7", 
              borderRadius: "20px",
              border: "2px solid #fde68a",
              color: "#92400e"
            }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                <span style={{ fontSize: "1.5rem", marginRight: "10px" }}>⚠️</span>
                <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: "600" }}>Important Notice</h3>
              </div>
              <p style={{ margin: "0 0 15px 0", lineHeight: "1.6" }}>
                Please note down your registration number <strong>{company.registrationNumber}</strong> as employees will need it to access their login page.
              </p>
              <div style={{ 
                backgroundColor: "rgba(255,255,255,0.7)", 
                padding: "12px 16px", 
                borderRadius: "8px",
                fontFamily: "monospace",
                fontSize: "0.9rem",
                border: "1px solid #fde68a"
              }}>
                Employee Login URL: http://localhost:3000/{company.registrationNumber}/employee/login
              </div>
                         </div>
                 </>
               )}
             </div>
           </>
         )}
       </div>
     </div>
   );
 }
