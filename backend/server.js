
const express = require("express");
const db = require("./db");

const app = express();
const PORT = 5000;

// Middleware: allows Express to read JSON data
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Blood Donor API is running!");
});

// GET: Retrieve all donors from PostgreSQL
app.get("/api/donors", async (req, res) => {
    try {
        const donors = await db("donors").select("*");

        res.json(donors);
    } catch (error) {
        res.status(500).json({
            message: "Could not retrieve donors",
            error: error.message
        });
    }
});

// POST: Register a new donor in PostgreSQL
app.post("/api/donors", async (req, res) => {
    try {
        const { name, town, bloodGroup } = req.body;

        const [newDonor] = await db("donors")
            .insert({
                name: name,
                town: town,
                blood_group: bloodGroup
            })
            .returning("*");

        res.status(201).json({
            message: "Donor registered successfully!",
            donor: newDonor
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not register donor",
            error: error.message
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
