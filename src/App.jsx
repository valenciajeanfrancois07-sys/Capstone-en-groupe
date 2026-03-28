import React, { useState } from "react";
import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice Dupont", position: "Développeuse", department: "IT", status: "actif" },
    { id: 2, name: "Bob Martin", position: "Designer", department: "Création", status: "inactif" },
  ]);

  const addEmployee = (newEmployee) => {
    const employeeWithId = {
      ...newEmployee,
      id: employees.length + 1,
      status: "actif",
    };
    setEmployees([...employees, employeeWithId]);
  };

  return (
    <div className="app-container">
      <h1>Liste des employés</h1>
      <EmployeeForm addEmployee={addEmployee} />
      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;