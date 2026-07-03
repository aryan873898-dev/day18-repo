const express = require("express");
const { askQuestion, getAllChats } = require("../controllers/ChatController");
const router = express.Router();

router.get("/", getAllChats);
router.post("/", askQuestion);

module.exports = router; 
