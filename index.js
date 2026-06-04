const express = require("express");
const ejsMate = require("ejs-mate");
const path = require("path");
const asyncwrap = require("./untils/asyncwrap");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
require('dotenv').config()

const User = require("./models/user.js");

const ExpressError = require("./untils/ExpressError.js");

const listing = require("./routes/listing.js");
const review = require("./routes/review.js");
const userRoute=require("./routes/UserRoute.js");

const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

const app = express();
const port = 8080;

main()
    .then(() => {
        console.log("Database is connected...");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(process.env.DATABASE_URL);
}

app.engine("ejs", ejsMate);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride("_method"));

const store = MongoStore.create({
    mongoUrl: process.env.DATABASE_URL,
    crypto: {
        secret: process.env.SECRET_KEY,
    },
    touchAfter: 24 * 60 * 60,
});

store.on("error", (err) => {
    console.log("Mongo Session Store Error:", err);
});

const sessioninfo = {
    store:store,
    secret:process.env.SECRET_KEY,
    resave: false,
    saveUninitialized: true,

    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

app.use(session(sessioninfo));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser=req.user;
    res.locals.path=req.session.redirectUrl;
    next();
});


app.use("/listing", listing);
app.use("/listing/:id/review", review);
app.use("/",userRoute)


app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {

    let {
        status = 500,
        message = "Some error occurred",
    } = err;

    res.status(status).render("error.ejs", { message });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});