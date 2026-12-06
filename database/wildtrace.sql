CREATE DATABASE  IF NOT EXISTS `wildtrace` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `wildtrace`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: wildtrace
-- ------------------------------------------------------
-- Server version	8.0.46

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
-- Table structure for table `animals`
--

DROP TABLE IF EXISTS `animals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `animals` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `scientific_name` varchar(150) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `status` varchar(100) DEFAULT NULL,
  `habitat` text,
  `population` varchar(100) DEFAULT NULL,
  `facts` text,
  `image` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `animals`
--

LOCK TABLES `animals` WRITE;
/*!40000 ALTER TABLE `animals` DISABLE KEYS */;
INSERT INTO `animals` VALUES (1,'Malayan Tiger','Panthera tigris jacksoni','Malaysia','Pahang','Critically Endangered','Tropical rainforest','Fewer than 150','The Malayan tiger is native to Peninsular Malaysia.','malayan-tiger.jpg'),(2,'Asian Elephant','Elephas maximus','Malaysia','Peninsular Malaysia, Sabah','Endangered','Tropical forests and grasslands','Declining','Elephants help forests grow by spreading seeds through their dung.','asian-elephant.jpg'),(3,'Malayan Tapir','Tapirus indicus','Malaysia','Peninsular Malaysia','Endangered','Tropical rainforests','Declining','Its black and white body helps it blend into the forest. It is mainly active at night.','malayan-tapir.jpg'),(4,'Bornean Orangutan','Pongo pygmaeus','Malaysia','Sabah, Sarawak','Critically Endangered','Tropical rainforests','Declining','Orangutans build nests in trees and spend much of their lives above the ground.','bornean-orangutan.jpg'),(5,'Rhinoceros Hornbill','Buceros rhinoceros','Malaysia','Peninsular Malaysia, Sabah, Sarawak','Vulnerable','Tropical rainforests','Declining','It has a large colourful casque above its beak and helps disperse forest seeds.','rhinoceros-hornbill.jpg'),(6,'Milky Stork','Mycteria cinerea','Malaysia','Peninsular Malaysia','Endangered','Mangroves, mudflats and coastal wetlands','Declining','It uses its long bill to catch fish and other small aquatic animals.','milky-stork.jpg'),(7,'Asian Giant Tortoise','Manouria emys','Malaysia','Peninsular Malaysia, Sabah, Sarawak','Critically Endangered','Moist tropical forests','Declining','Female tortoises build nests from leaves and other forest materials.','asian-giant-tortoise.jpg'),(8,'Malayan Gharial','Tomistoma schlegelii','Malaysia','Peninsular Malaysia, Sabah, Sarawak','Endangered','Freshwater rivers and peat swamp forests','Unknown','Also known as the false gharial, it has a long and narrow snout.','malayan-gharial.jpg'),(9,'Hawksbill Sea Turtle','Eretmochelys imbricata','Malaysia','Malaysian coastal waters','Critically Endangered','Coral reefs and tropical coastal waters','Declining','Its pointed beak helps it feed on sponges in coral reefs.','hawksbill-sea-turtle.jpg'),(10,'Dugong','Dugong dugon','Malaysia','Malaysian coastal waters','Vulnerable','Shallow coastal waters and seagrass beds','Declining','Dugongs are marine mammals that feed mainly on seagrass.','dugong.jpg');
/*!40000 ALTER TABLE `animals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `plants`
--

DROP TABLE IF EXISTS `plants`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `plants` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `scientific_name` varchar(150) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `status` varchar(100) DEFAULT NULL,
  `habitat` text,
  `population` varchar(100) DEFAULT NULL,
  `facts` text,
  `image` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `plants`
--

LOCK TABLES `plants` WRITE;
/*!40000 ALTER TABLE `plants` DISABLE KEYS */;
INSERT INTO `plants` VALUES (1,'Rafflesia','Rafflesia keithii','Malaysia','Sabah','Pending verification','Tropical rainforests','Unknown','A parasitic plant that produces a giant flower and depends on its host vine for nutrients.','rafflesia.jpg'),(2,'Rothschild\'s Orchid','Paphiopedilum rothschildianum','Malaysia','Sabah','Critically Endangered','Mountain forests around Mount Kinabalu','Unknown','A rare orchid with distinctive striped flowers and long horizontal petals.','rothschild-orchid.jpg'),(3,'Nepenthes Rajah','Nepenthes rajah','Malaysia','Sabah','Endangered','Mountain habitats with nutrient-poor soil','Unknown','A carnivorous plant with large pitchers that trap insects to obtain nutrients.','nepenthes-rajah.jpg'),(4,'Drosera Burmannii','Drosera burmannii','Malaysia','Pending verification','Pending verification','Moist open areas with nutrient-poor soil','Unknown','Its sticky leaves trap small insects and absorb nutrients from them.','drosera-burmannii.jpg'),(5,'Shorea Kuantanensis','Shorea kuantanensis','Malaysia','Pahang','Critically Endangered','Lowland tropical rainforests','Unknown','A rare dipterocarp tree native to Peninsular Malaysia.','shorea-kuantanensis.jpg'),(6,'Bruguiera Hainesii','Bruguiera hainesii','Malaysia','Coastal mangrove areas','Critically Endangered','Mangrove forests and tidal wetlands','Unknown','A rare mangrove tree that grows in coastal environments.','bruguiera-hainesii.jpg'),(7,'Diamond Joey Palm','Johannesteijsmannia magnifica','Malaysia','Peninsular Malaysia','Pending verification','Shaded tropical rainforest floors','Unknown','A distinctive palm with large diamond-shaped leaves and a silvery underside.','diamond-joey-palm.jpg'),(8,'Cycas Clivicola','Cycas clivicola','Malaysia','Peninsular Malaysia','Pending verification','Rocky limestone habitats','Unknown','A cycad with stiff feather-like leaves that reproduces using cones.','cycas-clivicola.jpg');
/*!40000 ALTER TABLE `plants` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-05 14:41:14
