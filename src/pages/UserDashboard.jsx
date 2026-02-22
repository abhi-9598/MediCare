import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const UserDashboard = () => {

  const navigate = useNavigate();
  const { bookAppointment } = useContext(UserContext);

  const [form, setForm] = useState({
    patientName: "",
    disease: "",
    doctor: "",
    date: "",
    time: ""
  });

  const [success, setSuccess] = useState(false);

  
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const todayDate = getTodayDate();
  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
    "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"
  ];

  const getEndTime = (startTime) => {
    if (!startTime) return "";
    const [hours, minutes] = startTime.split(":");
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes), 0);
    date.setMinutes(date.getMinutes() + 30);
    const endHours = String(date.getHours()).padStart(2, "0");
    const endMinutes = String(date.getMinutes()).padStart(2, "0");
    return `${endHours}:${endMinutes}`;
  };

  const formatTime = (time24) => {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const bookAppointmentHandler = () => {
    if (!form.patientName || !form.disease || !form.doctor || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    bookAppointment(form);
    
    setSuccess(true);
    
    setTimeout(() => {
      setSuccess(false);
      setForm({
        patientName: "",
        disease: "",
        doctor: "",
        date: "",
        time: ""
      });
      navigate("/my-appointments");
    }, 2000);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", fontFamily: "Arial" }}>
      <h2>Book Appointment</h2>

      {success && (
        <div style={{
          padding: "15px",
          background: "#d4edda",
          color: "#155724",
          borderRadius: "4px",
          marginBottom: "20px",
          fontWeight: "bold"
        }}>
           Appointment booked successfully! Redirecting...
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
          Patient Name *
        </label>
        <input
          placeholder="Enter patient name"
          value={form.patientName}
          onChange={(e) => setForm({ ...form, patientName: e.target.value })}
          style={{
            padding: "10px",
            width: "100%",
            boxSizing: "border-box",
            borderRadius: "4px",
            border: "1px solid #ddd"
          }}
        />
      </div>

      {form.patientName && (
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Select Disease *
          </label>
          <select
            value={form.disease}
            onChange={(e) => setForm({ ...form, disease: e.target.value })}
            style={{
              padding: "10px",
              width: "100%",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          >
            <option value="">Select Disease</option>
            <option value="Heart Problem">Heart Problem</option>
            <option value="Skin Disease">Skin Disease</option>
            <option value="General Checkup">General Checkup</option>
            <option value="Eye Problem">Eye Problem</option>
          </select>
        </div>
      )}

       {form.disease && (
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Select Doctor *
          </label>
          <select
            value={form.doctor}
            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
            style={{
              padding: "10px",
              width: "100%",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          >
            <option value="">Select Doctor</option>
            <option value="Dr. Yadav">Dr. Yadav</option>
            <option value="Dr. Sharma">Dr. Sharma</option>
            <option value="Dr. Gupta">Dr. Gupta</option>
          </select>
        </div>
      )}

      {form.doctor && (
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Select Date *
          </label>
          <input
            type="date"
            min={todayDate}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            style={{
              padding: "10px",
              width: "100%",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          />
        </div>
      )}

       {form.date && (
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Select Time (9 AM - 8 PM) *
          </label>
          <select
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            style={{
              padding: "10px",
              width: "100%",
              boxSizing: "border-box",
              borderRadius: "4px",
              border: "1px solid #ddd"
            }}
          >
            <option value="">Select Time Slot </option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {formatTime(slot)} - {formatTime(getEndTime(slot))} 
              </option>
            ))}
          </select>
          {form.time && (
            <p style={{ color: "#1976d2", fontSize: "14px", marginTop: "8px" }}>
              Selected: {formatTime(form.time)} - {formatTime(getEndTime(form.time))}
            </p>
          )}
        </div>
      )}

      {form.patientName && form.disease && form.doctor && form.date && form.time && (
        <button
          onClick={bookAppointmentHandler}
          style={{
            padding: "12px 30px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            width: "100%"
          }}
        >
          Book Appointment
        </button>
      )}
    </div>
  );
};

export default UserDashboard;
