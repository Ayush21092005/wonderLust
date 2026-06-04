const express = require("express");
const router = express.Router();

let {storage}=require("../cloudinaryConfig.js")

const multer  = require('multer')
const parser = multer({ storage: storage });

const ExpressError = require("../untils/ExpressError");
const asyncwrap = require("../untils/asyncwrap");

const ListingSchema = require("../SchemaValidate/listring");
// const Listing = require("../models/listing");

const ListingController=require("../controller/listings.js");

const {isAutheticate, isOwner,validateListing}=require("../middileware.js")

router.route("/").get(ListingController.homepage)
                 .post(isAutheticate,parser.single('url'),validateListing,ListingController.newpagepost);

router.get("/new",isAutheticate,ListingController.newpage);


router.get("/edit/:id",isAutheticate,isOwner,ListingController.editpage);

router.route("/:id").get(ListingController.showpage)
                    .patch(isAutheticate,isOwner,parser.single('url'),validateListing,ListingController.updatepage)
                    .delete(isAutheticate,isOwner,ListingController.deletepage);




module.exports = router;