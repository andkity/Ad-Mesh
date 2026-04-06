const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/screens");

router.get("/", ctrl.getScreens);
router.get("/:id", ctrl.getScreenById);
router.post("/", ctrl.createScreen);
router.put("/:id", ctrl.updateScreen);

module.exports = router;
