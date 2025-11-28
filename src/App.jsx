import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    doctor: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.doctor) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", date: "", doctor: "" });
  };

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#1976d2",
          color: "white",
          padding: "15px 30px",
        }}
      >
        <h2 style={{ margin: 0 }}>DoctorCare</h2>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "20px",
            margin: 0,
          }}
        >
          <li><a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a></li>
          <li><a href="#about" style={{ color: "white", textDecoration: "none" }}>About</a></li>
          <li><a href="#services" style={{ color: "white", textDecoration: "none" }}>Services</a></li>
          <li><a href="#appointment" style={{ color: "white", textDecoration: "none" }}>Appointment</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        style={{
          background: "linear-gradient(120deg, #2196f3, #21cbf3)",
          color: "white",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1>Welcome to DoctorCare Clinic</h1>
        <p>Your health is our priority. Book your appointment today!</p>
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "white",
            border: "none",
            color: "#1976d2",
            fontWeight: "bold",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Book Now
        </button>
      </section>

      {/* About Section */}
      <section
        id="about"
        style={{
          background: "white",
          color: "#444",
          padding: "50px 20px",
          textAlign: "center",
        }}
      >
        <h2>About Our Doctor</h2>
        <p style={{ maxWidth: "700px", margin: "auto" }}>
          Dr. Meera Sharma is a board-certified specialist with over 10 years of
          experience in General Medicine and Patient Care. She believes in
          treating patients with compassion and care.
        </p>
      </section>

      {/* Services Section */}
      <section
        id="services"
        style={{
          background: "#f5f6fa",
          textAlign: "center",
          padding: "50px 20px",
        }}
      >
        <h2>Our Services</h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {[
            { title: "General Checkup", desc: "Comprehensive health checkups." },
            { title: "Cardiology", desc: "Heart health diagnostics and care." },
            { title: "Dermatology", desc: "Skin treatments and consultations." },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                background: "white",
                borderRadius: "8px",
                padding: "20px",
                width: "250px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment Section */}
      <section
        id="appointment"
        style={{
          background: "white",
          textAlign: "center",
          padding: "50px 20px",
        }}
      >
        <h2>Book Appointment</h2>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "350px",
            margin: "20px auto",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <select
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Doctor</option>
            <option>Dr. Meera Sharma</option>
            <option>Dr. Arjun Rao</option>
          </select>
          <button
            type="submit"
            style={{
              backgroundColor: "#1976d2",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </form>
        {submitted && (
          <p style={{ color: "green", marginTop: "10px" }}>
            ✅ Appointment booked successfully!
          </p>
        )}
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#1976d2",
          color: "white",
          padding: "15px 0",
          textAlign: "center",
        }}
      >
        <p>© 2025 DoctorCare Clinic | All Rights Reserved</p>
      </footer>
    </div>
  );
}

// Reusable input style
const inputStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};
