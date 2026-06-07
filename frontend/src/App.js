import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>🚀 Mini CRM Dashboard</h1>
        <p>Manage Leads Efficiently</p>
      </header>

      <div className="stats">
        <div className="card">
          <h3>Total Leads</h3>
          <p>📊</p>
        </div>

        <div className="card">
          <h3>New Leads</h3>
          <p>🆕</p>
        </div>

        <div className="card">
          <h3>Contacted</h3>
          <p>📞</p>
        </div>

        <div className="card">
          <h3>Closed</h3>
          <p>✅</p>
        </div>
      </div>

      <div className="main-content">
        <div className="form-section">
          <LeadForm />
        </div>

        <div className="list-section">
          <LeadList />
        </div>
      </div>
    </div>
  );
}

export default App;