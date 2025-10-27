import { useState, useEffect } from "react";
import { employeeMe, logout, getActor, getUnsolvedQueries, closeQuery } from "../services/api";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

// Helper function to extract keywords from text
function extractKeywords(text, maxKeywords = 8) {
  if (!text) return [];
  
  // Remove common words and punctuation
  const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'mine', 'yours', 'his', 'hers', 'ours', 'theirs'];
  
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
    .map(([word]) => word);
}

export default function EmployeeDashboard() {
  const [me, setMe] = useState(null);
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [showTranscript, setShowTranscript] = useState({});
  const [showUserInfo, setShowUserInfo] = useState({});
  const [showComplaintSummary, setShowComplaintSummary] = useState({});
  const [showCallSummary, setShowCallSummary] = useState({});
  const [showAudioPlayer, setShowAudioPlayer] = useState({});
  const [socket, setSocket] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    loadEmployeeInfo();
    setupSocket();
  }, []);

  const setupSocket = () => {
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);

    newSocket.on('newQuery', (data) => {
      console.log('New query received:', data);
      loadQueries(); // Reload queries when new one arrives
    });

    newSocket.on('queryClosed', (data) => {
      console.log('Query closed:', data);
      setQueries(prev => prev.filter(q => q._id !== data.queryId));
    });

    return () => newSocket.close();
  };

  async function loadEmployeeInfo() {
    try {
      const employeeData = await employeeMe();
      console.log("[Atlas] employee info:", employeeData);
      setMe(employeeData);
      await loadQueries();
    } catch (err) {
      setError("Failed to load employee information");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function loadQueries() {
    try {
      const queriesData = await getUnsolvedQueries();
      console.log("[Atlas] unsolved queries:", queriesData);
      setQueries(queriesData);
    } catch (err) {
      console.error("Error loading queries:", err);
    }
  }

  async function handleCloseQuery(queryId) {
    try {
      const closed = await closeQuery(queryId);
      console.log("[Atlas] close query response:", { queryId, closed });
      setQueries(prev => prev.filter(q => q._id !== queryId));
      // Show success message
      alert("✅ Query closed by you.");
    } catch (err) {
      console.error("Error closing query:", err);
      alert("❌ Failed to close query. Please try again.");
    }
  }

  function handleLogout() {
    if (socket) socket.close();
    logout();
    nav("/employee/login", { replace: true });
  }

  const actor = getActor();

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
            borderTop: "4px solid #f59e0b",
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
            onClick={() => nav("/employee/login")}
            style={{ 
              padding: "12px 24px", 
              backgroundColor: "#f59e0b", 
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
              backgroundColor: "#f59e0b",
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
              <h1 style={{ color: "#1f2937", margin: 0, fontSize: "2rem", fontWeight: "700" }}>
                Employee Dashboard
              </h1>
              <p style={{ color: "#6b7280", margin: 0, fontSize: "1rem" }}>
                Welcome back, {me?.name} • {queries.length} open queries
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

        {actor && me && (
          <div style={{ display: "grid", gap: "25px" }}>
            {/* Employee Information Card */}
            <div style={{ 
              padding: "30px", 
              backgroundColor: "rgba(255,255,255,0.95)", 
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              backdropFilter: "blur(10px)"
            }}>
              <h2 style={{ color: "#1f2937", marginTop: 0, marginBottom: "25px", fontSize: "1.5rem", fontWeight: "600" }}>
                Employee Information
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Full Name</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600" }}>{me.name}</div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Email Address</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600", fontFamily: "monospace" }}>{me.email}</div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Phone Number</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600" }}>{me.phoneNumber}</div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                  <div style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "5px" }}>Employee ID</div>
                  <div style={{ color: "#1f2937", fontSize: "1.1rem", fontWeight: "600", fontFamily: "monospace" }}>{me._id}</div>
                </div>
              </div>
            </div>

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
                <div style={{ padding: "15px", backgroundColor: "#f0f9ff", borderRadius: "12px", border: "1px solid #bae6fd" }}>
                  <div style={{ color: "#0369a1", fontSize: "0.9rem", marginBottom: "5px" }}>Company Name</div>
                  <div style={{ color: "#0c4a6e", fontSize: "1.1rem", fontWeight: "600" }}>{me.company.name}</div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f0f9ff", borderRadius: "12px", border: "1px solid #bae6fd" }}>
                  <div style={{ color: "#0369a1", fontSize: "0.9rem", marginBottom: "5px" }}>Registration Number</div>
                  <div style={{ 
                    color: "#0c4a6e", 
                    fontSize: "1.1rem", 
                    fontWeight: "700",
                    backgroundColor: "#e0f2fe",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    display: "inline-block"
                  }}>
                    {me.company.registrationNumber}
                  </div>
                </div>
                <div style={{ padding: "15px", backgroundColor: "#f0f9ff", borderRadius: "12px", border: "1px solid #bae6fd" }}>
                  <div style={{ color: "#0369a1", fontSize: "0.9rem", marginBottom: "5px" }}>Company ID</div>
                  <div style={{ color: "#0c4a6e", fontSize: "1.1rem", fontWeight: "600", fontFamily: "monospace" }}>{me.company._id}</div>
                </div>
              </div>
            </div>

            {/* Queries Management */}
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
                  Open Queries ({queries.length})
                </h2>
                <div style={{ 
                  padding: "8px 16px", 
                  backgroundColor: "#fef3c7", 
                  borderRadius: "8px",
                  color: "#92400e",
                  fontSize: "0.9rem",
                  fontWeight: "600"
                }}>
                  🔴 Real-time updates enabled
                </div>
              </div>

              {queries.length === 0 ? (
                <div style={{ 
                  textAlign: "center", 
                  padding: "60px 20px",
                  color: "#6b7280"
                }}>
                  <div style={{ fontSize: "4rem", marginBottom: "20px" }}>🎉</div>
                  <h3 style={{ margin: "0 0 10px 0", color: "#374151" }}>No Open Queries</h3>
                  <p style={{ margin: 0, fontSize: "1rem" }}>
                    All queries have been resolved! New queries will appear here automatically.
                  </p>
                </div>
              ) : (
                <div style={{ display: "grid", gap: "20px" }}>
                  {queries.map((query) => {
                    const callSummaryKeywords = extractKeywords(query.Call_Summary || '');
                    const complaintSummaryKeywords = extractKeywords(query.Complaint_Summary || '');
                    
                    return (
                      <div key={query._id} style={{ 
                        padding: "25px", 
                        backgroundColor: "#f8fafc", 
                        borderRadius: "16px",
                        border: "2px solid #e5e7eb",
                        transition: "all 0.3s ease"
                      }}>
                        <div style={{ 
                          display: "flex", 
                          justifyContent: "space-between", 
                          alignItems: "flex-start",
                          marginBottom: "15px"
                        }}>
                          <div style={{ flex: 1 }}>
                            <h3 style={{ 
                              color: "#1f2937", 
                              margin: "0 0 10px 0", 
                              fontSize: "1.2rem", 
                              fontWeight: "600" 
                            }}>
                              Call Analysis
                            </h3>
                            
                            {/* Keywords Section */}
                            <div style={{ marginBottom: "15px" }}>
                              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
                                {callSummaryKeywords.length > 0 && (
                                  <div style={{ 
                                    padding: "6px 12px", 
                                    backgroundColor: "#dbeafe", 
                                    borderRadius: "20px",
                                    fontSize: "0.8rem",
                                    color: "#1e40af",
                                    fontWeight: "600"
                                  }}>
                                    📋 Call Keywords: {callSummaryKeywords.slice(0, 4).join(', ')}
                                  </div>
                                )}
                                {complaintSummaryKeywords.length > 0 && (
                                  <div style={{ 
                                    padding: "6px 12px", 
                                    backgroundColor: "#fef3c7", 
                                    borderRadius: "20px",
                                    fontSize: "0.8rem",
                                    color: "#92400e",
                                    fontWeight: "600"
                                  }}>
                                    ⚠️ Complaint Keywords: {complaintSummaryKeywords.slice(0, 4).join(', ')}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div style={{ 
                              display: "flex", 
                              gap: "10px", 
                              flexWrap: "wrap",
                              marginBottom: "15px"
                            }}>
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
                                   transition: "all 0.3s ease",
                                   cursor: "pointer"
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
                              
                              <button 
                                onClick={() => setShowUserInfo(prev => ({ ...prev, [query._id]: !prev[query._id] }))}
                                style={{ 
                                  padding: "8px 16px", 
                                  backgroundColor: "#10b981", 
                                  color: "white", 
                                  border: "none", 
                                  borderRadius: "8px",
                                  cursor: "pointer",
                                  fontSize: "0.9rem",
                                  fontWeight: "600",
                                  transition: "all 0.3s ease"
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.backgroundColor = "#059669";
                                  e.target.style.transform = "translateY(-1px)";
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.backgroundColor = "#10b981";
                                  e.target.style.transform = "translateY(0)";
                                }}
                              >
                                👤 {showUserInfo[query._id] ? 'Hide' : 'Show'} User Info
                              </button>
                              
                              <button 
                                onClick={() => setShowTranscript(prev => ({ ...prev, [query._id]: !prev[query._id] }))}
                                style={{ 
                                  padding: "8px 16px", 
                                  backgroundColor: "#8b5cf6", 
                                  color: "white", 
                                  border: "none", 
                                  borderRadius: "8px",
                                  cursor: "pointer",
                                  fontSize: "0.9rem",
                                  fontWeight: "600",
                                  transition: "all 0.3s ease"
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.backgroundColor = "#7c3aed";
                                  e.target.style.transform = "translateY(-1px)";
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.backgroundColor = "#8b5cf6";
                                  e.target.style.transform = "translateY(0)";
                                }}
                              >
                                📝 {showTranscript[query._id] ? 'Hide' : 'Show'} Transcript
                              </button>
                              
                              <button 
                                onClick={() => setShowComplaintSummary(prev => ({ ...prev, [query._id]: !prev[query._id] }))}
                                style={{ 
                                  padding: "8px 16px", 
                                  backgroundColor: "#f59e0b", 
                                  color: "white", 
                                  border: "none", 
                                  borderRadius: "8px",
                                  cursor: "pointer",
                                  fontSize: "0.9rem",
                                  fontWeight: "600",
                                  transition: "all 0.3s ease"
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.backgroundColor = "#d97706";
                                  e.target.style.transform = "translateY(-1px)";
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.backgroundColor = "#f59e0b";
                                  e.target.style.transform = "translateY(0)";
                                }}
                              >
                                ⚠️ {showComplaintSummary[query._id] ? 'Hide' : 'Show'} Complaint Summary
                              </button>
                              
                              <button 
                                onClick={() => setShowCallSummary(prev => ({ ...prev, [query._id]: !prev[query._id] }))}
                                style={{ 
                                  padding: "8px 16px", 
                                  backgroundColor: "#06b6d4", 
                                  color: "white", 
                                  border: "none", 
                                  borderRadius: "8px",
                                  cursor: "pointer",
                                  fontSize: "0.9rem",
                                  fontWeight: "600",
                                  transition: "all 0.3s ease"
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.backgroundColor = "#0891b2";
                                  e.target.style.transform = "translateY(-1px)";
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.backgroundColor = "#06b6d4";
                                  e.target.style.transform = "translateY(0)";
                                }}
                              >
                                📊 {showCallSummary[query._id] ? 'Hide' : 'Show'} Call Summary
                              </button>
                            </div>

                                                         {/* Expandable Content Sections */}
                             {showAudioPlayer[query._id] && (
                               <div style={{ 
                                 padding: "15px", 
                                 backgroundColor: "#eff6ff", 
                                 borderRadius: "8px",
                                 border: "1px solid #bfdbfe",
                                 marginBottom: "15px"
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

                             {showUserInfo[query._id] && (
                               <div style={{ 
                                 padding: "15px", 
                                 backgroundColor: "#f0fdf4", 
                                 borderRadius: "8px",
                                 border: "1px solid #bbf7d0",
                                 marginBottom: "15px"
                               }}>
                                 <h4 style={{ color: "#166534", margin: "0 0 10px 0", fontSize: "1rem" }}>
                                   👤 User Information & Sentiment
                                 </h4>
                                 <p style={{ color: "#15803d", margin: 0, fontSize: "0.9rem", lineHeight: "1.5" }}>
                                   {query.Call_data || "No user information available"}
                                 </p>
                               </div>
                             )}

                            {showComplaintSummary[query._id] && (
                              <div style={{ 
                                padding: "15px", 
                                backgroundColor: "#fefce8", 
                                borderRadius: "8px",
                                border: "1px solid #fde68a",
                                marginBottom: "15px"
                              }}>
                                <h4 style={{ color: "#92400e", margin: "0 0 10px 0", fontSize: "1rem" }}>
                                  ⚠️ Complaint Summary
                                </h4>
                                <p style={{ color: "#a16207", margin: 0, fontSize: "0.9rem", lineHeight: "1.6" }}>
                                  {query.Complaint_Summary || "No complaint summary available"}
                                </p>
                              </div>
                            )}

                            {showCallSummary[query._id] && (
                              <div style={{ 
                                padding: "15px", 
                                backgroundColor: "#f0f9ff", 
                                borderRadius: "8px",
                                border: "1px solid #bae6fd",
                                marginBottom: "15px"
                              }}>
                                <h4 style={{ color: "#0369a1", margin: "0 0 10px 0", fontSize: "1rem" }}>
                                  📊 Call Summary
                                </h4>
                                <p style={{ color: "#0c4a6e", margin: 0, fontSize: "0.9rem", lineHeight: "1.6" }}>
                                  {query.Call_Summary || "No call summary available"}
                                </p>
                              </div>
                            )}

                            {showTranscript[query._id] && (
                              <div style={{ 
                                padding: "15px", 
                                backgroundColor: "#faf5ff", 
                                borderRadius: "8px",
                                border: "1px solid #e9d5ff",
                                marginBottom: "15px"
                              }}>
                                <h4 style={{ color: "#7c3aed", margin: "0 0 10px 0", fontSize: "1rem" }}>
                                  📝 Full Call Transcript
                                </h4>
                                <p style={{ color: "#6b21a8", margin: 0, fontSize: "0.9rem", lineHeight: "1.6", whiteSpace: "pre-wrap" }}>
                                  {query.Transcript || "No transcript available"}
                                </p>
                              </div>
                            )}
                          </div>
                          
                          <button 
                            onClick={() => handleCloseQuery(query._id)}
                            style={{ 
                              padding: "10px 20px", 
                              backgroundColor: "#ef4444", 
                              color: "white", 
                              border: "none", 
                              borderRadius: "8px",
                              cursor: "pointer",
                              fontSize: "0.9rem",
                              fontWeight: "600",
                              transition: "all 0.3s ease",
                              whiteSpace: "nowrap"
                            }}
                            onMouseOver={(e) => {
                              e.target.style.backgroundColor = "#dc2626";
                              e.target.style.transform = "translateY(-1px)";
                            }}
                            onMouseOut={(e) => {
                              e.target.style.backgroundColor = "#ef4444";
                              e.target.style.transform = "translateY(0)";
                            }}
                          >
                            ✅ Close Query
                          </button>
                        </div>
                        
                        <div style={{ 
                          fontSize: "0.8rem", 
                          color: "#6b7280",
                          borderTop: "1px solid #e5e7eb",
                          paddingTop: "10px"
                        }}>
                          Query ID: {query._id} • Created: {new Date(query.createdAt).toLocaleString()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
