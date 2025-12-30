import React, { useEffect, useState } from "react";
import { api } from "./api";
import { useNavigate } from "react-router-dom";

/* ================= FIELD CONFIG ================= */
const FIELD_CONFIG = {
  SAP: [
    { key: "client_name", label: "Client Name", type: "input" },
    { key: "system_name", label: "System Name", type: "input" },
    { key: "username", label: "Username", type: "input" },
    { key: "password", label: "Password", type: "input" },
    { key: "primary_link", label: "SAP Link", type: "input" },
    { key: "remarks", label: "Remarks", type: "textarea" },
  ],

  BTP: [
    { key: "title", label: "App Name", type: "input" },
    { key: "username", label: "Username", type: "input" },
    { key: "password", label: "Password", type: "input" },
    { key: "primary_link", label: "BTP URL", type: "input" },
    { key: "remarks", label: "Remarks", type: "textarea" },
  ],

  PERSONAL: [
    { key: "title", label: "App / Website", type: "input" },
    { key: "username", label: "Username", type: "input" },
    { key: "password", label: "Password", type: "input" },
    { key: "remarks", label: "Remarks", type: "textarea" },
  ],

  API: [
    { key: "title", label: "API Name", type: "input" },
    { key: "primary_link", label: "Endpoint URL", type: "input" },
    { key: "username", label: "Username", type: "input" },
    { key: "password", label: "Password", type: "input" },
    { key: "payload", label: "Payload (JSON)", type: "textarea" },
    { key: "remarks", label: "Remarks", type: "textarea" },
  ],
};

export default function VaultCard({ title, category, isOpen, onToggle }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();
  const fields = FIELD_CONFIG[category] || [];

  /* ================= FETCH ================= */
  useEffect(() => {
    if (isOpen) fetchItems();
  }, [isOpen]);

  const fetchItems = async () => {
    const res = await api.get(`/vault/${category}`);
    setItems(res.data);
  };

  /* ================= COPY ================= */
  const copyRow = (row) => {
    navigator.clipboard.writeText(JSON.stringify(row, null, 2));
    alert("Copied full row data");
  };

  /* ================= DELETE ================= */
  const deleteRow = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await api.delete(`/vault/${id}`);
    fetchItems();
  };

  /* ================= EDIT ================= */
  const editRow = (row) => {
    setEditId(row.id);
    setForm(row);
  };

  /* ================= SAVE ================= */
  const save = async () => {
    const payload = { category, ...form };

    if (editId) {
      await api.put(`/vault/${editId}`, payload);
      setEditId(null);
    } else {
      await api.post("/vault", payload);
    }

    setForm({});
    fetchItems();
  };

  /* ================= BACK ================= */
  const goBack = () => {
    onToggle(null);
    navigate("/dashboard");
  };

  return (
    <>
      {isOpen && (
        <button
          onClick={goBack}
          style={{
            position: "fixed",
            top: "18px",
            left: "18px",
            zIndex: 10000,
            padding: "12px 22px",
            borderRadius: "18px",
            border: "none",
            background: "linear-gradient(135deg,#22c55e,#16a34a)",
            color: "#fff",
            fontWeight: 800,
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(34,197,94,0.4)",
          }}
        >
          ← Back 
        </button>
        
      )}

      <div className="vault-card">
        <div className="vault-card-header" onClick={() => onToggle(category)}>
          <h3>{title}</h3>
          <span>{isOpen ? "−" : "+"}</span>
        </div>

        {isOpen && (
          <div className="vault-card-body">
            {/* FORM */}
            <div className="horizontal-form">
              {fields.map((f) =>
                f.type === "textarea" ? (
                  <textarea
                    key={f.key}
                    placeholder={f.label}
                    value={form[f.key] || ""}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    rows={3}
                  />
                ) : (
                  <input
                    key={f.key}
                    placeholder={f.label}
                    value={form[f.key] || ""}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                  />
                )
              )}

              <button className="save-btn" onClick={save}>
                {editId ? "Update" : "Save"}
              </button>
            </div>

            {/* TABLE */}
            <div className="table-wrapper">
              <table className="vault-table">
                <thead>
                  <tr>
                    {fields.map((f) => (
                      <th key={f.key}>{f.label}</th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((row) => (
                    <tr key={row.id}>
                      {fields.map((f) => (
                        <td key={f.key} style={{ 
                          maxWidth: f.type === 'textarea' ? '300px' : '200px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: f.type === 'textarea' ? 'pre-wrap' : 'nowrap'
                        }}>
                          {f.key === 'primary_link' && row[f.key] ? (
                            <a 
                              href={row[f.key]} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              style={{ color: '#3b82f6', textDecoration: 'underline' }}
                            >
                              {row[f.key]}
                            </a>
                          ) : typeof row[f.key] === 'object' && row[f.key] !== null ? (
                            JSON.stringify(row[f.key], null, 2)
                          ) : (
                            row[f.key]
                          )}
                        </td>
                      ))}
                      <td className="action-col">
                        <span onClick={() => copyRow(row)} title="Copy">📋</span>
                        <span onClick={() => editRow(row)} title="Edit">✏️</span>
                        <span onClick={() => deleteRow(row.id)} title="Delete">🗑️</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
