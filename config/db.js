const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  }
  catch (err) {
    console.log("Unable to connect to Database",err)
  }
};

module.exports = connectDB;