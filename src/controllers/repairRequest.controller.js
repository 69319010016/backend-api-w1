const RepairModel = require("../models/repairRequest.model");
const VALID_STATUSES = ["pending", "in_progress", "waiting_parts", "done"];

// 1. GET /api/v1/repair-requests (รองรับการกรอง ?status=...)
exports.getAllRequests = (req, res) => {
  let results = RepairModel.getAll();
  const { status } = req.query;

  if (status) {
    results = results.filter((item) => item.status === status);
  }

  return res.status(200).json(results);
};

// 2. GET /api/v1/repair-requests/:id
exports.getRequestById = (req, res) => {
  const id = Number(req.params.id);
  const request = RepairModel.getById(id);

  if (!request) {
    return res.status(404).json({ message: "Request not found" });
  }

  return res.status(200).json(request);
};

// 3. POST /api/v1/repair-requests
exports.createRequest = (req, res) => {
  const { computerId, symptom } = req.body;

  // ตรวจ computerId (ต้องเป็นตัวเลข) และ symptom (ข้อความไม่ว่าง)
  if (computerId === undefined || typeof computerId !== "number" || isNaN(computerId)) {
    return res.status(400).json({ message: "computerId is required and must be a number" });
  }
  if (!symptom || typeof symptom !== "string" || symptom.trim() === "") {
    return res.status(400).json({ message: "symptom is required and cannot be empty" });
  }

  const created = RepairModel.create({ computerId, symptom });
  return res.status(201).json(created);
};

// 4. PUT /api/v1/repair-requests/:id
exports.updateRequest = (req, res) => {
  const id = Number(req.params.id);
  const existing = RepairModel.getById(id);

  // ตรวจว่ามีรายการก่อน (404)
  if (!existing) {
    return res.status(404).json({ message: "Request not found" });
  }

  const { status, technicianId, resultNote } = req.body;

  // ตรวจข้อมูล (400)
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      message: `Invalid status. Allowed: ${VALID_STATUSES.join(", ")}`
    });
  }

  const updated = RepairModel.update(id, { status, technicianId, resultNote });
  return res.status(200).json(updated);
};

// 5. DELETE /api/v1/repair-requests/:id
exports.deleteRequest = (req, res) => {
  const id = Number(req.params.id);
  const existing = RepairModel.getById(id);

  // ถ้าไม่พบตอบ 404
  if (!existing) {
    return res.status(404).json({ message: "Request not found" });
  }

  // ขั้นท้าทาย: ตอบ 409 Conflict เมื่อยกเลิกคำขอที่ช่างรับงานแล้ว (ไม่ใช่ pending)
  if (existing.status !== "pending") {
    return res.status(409).json({
      message: "Cannot cancel request that is already in progress or completed"
    });
  }

  RepairModel.remove(id);
  return res.status(204).send(); // 204 ไม่มี Body
};