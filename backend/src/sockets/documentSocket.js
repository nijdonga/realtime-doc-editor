import Document from "../models/Document.js";

export default function documentSocket(io) {
  io.on("connection", (socket) => {
    console.log("🔌 Client connected:", socket.id);

    socket.on("get-document", async (documentId) => {
      let document = await Document.findById(documentId);

      if (!document) {
        document = await Document.create({ _id: documentId, content: {} });
      }

      socket.join(documentId);
      socket.emit("load-document", document.content);

      socket.on("send-changes", (delta) => {
        socket.broadcast.to(documentId).emit("receive-changes", delta);
      });

      socket.on("save-document", async (data) => {
        await Document.findByIdAndUpdate(documentId, { content: data });
      });
    });
  });
}
