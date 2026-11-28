import { useState } from "react";
import { StudentContext } from "./StudentContext";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState([]);

  return (
    <StudentContext.Provider value={{ etudiants, setEtudiants }}>
      {children}
    </StudentContext.Provider>
  );
}