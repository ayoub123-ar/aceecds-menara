-- ============================================================================
-- قاعدة بيانات SQL مقترحة لموقع جمعية الإبداعات — فرع المنارة مراكش (A.C.E.E.C.D.S)
-- متوافقة مع MySQL 8+ و MariaDB (ويمكن تكييفها بسهولة لـ PostgreSQL)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS aceecds_menara
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE aceecds_menara;

-- 1. جدول المكتب المسير والأعضاء
CREATE TABLE IF NOT EXISTS bureau_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  role_ar VARCHAR(120) NOT NULL,
  role_fr VARCHAR(120) DEFAULT NULL,
  sort_order TINYINT DEFAULT 1,
  active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. جدول الأنشطة وبرنامج الموسم
CREATE TABLE IF NOT EXISTS activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category ENUM('art', 'kids', 'national', 'science', 'camp') NOT NULL,
  title_ar VARCHAR(220) NOT NULL,
  title_fr VARCHAR(220) DEFAULT NULL,
  date_label VARCHAR(100) NOT NULL,
  location VARCHAR(180) NOT NULL,
  description_ar TEXT NOT NULL,
  description_fr TEXT DEFAULT NULL,
  image_path VARCHAR(255) NOT NULL,
  season VARCHAR(20) DEFAULT '2026/2027',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. جدول رسائل التواصل وطلبات الانخراط والتسجيل في الأندية
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  contact_info VARCHAR(180) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- إدخال رئيس الفرع الرسمي
INSERT INTO bureau_members (full_name, role_ar, role_fr, sort_order)
VALUES ('عبد الفتاح نكاحي', 'رئيس فرع المنارة مراكش', 'Président de la section Ménara', 1);
