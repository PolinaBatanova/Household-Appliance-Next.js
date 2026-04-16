"use client";
import { useState } from "react";
import "./styles.css";

export default function PartA() {
    const [movie, setMovie] = useState("");
    const [time, setTime] = useState("");
    const [mobile, setMobile] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const movies = {
    "The Devil Wears Prada": ["17:00", "20:00"],
    "Vanilla Sky": ["18:00", "21:00"],
    "Interstellar": ["16:00", "19:30"]
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    
    if (!movie) return setError("Please select a movie.");
    if (!time) return setError("Please select a time.");
    if (!mobile) return setError("Please enter your mobile number.");

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
        setError("Please enter a valid 10-digit mobile number.");
        setMobile(""); 
        return;
    }


    const today = new Date().toLocaleDateString();
    setMessage("Booking confirmed for " + movie + " at " + time + " on " + today + ". Confirmation sent to " + mobile + ".");
  };

  return (
    <div className = "container">
        <h1>Cinema Booking</h1>

        <form onSubmit={handleSubmit} className = "form">
            <label>Movie</label>
            <select
          value={movie}
          onChange={(e) => {
            setMovie(e.target.value);
            setTime(""); 
          }}
        >
            <option value="">Select Movie</option>
          {Object.keys(movies).map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>

        <label>Showtime</label>
        <select
          value={time}
          disabled={!movie}
          onChange={(e) => setTime(e.target.value)}
        >
          <option value="">Select Time</option>
          {movie &&
            movies[movie].map((t) => (
              <option key={t}>{t}</option>
            ))}
        </select>

        <label>Mobile Number</label>
        <input
          type="text"
          placeholder="e.g. 0871234567"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <button type="submit" disabled={!movie || !time}>
          Book Tickets
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {message && <pre className="success">{message}</pre>}   
    </div>
  );
}
