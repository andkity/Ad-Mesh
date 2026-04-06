const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/users");

router.get("/", ctrl.getUsers);
router.get("/:id", ctrl.getUserById);
router.post("/", ctrl.createUser);

module.exports = router;
