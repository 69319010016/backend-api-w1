const express = require("express");
const repairRequestRoutes = require("./routes/repairRequest.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// อ่าน JSON Body
app.use(express.json());

// ผูก Router ที่ /api/v1/repair-requests ก่อน Handler 404
app.use("/api/v1/repair-requests", repairRequestRoutes);

// Handler 404 สำหรับ Route อื่นๆ ที่ไม่มีอยู่จริง
app.use((req, res) => {
  return res.status(404).json({ message: "Endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});