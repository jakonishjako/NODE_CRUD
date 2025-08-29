const mongoose = require("mongoose")

const productSchema = mongoose.Schema(
    {
        Name:{
            type: String,
            required: [true,"please enter the product name"]
        },
        Quantity:{
            type:Number,
            required:true
        },
        Price:{
            type: Number,
            required: true
        },
        Image:{
            type:String,
            required: false
        }
    },
    {
        timeStamps:true
    }
);

const Product = mongoose.model("Product",productSchema)
module.exports=Product