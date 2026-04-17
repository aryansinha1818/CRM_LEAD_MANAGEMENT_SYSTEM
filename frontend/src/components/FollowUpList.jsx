import React from "react";
import "./FollowUpList.css";

function FollowUpList({ followUps }) {
  return (
    <div className="followup-list">
      <h2>Follow-Ups Due ({followUps.length})</h2>
      {followUps.length === 0 ? (
        <p className="no-data">No follow-ups due today!</p>
      ) : (
        <div className="followups-grid">
          {followUps.map((lead, index) => (
            <div key={index} className="followup-card">
              <div className="followup-header">
                <h3>{lead.Name}</h3>
                <span className="priority">High Priority</span>
              </div>
              <div className="followup-details">
                <p>
                  <strong>Email:</strong> {lead.Email}
                </p>
                <p>
                  <strong>Phone:</strong> {lead.Phone || "N/A"}
                </p>
                <p>
                  <strong>Status:</strong> {lead.Status}
                </p>
                {lead.FollowUpDate && (
                  <p>
                    <strong>Due Date:</strong>{" "}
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

export default FollowUpList;
