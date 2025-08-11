import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    scheduleTime: {
      type: Date,
      required: true,
    },
    duration: {
      type: String,
      default: "",
    },
    needCome: {
      type: Boolean,
      required: true,
    },
    pattern: {
      type: String,
      default: "",
    },
    toolToCome: {
      type: Boolean,
      default: false,
    },
    sm: {
      type: Boolean,
      default: false,
    },
    SorM: {
      type: Boolean,
    },
    supplement: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;
