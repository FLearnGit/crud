const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Endpoint สำหรับรับค่า ID ผ่าน Parameter
app.post("/p", (req, res) => {
  try {
    const name = test;
    console.log("Received ID:", name);

    // ส่ง Response กลับไปให้ Client
    res.status(200).json({
      success: true,
      message: "Data received successfully",
      receivedId: name
    });
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// เปิด Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
