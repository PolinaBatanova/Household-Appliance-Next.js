"use client";
import { useState } from "react";

// Allows to search for an appliance
export default function SearchForm() {

  const [serial, setSerial] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
 
  // Fetches the appliance data based on the serial number
  const handleSearch = async () => {
    setError("");
    setResult(null);
    setMsg("");
    
    const res = await fetch(`/api/appliances?serial=${serial}`);
    const data = await res.json();
    
    if (res.ok) {
      setResult(data);
      setNewPrice(data.Cost);
    } else {
      setError(data.message || "No matching appliance found!");
    }
  };
 
  // Updates the price of the appliance
  const handleUpdatePrice = async (id) => {
    setMsg("");
    setIsError(false);
 
    // Validate the new price input
    if (!newPrice || isNaN(newPrice) || parseFloat(newPrice) <= 0) {
      setMsg("Cost must be a positive number.");
      setIsError(true);
      return;
    }
 
    // Send the new price to the db
    const res = await fetch(`/api/appliances/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cost: newPrice }),
    });
 
    if (res.ok) {
      setMsg("Price updated successfully!");
      setIsError(false);
      setResult({ ...result, Cost: newPrice });
    } else {
      setMsg("Failed to update price.");
      setIsError(true);
    }
  };
 
  // Deletes the appliance from the db
  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this appliance?")) {
      const res = await fetch(`/api/appliances/${id}`, { method: "DELETE" });
      
      if (res.ok) {
        setMsg("Appliance deleted successfully.");
        setIsError(false);
        setResult(null);
        setSerial("");
      } else {
        setMsg("Failed to delete appliance.");
        setIsError(true);
      }
    }
  };
 
  return (
    <div>
      <div className="search-bar">
        <input 
          placeholder="Enter Serial Number" 
          value={serial} 
          onChange={(e) => setSerial(e.target.value)} 
        />
        <button onClick={handleSearch}>Search</button>
      </div>
 
      {error && <p className="error-msg">{error}</p>}
 
      {result && (
        <div className="result-card">
          <h3>{result.Brand} {result.ApplianceType}</h3>
          <p><strong>Owner:</strong> {result.FirstName} {result.LastName}</p>
          <p><strong>Model:</strong> {result.ModelNumber}</p>
          <p><strong>Warranty Until:</strong> {new Date(result.WarrantyExpirationDate).toLocaleDateString()}</p>
          
          <div style={{ marginTop: '15px', padding: '10px', background: '#f8fafc', borderRadius: '8px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Update Cost (EUR):</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                value={newPrice} 
                onChange={(e) => setNewPrice(e.target.value)} 
                style={{ flex: 1, padding: '8px' }}
              />
              <button 
                onClick={() => handleUpdatePrice(result.ApplianceID)}
                style={{ background: '#48bb78', whiteSpace: 'nowrap' }}
              >
                Save Price
              </button>
            </div>
          </div>
 
          <button 
            onClick={() => handleDelete(result.ApplianceID)} 
            style={{background: '#e53e3e', marginTop: '15px', width: '100%'}}
          >
            Delete This Record
          </button>
        </div>
      )}
 
      {msg && <p className={`status-message ${isError ? 'status-error' : 'status-success'}`}>{msg}</p>}
    </div>
  );
}