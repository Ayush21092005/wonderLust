let User=require("../models/user.js")

module.exports.signinform=(req,res)=>{
    res.render("user/signin.ejs");
};

module.exports.signin=async (req,res)=>{

  try{
      let{username,email,password}=req.body;

    let data=new User({
        email : email,
        username : username,
    });

    let user = await User.register(data,password);

    req.login(user, function(err) {
     if (err) { return next(err); }

      req.flash("success","WelCome in WonderLust");
    res.redirect("/listing");

  });

   


  }catch(e){

    req.flash("error",e.message);
    res.redirect("/signin");

  }

};

module.exports.loginform=(req,res)=>{
    res.render("user/login.ejs");
};

module.exports.login=(req, res)=> {
    req.flash("success","Welcome Back in WonderLust");

    let path=res.locals.path || "/listing";

    res.redirect(path);
  };

module.exports.logout=function(req, res, next){
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/listing');
  });
}