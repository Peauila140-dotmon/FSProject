
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import HostelForm from "../component/HostelForm";

function Hostel() {
  const { isAdmin } = useAuth();

  const [hostel, setHostel] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Load hostel details
  const loadHostel = async () => {
    try {
      const response = await api.get("/hostel");

      console.log("Hostel API Response:", response.data);

      const data = response.data;

      let hostelData = [];

      if (Array.isArray(data)) {
        hostelData = data;
      } else if (Array.isArray(data.content)) {
        hostelData = data.content;
      } else if (Array.isArray(data.data)) {
        hostelData = data.data;
      } else if (Array.isArray(data.hostel)) {
        hostelData = data.hostel;
      }

      setHostel(hostelData);
      setError("");

    } catch (err) {
      console.error("Loading error:", err);
      setHostel([]);
      setError("Could not load hostel details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // loading is already true on first render, so no setState needed before the request
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadHostel();
  }, []);

  // Save hostel details
  const handleSave = async (hostelData) => {
    try {
      if (editing) {
        await api.put(
          `/hostel/${editing.roomNo}`,
          hostelData
        );
      } else {
        await api.post("/hostel", hostelData);
      }

      setEditing(null);
      await loadHostel();

      return true;

    } catch (err) {
      console.error("Save error:", err);

      setError(
        err.response?.status === 403
          ? "Only admins can do this"
          : "Save failed"
      );

      return false;
    }
  };

  // Delete hostel details
  const handleDelete = async (roomNo) => {
    if (!window.confirm("Delete this hostel?")) {
      return;
    }

    try {
      await api.delete(`/hostel/${roomNo}`);
      await loadHostel();

    } catch (err) {
      console.error("Delete error:", err);

      setError(
        err.response?.status === 403
          ? "Only admins can do this"
          : "Delete failed"
      );
    }
  };

  return (
    <div>
      <h2>Hostel Management</h2>

      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <HostelForm
          key={editing?.roomNo ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading hostel details...</p>
      ) : hostel.length === 0 ? (
        <p>No hostel records found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Room No</th>
              <th>Block</th>
              <th>Room Capacity</th>
              <th>Room Type</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {hostel.map((s) => (
              <tr key={s.roomNo}>
                <td>{s.roomNo}</td>
                <td>{s.block}</td>
                <td>{s.roomcapacity}</td>
                <td>{s.roomtype}</td>

                {isAdmin && (
                  <td>
                    <button
                      className="secondary"
                      onClick={() => setEditing(s)}
                    >
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => handleDelete(s.roomNo)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Hostel;
