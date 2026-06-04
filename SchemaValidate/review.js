const Joi = require('joi');

const ReviewSchema=Joi.object({

    content : Joi.string(),
    rating : Joi.number().min(1).max(5),
    date : Joi.date(),


})

module.exports=ReviewSchema;