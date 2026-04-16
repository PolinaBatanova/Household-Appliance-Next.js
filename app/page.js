"use client";
import { useState } from "react";

// Import the different form components 
import AddForm from "./components/AddForm";
import SearchForm from "./components/SearchForm";
import UpdateForm from "./components/UpdateForm";
import "./styles.css";

export default function Home() {
  const [view, setView] = useState("menu"); 
  const [message, setMessage] = useState("");

  // Send user backk to the main menu
  const goHome = () => {
    setView("menu");
    setMessage("");
  };

  return (
    <div className="main-container">

      // Main menu
      {view === "menu" && (
        <div className="form-card">
          <h1>Household Appliance System</h1>
          <div className="menu-grid">
            <button className="menu-btn" onClick={() => setView("add")}>Add Appliance</button>
            <button className="menu-btn" onClick={() => setView("search")}>Search Appliance</button>
            <button className="menu-btn" onClick={() => setView("update")}>Update Appliance</button>
            <button className="menu-btn" onClick={() => setView("delete")}>Delete Appliance</button>
          </div>
        </div>
      )}

      // Add form view
      {view === "add" && (
        <div className="form-card expanded">
          <button className="back-link" onClick={goHome}>← Back to Home</button>
          <h2>Register New Appliance</h2>
          <AddForm onComplete={() => setView("menu")} />
        </div>
      )}

      // Search form view
      {view === "search" && (
        <div className="form-card">
          <button className="back-link" onClick={goHome}>← Back to Home</button>
          <h2>Search by Serial</h2>
          <SearchForm />
        </div>
      )}
      
      // Update form view
      {view === "update" && (
        <div className="form-card">
          <button className="back-link" onClick={goHome}>← Back</button>
          <h2>Update Record</h2>
          <UpdateForm onComplete={goHome} />
        </div>
      )}

      // Delete form view
      {view === "delete" && (
        <div className="form-card">
          <button className="back-link" onClick={goHome}>← Back</button>
          <h2>Delete Record</h2>
          <p>Use the Search feature to find and delete an appliance.</p>
          <SearchForm /> 
        </div>
      )}
    </div>
  );
}