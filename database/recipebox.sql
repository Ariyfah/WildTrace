CREATE DATABASE  IF NOT EXISTS `recipebox` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `recipebox`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: recipebox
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
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `category_id` int NOT NULL AUTO_INCREMENT,
  `category_name` varchar(100) NOT NULL,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `category_name` (`category_name`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (6,'Desserts'),(5,'Main Dishes'),(2,'Noodle Dishes'),(1,'Rice Dishes'),(3,'Snacks');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ingredients`
--

DROP TABLE IF EXISTS `ingredients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ingredients` (
  `ingredient_id` int NOT NULL AUTO_INCREMENT,
  `ingredient_name` varchar(100) NOT NULL,
  PRIMARY KEY (`ingredient_id`),
  UNIQUE KEY `ingredient_name` (`ingredient_name`)
) ENGINE=InnoDB AUTO_INCREMENT=179 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ingredients`
--

LOCK TABLES `ingredients` WRITE;
/*!40000 ALTER TABLE `ingredients` DISABLE KEYS */;
INSERT INTO `ingredients` VALUES (140,'Baking Powder'),(3,'Basmati Rice'),(108,'Bean Sprouts'),(147,'Beef'),(18,'Bird Eye Chilies'),(134,'Black Pepper'),(176,'Butter'),(119,'Cabbage'),(118,'Carrot'),(151,'Catfish'),(120,'Cauliflower'),(133,'Cheese'),(27,'Chicken'),(28,'Chicken Broth'),(112,'Chili Paste'),(138,'Chili Sauce'),(121,'Chinese Cabbage'),(109,'Chives'),(22,'Cinnamon'),(23,'Cloves'),(174,'Cocoa Powder'),(4,'Coconut Milk'),(137,'Cold Water'),(173,'Condensed Milk'),(132,'Cooking Cream'),(11,'Cooking Oil'),(122,'Cornstarch'),(17,'Cucumber'),(110,'Dark Soy Sauce'),(13,'Dried Chilies'),(21,'Egg'),(25,'Evaporated Milk'),(12,'Fenugreek'),(16,'Fish'),(114,'Fish Broth'),(14,'Fish Curry Powder'),(128,'Fish Sauce'),(103,'Flat Rice Noodles'),(26,'Food Colouring'),(148,'Fresh Turmeric'),(125,'Galangal'),(6,'Garlic'),(5,'Ginger'),(2,'Glutinous Rice'),(167,'Glutinous Rice Flour'),(170,'Grated Coconut'),(143,'Instant Yeast'),(126,'Kaffir Lime Leaves'),(145,'Kaya'),(113,'Lemongrass'),(20,'Light Soy Sauce'),(31,'Lime Juice'),(172,'Mango'),(175,'Marie Biscuits'),(177,'Milk Powder'),(131,'Minced Chicken'),(116,'Mint Leaves'),(127,'Mushrooms'),(8,'Onion'),(111,'Oyster Sauce'),(169,'Palm Sugar'),(168,'Pandan Juice'),(33,'Pandan Leaves'),(35,'Peanuts'),(115,'Pineapple'),(106,'Prawns'),(30,'Red Chilies'),(1,'Rice'),(141,'Rice Flour'),(104,'Rice Vermicelli'),(139,'Ripe Banana'),(171,'Sago Pearls'),(9,'Salt'),(7,'Shallots'),(117,'Shrimp Paste'),(142,'Spring Onion'),(130,'Spring Roll Wrappers'),(107,'Squid'),(24,'Star Anise'),(10,'Sugar'),(152,'Sweet Soy Sauce'),(34,'Tamarind Juice'),(15,'Tamarind Paste'),(150,'Tamarind Slices'),(136,'Tapioca Flour'),(105,'Thick Rice Noodles'),(124,'Tom Yam Paste'),(129,'Tomato'),(146,'Tomato Puree'),(149,'Turmeric Leaves'),(29,'Turmeric Powder'),(178,'Vanilla Essence'),(144,'Warm Water'),(32,'Water'),(19,'Water Spinach (Kangkung)'),(135,'Wheat Flour'),(123,'White Pepper');
/*!40000 ALTER TABLE `ingredients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recipe_ingredients`
--

DROP TABLE IF EXISTS `recipe_ingredients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recipe_ingredients` (
  `recipe_id` int NOT NULL,
  `ingredient_id` int NOT NULL,
  `quantity` decimal(10,2) DEFAULT NULL,
  `unit` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`recipe_id`,`ingredient_id`),
  KEY `ingredient_id` (`ingredient_id`),
  CONSTRAINT `recipe_ingredients_ibfk_1` FOREIGN KEY (`recipe_id`) REFERENCES `recipes` (`recipe_id`) ON DELETE CASCADE,
  CONSTRAINT `recipe_ingredients_ibfk_2` FOREIGN KEY (`ingredient_id`) REFERENCES `ingredients` (`ingredient_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recipe_ingredients`
--

LOCK TABLES `recipe_ingredients` WRITE;
/*!40000 ALTER TABLE `recipe_ingredients` DISABLE KEYS */;
INSERT INTO `recipe_ingredients` VALUES (1,1,1.00,'cup'),(1,4,0.50,'cup'),(1,6,2.00,'cloves'),(1,7,3.00,'pieces'),(1,9,0.50,'tsp'),(1,10,1.00,'tsp'),(1,11,2.00,'tbsp'),(1,13,5.00,'pieces'),(1,17,0.50,'piece'),(1,21,2.00,'pieces'),(1,32,0.50,'cup'),(1,33,2.00,'leaves'),(1,34,1.00,'tbsp'),(1,35,0.25,'cup'),(2,1,1.00,'cup'),(2,2,0.25,'cup'),(2,4,1.00,'cup'),(2,5,2.00,'cm'),(2,6,2.00,'cloves'),(2,7,4.00,'pieces'),(2,9,1.00,'tsp'),(2,10,1.00,'tsp'),(2,11,2.00,'tbsp'),(2,12,0.25,'tsp'),(2,13,4.00,'pieces'),(2,14,1.00,'tbsp'),(2,15,1.00,'tsp'),(2,16,2.00,'pieces'),(2,17,0.50,'piece'),(2,32,0.25,'cup'),(3,1,2.00,'cups cooked'),(3,6,2.00,'cloves'),(3,7,3.00,'pieces'),(3,9,0.25,'tsp'),(3,11,3.00,'tbsp'),(3,18,3.00,'pieces'),(3,19,0.50,'cup'),(3,20,1.00,'tbsp'),(3,21,2.00,'pieces'),(4,3,1.00,'cup'),(4,6,2.00,'cloves'),(4,8,0.50,'piece'),(4,9,0.50,'tsp'),(4,11,2.00,'tbsp'),(4,22,1.00,'stick'),(4,23,2.00,'pieces'),(4,24,1.00,'piece'),(4,25,0.25,'cup'),(4,26,3.00,'drops'),(4,32,1.00,'cup'),(5,1,1.00,'cup'),(5,5,3.00,'cm'),(5,6,6.00,'cloves'),(5,9,0.75,'tsp'),(5,10,1.00,'tsp'),(5,11,3.00,'tbsp'),(5,17,0.50,'piece'),(5,20,1.00,'tbsp'),(5,27,2.00,'pieces'),(5,28,1.38,'cups'),(5,29,0.50,'tsp'),(5,30,3.00,'pieces'),(5,31,1.00,'tbsp'),(6,6,3.00,'cloves'),(6,11,2.00,'tbsp'),(6,20,1.00,'tbsp'),(6,21,2.00,'pieces'),(6,103,300.00,'g'),(6,106,8.00,'pieces'),(6,108,1.00,'cup'),(6,109,0.25,'cup'),(6,110,1.00,'tsp'),(6,111,1.00,'tbsp'),(6,112,1.00,'tbsp'),(7,6,2.00,'cloves'),(7,7,5.00,'pieces'),(7,8,0.50,'piece'),(7,9,0.50,'tsp'),(7,10,1.00,'tsp'),(7,13,6.00,'pieces'),(7,15,2.00,'tbsp'),(7,16,2.00,'pieces'),(7,17,0.50,'piece'),(7,32,2.00,'cups'),(7,105,300.00,'g'),(7,113,1.00,'stalk'),(7,114,2.00,'cups'),(7,115,0.50,'cup'),(7,116,0.25,'cup'),(7,117,1.00,'tsp'),(8,6,3.00,'cloves'),(8,7,3.00,'pieces'),(8,9,0.25,'tsp'),(8,11,2.00,'tbsp'),(8,20,1.00,'tbsp'),(8,21,2.00,'pieces'),(8,32,0.25,'cup'),(8,104,200.00,'g'),(8,111,1.00,'tbsp'),(8,112,1.00,'tbsp'),(8,118,1.00,'piece'),(8,119,1.00,'cup'),(9,6,3.00,'cloves'),(9,9,0.25,'tsp'),(9,11,3.00,'tbsp'),(9,20,1.00,'tbsp'),(9,21,2.00,'pieces'),(9,27,150.00,'g'),(9,28,2.00,'cups'),(9,32,2.00,'tbsp'),(9,103,300.00,'g'),(9,111,1.00,'tbsp'),(9,118,1.00,'piece'),(9,120,0.50,'cup'),(9,121,1.00,'cup'),(9,122,1.00,'tbsp'),(9,123,0.25,'tsp'),(10,10,1.00,'tsp'),(10,31,2.00,'tbsp'),(10,32,3.00,'cups'),(10,104,200.00,'g'),(10,106,6.00,'pieces'),(10,107,100.00,'g'),(10,113,2.00,'stalks'),(10,124,2.00,'tbsp'),(10,125,2.00,'slices'),(10,126,3.00,'leaves'),(10,127,0.50,'cup'),(10,128,1.00,'tbsp'),(10,129,1.00,'piece'),(13,6,2.00,'cloves'),(13,8,0.50,'piece'),(13,9,0.25,'tsp'),(13,11,2.00,'cups'),(13,32,2.00,'tbsp'),(13,127,0.50,'cup'),(13,130,10.00,'pieces'),(13,131,150.00,'g'),(13,132,0.50,'cup'),(13,133,50.00,'g'),(13,134,0.25,'tsp'),(13,135,1.00,'tbsp'),(14,9,0.50,'tsp'),(14,11,2.00,'cups'),(14,16,300.00,'g'),(14,32,4.00,'cups'),(14,136,150.00,'g'),(14,137,0.25,'cup'),(14,138,0.25,'cup'),(15,9,0.25,'tsp'),(15,10,2.00,'tbsp'),(15,11,2.00,'cups'),(15,135,1.00,'cup'),(15,139,3.00,'pieces'),(15,140,0.50,'tsp'),(16,8,1.00,'piece'),(16,9,0.50,'tsp'),(16,11,2.00,'cups'),(16,29,0.25,'tsp'),(16,32,0.75,'cup'),(16,135,1.00,'cup'),(16,138,0.25,'cup'),(16,141,2.00,'tbsp'),(16,142,2.00,'stalks'),(17,9,0.50,'tsp'),(17,10,1.00,'tbsp'),(17,11,2.00,'cups'),(17,135,2.00,'cups'),(17,140,0.50,'tsp'),(17,143,1.00,'tsp'),(17,144,0.75,'cup'),(17,145,0.25,'cup'),(20,5,2.00,'cm'),(20,6,3.00,'cloves'),(20,7,4.00,'pieces'),(20,8,0.50,'piece'),(20,9,0.50,'tsp'),(20,10,1.00,'tsp'),(20,11,0.50,'cup'),(20,13,8.00,'pieces'),(20,22,1.00,'stick'),(20,23,2.00,'pieces'),(20,24,1.00,'piece'),(20,27,400.00,'g'),(20,29,0.50,'tsp'),(20,32,0.50,'cup'),(20,138,2.00,'tbsp'),(20,146,3.00,'tbsp'),(21,4,1.00,'cup'),(21,7,3.00,'pieces'),(21,9,0.50,'tsp'),(21,18,8.00,'pieces'),(21,32,1.00,'cup'),(21,113,1.00,'stalk'),(21,147,350.00,'g'),(21,148,2.00,'cm'),(21,149,1.00,'leaf'),(22,5,2.00,'cm'),(22,6,2.00,'cloves'),(22,7,3.00,'pieces'),(22,9,0.50,'tsp'),(22,16,350.00,'g'),(22,18,3.00,'pieces'),(22,32,3.00,'cups'),(22,113,1.00,'stalk'),(22,125,2.00,'slices'),(22,148,2.00,'cm'),(22,150,2.00,'pieces'),(23,6,2.00,'cloves'),(23,7,4.00,'pieces'),(23,9,0.50,'tsp'),(23,10,1.00,'tsp'),(23,11,1.00,'cup'),(23,18,5.00,'pieces'),(23,29,0.50,'tsp'),(23,30,5.00,'pieces'),(23,34,2.00,'tbsp'),(23,151,2.00,'pieces'),(24,5,2.00,'cm'),(24,6,3.00,'cloves'),(24,7,3.00,'pieces'),(24,8,0.50,'piece'),(24,9,0.50,'tsp'),(24,11,0.50,'cup'),(24,20,1.00,'tbsp'),(24,22,1.00,'stick'),(24,24,1.00,'piece'),(24,27,400.00,'g'),(24,29,0.50,'tsp'),(24,30,1.00,'piece'),(24,32,0.50,'cup'),(24,111,1.00,'tbsp'),(24,152,3.00,'tbsp'),(27,9,0.25,'tsp'),(27,32,2.00,'tbsp'),(27,167,150.00,'g'),(27,168,0.50,'cup'),(27,169,70.00,'g'),(27,170,100.00,'g'),(28,4,0.50,'cup'),(28,10,1.00,'tbsp'),(28,25,0.25,'cup'),(28,32,3.00,'cups'),(28,171,0.50,'cup'),(28,172,2.00,'pieces'),(29,2,1.00,'cup'),(29,4,1.00,'cup'),(29,9,0.25,'tsp'),(29,10,0.50,'cup'),(29,11,1.00,'tsp'),(29,21,2.00,'pieces'),(29,122,1.00,'tbsp'),(29,135,2.00,'tbsp'),(29,168,0.50,'cup'),(30,32,2.00,'tbsp'),(30,173,0.50,'cup'),(30,174,3.00,'tbsp'),(30,175,200.00,'g'),(30,176,100.00,'g'),(31,10,100.00,'g'),(31,21,4.00,'pieces'),(31,26,3.00,'drops'),(31,135,120.00,'g'),(31,173,3.00,'tbsp'),(31,176,150.00,'g'),(31,177,2.00,'tbsp'),(31,178,1.00,'tsp');
/*!40000 ALTER TABLE `recipe_ingredients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recipes`
--

DROP TABLE IF EXISTS `recipes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recipes` (
  `recipe_id` int NOT NULL AUTO_INCREMENT,
  `recipe_name` varchar(150) NOT NULL,
  `description` text,
  `cooking_time` int DEFAULT NULL,
  `difficulty` varchar(30) DEFAULT NULL,
  `servings` int DEFAULT NULL,
  `instructions` text,
  `image` varchar(255) DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  PRIMARY KEY (`recipe_id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `recipes_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recipes`
--

LOCK TABLES `recipes` WRITE;
/*!40000 ALTER TABLE `recipes` DISABLE KEYS */;
INSERT INTO `recipes` VALUES (1,'Nasi Lemak','Traditional Malaysian coconut rice dish',30,'Medium',2,'COCONUT RICE:\n1. Wash rice and cook with coconut milk, pandan leaves, water and salt.\n\nSAMBAL:\n2. Blend soaked dried chilies, shallots and garlic.\n3. Fry the blended ingredients in oil.\n4. Add tamarind juice, sugar and salt. Cook until the sambal thickens.\n\nSIDE DISHES:\n5. Boil the eggs and slice the cucumber.\n6. Fry the peanuts.\n\nSERVING:\n7. Serve coconut rice with sambal, boiled egg, cucumber and peanuts.','nasi_lemak.jpg',1),(2,'Nasi Dagang','Traditional Malaysian coconut rice served with fish curry and cucumber.',75,'Medium',2,'RICE:\n1. Wash 1 cup of rice and 1/4 cup of glutinous rice.\n2. Soak the rice, then drain.\n3. Steam the rice until partially cooked.\n4. Mix with 1/2 cup coconut milk, sliced ginger, 1/4 tsp fenugreek and 1/2 tsp salt.\n5. Steam again until fully cooked.\n\nFISH CURRY:\n1. Blend 4 shallots, 2 garlic cloves, 1 cm ginger and 4 soaked dried chilies.\n2. Heat 2 tbsp cooking oil and fry the blended ingredients.\n3. Add 1 tbsp fish curry powder and stir.\n4. Add 1/2 cup coconut milk, 1 tsp tamarind paste and a little water.\n5. Add 2 pieces of fish, 1/2 tsp salt and 1 tsp sugar.\n6. Simmer until the fish is fully cooked.\n\nSERVING:\nServe the rice with fish curry and sliced cucumber.','nasi_dagang.jpg',1),(3,'Nasi Goreng Kampung','Malaysian fried rice with water spinach, bird eye chillies and fried eggs',20,'Easy',2,'1. Prepare 2 cups of cooked rice.\n2. Pound 3 shallots, 2 garlic cloves and 3 bird eye chilies.\n3. Heat 2 tbsp cooking oil and fry the pounded ingredients until fragrant.\n4. Add 1/2 cup chopped water spinach (kangkung).\n5. Add the cooked rice, 1 tbsp light soy sauce and 1/4 tsp salt.\n6. Stir-fry until everything is well mixed and heated through.\n7. Fry 2 eggs separately using 1 tbsp cooking oil.\n8. Serve the fried rice with the fried eggs.','nasi_goreng_kampung.jpg',1),(4,'Nasi Hujan Panas','Colourful Malaysian basmati rice cooked with aromatic spices and milk.',40,'Easy',2,'1. Wash and drain 1 cup of basmati rice.\n2. Heat 2 tbsp cooking oil in a pot.\n3. Fry 1/2 sliced onion, 2 garlic cloves, 1 cinnamon stick, 2 cloves and 1 star anise until fragrant.\n4. Add the basmati rice and stir for 1 minute.\n5. Add 1/4 cup evaporated milk, 1 cup water and 1/2 tsp salt.\n6. Cover and cook on low heat until the rice is almost cooked.\n7. Add a few drops of red, yellow and green food colouring in separate spots.\n8. Cover and continue cooking until the rice is tender.\n9. Fluff gently to create a colourful rice pattern.','nasi_hujan_panas.jpg',1),(5,'Nasi Ayam','Malaysian chicken rice served with seasoned chicken, fragrant rice, chili sauce and cucumber.',60,'Medium',2,'CHICKEN:\n1. Boil 2 chicken pieces with 2 slices of ginger and 2 garlic cloves until fully cooked. Keep the broth.\n2. Mix 1/2 tsp salt, 1/2 tsp turmeric powder, 1 tbsp light soy sauce and 1 minced garlic clove.\n3. Coat the cooked chicken with the seasoning mixture.\n4. Heat 2 tbsp cooking oil and fry the chicken until golden.\n\nRICE:\n1. Wash 1 cup of rice.\n2. Heat 1 tbsp cooking oil and fry 2 minced garlic cloves and 2 slices of ginger.\n3. Add the rice and stir briefly.\n4. Add 1 1/4 cups chicken broth and 1/4 tsp salt.\n5. Cook until the rice is tender.\n\nCHILI SAUCE:\n1. Blend 3 red chilies, 1 garlic clove, 1 cm ginger, 1 tbsp lime juice, 1 tsp sugar and 2 tbsp chicken broth.\n2. Simmer the sauce for 2 minutes.\n\nSERVING:\nServe the chicken with fragrant rice, chili sauce and sliced cucumber.','nasi_ayam.jpg',1),(6,'Char Kuey Teow','Malaysian stir-fried flat rice noodles with prawns, egg and bean sprouts.',25,'Medium',2,'1. Mix light soy sauce, dark soy sauce, oyster sauce and chili paste.\n2. Heat cooking oil in a wok and fry minced garlic.\n3. Add prawns and cook until done.\n4. Add flat rice noodles and the prepared sauce.\n5. Push the noodles aside and scramble the eggs.\n6. Add bean sprouts and chives.\n7. Stir-fry over high heat and serve hot.','char_kuey_teow.jpg',2),(7,'Laksa Penang','Penang-style sour and spicy fish noodle soup.',60,'Medium',2,'1. Boil fish until cooked. Remove the bones and flake the fish.\n2. Blend dried chilies, shallots, garlic and lemongrass.\n3. Boil the blended ingredients with tamarind paste, fish broth and water.\n4. Add the flaked fish, salt and sugar.\n5. Simmer until the broth becomes flavourful.\n6. Cook thick rice noodles separately.\n7. Place noodles in bowls and pour the hot fish broth over them.\n8. Garnish with cucumber, pineapple, onion, mint leaves and shrimp paste.','laksa_penang.jpg',2),(8,'Mihun Goreng','Malaysian stir-fried rice vermicelli with vegetables and egg.',25,'Easy',2,'1. Soak rice vermicelli in water until soft and drain.\n2. Heat cooking oil and fry garlic and shallots.\n3. Add chili paste and stir until fragrant.\n4. Add sliced carrots and cabbage.\n5. Add rice vermicelli, light soy sauce, oyster sauce and a little water.\n6. Stir-fry until the noodles are cooked.\n7. Scramble the eggs and mix them into the noodles.\n8. Season with salt and serve.','mihun_goreng.jpg',2),(9,'Kuey Teow Kungfu','Crispy fried flat rice noodles served with thick chicken and vegetable gravy.',35,'Medium',2,'1. Mix flat rice noodles with eggs.\n2. Heat cooking oil and fry the noodles until lightly crispy. Set aside.\n3. Fry garlic and sliced chicken in a pan.\n4. Add carrots, cauliflower and Chinese cabbage.\n5. Pour in chicken broth, oyster sauce and light soy sauce.\n6. Simmer until the chicken and vegetables are cooked.\n7. Mix cornstarch with water and add to thicken the gravy.\n8. Season with salt and white pepper.\n9. Pour the gravy over the fried noodles.','kuey_teow_kungfu.jpg',2),(10,'Mihun Tomyam','Rice vermicelli in spicy and sour tom yam soup with seafood.',30,'Easy',2,'1. Soak rice vermicelli until soft and drain.\n2. Boil water with lemongrass, galangal and kaffir lime leaves.\n3. Add tom yam paste and stir.\n4. Add prawns, squid and mushrooms.\n5. Simmer until the seafood is cooked.\n6. Add fish sauce, lime juice and sugar.\n7. Add tomatoes and cook briefly.\n8. Place rice vermicelli in bowls and pour the hot soup over it.','mihun_tomyam.jpg',2),(13,'Popia Carbonara','Crispy spring rolls filled with creamy chicken and mushroom sauce.',30,'Easy',2,'1. Heat cooking oil and fry chopped onion and garlic.\n2. Add minced chicken and cook until done.\n3. Add sliced mushrooms and cook until soft.\n4. Pour in cooking cream and add cheese.\n5. Season with salt and black pepper.\n6. Simmer until the filling thickens, then allow it to cool.\n7. Place some filling on each spring roll wrapper and roll tightly.\n8. Seal the edges using a little flour mixed with water.\n9. Deep-fry until golden brown and crispy.','popia_carbonara.jpg',3),(14,'Keropok Lekor','Traditional Terengganu fish crackers made with fish and tapioca flour.',45,'Medium',2,'1. Blend fish flesh until smooth.\n2. Mix the fish with tapioca flour and salt.\n3. Gradually add cold water and knead into a soft dough.\n4. Divide the dough and shape into long rolls.\n5. Boil water in a pot.\n6. Add the rolls and cook until they float and are fully cooked.\n7. Remove and drain.\n8. Slice the rolls and fry in hot cooking oil until lightly crispy.\n9. Serve with chili sauce.','keropok_lekor.jpg',3),(15,'Cekodok Pisang','Sweet Malaysian banana fritters with a soft centre and golden crust.',20,'Easy',2,'1. Peel and mash the ripe bananas.\n2. Add wheat flour, sugar, baking powder and salt.\n3. Mix until a thick batter forms.\n4. Heat cooking oil over medium heat.\n5. Scoop small portions of batter into the oil.\n6. Fry until golden brown, turning occasionally.\n7. Drain excess oil and serve warm.','cekodok_pisang.jpg',3),(16,'Cucur Bawang','Crispy Malaysian onion fritters made with flour and sliced onions.',20,'Easy',2,'1. Slice onion and chop spring onion.\n2. Mix wheat flour, rice flour, salt and turmeric powder.\n3. Add the onion and spring onion.\n4. Gradually add water to form a thick batter.\n5. Heat cooking oil in a frying pan.\n6. Drop spoonfuls of batter into the oil.\n7. Fry until golden brown and crispy.\n8. Drain and serve with chili sauce.','cucur_bawang.jpg',3),(17,'Cakoi','Malaysian-style fried dough sticks, commonly served with kaya or dipping sauce.',75,'Medium',2,'1. Mix wheat flour, instant yeast, sugar, salt and baking powder.\n2. Add warm water and cooking oil.\n3. Knead until the dough becomes smooth.\n4. Cover and rest for about 45 minutes.\n5. Roll the dough into a rectangle and cut into strips.\n6. Stack two strips and press along the centre with a chopstick.\n7. Gently stretch each piece.\n8. Deep-fry in hot cooking oil until golden and puffed.\n9. Drain and serve with kaya.','cakoi.jpg',3),(20,'Ayam Masak Merah','Malaysian chicken cooked in a rich, sweet and spicy tomato chili sauce.',50,'Medium',2,'1. Marinate chicken with turmeric powder and salt.\n2. Heat cooking oil and fry the chicken until lightly golden. Set aside.\n3. Blend dried chilies, shallots, garlic and ginger into a paste.\n4. Fry cinnamon, star anise and cloves until fragrant.\n5. Add the blended paste and cook until the oil separates.\n6. Add tomato puree, chili sauce, sugar and water.\n7. Return the chicken to the pan.\n8. Simmer until the chicken is fully cooked and the sauce thickens.\n9. Add sliced onion and season with salt.\n10. Serve with rice.','ayam_masak_merah.jpg',5),(21,'Daging Masak Lemak Cili Padi','Beef simmered in creamy coconut milk with bird eye chilies and turmeric.',60,'Medium',2,'1. Slice the beef into bite-sized pieces.\n2. Blend bird eye chilies, fresh turmeric and shallots.\n3. Put beef, blended ingredients, lemongrass and water into a pot.\n4. Simmer until the beef becomes tender, adding water if necessary.\n5. Pour in coconut milk and stir gently.\n6. Add turmeric leaves and salt.\n7. Simmer over low heat until the sauce thickens.\n8. Avoid boiling vigorously after adding coconut milk.\n9. Serve hot with rice.','daging_masak_lemak_cili_padi.jpg',5),(22,'Ikan Singgang','Traditional Malaysian fish soup with turmeric, galangal and tamarind.',30,'Easy',2,'1. Clean the fish and cut into suitable pieces.\n2. Slice shallots, garlic, ginger, galangal and fresh turmeric.\n3. Add water, sliced ingredients and lemongrass to a pot.\n4. Add tamarind slices and bring to a boil.\n5. Add the fish carefully.\n6. Simmer until the fish is fully cooked.\n7. Add bird eye chilies and salt.\n8. Taste the broth and adjust the seasoning.\n9. Serve hot with rice.','ikan_singgang.jpg',5),(23,'Ikan Keli Berlado','Fried catfish topped with spicy Malaysian chili sambal.',40,'Medium',2,'1. Clean the catfish and pat it dry.\n2. Rub the fish with turmeric powder and salt.\n3. Heat cooking oil and fry the catfish until fully cooked and crispy.\n4. Remove the fish and drain excess oil.\n5. Coarsely blend red chilies, bird eye chilies, shallots and garlic.\n6. Heat a little cooking oil and fry the blended chili mixture.\n7. Add tamarind juice, sugar and salt.\n8. Cook until the sambal thickens.\n9. Spoon the sambal over the fried catfish and serve.','ikan_keli_berlado.jpg',5),(24,'Ayam Masak Kicap','Malaysian chicken cooked in a savoury sweet soy sauce with aromatic spices.',40,'Easy',2,'1. Season chicken with turmeric powder and salt.\n2. Heat cooking oil and fry the chicken until lightly golden.\n3. Remove the chicken and set aside.\n4. Fry cinnamon, star anise, ginger, garlic and shallots until fragrant.\n5. Add sweet soy sauce, light soy sauce, oyster sauce and water.\n6. Return the chicken to the pan.\n7. Simmer until the chicken is fully cooked and the sauce thickens.\n8. Add sliced onion and red chilies.\n9. Season with salt and serve with rice.','ayam_masak_kicap.jpg',5),(27,'Onde-Onde','Traditional Malaysian glutinous rice balls filled with melted palm sugar and coated with grated coconut.',30,'Easy',2,'1. Mix glutinous rice flour with pandan juice and a little water to form a soft dough.\n2. Cut palm sugar into small pieces.\n3. Divide the dough into small balls and flatten each one.\n4. Place palm sugar in the centre and seal carefully.\n5. Bring a pot of water to a boil.\n6. Cook the balls until they float and are fully cooked.\n7. Remove with a slotted spoon.\n8. Roll in grated coconut mixed with a little salt.\n9. Serve after cooling slightly.','onde_onde.jpg',6),(28,'Sago Mangga','Refreshing mango dessert with sago pearls, coconut milk and fresh mango.',30,'Easy',2,'1. Boil water in a pot and add sago pearls.\n2. Cook until the pearls become translucent.\n3. Drain and rinse the sago under cold water.\n4. Peel and cut the mango into small cubes.\n5. Blend half the mango with coconut milk, evaporated milk and sugar.\n6. Divide the cooked sago between serving bowls.\n7. Pour the mango mixture over the sago.\n8. Add the remaining mango cubes.\n9. Refrigerate until chilled and serve.','sago_mangga.jpg',6),(29,'Kuih Seri Muka','Traditional two-layer Malaysian kuih with glutinous rice and pandan custard.',90,'Hard',2,'1. Soak glutinous rice, then drain.\n2. Mix the rice with coconut milk and salt.\n3. Steam until the rice is cooked.\n4. Press the cooked rice firmly into a small greased steaming tray.\n5. For the top layer, mix eggs, sugar, coconut milk, pandan juice, wheat flour and cornstarch.\n6. Stir until smooth and strain the mixture.\n7. Cook the custard mixture over low heat until slightly thickened.\n8. Pour the custard over the rice layer.\n9. Steam gently until the custard sets.\n10. Cool completely before cutting into pieces.','kuih_seri_muka.jpg',6),(30,'Kek Batik','Malaysian no-bake chocolate biscuit cake made with cocoa and condensed milk.',30,'Easy',2,'1. Break the biscuits into small pieces.\n2. Melt butter over low heat in a saucepan.\n3. Add condensed milk, cocoa powder and a little water.\n4. Stir until the chocolate mixture becomes smooth and thick.\n5. Turn off the heat and add the biscuits.\n6. Mix until all biscuit pieces are coated.\n7. Transfer the mixture into a lined container.\n8. Press firmly and smooth the surface.\n9. Refrigerate for at least 3 hours until firm.\n10. Slice and serve.','kek_batik.jpg',6),(31,'Kek Lapis Sarawak','Traditional Sarawak layered cake with colourful patterns and a rich buttery flavour.',180,'Hard',2,'1. Beat butter and sugar until light and fluffy.\n2. Add eggs gradually while mixing.\n3. Add condensed milk and vanilla essence.\n4. Fold in wheat flour and milk powder.\n5. Divide the batter and add different food colours.\n6. Preheat the oven using the upper heating element.\n7. Spread a thin layer of batter into a small cake tin.\n8. Bake until the layer is lightly golden.\n9. Press the layer gently and spread the next coloured layer.\n10. Repeat until all batter is used.\n11. Bake until the cake is fully cooked.\n12. Cool completely before slicing.','kek_lapis_sarawak.jpg',6);
/*!40000 ALTER TABLE `recipes` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-05 14:42:54
