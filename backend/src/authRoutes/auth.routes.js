const { Router } = require("express");
const authController = require("../controller/auth.controller");
const router = Router();
const authUser = require("../middleware/auth.middleware");

router.post("/register", authController.registerUser);
router.post("/login", authController.userSignIn);
router.get("/getme", authUser, authController.getMe);
router.get("/logout", authController.logout);

module.exports = router;
