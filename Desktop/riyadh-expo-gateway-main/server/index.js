import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// الاتصال بقاعدة البيانات
mongoose.connect("mongodb://127.0.0.1:27017/expo2030", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// إنشاء schema (الجدول)
const visitorSchema = new mongoose.Schema({
  name: String,
  email: String,
  country: String,
  createdAt: { type: Date, default: Date.now },
});

// إنشاء الموديل
const Visitor = mongoose.model("Visitor", visitorSchema);

// API لتسجيل زائر
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, country } = req.body;
    const visitor = new Visitor({ name, email, country });
    await visitor.save();
    res.json({ success: true, visitor });
  } catch (error) {
    res.status(500).json({ error: "Error registering visitor" });
  }
});

// API لعرض كل الزوار
app.get("/api/visitors", async (req, res) => {
  const visitors = await Visitor.find();
  res.json(visitors);
});

// تشغيل السيرفر
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
