const express = require("express");
const router = express.Router();

const {registerUser,loginUser} = require("../controllers/authController");

const auth = require("../middleware/auth");

// routes
router.get("/register", (req, res) => res.render("register"));
router.post("/register", registerUser);

router.get("/login", (req, res) => res.render("login"));
router.post("/login", loginUser);

// protected route
router.get("/dashboard", auth, (req, res) => {
    res.render("dashboard", { user: req.user });
});

module.exports = router;