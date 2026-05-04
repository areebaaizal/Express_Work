let mongo = require("mongoose")

let BookStall = new mongo.Schema({
    Exhibitor_Name : {
        type: String,
        required: true
    },
    email : {
        type: String,
        required: true
    },
    Event_Name : {
        type: String
       
    },
    Hall_Number: {
        type: Number,
        required: true
    },
    Stall_Number : {
        type : Number, 
        required: true   
    },
    Record_Added_at :{
        type : Date,
        default : Date.now
    }
})

let export_bookstall = mongo.model("bookstall", BookStall)

module.exports = export_bookstall


