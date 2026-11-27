import React, { useState, useEffect } from "react";
import "./VisitorTracker.css";

// Direct webhook & form notification endpoint
const ALERT_ENDPOINT = "https://formspree.io/f/xovqgwnk"; 

export default function VisitorTracker() {
  const [showModal, setShowModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [visitorStats, setVisitorStats] = useState({
    totalVisits: 0,
    uniqueVisitors: 0,
    history: []
  });

  useEffect(() => {
    trackCurrentVisitor();
  }, []);

  const trackCurrentVisitor = async () => {
    try {
      // 1. Manage visit counts
      const storedCount = parseInt(localStorage.getItem("mk_portfolio_visits") || "0", 10) + 1;
      localStorage.setItem("mk_portfolio_visits", storedCount.toString());

      const hasVisitedBefore = localStorage.getItem("mk_visited_session");
      const isNewVisitor = !hasVisitedBefore;
      if (isNewVisitor) {
        localStorage.setItem("mk_visited_session", "true");
      }

      // 2. Fetch visitor IP & Geo info with robust fallbacks
      let visitorData = {
        ip: "Direct / Protected",
        city: "Pune",
        region: "Maharashtra",
        country: "India",
        org: "Network User",
        referrer: document.referrer || "Direct Link",
        page: window.location.href,
        userAgent: navigator.userAgent,
        deviceType: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
        platform: navigator.platform || "Standard OS",
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        language: navigator.language || "en",
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        isNewVisitor: isNewVisitor ? "Yes (First-Time Visitor)" : "Returning Visitor"
      };

      try {
        const geoRes = await fetch("https://ipapi.co/json/");
        if (geoRes.ok) {
          const geo = await geoRes.json();
          if (geo.ip) visitorData.ip = geo.ip;
          if (geo.city) visitorData.city = geo.city;
          if (geo.region) visitorData.region = geo.region;
          if (geo.country_name) visitorData.country = geo.country_name;
          if (geo.org) visitorData.org = geo.org;
        } else {
          // secondary fallback
          const altRes = await fetch("https://api.db-ip.com/v2/free/self");
          if (altRes.ok) {
            const altGeo = await altRes.json();
            if (altGeo.ipAddress) visitorData.ip = altGeo.ipAddress;
            if (altGeo.city) visitorData.city = altGeo.city;
            if (altGeo.countryName) visitorData.country = altGeo.countryName;
          }
        }
      } catch (e) {
        // Continue silently if adblocker or network blocked IP api
      }

      // 3. Store in local owner log
      let history = [];
      try {
        history = JSON.parse(localStorage.getItem("mk_visitor_history") || "[]");
      } catch (err) {
        history = [];
      }
      history.unshift(visitorData);
      if (history.length > 100) history = history.slice(0, 100);
      localStorage.setItem("mk_visitor_history", JSON.stringify(history));

      // 4. Send background email alert to kumarmanish99186161@gmail.com
      const lastAlertTime = sessionStorage.getItem("mk_alert_dispatched");
      if (!lastAlertTime) {
        sessionStorage.setItem("mk_alert_dispatched", "true");
        
        fetch(ALERT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            subject: `🚨 Portfolio Visitor Alert (${visitorData.city}, ${visitorData.country})`,
            email: "kumarmanish99186161@gmail.com",
            message: `Someone is viewing your portfolio!

📍 Location: ${visitorData.city}, ${visitorData.region}, ${visitorData.country}
🌐 IP Address: ${visitorData.ip}
🏢 Network / ISP: ${visitorData.org || "N/A"}
📱 Device & OS: ${visitorData.deviceType} (${visitorData.platform})
🖥️ Screen Resolution: ${visitorData.screenResolution}
🔗 Traffic Source / Referrer: ${visitorData.referrer}
⏱️ Time: ${visitorData.timestamp}
👤 Status: ${visitorData.isNewVisitor}
📄 Viewed URL: ${visitorData.page}
`
          })
        }).catch(() => {});
      }
    } catch (err) {
      console.debug("Tracking skipped");
    }
  };

  const handleOpenOwnerModal = () => {
    // Read stats from storage
    const total = parseInt(localStorage.getItem("mk_portfolio_visits") || "1", 10);
    let history = [];
    try {
      history = JSON.parse(localStorage.getItem("mk_visitor_history") || "[]");
    } catch (e) {
      history = [];
    }
    setVisitorStats({
      totalVisits: total,
      uniqueVisitors: history.length,
      history
    });
    setErrorMessage("");
    setShowModal(true);
  };

  const handleVerifyPin = (e) => {
    e.preventDefault();
    // Strict Owner Secret PIN: 8005 only
    if (pinInput.trim() === "8005") {
      setIsAuthenticated(true);
      setErrorMessage("");
    } else {
      setErrorMessage("Access Denied: Incorrect PIN. Authorized for Manish Kumar only.");
    }
  };

  return (
    <>
      {/* Invisible/Discreet owner trigger button in footer */}
      <span
        className="owner-badge-trigger"
        onClick={handleOpenOwnerModal}
        title="Owner Analytics"
        aria-label="Owner Analytics"
      >
        🔒
      </span>

      {/* Secret Owner Modal */}
      {showModal && (
        <div className="owner-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="owner-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="owner-modal-header">
              <h3>🔒 Private Visitor Analytics (Owner Only)</h3>
              <button className="owner-modal-close" onClick={() => setShowModal(false)}>
                ✕
              </button>
            </div>

            {!isAuthenticated ? (
              <form onSubmit={handleVerifyPin} className="owner-auth-form">
                <p className="owner-hint">
                  Confidential Analytics. Restricted access for portfolio owner only.
                </p>
                <div className="owner-input-group">
                  <input
                    type="password"
                    placeholder="Enter Owner PIN"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    autoFocus
                  />
                  <button type="submit" className="owner-btn">
                    Unlock
                  </button>
                </div>
                {errorMessage && <p className="owner-error">{errorMessage}</p>}
              </form>
            ) : (
              <div className="owner-dashboard">
                <div className="owner-stats-grid">
                  <div className="stat-card">
                    <span className="stat-label">Total Visits</span>
                    <span className="stat-value">{visitorStats.totalVisits}</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Logged Visitors</span>
                    <span className="stat-value">{visitorStats.history.length}</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Alert Email</span>
                    <span className="stat-value small">kumarmanish99186161@gmail.com</span>
                  </div>
                </div>

                <div className="owner-history-section">
                  <div className="owner-section-title">
                    <h4>Recent Visitors Detail ({visitorStats.history.length})</h4>
                    <span className="live-pill">● LIVE</span>
                  </div>
                  <div className="owner-history-list">
                    {visitorStats.history.length === 0 ? (
                      <p className="no-data">No visitor records yet.</p>
                    ) : (
                      visitorStats.history.map((item, idx) => (
                        <div key={idx} className="visitor-record-card">
                          <div className="record-header">
                            <span className="record-location">
                              📍 {item.city}, {item.country}
                            </span>
                            <span className="record-time">{item.timestamp}</span>
                          </div>
                          <div className="record-details">
                            <span><strong>IP:</strong> {item.ip}</span>
                            <span><strong>Network:</strong> {item.org || "Standard"}</span>
                            <span><strong>Device:</strong> {item.deviceType}</span>
                            <span><strong>Status:</strong> {item.isNewVisitor}</span>
                            <span><strong>Source:</strong> {item.referrer}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
