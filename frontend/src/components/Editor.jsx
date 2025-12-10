import React, { useEffect, useRef } from "react";  // ✅ ADD THIS LINE
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { io } from "socket.io-client";

export default function Editor() {
  const editorRef = useRef();
  const socketRef = useRef();
  const quillRef = useRef();

  useEffect(() => {
    quillRef.current = new Quill(editorRef.current, { theme: "snow" });
    quillRef.current.disable();
    quillRef.current.setText("Loading document...");
  }, []);

  useEffect(() => {
    if (!quillRef.current) return;
    const socket = io("http://localhost:5000");
    socketRef.current = socket;

    const quill = quillRef.current;
    socket.emit("get-document", "document-1");

    socket.on("load-document", (doc) => {
      quill.setContents(doc);
      quill.enable();
    });

    quill.on("text-change", (delta, oldDelta, source) => {
      if (source !== "user") return;
      socket.emit("send-changes", delta);
    });

    socket.on("receive-changes", (delta) => {
      quill.updateContents(delta);
    });

    const interval = setInterval(() => {
      socket.emit("save-document", quill.getContents());
    }, 2000);

    return () => {
      clearInterval(interval);
      socket.disconnect();
    };
  }, []);

  return <div ref={editorRef} style={{ height: "100vh", padding: "20px" }}></div>;
}



// import { useEffect, useRef } from "react";
// import Quill from "quill";
// import "quill/dist/quill.snow.css";
// import { io } from "socket.io-client";

// export default function Editor() {
//   const editorRef = useRef();
//   const socketRef = useRef();
//   const quillRef = useRef();

//   useEffect(() => {
//     // Initialize Quill editor
//     quillRef.current = new Quill(editorRef.current, {
//       theme: "snow",
//     });
//     quillRef.current.disable();
//     quillRef.current.setText("Loading document...");
//   }, []);

//   useEffect(() => {
//     if (!quillRef.current) return;

//     // Connect to backend Socket.IO
//     socketRef.current = io("http://localhost:5000");

//     const quill = quillRef.current;
//     const socket = socketRef.current;

//     // Request a document
//     socket.emit("get-document", "document-1");

//     // Load document content
//     socket.on("load-document", (doc) => {
//       quill.setContents(doc);
//       quill.enable();
//     });

//     // Send changes to other clients
//     quill.on("text-change", (delta, oldDelta, source) => {
//       if (source !== "user") return;
//       socket.emit("send-changes", delta);
//     });

//     // Receive changes from other clients
//     socket.on("receive-changes", (delta) => {
//       quill.updateContents(delta);
//     });

//     // Auto-save every 2 seconds
//     const interval = setInterval(() => {
//       socket.emit("save-document", quill.getContents());
//     }, 2000);

//     return () => {
//       clearInterval(interval);
//       socket.disconnect();
//     };
//   }, []);

//   return (
//     <div
//       ref={editorRef}
//       style={{
//         height: "100vh",
//         backgroundColor: "white",
//         padding: "20px",
//       }}
//     ></div>
//   );
// }




// import { useEffect, useState } from "react";
// import Quill from "quill";
// import "quill/dist/quill.snow.css";
// import { io } from "socket.io-client";

// export default function Editor() {
//   const [quill, setQuill] = useState(null);

//   useEffect(() => {
//     const q = new Quill("#editor", {
//       theme: "snow"
//     });
//     q.disable();
//     q.setText("Loading document...");
//     setQuill(q);
//   }, []);

//   useEffect(() => {
//     if (!quill) return;

//     const socket = io("http://localhost:5000");

//     socket.emit("get-document", "document-1");

//     socket.on("load-document", (doc) => {
//       quill.setContents(doc);
//       quill.enable();
//     });

//     quill.on("text-change", (delta) => {
//       socket.emit("send-changes", delta);
//     });

//     socket.on("receive-changes", (delta) => {
//       quill.updateContents(delta);
//     });

//     const saveInterval = setInterval(() => {
//       socket.emit("save-document", quill.getContents());
//     }, 2000);

//     return () => {
//       clearInterval(saveInterval);
//       socket.disconnect();
//     };
//   }, [quill]);

//   return <div id="editor" style={{ height: "100vh" }}></div>;
// //   return <h1>Testing React Rendering</h1>;

// }
