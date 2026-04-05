const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", "./public");

// import routes
const authRoutes = require("./routes/authRoute");
const postRoutes = require("./routes/postRoute");

// use routes
app.use("/auth/", authRoutes);
app.use("/posts/", postRoutes);

//const multer = require("multer");
//const upload = multer({ dest: "uploads/" });
/*
app.get("/upload", (req, res) => {
    res.render("upload"); });

app.post("/upload", upload.single("image"), (req, res) => {
    res.send("File uploaded");
});*/
// test route
app.get("/", (req, res) => {
    res.send("Server is running...");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});