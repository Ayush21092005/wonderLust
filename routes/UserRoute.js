let express=require("express");
let router=express.Router();
let User=require("../models/user.js")
passport=require("passport");

const userController=require("../controller/users.js");


router.route("/signin").get(userController.signinform)
                      .post(userController.signin)

router.route("/login").get(userController.loginform)
                      .post(passport.authenticate('local', { failureRedirect: '/login', failureFlash: true}), userController.login)


router.get('/logout',userController.logout);

module.exports=router;