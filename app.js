import express from "express";
import employees from "./db/employees.js"; // imports your employees array

const app = express();

// GET /
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// GET /employees/random
app.get("/employees/random", (req, res) => {
  const random = employees[Math.floor(Math.random() * employees.length)];
  res.json(random);
});

// GET /employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

// GET /employees/:id
app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);
  if (!employee) {
    return res.status(404).send({ message: "Employee not found" });
  }
  res.json(employee);
});

export default app;
