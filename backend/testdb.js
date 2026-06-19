import mongoose from "mongoose";

mongoose.connect("mongodb+srv://test-MT:sZIae5sK1po8BupI@test.ekclcv2.mongodb.net/foodapp")
.then(()=>{
 console.log("Connected");
})
.catch(err=>{
 console.log(err.message);
});