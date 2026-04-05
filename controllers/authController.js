const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

let users = [];

exports.registerUser = async (req, res) => {
    const { username, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);
    users.push({ username, password: hashed });

    res.redirect("/auth/login");
};

exports.loginUser = async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) return res.send("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.send("Wrong password");

    const token = jwt.sign(
        { username },
        process.env.SECRET,
        { expiresIn: "1h" }
    );

    //res.send(`Token: ${token}`);
     res.cookie("token", token, {
        httpOnly: true
    });

    // redirect to dashboard
    res.redirect("/auth/dashboard");
};