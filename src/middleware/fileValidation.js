const allowedTypes = [
    "image/png",
    "image/jpeg",
    "application/pdf"
  ];
  
  module.exports = (mimetype) => {
  
    if (!allowedTypes.includes(mimetype)) {
      throw new Error("Unsupported file type");
    }
  
  };