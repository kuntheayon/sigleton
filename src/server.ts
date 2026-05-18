import express from "express";
import Database from "./db";

const app = express();

app.use(express.json());


// USE SINGLETON CONNECTION
const db = Database.getInstance().getConnection();


// GET USERS
app.get("/api/users", async (req, res) => {

  try {

    const [rows] = await db.query(
      "SELECT * FROM users"
    );

    res.json(rows);

  } catch (error) {

    res.status(500).json({
      message: "Error fetching users",
    });

  }
});

// GET USER BY ID
app.get("/api/users/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const [rows]: any = await db.query(
      "SELECT * FROM users WHERE id = ?",
      [id]
    );

    // check user exists
    if (rows.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(rows[0]);

  } catch (error) {

    res.status(500).json({
      message: "Error fetching user",
    });

  }
});

// CREATE USER
app.post("/api/users", async (req, res) => {

  try {

    const { name, email } = req.body;

    await db.query(
      "INSERT INTO users(name, email) VALUES (?, ?)",
      [name, email]
    );

    res.json({
      message: "User created",
    });

  } catch (error) {

    res.status(500).json({
      message: "Error creating user",
    });

  }
});


// SERVER
app.listen(3000, () => {
  console.log("MySQL Connected");
  console.log("Server running at http://localhost:3000");
});