-- Lumière Dental — MySQL Database Schema
-- Compatible with MySQL 5.7+ / MySQL 8.0+ / MariaDB 10.3+ (Hostinger Shared Hosting Ready)

CREATE DATABASE IF NOT EXISTS `lumiere_dental`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `lumiere_dental`;

-- --------------------------------------------------------
-- Table: appointments
-- Stores patient appointment requests submitted via appointment.php
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `appointments` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `patient_name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(32) NOT NULL,
  `email` VARCHAR(160) DEFAULT NULL,
  `treatment` VARCHAR(80) NOT NULL,
  `preferred_date` DATE NOT NULL,
  `preferred_time` VARCHAR(24) NOT NULL,
  `message` TEXT DEFAULT NULL,
  `status` ENUM('pending', 'reviewed', 'archived') NOT NULL DEFAULT 'pending',
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_preferred_date` (`preferred_date`),
  INDEX `idx_status_created` (`status`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: contact_enquiries
-- Stores general contact messages submitted via contact.php
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `contact_enquiries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(32) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `subject` VARCHAR(180) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('new', 'read', 'resolved') NOT NULL DEFAULT 'new',
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_status_created` (`status`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
