import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const MyAppointments = () => {
  const { getUserAppointments, updateAppointmentStatus, user } = useContext(UserContext);
  const appointments = getUserAppointments();

  const formatTime = (time24) => {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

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

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return { background: "#d4edda", color: "#155724", borderLeft: "4px solid #28a745" };
      case "rejected":
        return { background: "#f8d7da", color: "#721c24", borderLeft: "4px solid #dc3545" };
      case "pending":
        return { background: "#fff3cd", color: "#856404", borderLeft: "4px solid #ffc107" };
      default:
        return { background: "#e2e3e5", color: "#383d41", borderLeft: "4px solid #6c757d" };
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "accepted":
        return "ACCEPTED";
      case "rejected":
        return "REJECTED";
      case "pending":
        return "PENDING";
      default:
        return status;
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "900px", fontFamily: "Arial" }}>
      <h2>My Appointments</h2>

      {appointments.length === 0 ? (
        <div style={{ 
          padding: "30px", 
          textAlign: "center", 
          background: "#f0f0f0", 
          borderRadius: "8px",
          color: "#666"
        }}>
          <p style={{ fontSize: "18px" }}>No appointments booked yet.</p>
          <p>Book your first appointment to get started!</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "15px", marginTop: "20px" }}>
          {appointments.map((apt) => (
            <div
              key={apt.id}
              style={{
                ...getStatusColor(apt.status),
                padding: "20px",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ marginBottom: "12px" }}>
                    <h3 style={{ margin: "0 0 8px 0" }}>
                      {apt.patientName} - {apt.disease}
                    </h3>
                    <p style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: "bold" }}>
                      Doctor: {apt.doctor}
                    </p>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "12px" }}>
                    <div>
                      <strong>Date:</strong>
                      <p style={{ margin: "4px 0 0 0" }}>{apt.date}</p>
                    </div>
                    <div>
                      <strong>Time:</strong>
                      <p style={{ margin: "4px 0 0 0" }}>
                        {formatTime(apt.time)} - {formatTime(getEndTime(apt.time))}
                      </p>
                    </div>
                  </div>

                  <div style={{ fontSize: "12px", opacity: 0.8 }}>
                    Booked on: {apt.bookingDate}
                  </div>
                </div>

                <div style={{
                  textAlign: "right",
                  minWidth: "150px",
                  padding: "0 0 0 20px"
                }}>
                  <div style={{
                    padding: "8px 12px",
                    borderRadius: "4px",
                    background: "rgba(255,255,255,0.5)",
                    fontWeight: "bold",
                    fontSize: "14px",
                    marginBottom: "12px"
                  }}>
                    {getStatusText(apt.status)}
                  </div>

                  {user && user.role === "doctor" && apt.status === "pending" && (
                    <div style={{ display: "flex", gap: "8px", flexDirection: "column" }}>
                      <button
                        onClick={() => updateAppointmentStatus(apt.id, "accepted")}
                        style={{
                          padding: "6px 12px",
                          background: "#28a745",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "bold"
                        }}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => updateAppointmentStatus(apt.id, "rejected")}
                        style={{
                          padding: "6px 12px",
                          background: "#dc3545",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "bold"
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
