const express = require("express");
const path = require("path");

const app = express();
const HTTP_PORT = process.env.PORT || 8080;

// EJS 설정
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// form 데이터 받기
app.use(express.urlencoded({ extended: true }));

// 정적 폴더
app.use(express.static(path.join(__dirname, "public")));
app.use("/dist", express.static(path.join(__dirname, "dist")));

// 홈
app.get("/", (req, res) => {
  res.redirect("/login");
});

// 로그인
app.get("/login", (req, res) => {
  res.render("login");
});

app.post("/login", (req, res) => {
  res.redirect("/dashboard");
});

// Dashboard
app.get("/dashboard", (req, res) => {
  res.render("dashboard");
});

// Patients
app.get("/patients", (req, res) => {
  res.render("patients");
});

// Appointments
app.get("/appointments", (req, res) => {
  res.render("appointments");
});

app.get("/appointments/add", (req, res) => {
  res.render("addAppointment");
});

app.post("/appointments/add", (req, res) => {
  res.render("addAppointment", {
    successMessage:
      "Appointment created successfully. Reminder records generated. Visit added to today’s route."
  });
});

// Reminders
app.get("/reminders", (req, res) => {
  res.render("reminders");
});

// Route Planning
app.get("/route-planning", (req, res) => {
  res.render("routePlanning");
});

// Notes
app.get("/notes", (req, res) => {
  res.render("notes");
});

// Sales
app.get("/sales", (req, res) => {
  res.render("sales");
});

// Inventory
app.get("/inventory", (req, res) => {
  res.render("inventory");
});

// Finance
app.get("/finance", (req, res) => {
  res.render("finance");
});

// HST Tracker
app.get("/hst-tracker", (req, res) => {
  res.render("hstTracker");
});

// Settings
app.get("/settings", (req, res) => {
  res.render("settings");
});

app.post("/settings", (req, res) => {
  res.render("settings", {
    successMessage: "Settings saved successfully."
  });
});

// 404
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(HTTP_PORT, () => {
  console.log(`Server running on port ${HTTP_PORT}`);
});