-- ============================================================
-- BASE DE DONNÉES CERBÈRE
-- Lance ce script dans phpMyAdmin ou MySQL Workbench
-- ============================================================

CREATE DATABASE IF NOT EXISTS cerbere CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cerbere;

-- Table admins (connexion à l'app)
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table users (personnes avec badge RFID)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(50) DEFAULT 'Élève',
  rfid VARCHAR(50) UNIQUE,
  active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table access_logs (historique des accès)
CREATE TABLE IF NOT EXISTS access_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  door VARCHAR(100) DEFAULT 'Entrée principale',
  granted TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Table alerts (alertes système)
CREATE TABLE IF NOT EXISTS alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  level ENUM('danger', 'warning', 'info') DEFAULT 'warning',
  dismissed TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- DONNÉES DE TEST
-- ============================================================

-- Admin par défaut : admin / admin123
INSERT INTO admins (username, password, role) VALUES
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Utilisateurs avec badges RFID
INSERT INTO users (name, role, rfid, active) VALUES
('M. DUPONT', 'Professeur', 'A3F7B2C1', 1),
('Mme MARTIN', 'Administration', 'B1E9D4F2', 1),
('T. LAMBERT', 'Élève', 'C5A2E8D3', 1),
('A. PIERRE', 'Élève', 'D7F1B6C4', 0),
('J. CESAIRE', 'Élève', 'E2C9A5D7', 1);

-- Historique d'accès
INSERT INTO access_logs (user_id, door, granted) VALUES
(1, 'Entrée principale', 1),
(NULL, 'Labo Réseau', 0),
(2, 'Salle 204', 1),
(3, 'Entrée principale', 1),
(NULL, 'Salle serveurs', 0);

-- Alertes
INSERT INTO alerts (type, message, level, dismissed) VALUES
('INTRUSION', 'Tentative d\'accès non autorisée — Labo Réseau', 'danger', 0),
('MOUVEMENT', 'Détection PIR hors horaires — Salle serveurs', 'warning', 0),
('INTRUSION', 'Porte forçée — Entrée secondaire', 'danger', 0);
