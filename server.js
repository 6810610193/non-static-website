const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

/*
REGISTER
*/
app.post("/register", (req, res) => {

    const { username, password } = req.body;

    const users =
        JSON.parse(
            fs.readFileSync(
                "users.json",
                "utf8"
            )
        );

    users.push({
        username,
        password
    });

    fs.writeFileSync(
        "users.json",
        JSON.stringify(
            users,
            null,
            2
        )
    );

    res.json({
        message: "User saved"
    });

});

/*
LOGIN
*/
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    const users =
        JSON.parse(
            fs.readFileSync(
                "users.json",
                "utf8"
            )
        );

    const user =
        users.find(
            u =>
                u.username === username &&
                u.password === password
        );

    if (user) {

        res.json({
            success: true,
            message: "Login success"
        });

    } else {

        res.json({
            success: false,
            message: "Wrong username or password"
        });

    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});