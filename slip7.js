const express = require("express");
const app = express();

// To read form data
app.use(express.urlencoded({ extended: true }));

// Show form
app.get("/", (req, res) => {
    res.send(`
        <h2>Registration Form</h2>
        <form method="POST" action="/submit">
            Name: <input type="text" name="name"><br><br>
            Email: <input type="text" name="email"><br><br>
            <button type="submit">Submit</button>
        </form>
    `);
});
app.post("/submit", (req, res) => {

    const { name, email } = req.body;

    if (name === "") {
        res.send("Name is required");
    }
    else if (!email.includes("@gmail.com")) {
        res.send("Invalid Email");
    }
    else {
        res.send("Form Submitted Successfully");
    }
});
// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});