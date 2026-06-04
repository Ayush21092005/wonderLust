const asyncwrap = require("../untils/asyncwrap");
const Listing = require("../models/listing");
const ListingSchema = require("../SchemaValidate/listring");

module.exports.homepage=asyncwrap(async (req, res) => {
        const datas = await Listing.find();

        res.render("home.ejs", { datas });
    });

module.exports.newpage=(req, res) => {

    res.render("new.ejs");
};

module.exports.showpage= asyncwrap(async (req, res) => {
        const { id } = req.params;

        const data = await Listing.findById(id)
    .populate({
        path: "review",
        populate: {
            path: "owner",
        },
    })
    .populate("owner");

        if (!data) {
            req.flash("error", "Listing Not Available");
            return res.redirect("/listing");
        }

        res.render("show.ejs", { data });
    });

module.exports.editpage= asyncwrap(async (req, res) => {

         const { id } = req.params;
       
        const data = await Listing.findById(id);
       


        if (!data) {
            req.flash("error", "Listing Not Available");
            return res.redirect("/listing");
        }

        let tempurl=data.image.url;



        res.render("edit.ejs", { data,tempurl });
    });

module.exports.newpagepost= asyncwrap(async (req, res) => {
        const {
            title,
            description,
            price,
            location,
            country,
        } = req.body;

        let url=req.file.path;
        let filename=req.file.filename;


        const newListing = new Listing({
            title,
            description,
            price,
            location,
            country,
        });

        newListing.image={url,filename};

        newListing.owner=req.user._id;

        await newListing.save();

        req.flash("success", "Listing Added Successfully");

        res.redirect("/listing");
    });

module.exports.updatepage = asyncwrap(async (req, res) => {
    const { id } = req.params;

    const {
        title,
        description,
        price,
        location,
        country
    } = req.body;

    const updateData = {
        title,
        description,
        price,
        location,
        country,
    };

    if (req.file) {
        updateData.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
    }

    const updatedListing = await Listing.findByIdAndUpdate(
        id,
        updateData,
        { new: true }
    );

    if (!updatedListing) {
        req.flash("error", "Listing Not Available");
        return res.redirect("/listing");
    }

    req.flash("success", "Listing Updated Successfully");
    res.redirect(`/listing/${id}`);
});

module.exports.deletepage= asyncwrap(async (req, res) => {
        const { id } = req.params;

        const deletedListing = await Listing.findByIdAndDelete(id);

        if (!deletedListing) {
            req.flash("error", "Listing Not Available");
            return res.redirect("/listing");
        }

        req.flash("success", "Listing Deleted Successfully");

        res.redirect("/listing");
    });