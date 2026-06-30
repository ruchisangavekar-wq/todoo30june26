const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());
app.use(cors());
const url ="mongodb+srv://sangavekarruchi_db_user:bqhXeBR6s8T9ckES@cluster0.0snb0y0.mongodb.net/?appName=Cluster0";

app.post("/st", (req,res) => {
      const con = new MongoClient(url);
      const db = con.db("todo30june26");
      const coll = db.collection("todos");
      const doc = { "task" : req.body.task };
      coll.insertOne(doc) 
      .then(response => {
        res.send(response);
     })
     .catch(error => {
        res.send(error);
  });
});

app.get("/gt", (req,res) => {
      const con = new MongoClient(url);
      const db = con.db("todo30june26");
      const coll = db.collection("todos");
      coll.find().toArray() 
      .then(response => {
        res.send(response);
     })
     .catch(error => {
        res.send(error);
     });
  });

app.delete("/dt", (req,res) => {
      const con = new MongoClient(url);
      const db = con.db("todo30june26");
      const coll = db.collection("todos");
      const doc = { "_id" : new ObjectId(req.body._id)};
      coll.deleteOne(doc) 
      .then(response => {
        res.send(response);
     })
     .catch(error => {
        res.send(error);
     });
  });

app.listen(9000, () => {
      console.log("ready @ 9000");
});
 