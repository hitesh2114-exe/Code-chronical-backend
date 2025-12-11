require('dotenv').config();
const AWS = require("aws-sdk");

AWS.config.update({
  region: "us-east-1",
  accessKeyId: process.env.ACCESS_KEY,
  secretAccessKey: process.env.SECRETE_KEY
});

const s3 = new AWS.S3();

const S3_BUCKET = "samplehiteshbucket";

module.exports = { s3, S3_BUCKET };
