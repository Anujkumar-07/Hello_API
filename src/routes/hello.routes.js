const express = require("express");
const router = express.Router();
const { sayHello, healthCheck } = require("../controllers/hello.controller");

router.get("/hello", sayHello);
router.get("/health", healthCheck);

module.exports = router;
