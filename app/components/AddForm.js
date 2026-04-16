"use client";
import { useState } from "react";

// Renders a form for adding a new appliance 
export default function AddForm({ onComplete }) {

  // Holds info 
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", mobile: "", address: "", eircode: "",
    type: "Fridge", brand: "", modelNumber: "", serial: "", purchaseDate: "", warrantyDate: "", cost: ""
  });

  // Shown msg after submission
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(""); 
    setIsError(false);
    try {
      const res = await fetch("/api/appliances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        // Send form data as JSON
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("Success! The appliance has been registered.");
        setIsError(false);
        setForm({
          firstName: "", lastName: "", email: "", mobile: "", address: "", eircode: "",
          type: "Fridge", brand: "", modelNumber: "", serial: "", purchaseDate: "", warrantyDate: "", cost: ""
        });

        // Wait 2 seconds, then close the form
        if (onComplete) setTimeout(onComplete, 2000);
      } else {
        const errorText = data.errors ? Object.values(data.errors)[0] : data.message;
        setMsg(`Error: ${errorText || "Failed to add appliance"}`);
        setIsError(true);
      }
    } catch (err) {
      setMsg("Connection error. Please check if your database is running.");
      setIsError(true);
    }
  };

  // Updates form state on input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="inventory-form">

      // User details section
      <div className="form-section">
        <h3>User Details</h3>
        <div className="grid-2">
          <input name="firstName" value={form.firstName} placeholder="First Name" onChange={handleChange} required />
          <input name="lastName" value={form.lastName} placeholder="Last Name" onChange={handleChange} required />
        </div>
        <input name="email" value={form.email} type="email" placeholder="Email Address" onChange={handleChange} required />
        <input name="mobile" value={form.mobile} placeholder="Mobile (e.g., 087 123 4567)" onChange={handleChange} required />
        <textarea name="address" value={form.address} placeholder="Full Address" onChange={handleChange} required />
        <input name="eircode" value={form.eircode} placeholder="Eircode (e.g., D01 A234)" onChange={handleChange} required />
      </div>
      
      // Appliance details section
      <div className="form-section">
        <h3>Appliance Details</h3>
        <div className="grid-2">
          <select name="type" onChange={handleChange} value={form.type}>
            <option>Fridge</option>
            <option>Washing Machine</option>
            <option>Dishwasher</option>
            <option>Other</option>
          </select>
          <input name="brand" value={form.brand} placeholder="Brand" onChange={handleChange} required />
        </div>
        <div className="grid-2">
          <input name="modelNumber" value={form.modelNumber} placeholder="Model (000-000-0000)" onChange={handleChange} required />
          <input name="serial" value={form.serial} placeholder="Serial (0000-0000-0000)" onChange={handleChange} required />
        </div>
        <div className="date-row">
          <div className="date-group">
            <label>PURCHASE DATE</label>
            <input name="purchaseDate" value={form.purchaseDate} type="date" onChange={handleChange} required />
          </div>
          <div className="date-group">
            <label>WARRANTY EXPIRY</label>
            <input name="warrantyDate" value={form.warrantyDate} type="date" onChange={handleChange} required />
          </div>
        </div>
        <input type="text" name="cost" value={form.cost} placeholder="Cost (EUR)" inputMode="decimal" onChange={handleChange} required />
      </div>

      <button type="submit" className="submit-btn">Register Appliance</button>
      {msg && <p className={`status-message ${isError ? 'status-error' : 'status-success'}`}>{msg}</p>}
    </form>
  );
}
