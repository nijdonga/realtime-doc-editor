// import React from "react";
// import Editor from "./components/Editor.jsx";

// function App() {
//   return <Editor />;
// }

// export default App;

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Realtime Editor Backend Running");
});

export default app;
