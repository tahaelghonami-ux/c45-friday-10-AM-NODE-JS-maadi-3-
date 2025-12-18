/**  
 * (part 1)
 * 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade) 
 Input Example: "./big.txt" 
 Output Example: log each chunk 
const fs = require("fs");

const readableStream = fs.createReadStream("./big.txt", {
  encoding: "utf-8",
  highWaterMark: 64  
});

readableStream.on("data", (chunk) => {
  console.log("New Chunk:");
  console.log(chunk);
});

readableStream.on("end", () => {
  console.log("Finished reading file");
});

//2. Use readable and writable streams to copy content from one file to another. (0.5 Grade) 
//• Input Example: "./source.txt", "./dest.txt" 
//• Output Example: File copied using streams 
const fs = require("fs");

const readableStream = fs.createReadStream("./source.txt");
const writableStream = fs.createWriteStream("./dest.txt");

readableStream.pipe(writableStream);

writableStream.on("finish", () => {
  console.log("File copied using streams");
});

//3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade) 
//• Input Example: "./data.txt", "./data.txt.gz"
import fs from "fs";
import zlib from "zlib";
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

const readableStream = fs.createReadStream("./data.txt");
const gzipStream = zlib.createGzip();
const writableStream = fs.createWriteStream("./data.txt.gz");

pipeline(
  readableStream,
  gzipStream,
  writableStream,const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

const readableStream = fs.createReadStream("./data.txt");
const gzipStream = zlib.createGzip();
const writableStream = fs.createWriteStream("./data.txt.gz");

pipeline(
  readableStream,
  gzipStream,
  writableStream,
  (err) => {
    if (err) {
      console.error("Pipeline failed", err);
    } else {
      console.log("File compressed successfully");
    }
  }
);

  (err) => {
    if (err) {
      console.error("Pipeline failed", err);
    } else {
      console.log("File compressed successfully");
    }
  }
);
_________________________________________________________________________
(part 2)
1.Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before) (1 Grade) 
o URL: POST /user 
2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL (1 Grade) 
Note: Remember to update the corresponding values in the JSON file 
o URL: PATCH /user/id 
3. Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade) 
Note: Remember to delete the user from the file 
o URL: DELETE /user/id 
4. Create an API that gets all users from the JSON file. (1 Grade) 
o URL: GET /user 
5. Create an API that gets User by ID. (1 Grade) 
o URL: GET /user/:id 
o Output: 
      // ..............................//
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = 3000;
const filePath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {
  const { method, url } = req;
  if (method === "GET" && url === "/user") {
    const data = fs.readFileSync(filePath, "utf8");
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(data);
  }
  if (method === "GET" && url.startsWith("/user/")) {
    const id = url.split("/")[2];
    const users = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const user = users.find(u => u.id == id);
    if (!user) {
      res.writeHead(404);
      return res.end("User not found");
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(user));
  }
  // ===== ADD USER =====
  if (method === "POST" && url === "/user") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync(filePath, "utf8"));
      const emailExists = users.some(u => u.email === newUser.email);
      if (emailExists) {
        res.writeHead(400);
        return res.end("Email already exists");
      }
      newUser.id = Date.now();
      users.push(newUser);
      fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
      res.writeHead(201);
      res.end("User added successfully");
    });
  }
  if (method === "PATCH" && url.startsWith("/user/")) {
    const id = url.split("/")[2];
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const users = JSON.parse(fs.readFileSync(filePath, "utf8"));
      const index = users.findIndex(u => u.id == id);
      if (index === -1) {
        res.writeHead(404);
        return res.end("User not found");
      }
      const updatedData = JSON.parse(body);
      users[index] = { ...users[index], ...updatedData };
      fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
      res.writeHead(200);
      res.end("User updated successfully");
    });
  }
  if (method === "DELETE" && url.startsWith("/user/")) {
    const id = url.split("/")[2];
    const users = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const newUsers = users.filter(u => u.id != id);
    if (users.length === newUsers.length) {
      res.writeHead(404);
      return res.end("User not found");
    }
    fs.writeFileSync(filePath, JSON.stringify(newUsers, null, 2));
    res.writeHead(200);
    res.end("User deleted successfully");
  }
  res.writeHead(404);
  res.end("Route not found");
});
server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
_________________________________________________________________________
Bonus 
/**
  @param {number[]} nums
  @return {number}

var majorityElement = function(nums) {
    nums.sort()
  let result = nums[Math.floor(nums.length/2)]
  return result
};
 */

