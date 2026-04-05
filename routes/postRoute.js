const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

let posts = [];
let id = 1;
// CREATE
router.post("/posts", auth, upload.single("image"), (req, res) => {
    const post = {
        id: id++,
        title: req.body.title,
        content: req.body.content,
        image: req.file ? req.file.filename : null,
        user: req.user.username
    };

    posts.push(post);
    res.redirect("/posts/posts-page");
});

// READ ALL
router.get("/posts", auth, (req, res) => {
    res.json(posts);
});

router.get("/posts-page", auth, (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = 3;

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedPosts = posts.slice(start, end);

    res.render("posts", {
        posts: paginatedPosts,
        page,
        totalPages: Math.ceil(posts.length / limit)
    });
});
// READ ONE
router.get("/posts/:id", auth, (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    res.json(post);
});

// UPDATE
router.post("/update/:id", auth, upload.single("image"), (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (post) {
        post.title = req.body.title;
        post.content = req.body.content;

        if (req.file) {
            post.image = req.file.filename; // update image
        }

        res.redirect("/posts/posts-page");
    } else {
        res.send("Post not found");
    }
});

// DELETE
router.post("/delete/:id", auth, (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.redirect("/posts/posts-page");
});

module.exports = router;