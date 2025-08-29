const express = require("express");
const router = express.Router();
const { processData } = require("../controllers/bfhlController");

router.post("/", processData);

router.get("/", (req, res) => {
  res.status(200).json({
    operation_code: 1,
  });
});

module.exports = router;
