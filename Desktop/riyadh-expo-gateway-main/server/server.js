const express = require("express");
const connectDB = require("./db");
const User = require("./models/User");

const app = express();
app.use(express.json());

// ✅ تأكد من الاتصال بقاعدة البيانات عند التشغيل
connectDB().then(() => {
  console.log("🚀 MongoDB connected successfully!");
}).catch((err) => {
  console.error("❌ Database connection error:", err);
});

// ✅ الصفحة الرئيسية
app.get("/", (req, res) => {
  res.send("🚀 Expo server is up and running!");
});

// ✅ API لحفظ المستخدم
app.post("/api/register", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "الاسم والبريد مطلوبان" });
    }

    // تحقق من وجود المستخدم مسبقًا
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "البريد مستخدم من قبل" });
    }

    // حفظ المستخدم
    const newUser = new User({ name, email });
    await newUser.save();

    res.status(201).json({ message: "تم التسجيل بنجاح", user: newUser });
  } catch (error) {
    console.error("❌ Error in registration:", error);
    res.status(500).json({ message: "حدث خطأ في السيرفر" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});