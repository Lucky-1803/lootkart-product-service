const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    title:{
        type : String,
        required : true,
    },
    description: String,
    price : {
        type : Number,
        required : true 
    },
    off: Number,
    category : String,
    brand : String,
    image : [String],
    qunatity :{
        type : Number,
        default : 0
    },
    rating:{
        type:Number,
        default:0
    }   
}, {timestamps:true})

module.exports = mongoose.model('Product' , productSchema)