const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Student Data
let gnkc_students = [
    { id: 101, name: "GNKC Student A", course: "BCA 6th Sem" },
    { id: 102, name: "GNKC Student B", course: "BCA 4th Sem" },
    { id: 103, name: "GNKC Student C", course: "BCA 2nd Sem" }
];

// API Route
app.get('/api/students', (req, res) => {
    res.status(200).json(gnkc_students);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});