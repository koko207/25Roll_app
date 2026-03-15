const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const multer = require("multer");

const PORT = process.env.PORT || 9000;

const app = express();
app.use(cors());
app.use(express.json());

const con = mysql.createConnection({
  host: "sql12.freesqldatabase.com",
  user: "sql12819895",
  password: "xXNnbnrGIp",
  database: "sql12819895"
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.post("/ss", upload.single("file"), (req, res) => {
  let sql = "insert into student values(?,?,?,?,?)";

  let data = [
    req.body.rno,
    req.body.name,
    req.body.marks,
    req.file.buffer,
    req.file.mimetype
  ];

  con.query(sql, data, (error, result) => {
    if (error)
      return res.send(error);
    else
      return res.send(result);
  });
});

app.get("/gs", (req, res) => {
  let sql = "select rno, name, marks, file, mime from student";

  con.query(sql, (error, result) => {
    if (error) {
      res.send(error);
    } else {

      let alldata = result.map((row) => {
        return {
          rno: row.rno,
          name: row.name,
          marks: row.marks,
          file: row.file.toString("base64"),
          mime: row.mime
        };
      });

      res.send(alldata);
    }
  });
});

app.delete("/ds", (req, res) => {
  let sql = "delete from student where rno = ?";
  let data = [req.body.rno];

  con.query(sql, data, (error, result) => {
    if (error)
      res.send(error);
    else
      res.send(result);
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});