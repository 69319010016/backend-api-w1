SET NAMES utf8mb4;
DROP DATABASE IF EXISTS repair_db;
CREATE DATABASE repair_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE repair_db;

CREATE TABLE users (
  user_id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role ENUM('reporter', 'technician', 'head') NOT NULL
) ENGINE=InnoDB;

CREATE TABLE rooms (
  room_id VARCHAR(20) PRIMARY KEY,
  room_name VARCHAR(100) NOT NULL,
  building VARCHAR(50)
) ENGINE=InnoDB;

CREATE TABLE computers (
  computer_id VARCHAR(20) PRIMARY KEY,
  asset_code VARCHAR(30) NOT NULL UNIQUE,
  room_id VARCHAR(20) NOT NULL,
  FOREIGN KEY (room_id) REFERENCES rooms (room_id)
) ENGINE=InnoDB;

CREATE TABLE repair_requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  computer_id VARCHAR(20) NOT NULL,
  reporter_id VARCHAR(20) NOT NULL,
  technician_id VARCHAR(20) NULL,
  symptom VARCHAR(255) NOT NULL,
  status ENUM('รอดำเนินการ', 'กำลังซ่อม', 'รออะไหล่', 'ซ่อมเสร็จ') NOT NULL DEFAULT 'รอดำเนินการ',
  result_note VARCHAR(255) DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME NULL,
  FOREIGN KEY (computer_id) REFERENCES computers (computer_id),
  FOREIGN KEY (reporter_id) REFERENCES users (user_id),
  FOREIGN KEY (technician_id) REFERENCES users (user_id)
) ENGINE=InnoDB;

-- บันทึกประวัติการเปลี่ยนสถานะ (ใช้คู่กับ Transaction)
CREATE TABLE repair_logs (
  log_id INT AUTO_INCREMENT PRIMARY KEY,
  request_id INT NOT NULL,
  action VARCHAR(50) NOT NULL,
  by_user VARCHAR(20) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (request_id) REFERENCES repair_requests (request_id) ON DELETE CASCADE,
  FOREIGN KEY (by_user) REFERENCES users (user_id)
) ENGINE=InnoDB;

INSERT INTO users VALUES
('std001', 'นายสมชาย ใจดี', 'reporter'),
('tch001', 'ครูสมศรี รักสอน', 'reporter'),
('tec01', 'นายช่างหนึ่ง ซ่อมเก่ง', 'technician'),
('tec02', 'นายช่างสอง ซ่อมไว', 'technician'),
('head01', 'หัวหน้างาน อาคาร', 'head');

INSERT INTO rooms VALUES
('LAB1', 'ห้องปฏิบัติการคอมพิวเตอร์ 1', 'อาคาร 5'),
('LAB2', 'ห้องปฏิบัติการคอมพิวเตอร์ 2', 'อาคาร 5'),
('LAB3', 'ห้องปฏิบัติการคอมพิวเตอร์ 3', 'อาคาร 6');

INSERT INTO computers VALUES
('LAB1-PC01', 'UDTC-0001', 'LAB1'),
('LAB1-PC02', 'UDTC-0002', 'LAB1'),
('LAB2-PC05', 'UDTC-0105', 'LAB2'),
('LAB3-PC01', 'UDTC-0201', 'LAB3');

INSERT INTO repair_requests (computer_id, reporter_id, symptom) VALUES
('LAB1-PC01', 'std001', 'เปิดเครื่องไม่ติด');