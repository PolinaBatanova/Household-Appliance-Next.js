"use client";
import { useState } from "react";

// Updates an existing appliance
export default function UpdateForm({ onComplete }) {
 
  const [serial, setSerial] = useState("");
  const [appliance, setAppliance] = useState(null); 
  const [msg, setMsg] = useState("");
 
  // Fetch appliance details based on serial number
  const handleSearch = async () => {
    setMsg("");
    
    const res = await fetch(`/api/appliances?serial=${serial}`);
    const data = await res.json();
    
    if (res.ok) {
      data.PurchaseDate = data.PurchaseDate ? data.PurchaseDate.split('T')[0] : "";
      data.WarrantyExpirationDate = data.WarrantyExpirationDate ? data.WarrantyExpirationDate.split('T')[0] : "";
      setAppliance(data);
    } else {
      setMsg("Appliance not found.");
    }
  };
 
  // Update appliance details
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMsg("Updating...");
 
    // Send PUT request to update appliance
    const res = await fetch(`/api/appliances/${appliance.ApplianceID}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: appliance.ApplianceType,
        brand: appliance.Brand,
        modelNumber: appliance.ModelNumber,
        purchaseDate: appliance.PurchaseDate,
        warrantyDate: appliance.WarrantyExpirationDate,
        cost: appliance.Cost
      }), 
    });
 
    const data = await res.json();
    
    if (res.ok) {
      setMsg("Success: " + data.message);
      if (onComplete) setTimeout(onComplete, 2000);
    } else {
      setMsg("Error: " + (data.error || data.message));
    }
  };
 
  return (
    <div>
      {!appliance ? (
        <div className="search-section">
          <p>Enter the serial number of the appliance you wish to update:</p>
          <input 
            placeholder="0000-0000-0000" 
            value={serial} 
            onChange={(e) => setSerial(e.target.value)} 
          />
          <button onClick={handleSearch}>Find Appliance</button>
        </div>
      ) : (
        <form onSubmit={handleUpdate} className="inventory-form">
          <h3>Updating: {appliance.Brand} ({appliance.SerialNumber})</h3>
          
          <label>Appliance Type</label>
          <select 
            value={appliance.ApplianceType} 
            onChange={(e) => setAppliance({...appliance, ApplianceType: e.target.value})}
          >
            <option>Fridge</option>
            <option>Washing Machine</option>
            <option>Dishwasher</option>
            <option>Other</option>
          </select>
 
          <label>Brand</label>
          <input 
            value={appliance.Brand} 
            onChange={(e) => setAppliance({...appliance, Brand: e.target.value})} 
          />
 
          <label>Model Number</label>
          <input 
            value={appliance.ModelNumber} 
            onChange={(e) => setAppliance({...appliance, ModelNumber: e.target.value})} 
          />
 
          <label>Purchase Date</label>
          <input 
            type="date"
            value={appliance.PurchaseDate} 
            onChange={(e) => setAppliance({...appliance, PurchaseDate: e.target.value})} 
          />
 
          <label>Warranty Expiry</label>
          <input 
            type="date"
            value={appliance.WarrantyExpirationDate} 
            onChange={(e) => setAppliance({...appliance, WarrantyExpirationDate: e.target.value})} 
          />
 
          <label>Cost (EUR)</label>
          <input 
            type="number" 
            value={appliance.Cost} 
            onChange={(e) => setAppliance({...appliance, Cost: e.target.value})} 
          />
 
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button type="submit" className="submit-btn" style={{ flex: 2 }}>Save Changes</button>
            <button type="button" onClick={() => setAppliance(null)} className="cancel-btn" style={{ flex: 1, background: '#718096' }}>Cancel</button>
          </div>
        </form>
      )}
      {msg && <p className="status-msg" style={{ textAlign: 'center', marginTop: '10px' }}>{msg}</p>}
    </div>
  );
}