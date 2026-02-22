import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    const savedUsers = localStorage.getItem("allUsers");
    const savedAppointments = localStorage.getItem("allAppointments");
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }

    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  const registerUser = (userData) => {
    const newUsers = [...users, userData];
    setUsers(newUsers);
    localStorage.setItem("allUsers", JSON.stringify(newUsers));
  };

  const loginUser = (email, password, role) => {
    const existingUser = users.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    
    if (existingUser) {
      setUser(existingUser);
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  const userExists = (email) => {
    return users.some((u) => u.email === email);
  };

  const bookAppointment = (appointmentData) => {
    const newAppointment = {
      id: Date.now(),
      ...appointmentData,
      userEmail: user.email,
      status: "pending",
      bookingDate: new Date().toLocaleDateString()
    };
    
    const newAppointments = [...appointments, newAppointment];
    setAppointments(newAppointments);
    localStorage.setItem("allAppointments", JSON.stringify(newAppointments));
    return newAppointment;
  };

  const getUserAppointments = () => {
    if (!user) return [];
    
    if (user.role === "doctor") {
      // For doctors, return appointments assigned to them
      return appointments.filter(apt => apt.doctor === user.name);
    } else {
      // For users, return their own appointments
      return appointments.filter(apt => apt.userEmail === user.email);
    }
  };

  const updateAppointmentStatus = (appointmentId, status) => {
    const updatedAppointments = appointments.map(apt =>
      apt.id === appointmentId ? { ...apt, status } : apt
    );
    setAppointments(updatedAppointments);
    localStorage.setItem("allAppointments", JSON.stringify(updatedAppointments));
  };

  return (
    <UserContext.Provider
      value={{ 
        user, 
        setUser, 
        registerUser, 
        loginUser, 
        logoutUser, 
        users, 
        userExists,
        bookAppointment,
        getUserAppointments,
        updateAppointmentStatus,
        appointments
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

