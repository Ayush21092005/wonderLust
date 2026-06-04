
let mongoose =require("mongoose");
const Review = require("./review");
const User=require("./user.js");

let listingSchema=new mongoose.Schema({
    title : String,
    description : String,
    image :{
       filename:{
         type:String,
        default:"listringImage",
       },
       url:{
         type : String,
         default : "https://deshgujarat.com/2023/12/25/work-on-dumas-sea-face-development-project-zone-1-kicked-off/",
          set: (v) =>
       v === ""
      ? "https://deshgujarat.com/2023/12/25/work-on-dumas-sea-face-development-project-zone-1-kicked-off/"
      : v,
       }
    },

    price : Number,
    location : String,
    country : String,

    review:[{
      type : mongoose.Schema.Types.ObjectId,
      ref : "Review",
    }],

    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

})

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({
            _id: { $in: listing.review }
        });
    }
});

let Listing = mongoose.model("Listing",listingSchema);


module.exports=Listing;