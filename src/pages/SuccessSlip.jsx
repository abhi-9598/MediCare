import { useLocation } from "react-router-dom";

const SuccessSlip = () => {

  const { state } = useLocation();

  return (
    <div style={{
      border:"2px solid black",
      margin:"20px",
      padding:"20px"
    }}>
      <h2 style={{textAlign:"center"}}>Appointment Confirmed </h2>

      <p>Name: {state.patientName}</p>
      <p>Disease: {state.disease}</p>
      <p>Doctor: {state.doctor}</p>
      <p>Booking Date: {state.bookingDate}</p>
      <p>Appointment Date: {state.date}</p>
      <p>Time: {state.time}</p>

      <button onClick={()=>window.print()}>
        Print Slip
      </button>
    </div>
  );
};

export default SuccessSlip;
