import { useState } from "react";

const emptyForm = { block: "", roomcapacity: "", roomtype: "" };

function HostelForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? {
          block: initial.block ?? "",
          roomcapacity: initial.roomcapacity ?? "",
          roomtype: initial.roomtype ?? "",
        }
      : emptyForm
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave({
      block: form.block,
      roomcapacity: Number(form.roomcapacity),
      roomtype: Number(form.roomtype),
    });
    if (ok && !initial) setForm(emptyForm); // clear after adding
  };

  return (
    <form className="card hostel-form" onSubmit={handleSubmit}>
      <h3>{initial ? `Edit room #${initial.roomNo}` : "Add room"}</h3>
      <input name="block" placeholder="Block" value={form.block} onChange={handleChange} required />
      <input name="roomcapacity" type="number" min="1" placeholder="Room capacity" value={form.roomcapacity} onChange={handleChange} required />
      <input name="roomtype" type="number" min="1" placeholder="Room type (e.g. 2 = 2-sharing)" value={form.roomtype} onChange={handleChange} required />
      <div className="row">
        <button type="submit">{initial ? "Update" : "Add"}</button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}

export default HostelForm;
