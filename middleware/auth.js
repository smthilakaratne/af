const jwt = require("jsonwebtoken");

function auth(req, res, next) {
    const token = req.cookies.token;

    if (!token) return res.redirect("/auth/login");

    try {
        const decoded = jwt.verify(token, process.env.SECRET);
        req.user = decoded;
        next();
    } catch {
        res.redirect("/auth/login");
    }
}

module.exports = auth;