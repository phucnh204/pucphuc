CREATE DATABASE  IF NOT EXISTS `pucphuc` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `pucphuc`;
-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: pucphuc
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `banners`
--

DROP TABLE IF EXISTS `banners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `banners` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `image` varchar(255) NOT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `banners`
--

LOCK TABLES `banners` WRITE;
/*!40000 ALTER TABLE `banners` DISABLE KEYS */;
/*!40000 ALTER TABLE `banners` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `brands`
--

DROP TABLE IF EXISTS `brands`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `brands` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `logo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `brands`
--

LOCK TABLES `brands` WRITE;
/*!40000 ALTER TABLE `brands` DISABLE KEYS */;
/*!40000 ALTER TABLE `brands` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `care_history`
--

DROP TABLE IF EXISTS `care_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `care_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `note` text NOT NULL,
  `type` varchar(255) NOT NULL DEFAULT 'Gọi điện',
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `contract_id` int DEFAULT NULL,
  `staff_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_cc3de3d1fed35b2d8c35f7eba88` (`contract_id`),
  KEY `FK_b1eee74c6ce73f60ba8acab7e27` (`staff_id`),
  CONSTRAINT `FK_b1eee74c6ce73f60ba8acab7e27` FOREIGN KEY (`staff_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FK_cc3de3d1fed35b2d8c35f7eba88` FOREIGN KEY (`contract_id`) REFERENCES `contracts` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `care_history`
--

LOCK TABLES `care_history` WRITE;
/*!40000 ALTER TABLE `care_history` DISABLE KEYS */;
/*!40000 ALTER TABLE `care_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `isActive` tinyint NOT NULL DEFAULT '1',
  `icon` varchar(255) DEFAULT NULL,
  `parent_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IDX_8b0be371d28245da6e4f4b6187` (`name`),
  UNIQUE KEY `IDX_420d9f679d41281f282f5bc7d0` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Laptop','laptop',1,NULL,NULL),(2,'Điện thoại','dien-thoai',1,NULL,NULL);
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contracts`
--

DROP TABLE IF EXISTS `contracts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contracts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `purchaseDate` timestamp NOT NULL,
  `warrantyEnd` timestamp NOT NULL,
  `notes` text,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `customer_id` int DEFAULT NULL,
  `product_id` int DEFAULT NULL,
  `staff_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_2e66f7950711366031e3200413d` (`customer_id`),
  KEY `FK_94d557e140bb320b0bf40e6421e` (`product_id`),
  KEY `FK_d6acfc3c9b1c0b3003edd3ade03` (`staff_id`),
  CONSTRAINT `FK_2e66f7950711366031e3200413d` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`),
  CONSTRAINT `FK_94d557e140bb320b0bf40e6421e` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  CONSTRAINT `FK_d6acfc3c9b1c0b3003edd3ade03` FOREIGN KEY (`staff_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contracts`
--

LOCK TABLES `contracts` WRITE;
/*!40000 ALTER TABLE `contracts` DISABLE KEYS */;
/*!40000 ALTER TABLE `contracts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `customers`
--

DROP TABLE IF EXISTS `customers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `customers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `address` text,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `customers`
--

LOCK TABLES `customers` WRITE;
/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
/*!40000 ALTER TABLE `customers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `posts`
--

DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `url` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `date` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posts`
--

LOCK TABLES `posts` WRITE;
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_details`
--

DROP TABLE IF EXISTS `product_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_details` (
  `id` int NOT NULL AUTO_INCREMENT,
  `attribute_name` varchar(255) NOT NULL,
  `attribute_value` varchar(255) NOT NULL,
  `is_warranty` tinyint NOT NULL DEFAULT '0',
  `notes` text,
  `product_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_abbb591b1989c63fb0c240dfffb` (`product_id`),
  CONSTRAINT `FK_abbb591b1989c63fb0c240dfffb` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_details`
--

LOCK TABLES `product_details` WRITE;
/*!40000 ALTER TABLE `product_details` DISABLE KEYS */;
INSERT INTO `product_details` VALUES (1,'CPU','i5-12450HX  (8C/ 12T, up to 4.40GHz, 12MB)',0,NULL,1),(2,'Màu sắc','Xám',0,NULL,1),(3,'RAM','12GB',0,NULL,1),(4,'Ổ cứng','SSD 512GB',0,NULL,1),(5,'Màn hình','15.6\" Full HD (1920 x 1080)',0,NULL,1),(6,'Hệ điều hành','Windows 11',0,NULL,1),(7,'Màu sắc','Xanh đen',0,NULL,2),(8,'Công nghệ màn hình','Super AMOLED',0,NULL,2),(9,'Độ phân giải','Full HD+ (1080 x 2340 Pixels)',0,NULL,2),(10,'Camera','sau:  Chính 50 MP & Phụ 8 MP, 2 MP -, trước: 13 MP',0,NULL,2),(11,'Màn hình','6.5\" - Tần số quét 90 Hz',0,NULL,2),(12,'Chip xử lý','Exynos 1280 8 nhân',0,NULL,2),(13,'Bộ nhớ trong','128GB',0,NULL,2),(14,'Trọng lượng','Nặng 200 g',0,NULL,2),(15,'Dung lượng pin','5000 mAh',0,NULL,2);
/*!40000 ALTER TABLE `product_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_images`
--

DROP TABLE IF EXISTS `product_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `image` varchar(255) DEFAULT NULL,
  `is_main` tinyint NOT NULL DEFAULT '0',
  `productId` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_b367708bf720c8dd62fc6833161` (`productId`),
  CONSTRAINT `FK_b367708bf720c8dd62fc6833161` FOREIGN KEY (`productId`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_images`
--

LOCK TABLES `product_images` WRITE;
/*!40000 ALTER TABLE `product_images` DISABLE KEYS */;
INSERT INTO `product_images` VALUES (1,'/uploads/products/fe504096-75a5-4ae9-a3e6-14414256adfc.jpg',1,1),(2,'/uploads/products/273a7487-c859-4217-a0ec-d5f2790342cb.jpg',0,1),(3,'/uploads/products/e5888a4b-ce16-4356-a7a6-e860d015d16c.jpg',0,1),(4,'/uploads/products/c699ac38-ea1b-4283-996f-db43dd3ac6e9.jpg',0,1),(5,'/uploads/products/708e5fad-313b-4caf-9a07-e3f45ada72a0.jpg',0,1),(6,'/uploads/products/af54bea2-92d2-441b-bab1-da44f929d36d.jpg',0,1),(7,'/uploads/products/bae243cc-57c4-4394-8998-3db0b12430eb.jpg',0,1),(8,'/uploads/products/facb57ec-28f9-4fa0-bb2c-16b882c56b1e.jpg',1,2),(9,'/uploads/products/e8bba27a-2e2e-4c8b-a062-712f361826ba.jpg',0,2),(10,'/uploads/products/fbfe5724-c524-48ac-8e1d-d5fae55214a6.jpg',0,2),(11,'/uploads/products/57d945e2-0bb8-454a-b5c0-655469bef77f.jpg',0,2),(12,'/uploads/products/77d2ce13-70a5-4356-b785-8615e3d84c5b.jpg',0,2),(13,'/uploads/products/27156884-8e56-4317-9a71-19457373e3f8.jpg',0,2);
/*!40000 ALTER TABLE `product_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `price` decimal(15,2) NOT NULL,
  `old_price` decimal(15,2) DEFAULT NULL,
  `discount` int DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` text,
  `gift` varchar(255) DEFAULT NULL,
  `gift_type` varchar(255) DEFAULT NULL,
  `isActive` tinyint NOT NULL DEFAULT '1',
  `quantity` int NOT NULL DEFAULT '1',
  `imported_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `imei` varchar(255) DEFAULT NULL,
  `serial_number` varchar(255) DEFAULT NULL,
  `imported_by_id` int DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `brand_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IDX_70e735ee58a0242f15e7ef9d95` (`imei`),
  UNIQUE KEY `IDX_d95100c677e0db71a45424229b` (`serial_number`),
  KEY `FK_40cc4078101e55c68e465e820a2` (`imported_by_id`),
  KEY `FK_9a5f6868c96e0069e699f33e124` (`category_id`),
  KEY `FK_1530a6f15d3c79d1b70be98f2be` (`brand_id`),
  CONSTRAINT `FK_1530a6f15d3c79d1b70be98f2be` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`),
  CONSTRAINT `FK_40cc4078101e55c68e465e820a2` FOREIGN KEY (`imported_by_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FK_9a5f6868c96e0069e699f33e124` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'Laptop Lenovo LOQ 15LAX9',12500000.00,0.00,0,'/uploads/products/fe504096-75a5-4ae9-a3e6-14414256adfc.jpg','?TẶNG CHUỘC + TÚI CHỐNG SỐC + BẢO HÀNH 3 THÁNG',NULL,NULL,1,1,'2026-03-03 03:02:40.864236',NULL,NULL,2,1,NULL),(2,'SAMSUNG A25 5G 6/128GB',3000000.00,0.00,0,'/uploads/products/facb57ec-28f9-4fa0-bb2c-16b882c56b1e.jpg','',NULL,NULL,1,1,'2026-03-03 03:40:54.558830',NULL,NULL,2,2,NULL);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `fullname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `isActive` tinyint NOT NULL DEFAULT '1',
  `role` varchar(20) NOT NULL DEFAULT 'staff',
  `refreshToken` varchar(255) DEFAULT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (2,'pucphuc','Nguyễn Hữu Phúc','phucnh@gmail.com','$2b$10$1F8JCfZpXzQ8zKuXWpg7fuvpvrbA5iqzn6RjyUvNU6FJjqBAAFsrq',1,'admin','$2b$10$8x/VfUwF9zq3jRAEtxosg.5xSAuJqWI1X76HN22gfzx29Zbt1JwhG','2026-03-03 09:42:58.978386','2026-03-03 09:58:34.000000');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'pucphuc'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-03 10:48:22
