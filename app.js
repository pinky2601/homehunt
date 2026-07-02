const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, "public")));

/* ---------------- HOME ---------------- */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

/* ---------------- LOGIN PAGE ---------------- */
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

/* ---------------- LOGIN FORM ---------------- */
app.post("/login", (req, res) => {
    console.log("LOGIN DATA:", req.body);

    // LOGIN SUCCESS → HOME PAGE
    res.redirect("/");
});

/* ---------------- REGISTER PAGE ---------------- */
app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "register.html"));
});

/* ---------------- REGISTER FORM ---------------- */
app.post("/register", (req, res) => {
    console.log("REGISTER DATA:", req.body);

    // REGISTER SUCCESS → LOGIN PAGE
    res.redirect("/login");
});

/* ---------------- ABOUT ---------------- */
app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"));
});

/* ---------------- CONTACT ---------------- */
app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"));
});

/* ---------------- SEARCH ---------------- */
app.get("/search", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "search.html"));
});

/* ---------------- PROPERTY DETAILS ---------------- */
app.get("/property/:id", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property.html"));
});

/* ---------------- VERIFIED ---------------- */
app.get("/verified", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "verified.html"));
});

/* ---------------- LOCATIONS ---------------- */
app.get("/locations", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "locations.html"));
});

/* ---------------- AFFORDABLE ---------------- */
app.get("/affordable", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "affordable.html"));
});
// Property Pages
app.get("/property1", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property1.html"));
});

app.get("/property2", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property2.html"));
});

app.get("/property3", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property3.html"));
});

app.get("/property4", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property4.html"));
});

app.get("/property5", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property5.html"));
});

app.get("/property6", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "property6.html"));
});
/* ---------------- BUY ---------------- */
app.get("/buy", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "buy.html"));
});

app.post("/buy", (req, res) => {
    console.log("BUY REQUEST:", req.body);
    res.sendFile(path.join(__dirname, "views", "success.html"));
});

/* ---------------- RENT ---------------- */
app.get("/rent", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "rent.html"));
});

app.post("/rent", (req, res) => {
    console.log("RENT REQUEST:", req.body);
    res.sendFile(path.join(__dirname, "views", "success.html"));
});
/* ---------------- SERVER ---------------- */
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});