import mongoose from "mongoose";

const petCollection = "pets";

const petSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  species:  { type: String, required: true },
  age:      { type: Number, required: true },
  adopted:  { type: Boolean, default: false },
  owner:    { type: mongoose.Schema.Types.ObjectId, ref: "users", default: null }
}, { versionKey: false });

const Pet = mongoose.model(petCollection, petSchema);

export default Pet;
