import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema(
  {
    _id: String,
    content: {
      type: Object,
      required: true,
      default: {}
    }
  },
  { timestamps: true }
);

export default mongoose.model("Document", DocumentSchema);
