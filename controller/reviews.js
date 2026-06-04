const asyncwrap = require("../untils/asyncwrap.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const ReviewSchema = require("../SchemaValidate/review.js");

module.exports.addreview= asyncwrap(async (req, res) => {

        const { id } = req.params;

        const { rating, content } = req.body;

        const listing = await Listing.findById(id);

        const newReview = new Review({
            rating,
            content
        });

        newReview.owner=req.user._id;

        listing.review.push(newReview);

        if(!listing){

            req.flash("error","Listing not Availble"); 
           return res.redirect("/listing");

        }

        await newReview.save();
        await listing.save();

        req.flash("success","Review Added SucessFully");

        res.redirect(`/listing/${id}`);
    });

module.exports.deletereview= asyncwrap(async (req, res) => {

        const { id, reviewid } = req.params;

          let data1=Review.findById(id);

            if(!data1){
             req.flash("error","Listing not Availble"); 
           return res.redirect("/listing");
        }

        await Listing.updateOne(
            { _id: id },
            {
                $pull: {
                    review: reviewid
                }
            }
        );

        let data=Review.findById(reviewid);

        if(!data){
             req.flash("error","Review not Availble"); 
            return res.redirect(`/listing/${id}`);
        }

        await Review.findByIdAndDelete(reviewid);

        res.redirect(`/listing/${id}`);
    });