import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://<usuario>:<password>@<tuCluster>.mongodb.net/<nombreBase>");
    console.log("conectado correctamente");
  } catch (error) {
    console.error("error de conexion", error.message);
  }
};

export default connectDB;
