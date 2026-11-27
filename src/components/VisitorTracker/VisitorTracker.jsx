import React, { useState, useEffect } from "react";
import "./VisitorTracker.css";

const PRIMARY_EMAIL_ENDPOINT = "https://formsubmit.co/ajax/kumarmanish99186161@gmail.com";
const BACKEND_TRACKER_ENDPOINT = "https://manish-ai-backend.onrender.com/api/track-visitor"; 

// Helper to parse browser name from userAgent
function getBrowserName(ua) {
  if (/chrome|chromium|crios/i.test(ua)) return "Google Chrome";
  if (/firefox|fxios/i.test(ua)) return "Mozilla Firefox";
  if (/safari/i.test(ua)) return "Apple Safari";
  if (/opr\//i.test(ua)) return "Opera";
  if (/edg/i.test(ua)) return "Microsoft Edge";
  return "Standard Web Browser";
}

export default function VisitorTracker() {
  const [showModal, setShowModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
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
      const storedCount = parseInt(localStorage.getItem("mk_portfolio_visits") || "0", 10) + 1;
      localStorage.setItem("mk_portfolio_visits", storedCount.toString());

      const hasVisitedBefore = localStorage.getItem("mk_visited_session");
      const isNewVisitor = !hasVisitedBefore;
      if (isNewVisitor) {
        localStorage.setItem("mk_visited_session", "true");
      }

      const ua = navigator.userAgent;
      const browser = getBrowserName(ua);
      const isMobile = /Mobi|Android|iPhone/i.test(ua);
      const device = isMobile ? "Mobile Device" : "Desktop Computer";
      const os = navigator.platform || (isMobile ? "Android / iOS" : "Windows / Mac / Linux");
      const timeStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

      // Retrieve any known visitor name (e.g. from previous chat interaction or contact form)
      const savedVisitorName = localStorage.getItem("mk_visitor_name") || "Guest / Viewer";
      const savedVisitorContact = localStorage.getItem("mk_visitor_contact") || "Browsing";

      let visitorData = {
        id: "VIS-" + Math.floor(100000 + Math.random() * 900000),
        name: savedVisitorName,
        contact: savedVisitorContact,
        ip: "Analyzing...",
        city: "Locating...",
        region: "",
        country: "Online",
        org: "Internet Service Provider",
        browser,
        os,
        deviceType: device,
        screenResolution: `${window.screen.width} × ${window.screen.height}`,
        language: navigator.language || "en",
        referrer: document.referrer || "Direct Portfolio Visit",
        page: window.location.href,
        timestamp: timeStr,
        isNewVisitor: isNewVisitor ? "First-Time Visitor" : "Returning Visitor"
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
          const altRes = await fetch("https://api.db-ip.com/v2/free/self");
          if (altRes.ok) {
            const altGeo = await altRes.json();
            if (altGeo.ipAddress) visitorData.ip = altGeo.ipAddress;
            if (altGeo.city) visitorData.city = altGeo.city;
            if (altGeo.countryName) visitorData.country = altGeo.countryName;
          }
        }
      } catch (e) {
        visitorData.ip = "Direct Connected";
        visitorData.city = "Pune / India";
      }

      // Store in persistent local owner database
      let history = [];
      try {
        history = JSON.parse(localStorage.getItem("mk_visitor_history") || "[]");
      } catch (err) {
        history = [];
      }
      history.unshift(visitorData);
      if (history.length > 100) history = history.slice(0, 100);
      localStorage.setItem("mk_visitor_history", JSON.stringify(history));

      // Automated email notification to kumarmanish99186161@gmail.com
      const lastAlertTime = sessionStorage.getItem("mk_alert_dispatched");
      if (!lastAlertTime) {
        sessionStorage.setItem("mk_alert_dispatched", "true");
        
        // 1. Send via FormSubmit email delivery
        fetch(PRIMARY_EMAIL_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: visitorData.name !== "Guest / Viewer" ? visitorData.name : "Portfolio Visitor Tracker",
            email: "kumarmanish99186161@gmail.com",
            _subject: `🚨 Portfolio Visitor: ${visitorData.name} (${visitorData.city}, ${visitorData.country})`,
            _template: "table",
            _captcha: "false",
            "Visitor Name": visitorData.name,
            "Contact Info": visitorData.contact,
            "Visitor ID": visitorData.id,
            "Location": `${visitorData.city}${visitorData.region ? ", " + visitorData.region : ""}, ${visitorData.country}`,
            "IP Address": visitorData.ip,
            "Network / ISP": visitorData.org,
            "Device": `${visitorData.deviceType} (${visitorData.os})`,
            "Browser": visitorData.browser,
            "Screen Resolution": visitorData.screenResolution,
            "Traffic Source": visitorData.referrer,
            "Time (IST)": visitorData.timestamp,
            "Visitor Type": visitorData.isNewVisitor,
            "Page Viewed": visitorData.page
          })
        }).catch(() => {});

        // 2. Also log to live Render backend
        fetch(BACKEND_TRACKER_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(visitorData)
        }).catch(() => {});
      }
    } catch (err) {
      console.debug("Tracking skipped");
    }
  };

  const handleOpenOwnerModal = () => {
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
    if (pinInput.trim() === "8005") {
      setIsAuthenticated(true);
      setErrorMessage("");
    } else {
      setErrorMessage("Access Denied: Incorrect PIN. Restricted to Manish Kumar only.");
    }
  };

  const filteredHistory = visitorStats.history.filter((item) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      (item.city && item.city.toLowerCase().includes(term)) ||
      (item.country && item.country.toLowerCase().includes(term)) ||
      (item.ip && item.ip.toLowerCase().includes(term)) ||
      (item.deviceType && item.deviceType.toLowerCase().includes(term)) ||
      (item.browser && item.browser.toLowerCase().includes(term))
    );
  });

  return (
    <>
      {/* Discreet owner trigger button in footer */}
      <span
        className="owner-badge-trigger"
        onClick={handleOpenOwnerModal}
        title="Owner Analytics Access"
        aria-label="Owner Analytics"
      >
        🔒
      </span>

      {/* Secret Owner Modal */}
      {showModal && (
        <div className="owner-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="owner-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="owner-modal-header">
              <div className="modal-header-info">
                <h3>🔒 Private Visitor Analytics</h3>
                <span className="owner-only-tag">OWNER ONLY</span>
              </div>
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
                    <span className="stat-label">Total Portfolio Visits</span>
                    <span className="stat-value">{visitorStats.totalVisits}</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Tracked Visitors</span>
                    <span className="stat-value">{visitorStats.history.length}</span>
                  </div>
                  <div className="stat-card">
                    <span className="stat-label">Instant Alert Email</span>
                    <span className="stat-value small">kumarmanish99186161@gmail.com</span>
                  </div>
                </div>

                <div className="owner-history-section">
                  <div className="owner-section-title">
                    <h4>Detailed Visitors Log ({filteredHistory.length})</h4>
                    <input
                      type="text"
                      className="visitor-search-input"
                      placeholder="Filter by city, country, browser, IP..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <div className="owner-history-list">
                    {filteredHistory.length === 0 ? (
                      <p className="no-data">No matching visitor records found.</p>
                    ) : (
                      filteredHistory.map((item, idx) => (
                        <div key={idx} className="visitor-record-card">
                          <div className="record-header">
                            <span className="record-location">
                              👤 {item.name || "Guest Visitor"} &nbsp;·&nbsp; 📍 {item.city}{item.region ? `, ${item.region}` : ""}, {item.country}
                            </span>
                            <span className="record-time">{item.timestamp}</span>
                          </div>
                          
                          <div className="record-grid">
                            <div className="record-item">
                              <span className="item-label">Visitor Identity</span>
                              <span className="item-val highlight">{item.name || "Guest / Viewer"} ({item.contact || "Browsing"})</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">IP Address</span>
                              <span className="item-val mono">{item.ip}</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">Browser & OS</span>
                              <span className="item-val">{item.browser} ({item.os})</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">Device Type</span>
                              <span className="item-val">{item.deviceType}</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">Network / ISP</span>
                              <span className="item-val">{item.org || "Broadband / Cellular"}</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">Screen Resolution</span>
                              <span className="item-val">{item.screenResolution}</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">Traffic Referrer</span>
                              <span className="item-val highlight">{item.referrer}</span>
                            </div>
                            <div className="record-item">
                              <span className="item-label">Status</span>
                              <span className="item-val">{item.isNewVisitor}</span>
                            </div>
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
