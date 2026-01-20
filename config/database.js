const mongoose = require("mongoose");

require("dotenv").config();
const dbConnect = () =>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>console.log("Successfull"))
    .catch((error)=>{
        console.log("failed")
        console.error(error.message);
        process.exit(1);
});
mongoose.connection.once('open', () => {
  console.log("Connected to MongoDB!");
console.log(process.env.DATABASE_URL);

  console.log("Database name:", mongoose.connection.name);
});
}
module.exports=dbConnect;