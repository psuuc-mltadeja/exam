const express = require("express")
const router = express.Router()
const userControlleer = require("../controllers/userController");


const requireLogin = (req, res, next) =>{
    if(!req.session.userId) return res.redirect("/login");
    next();
}

// router.get("/new", userControlleer.newform)
router.get("/register", userControlleer.register);
router.get("/login", userControlleer.login);

// router.get("/table", userControlleer.getUser);


// router.post("/", userControlleer.createUser)
// router.get("/", requireLogin, userControlleer.getUser);

router.get("/home", requireLogin, userControlleer.homepage);   

router.get('/logout',  userControlleer.logout);
router.post("/register", userControlleer.registerUser);
router.post("/login", userControlleer.loginUser);


module.exports =router;