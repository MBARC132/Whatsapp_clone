import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema(
  {
    msg_id: { type: String, index: true, sparse: true },
    meta_msg_id: { type: String, index: true },
    wa_id: { type: String, required: true, index: true }, // WhatsApp user ID
    from: String,
    to: String,
    name: String,
    body: String,
    timestamp: { type: Date, index: true },
    status: {
      type: String,
      enum: ["sent", "delivered", "read", "failed", "unknown"],
      default: "sent",
    },
    direction: { type: String, enum: ["in", "out"] }, // incoming/outgoing
    raw_payload: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", MessageSchema);
export default Message;
