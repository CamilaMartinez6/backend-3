import app from "./app.js";
import connectDB from "./config/mongoose.js";

const PORT = 8080;

connectDB();

app.listen(PORT, () => {
  console.log(`servidor conectado http://localhost:${PORT}`);
});
