const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// Sample bed data
const beds = [
    {
        id: "B001",
        ward: "General Ward",
        type: "Normal",
        status: "Available"
    },
    {
        id: "B002",
        ward: "ICU",
        type: "ICU",
        status: "Occupied"
    },
    {
        id: "B003",
        ward: "General Ward",
        type: "Normal",
        status: "Available"
    }
];

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Smart Bed Hospital Management System API is running"
    });
});

// Get all beds
app.get("/api/beds", (req, res) => {
    res.json(beds);
});

// Get available beds
app.get("/api/beds/available", (req, res) => {
    const availableBeds = beds.filter(
        bed => bed.status === "Available"
    );

    res.json(availableBeds);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});