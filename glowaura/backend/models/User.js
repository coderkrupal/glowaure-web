const mongoose = require("mongoose");
const { setThePassword } = require("whatwg-url");

const userschema = mongoose.Schema(
    {
        name:String,
        email:{type:String,unique:true},
        password:true
    }
);

module.exports = mongoose.model('User',userschema);