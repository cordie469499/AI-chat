import path from "path";

// 省略 ...

// public フォルダを配信（src/public を参照）
app.use(express.static(path.join(__dirname, "../src/public")));

// ルートは index.html を返す
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../src/public/index.html"));
});