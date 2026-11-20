const express = require("express");
const router = express.Router();
const controller = require("../controllers/repairRequest.controller");

router.get("/", controller.getAllRequests);
router.get("/:id", controller.getRequestById);
router.post("/", controller.createRequest);
router.put("/:id", controller.updateRequest);
router.delete("/:id", controller.deleteRequest);

module.exports = router;