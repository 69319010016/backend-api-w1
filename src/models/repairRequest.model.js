// ข้อมูลจำลองในหน่วยความจำ (In-Memory)
let repairRequests = [
  {
    id: 1,
    computerId: 101,
    symptom: "เปิดเครื่องไม่ติด หน้าจอดำ",
    status: "pending",
    technicianId: null,
    resultNote: ""
  },
  {
    id: 2,
    computerId: 102,
    symptom: "เชื่อมต่อ Wi-Fi วิทยาลัยไม่ได้",
    status: "in_progress",
    technicianId: 501,
    resultNote: "กำลังตรวจสอบการ์ดแลน"
  }
];

let nextId = 3;

const getAll = () => repairRequests;

const getById = (id) => repairRequests.find((item) => item.id === id);

const create = (data) => {
  const newItem = {
    id: nextId++,
    computerId: Number(data.computerId),
    symptom: data.symptom.trim(),
    status: "pending", // เริ่มต้นที่ pending เสมอ
    technicianId: null,
    resultNote: ""
  };
  repairRequests.push(newItem);
  return newItem;
};

const update = (id, data) => {
  const index = repairRequests.findIndex((item) => item.id === id);
  if (index === -1) return null;

  repairRequests[index] = {
    ...repairRequests[index],
    ...(data.status !== undefined && { status: data.status }),
    ...(data.technicianId !== undefined && { technicianId: data.technicianId }),
    ...(data.resultNote !== undefined && { resultNote: data.resultNote })
  };
  return repairRequests[index];
};

const remove = (id) => {
  const index = repairRequests.findIndex((item) => item.id === id);
  if (index === -1) return false;
  repairRequests.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };