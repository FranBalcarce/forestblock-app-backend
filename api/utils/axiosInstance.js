const axios = require("axios");

const axiosInstance = axios.create({
  baseURL: process.env.CARBONMARK_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.CARBONMARK_API_KEY}`,
  },
});

module.exports = axiosInstance;
