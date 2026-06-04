
let mongoose =require("mongoose");
const User=require("./user.js")


let reviewSechma=new mongoose.Schema({

    content : String,
     
    rating:{
        type:Number,
        min:1,
        max:5,
    },

    date:{
        type:Date,
        default:Date.now(),
    },

    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }


});

let Review=mongoose.model("Review",reviewSechma);

module.exports=Review;