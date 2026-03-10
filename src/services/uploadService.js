const fs = require("fs");
const path = require("path");
const { pipeline } = require("stream/promises");

const sanitizeFilename = require("../utils/sanitizeFilename");
const { UPLOAD_DIR } = require("../config/constants");

exports.handleFileStream = async (fileStream, filename, mimetype) => {

    const safeName = sanitizeFilename(filename);
  
    const filePath = path.join(UPLOAD_DIR, safeName);
  
    if (fs.existsSync(filePath)) {
      throw new Error("File already exists");
    }
  
    const writeStream = fs.createWriteStream(filePath);
  
    // Chunk tracking
    let totalBytes = 0;
    let chunkCount = 0;
  
    fileStream.on("data", (chunk) => {
  
      chunkCount++;
      totalBytes += chunk.length;
  
      console.log(`Chunk #${chunkCount}`);
      console.log("Chunk size:", chunk.length, "bytes");
      console.log("Total uploaded:", totalBytes, "bytes");
      console.log("----------------------------");
  
    });
  
    try {
  
      await pipeline(
        fileStream,
        writeStream
      );
  
      console.log("Upload finished");
      console.log("Total chunks received:", chunkCount);
      console.log("Total bytes written:", totalBytes);
  
      return {
        filename: safeName,
        path: filePath
      };
  
    } catch (err) {
      throw new Error("Stream failed: " + err.message);
    }
  
  };