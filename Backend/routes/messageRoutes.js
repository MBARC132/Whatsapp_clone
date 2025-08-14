import express from "express";
import {
  getConversations,
  getMessages,
  processPayload,
  sendMessage,
  processStatusUpdate // import the new function
} from "../controllers/messageController.js";

export function messageRoutes(app) {
  // Webhook payload processor (messages + statuses)
  app.post('/api/payload', async (req, res) => {
    try {
      const payload = req.body;
      await processPayload(payload);
      await processStatusUpdate(payload);

      res.json({ message: "Payload processed successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
  app.get('/api/messages/:wa_id', getMessages);
  app.get('/api/conversations', getConversations);
  app.post('/api/messages', sendMessage);
}
