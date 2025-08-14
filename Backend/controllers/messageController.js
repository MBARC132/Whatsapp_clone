import Message from "../models/Message.model.js";

// Insert or update message from webhook payload
export const processPayload = async (payload) => {
  try {
    console.log("Received payload:", JSON.stringify(payload, null, 2));

    const entries = payload.metaData?.entry || [];
    console.log("Entries found:", entries.length);

    for (const entry of entries) {
      const changes = entry.changes || [];
      console.log("Changes found:", changes.length);

      for (const change of changes) {
        if (change.field === "messages" && change.value?.messages) {
          console.log("Messages found:", change.value.messages.length);
          const messages = change.value.messages;
          const contacts = change.value.contacts || [];
          const businessNumber = change.value.metadata?.display_phone_number;

          for (const m of messages) {
            console.log("Processing message ID:", m.id);
            const contact = contacts[0]; // assuming one contact per message
            const doc = {
              msg_id: m.id,
              meta_msg_id: m.id,
              wa_id: contact?.wa_id || m.from,
              from: m.from,
              to: businessNumber || m.to,
              name: contact?.profile?.name || null,
              body: m.text?.body || null,
              timestamp: m.timestamp ? new Date(Number(m.timestamp) * 1000) : new Date(),
              direction: m.from === businessNumber ? "out" : "in",
              status: "sent",
              raw_payload: m,
            };

            await Message.updateOne(
              { msg_id: doc.msg_id },
              { $set: doc },
              { upsert: true }
            );
            console.log("Message inserted/updated:", doc.msg_id);
          }
        }
      }
    }

    console.log("Payload processed successfully.");
  } catch (err) {
    console.error("Error processing payload:", err);
  }
};

// API: Process WhatsApp status updates
export const processStatusUpdate = async (payload) => {
  try {
    const entries = payload.metaData?.entry || [];

    for (const entry of entries) {
      const changes = entry.changes || [];

      for (const change of changes) {
        if (change.field === "messages" && change.value?.statuses) {
          const statuses = change.value.statuses;

          for (const status of statuses) {
            const { id, status: msgStatus, timestamp } = status;

            // Update message status in DB
            const updatedMsg = await Message.findOneAndUpdate(
              { msg_id: id }, // or meta_msg_id: id
              {
                $set: {
                  status: msgStatus, // e.g., "read", "delivered"
                  updatedAt: new Date(Number(timestamp) * 1000)
                }
              },
              { new: true }
            );

            if (updatedMsg) {
              console.log("Message status updated:", updatedMsg.msg_id, msgStatus);
            } else {
              console.log("Message not found for status update:", id);
            }
          }
        }
      }
    }

    console.log("Status payload processed successfully.");
  } catch (err) {
    console.error("Error processing status payload:", err);
  }
};



// API: Get all conversations grouped by user
export const getConversations = async (req, res) => {
  try {
    const conversations = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: "$wa_id",
          lastMessage: { $first: "$$ROOT" },
        },
      },
      { $sort: { "lastMessage.timestamp": -1 } },
    ]);
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// API: Get messages for a user
export const getMessages = async (req, res) => {
  try {
    const { wa_id } = req.params;
    const messages = await Message.find({ wa_id }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// API: Send message (demo)
export const sendMessage = async (req, res) => {
  try {
    const { wa_id, body, to, from, name } = req.body;
    const message = new Message({
      msg_id: `local-${Date.now()}`,
      meta_msg_id: `local-${Date.now()}`,
      wa_id,
      body,
      to,
      from,
      name,
      direction: "out",
      timestamp: new Date(),
      status: "sent",
      raw_payload: req.body,
    });
    await message.save();
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
