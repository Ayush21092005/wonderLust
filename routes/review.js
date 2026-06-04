const express=require("express");
const router=express.Router({mergeParams:true});

const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

const {isAutheticate}=require("../middileware.js");
const {isReviewOwner,validateReview}=require("../middileware.js");

const ReviewController=require("../controller/reviews.js");


const ReviewSchema = require("../SchemaValidate/review.js");

const ExpressError = require("../untils/ExpressError.js");
const asyncwrap = require("../untils/asyncwrap.js");



router.post("/",isAutheticate,validateReview,ReviewController.addreview);





router.delete("/:reviewid",isAutheticate,isReviewOwner,ReviewController.deletereview);

module.exports=router;