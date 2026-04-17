import React, { useState, useEffect } from "react";
import axios from "axios";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import FollowUpList from "./components/FollowUpList";
import "./App.css";

const API_URL = "http://localhost:5001/api";

function App() {
  const [activeTab, setActiveTab] = useState("leads");
  const [leads, setLeads] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === "leads") {
      fetchLeads();
    } else if (activeTab === "followups") {
      fetchFollowUps();
    }
  }, [activeTab]);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/leads`);
      setLeads(response.data);
    } catch (error) {
      console.error("Error fetching leads:", error);
      alert("Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  };

  const fetchFollowUps = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/followups`);
      setFollowUps(response.data);
    } catch (error) {
      console.error("Error fetching follow-ups:", error);
      alert("Failed to fetch follow-ups");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLead = async (leadData) => {
    try {
      const response = await axios.post(`${API_URL}/lead`, leadData);
      alert(`Lead created successfully! Score: ${response.data.score}/40`);
      if (activeTab === "leads") {
        fetchLeads();
      }
      return response.data;
    } catch (error) {
      console.error("Error creating lead:", error);
      alert("Failed to create lead");
      throw error;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📋 Lead Management System</h1>
        <p>Auto Email Notifications for High-Priority Leads</p>
      </header>

      <div className="tabs">
        <button
          className={activeTab === "leads" ? "tab active" : "tab"}
          onClick={() => setActiveTab("leads")}
        >
          📋 All Leads
        </button>
        <button
          className={activeTab === "followups" ? "tab active" : "tab"}
          onClick={() => setActiveTab("followups")}
        >
          ⏰ Follow-Ups Due
        </button>
      </div>

      <div className="container">
        <LeadForm onSubmit={handleCreateLead} />

        {loading && <div className="loading">Loading...</div>}

        {activeTab === "leads" && !loading && <LeadList leads={leads} />}

        {activeTab === "followups" && !loading && (
          <FollowUpList followUps={followUps} />
        )}
      </div>
    </div>
  );
}

export default App;
