
/* =========================================
   ISAAC OGUNLANA — PORTFOLIO BACKEND
   Node.js + Express
========================================= */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;


// =====================================
// FILE LOCATIONS
// =====================================

const dataDirectory = path.join(__dirname, "data");

const messagesFile = path.join(
    dataDirectory,
    "messages.json"
);


// =====================================
// CREATE DATA STORAGE IF MISSING
// =====================================

if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
}

if (!fs.existsSync(messagesFile)) {
    fs.writeFileSync(messagesFile, "[]", "utf8");
}


// =====================================
// MIDDLEWARE
// =====================================
// Allow the Live Server website to communicate with the backend
app.use((req, res, next) => {
    const allowedOrigins = [
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ];

    const origin = req.headers.origin;

    if (allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});
app.use(express.json({ limit: "20kb" }));

app.use(express.urlencoded({ extended: true }));

// Serve the homepage directly
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Block public access to private message storage
app.use("/data", (req, res) => {
    res.sendStatus(404);
});

// Serve other website files
app.use(express.static(__dirname));


// =====================================
// API HEALTH CHECK
// =====================================

app.get("/api", (req, res) => {

    res.json({
        success: true,
        message: "Isaac Portfolio Backend is running!",
        status: "Online"
    });

});


// =====================================
// CONTACT FORM API
// =====================================

app.post("/api/contact", (req, res) => {

    const { name, email, subject, message } = req.body || {};

    // Check that every field is supplied
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof subject !== "string" ||
        typeof message !== "string"
    ) {

        return res.status(400).json({
            success: false,
            message: "Please provide all required fields."
        });

    }

    // Clean submitted information
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Validate empty fields
    if (
        !cleanName ||
        !cleanEmail ||
        !cleanSubject ||
        !cleanMessage
    ) {

        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });

    }

    // Limit excessively long submissions
    if (
        cleanName.length > 100 ||
        cleanEmail.length > 254 ||
        cleanSubject.length > 150 ||
        cleanMessage.length > 5000
    ) {

        return res.status(400).json({
            success: false,
            message: "One or more fields are too long."
        });

    }

    // Basic email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {

        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address."
        });

    }


    // Create message record
    const newMessage = {

        id: Date.now(),

        name: cleanName,

        email: cleanEmail,

        subject: cleanSubject,

        message: cleanMessage,

        date: new Date().toISOString()

    };


    // Save message
    try {

        const existingMessages = JSON.parse(
            fs.readFileSync(messagesFile, "utf8")
        );

        if (!Array.isArray(existingMessages)) {
            throw new Error("Message storage has an invalid format.");
        }

        existingMessages.push(newMessage);

        fs.writeFileSync(
            messagesFile,
            JSON.stringify(existingMessages, null, 2),
            "utf8"
        );

        console.log("New contact message received:", cleanName);

        return res.status(201).json({

            success: true,

            message: "Your message has been received!"

        });

    } catch (error) {

        console.error("Message storage error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to save your message right now."

        });

    }

});


// =====================================
// HANDLE UNKNOWN API ROUTES
// =====================================

app.use("/api", (req, res) => {

    res.status(404).json({
        success: false,
        message: "API endpoint not found."
    });

});


// =====================================
// START SERVER
// =====================================

app.listen(PORT, "0.0.0.0", () => {

    console.log("------------------------------------");
    console.log(" ISAAC PORTFOLIO SERVER");
    console.log("------------------------------------");
    console.log(` Website: http://localhost:${PORT}`);
    console.log(` API:     http://localhost:${PORT}/api`);
    console.log("------------------------------------");

});
