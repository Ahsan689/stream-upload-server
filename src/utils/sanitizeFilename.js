module.exports = (name) => {

    if (!name || typeof name !== "string") {
      return "unknown_file";
    }
  
    return name
      .replace(/[^a-z0-9.\-_]/gi, "_")
      .toLowerCase();
  
  };