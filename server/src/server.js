
import express from "express";

import jobRoutes from "./routes/jobRoutes.js";

const app = express();

const PORT = 5001;

app.use(express.json());

// Job routes
app.use("/api/jobs", jobRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to DevHire Backend!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
