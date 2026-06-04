const Listing=require("./models/listing.js");
const Review = require("./models/review.js");
const ReviewSchema = require("./SchemaValidate/review.js");
const ListingSchema = require("./SchemaValidate/listring");

module.exports.isAutheticate=(req,res,next)=>{

    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","Log in First");
        return res.redirect("/login");

    }

    next();

}

module.exports.isOwner= async (req,res,next)=>{

    const { id } = req.params;

        const data = await Listing.findById(id);


        
        if(!data.owner.equals(req.user._id)){

           req.flash("error","You are not Owner of this");
           return res.redirect(`/listing/${id}`);

        }

        next();
}


module.exports.isReviewOwner= async (req,res,next)=>{

    const { reviewid } = req.params;

        const data = await Review.findById(reviewid);

        console.log(data);
        
        if(!data.owner._id.equals(req.user._id)){

            req.flash("error","You are not Owner of this");
           return res.redirect("/listing");

        }

        next();
}

module.exports.validateListing = (req, res, next) => {
    const { error } = ListingSchema.validate(req.body);

    if (error) {
        return next(new ExpressError(400, error.message));
    }

    next();
};

module.exports.validateReview = (req, res, next) => {

    const { error } = ReviewSchema.validate(req.body);

    if (error) {
        return next(
            new ExpressError(400, error.message)
        );
    }

    next();
};


