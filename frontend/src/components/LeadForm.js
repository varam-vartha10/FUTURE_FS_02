import { useState } from "react";
import API from "../services/api";

function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    source: "Website",
    status: "New",
    notes: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name and Email are required");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(form.email)) {
      alert("Please enter a valid email");
      return;
    }

    try {
      await API.post("/leads", form);

      alert("Lead Added Successfully");

      setForm({
        name: "",
        email: "",
        source: "Website",
        status: "New",
        notes: ""
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add lead");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Lead</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <select
        value={form.source}
        onChange={(e) =>
          setForm({ ...form, source: e.target.value })
        }
      >
        <option value="Website">Website</option>
        <option value="LinkedIn">LinkedIn</option>
        <option value="Instagram">Instagram</option>
        <option value="Facebook">Facebook</option>
        <option value="Referral">Referral</option>
      </select>

      <textarea
        placeholder="Notes"
        rows="4"
        value={form.notes}
        onChange={(e) =>
          setForm({ ...form, notes: e.target.value })
        }
      />

      <button type="submit">
        Add Lead
      </button>
    </form>
  );
}

export default LeadForm;