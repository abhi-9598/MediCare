import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const DoctorDashboard = () => {
  const { user, getUserAppointments } = useContext(UserContext);
  const appointments = getUserAppointments();

  const pendingAppointments = appointments.filter(apt => apt.status === "pending");
  const acceptedAppointments = appointments.filter(apt => apt.status === "accepted");
  const rejectedAppointments = appointments.filter(apt => apt.status === "rejected");

  const formatTime = (time24) => {
    if (!time24) return "";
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

  return (
    <div style={{padding:"20px", maxWidth:"1000px", fontFamily:"Arial"}}>
      <h1 style={{textAlign:"center", color:"#1976d2"}}>Welcome to Doctor Dashboard</h1>
      <h2 style={{textAlign:"center"}}>Dr. {user?.name?.replace("Dr. ", "")}</h2>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"15px", marginBottom:"30px"}}>
        <div style={{background:"#fff3cd", padding:"20px", borderRadius:"8px", textAlign:"center"}}>
          <h3 style={{margin:"0"}}>Pending</h3>
          <p style={{fontSize:"28px", fontWeight:"bold", margin:"10px 0", color:"#856404"}}>
            {pendingAppointments.length}
          </p>
        </div>
        <div style={{background:"#d4edda", padding:"20px", borderRadius:"8px", textAlign:"center"}}>
          <h3 style={{margin:"0"}}>Accepted</h3>
          <p style={{fontSize:"28px", fontWeight:"bold", margin:"10px 0", color:"#155724"}}>
            {acceptedAppointments.length}
          </p>
        </div>
        <div style={{background:"#f8d7da", padding:"20px", borderRadius:"8px", textAlign:"center"}}>
          <h3 style={{margin:"0"}}>Rejected</h3>
          <p style={{fontSize:"28px", fontWeight:"bold", margin:"10px 0", color:"#721c24"}}>
            {rejectedAppointments.length}
          </p>
        </div>
      </div>

      <h3 style={{borderBottom:"2px solid #1976d2", paddingBottom:"10px", marginTop:"30px"}}>
        All Your Appointments ({appointments.length})
      </h3>

      {appointments.length === 0 ? (
        <div style={{
          padding:"30px",
          textAlign:"center",
          background:"#f0f0f0",
          borderRadius:"8px",
          color:"#666"
        }}>
          <p style={{fontSize:"18px"}}>No appointments assigned yet.</p>
        </div>
      ) : (
        <p style={{color:"#666", marginBottom:"20px"}}>
          Click on "Appointments" in the navigation to accept or reject appointments.
        </p>
      )}
    </div>
  );
};

export default DoctorDashboard;
