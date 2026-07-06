const mongoose=require('mongoose');
const port=5000;
const MONGO_URI="mongodb+srv://kiruba:kiruba123@cluster0.wcto4yy.mongodb.net/projrctdemo"
mongoose.connect(MONGO_URI);
const conn=mongoose.connection;
conn.once('open',()=>{
    console.log("Success");
})