import mongoose from "mongoose";

const InquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone / WhatsApp number is required"],
      trim: true,
    },
    inquiryType: {
      type: String,
      required: [true, "Inquiry type is required"],
      trim: true,
      default: "Complaint",
    },
    orderRef: {
      type: String,
      trim: true,
      default: "",
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Inquiry ||
  mongoose.model("Inquiry", InquirySchema);
