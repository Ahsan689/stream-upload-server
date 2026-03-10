const Busboy = require("busboy");
const uploadService = require("../services/uploadService");

exports.uploadFile = (req, res, next) => {

  const busboy = Busboy({
    headers: req.headers,
    limits: {
      fileSize: 1024 * 1024 * 500 // 500MB
    }
  });

  let uploadPromise;

  busboy.on("file", (fieldname, file, info) => {

    const { filename, mimeType } = info;
  
    uploadPromise = uploadService.handleFileStream(
      file,
      filename,
      mimeType
    );
  
  });

  busboy.on("finish", async () => {
    try {

      const result = await uploadPromise;

      res.json({
        message: "File uploaded successfully",
        file: result
      });

    } catch (err) {
      next(err);
    }
  });

  req.pipe(busboy);
};