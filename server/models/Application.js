import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    name: String,
    email: String,

    phoneCode: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    background: String,
    commitment: String,
  },
  { timestamps: true }
);

export default mongoose.model("Application", schema);
