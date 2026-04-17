import React from "react";
import "./LeadList.css";

function LeadList({ leads }) {
  const getScoreColor = (score) => {
    if (score >= 30) return "high";
    if (score >= 20) return "medium";
    return "low";
  };

  return (
    <div className="lead-list">
      <h2>All Leads ({leads.length})</h2>
      {leads.length === 0 ? (
        <p className="no-data">No leads found. Create your first lead!</p>
      ) : (
        <div className="leads-grid">
          {leads.map((lead, index) => (
            <div key={index} className="lead-card">
              <div className="lead-header">
                <h3>{lead.Name}</h3>
                <span className={`score ${getScoreColor(lead.score)}`}>
                  Score: {lead.score}
                </span>
              </div>
              <div className="lead-details">
                <p>
                  <strong>Email:</strong> {lead.Email}
                </p>
                <p>
                  <strong>Phone:</strong> {lead.Phone || "N/A"}
                </p>
                <p>
                  <strong>Status:</strong>
                  <span className={`status ${lead.Status?.toLowerCase()}`}>
                    {lead.Status || "New"}
                  </span>
                </p>
                {lead.FollowUpDate && (
                  <p>
                    <strong>Follow-up:</strong>{" "}
                    {new Date(lead.FollowUpDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LeadList;
