import { useEffect, useState } from "react";
import API from "../services/api";

function LeadList() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data);
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  };

  const deleteLead = async (id) => {
    try {
      await API.delete(`/leads/${id}`);
      fetchLeads();
    } catch (error) {
      console.error("Error deleting lead:", error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/leads/${id}`, { status });
      fetchLeads();
    } catch (error) {
      console.error("Error updating lead:", error);
    }
  };

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>All Leads</h2>

      <input
        type="text"
        placeholder="🔍 Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      {filteredLeads.length === 0 ? (
        <p>No leads found.</p>
      ) : (
        filteredLeads.map((lead) => (
          <div key={lead._id} className="lead-card">
            <h3>{lead.name}</h3>

            <p>
              <strong>Email:</strong> {lead.email}
            </p>

            <p>
              <strong>Source:</strong> {lead.source}
            </p>

            <p>
              <strong>Notes:</strong> {lead.notes}
            </p>

            <span
              className={`status ${
                lead.status
                  ? lead.status.toLowerCase()
                  : "new"
              }`}
            >
              {lead.status || "New"}
            </span>

            <br />
            <br />

            <select
              value={lead.status || "New"}
              onChange={(e) =>
                updateStatus(
                  lead._id,
                  e.target.value
                )
              }
            >
              <option value="New">New</option>
              <option value="Contacted">
                Contacted
              </option>
              <option value="Qualified">
                Qualified
              </option>
              <option value="Closed">
                Closed
              </option>
            </select>

            <button
              className="delete-btn"
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure you want to delete this lead?"
                  )
                ) {
                  deleteLead(lead._id);
                }
              }}
            >
              Delete Lead
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default LeadList;