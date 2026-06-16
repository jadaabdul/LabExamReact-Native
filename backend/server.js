const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "manager",
    database: "notedb"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected with Express Backend");
    }
});

// GET ALL NOTES


app.get("/notes", (req, res) => {
    db.query("SELECT * FROM notes", (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// ADD NOTE
app.post("/notes", (req, res) => {
    const { title, content } = req.body;

    db.query(
        "INSERT INTO notes(title,content) VALUES(?,?)",
        [title, content],
        (err, result) => {
            if (err) 
                return res.send(err);
            res.send({ message: "Note Added" });
        }
    );
});

// DELETE NOTE
app.delete("/notes/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM notes WHERE id=?",
        [id],
        (err, result) => {
            if (err) return res.send(err);
            res.send({ message: "Deleted" });
        }
    );
});

app.listen(5000, () => {
    console.log("Server Started On Port 5000");
});