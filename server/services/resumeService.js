const fs = require("fs");
const pdfParse = require("pdf-parse");

console.log("Type of pdfParse:", typeof pdfParse);

const extractResumeText = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);

    const data = await pdfParse(dataBuffer);

    return data.text;
  } catch (error) {
    console.error("PDF Parsing Error:", error);
    throw error;
  }
};

module.exports = {
  extractResumeText,
};