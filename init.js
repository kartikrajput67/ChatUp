const mongoose = require("mongoose");
const Chat = require("./Models/chat");

main()
    .then((res)=>{
        console.log("connection successful.");
    }).catch((err)=> console.log(err));
async function  main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "amit",
        to: "khurana",
        msg: "read computer network",
        created_at: new Date()
    },
    {
        from: "apna",
        to: "college",
        msg: "do hard work",
        created_at: new Date()
    },
    {
        from: "sumit",
        to: "shivam",
        msg: "let's go to sms again",
        created_at: new Date()
    },
    {
        from: "pankaj",
        to: "rajat",
        msg: "how was your result?",
        created_at: new Date()
    },
    {
        from: "vishal",
        to: "rishu",
        msg: "Are you ready for your exam?",
        created_at: new Date()
    }
]

Chat.insertMany(allChats);