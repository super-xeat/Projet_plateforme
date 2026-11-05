-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: projet_plateforme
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
-- Table structure for table `annees`
--

DROP TABLE IF EXISTS `annees`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `annees` (
  `id_annees` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  PRIMARY KEY (`id_annees`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `annees`
--

LOCK TABLES `annees` WRITE;
/*!40000 ALTER TABLE `annees` DISABLE KEYS */;
INSERT INTO `annees` VALUES (27,'1900'),(1,'1998'),(2,'1999'),(3,'2000'),(4,'2001'),(5,'2002'),(6,'2003'),(7,'2004'),(8,'2005'),(9,'2006'),(10,'2007'),(11,'2008'),(12,'2009'),(13,'2010'),(14,'2011'),(15,'2012'),(16,'2013'),(17,'2014'),(18,'2015'),(19,'2016'),(20,'2017'),(21,'2018'),(22,'2019'),(23,'2020'),(24,'2021'),(25,'plaquette de frein');
/*!40000 ALTER TABLE `annees` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categorie`
--

DROP TABLE IF EXISTS `categorie`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categorie` (
  `id_categorie` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `image` varchar(250) DEFAULT NULL,
  PRIMARY KEY (`id_categorie`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categorie`
--

LOCK TABLES `categorie` WRITE;
/*!40000 ALTER TABLE `categorie` DISABLE KEYS */;
INSERT INTO `categorie` VALUES (1,'frein','/public/pexels-ammy-k-106103999-10187154.jpg'),(2,'moteur','/public/pexels-magda-ehlers-pexels-5111316.jpg'),(3,'suspension','/public/pexels-orhunruzgaroz-10912797.jpg'),(4,'jantes','/public/pexels-mikebird-9735323.jpg'),(5,'electrique','/public/pexels-madknoxxdeluxe-37288879.jpg'),(6,'equipement','/public/pexels-ammy-k-106103999-10187154.jpg');
/*!40000 ALTER TABLE `categorie` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `commande`
--

DROP TABLE IF EXISTS `commande`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `commande` (
  `id_commande` int NOT NULL AUTO_INCREMENT,
  `date` datetime DEFAULT CURRENT_TIMESTAMP,
  `statut` varchar(50) DEFAULT 'en_attente',
  `montant_total` decimal(10,2) DEFAULT NULL,
  `id_user` int DEFAULT NULL,
  `adresse_livraison` varchar(250) DEFAULT NULL,
  PRIMARY KEY (`id_commande`),
  KEY `id_client` (`id_user`),
  CONSTRAINT `commande_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `commande`
--

LOCK TABLES `commande` WRITE;
/*!40000 ALTER TABLE `commande` DISABLE KEYS */;
INSERT INTO `commande` VALUES (2,'2026-10-14 11:35:57','en cours',486.45,4,NULL),(3,'2026-10-14 15:28:36','livré',560.86,5,'641 Rue Henri Sainte-Claire Deville'),(4,'2026-10-14 15:30:25','expédié',236.22,5,'641 Rue Henri Sainte-Claire Deville'),(5,'2026-10-21 15:44:12','en cours',274.66,5,'641 Rue Henri Sainte-Claire Deville');
/*!40000 ALTER TABLE `commande` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `marque`
--

DROP TABLE IF EXISTS `marque`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `marque` (
  `id_marque` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  PRIMARY KEY (`id_marque`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `marque`
--

LOCK TABLES `marque` WRITE;
/*!40000 ALTER TABLE `marque` DISABLE KEYS */;
INSERT INTO `marque` VALUES (6,'toyota'),(7,'Mazda'),(8,'Susuki'),(9,'Renault'),(10,'Citroen'),(11,'ferrari'),(12,'Peugeot'),(13,'Skoda'),(14,'Volkswagen'),(15,'BMW'),(16,'Fiat'),(17,'Mercedes'),(18,'Audi'),(19,'Range rover'),(20,'Chevrolet'),(21,'Lamborghini');
/*!40000 ALTER TABLE `marque` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `model`
--

DROP TABLE IF EXISTS `model`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `model` (
  `id_model` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `id_marque` int NOT NULL,
  PRIMARY KEY (`id_model`),
  KEY `id_marque` (`id_marque`),
  CONSTRAINT `model_ibfk_1` FOREIGN KEY (`id_marque`) REFERENCES `marque` (`id_marque`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `model`
--

LOCK TABLES `model` WRITE;
/*!40000 ALTER TABLE `model` DISABLE KEYS */;
INSERT INTO `model` VALUES (1,'swift',8),(3,'capture',9),(4,'8ch violet edition',11),(5,'Peugeot 208',12),(6,'208',12),(7,'3008',12),(8,'Zoé',9),(9,'C4',10),(10,'Corolla',6),(11,'Clio',9),(12,'Octavia',13),(13,'3008 Hybrid4',12),(14,'Série 5',15),(15,'500',16),(16,'M5',15),(17,'M5',15),(18,'AMG GT',17),(19,'RS6',18),(20,'Sport',19),(21,'Corvette',20),(22,'812 superfast',11),(23,'Aventador',21);
/*!40000 ALTER TABLE `model` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `panier`
--

DROP TABLE IF EXISTS `panier`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `panier` (
  `id_panier` int NOT NULL AUTO_INCREMENT,
  `id_user` int NOT NULL,
  PRIMARY KEY (`id_panier`),
  KEY `id_client` (`id_user`),
  CONSTRAINT `panier_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `panier`
--

LOCK TABLES `panier` WRITE;
/*!40000 ALTER TABLE `panier` DISABLE KEYS */;
/*!40000 ALTER TABLE `panier` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product`
--

DROP TABLE IF EXISTS `product`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product` (
  `id_product` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `image` varchar(150) DEFAULT NULL,
  `id_categorie` int DEFAULT NULL,
  `stock` int NOT NULL,
  PRIMARY KEY (`id_product`),
  KEY `id_categorie` (`id_categorie`),
  CONSTRAINT `product_ibfk_1` FOREIGN KEY (`id_categorie`) REFERENCES `categorie` (`id_categorie`)
) ENGINE=InnoDB AUTO_INCREMENT=202 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product`
--

LOCK TABLES `product` WRITE;
/*!40000 ALTER TABLE `product` DISABLE KEYS */;
INSERT INTO `product` VALUES (2,'Plaquette de frein avant','Fabrication haute qualité, résistance renforcée à l\'usure.',14.08,'/public/image/plaquette de frein.jpg',1,18),(3,'Filtre à huile','Produit certifié aux normes constructeur.',84.34,'/public/image/filtre a huile.jpg',2,5),(4,'Amortisseur avant','Fabrication haute qualité, résistance renforcée à l\'usure.',136.05,'/public/image/amortisseur avant.jpg',3,0),(5,'Jante alliage 15 pouces','Pièce compatible origine, montage direct sans modification.',25.02,'/public/image/jante avant.jpg',4,4),(6,'Batterie 12V 60Ah','Pièce compatible origine, montage direct sans modification.',112.08,'/public/image/batterie.jpg',5,35),(7,'Tapis de sol caoutchouc','Produit certifié aux normes constructeur.',74.63,'/public/image/chargeur usb.jpg',6,18),(8,'Plaquette de frein arrière','Pièce compatible origine, montage direct sans modification.',74.98,'/public/image/disque de frein.jpg',1,5),(9,'Filtre à air','Pièce testée en conditions réelles avant commercialisation.',124.37,'/public/image/filtre a air.jpg',2,8),(10,'Amortisseur arrière','Produit certifié aux normes constructeur.',211.23,'/public/image/ammortisseur arrière.jpg',3,21),(11,'Jante alliage 16 pouces','Fabrication haute qualité, résistance renforcée à l\'usure.',24.86,'/public/image/pneu.jpg',4,3),(12,'Batterie 12V 70Ah','Finition soignée, garantie satisfaction.',166.18,'/public/image/batterie 12volt.jpg',5,18),(13,'Housse de siège universelle','Pièce compatible origine, montage direct sans modification.',118.11,'/public/image/coffre de toit.jpg',6,3),(14,'Disque de frein avant','Pièce testée en conditions réelles avant commercialisation.',18.54,'/public/image/étrier de frein.jpg',1,20),(15,'Filtre à carburant','Finition soignée, garantie satisfaction.',205.45,'/public/image/filtre a carburant.jpg',2,1),(16,'Ressort de suspension','Pièce compatible origine, montage direct sans modification.',150.56,'/public/image/ammortisseur2.jpg',3,20),(17,'Jante alliage 17 pouces','Fabrication haute qualité, résistance renforcée à l\'usure.',155.26,'/public/image/jante avant.jpg',4,5),(18,'Batterie 12V 90Ah','Pièce testée en conditions réelles avant commercialisation.',58.54,'/public/image/capteur abs.jpg',5,25),(19,'Barre de toit aluminium','Compatible avec de nombreux modèles, livrée avec notice de montage.',62.38,'/public/image/extincteur.jpg',6,12),(20,'Disque de frein arrière','Idéal pour un remplacement fiable et durable.',70.25,'/public/image/kit de frein.jpg',1,3),(21,'Bougie d\'allumage','Compatible avec de nombreux modèles, livrée avec notice de montage.',190.68,'/public/image/bougie allumage.jpg',2,15),(22,'Coupelle d\'amortisseur','Compatible avec de nombreux modèles, livrée avec notice de montage.',109.76,'/public/image/rotule de suspension.jpg',3,18),(23,'Jante alliage 18 pouces','Produit certifié aux normes constructeur.',126.07,'/public/image/pneu.jpg',4,0),(24,'Alternateur','Produit certifié aux normes constructeur.',161.32,'/public/image/capteur de temperature.jpg',5,22),(25,'Coffre de toit 400L','Pièce testée en conditions réelles avant commercialisation.',46.50,'/public/image/gilet jaune.jpg',6,12),(26,'Étrier de frein avant','Finition soignée, garantie satisfaction.',29.65,'/public/image/liquide de frein.jpg',1,45),(27,'Bougie de préchauffage','Pièce testée en conditions réelles avant commercialisation.',310.56,'/public/image/injecteur essence.jpg',2,40),(28,'Butée d\'amortisseur','Compatible avec de nombreux modèles, livrée avec notice de montage.',69.30,'/public/image/triangle de suspension.jpg',3,15),(29,'Jante acier 15 pouces','Idéal pour un remplacement fiable et durable.',136.74,'/public/image/jante avant.jpg',4,35),(30,'Démarreur','Pièce testée en conditions réelles avant commercialisation.',74.42,'/public/image/klaxon.jpg',5,8),(31,'Attelage remorque','Montage simple, compatible la plupart des véhicules récents.',19.09,'/public/image/kit de secours.jpg',6,0),(32,'Étrier de frein arrière','Fabrication haute qualité, résistance renforcée à l\'usure.',24.69,'/public/image/cilyndre de roue.jpg',1,10),(33,'Courroie de distribution','Pièce testée en conditions réelles avant commercialisation.',211.97,'/public/image/pompe a carburant.jpg',2,30),(34,'Biellette de barre stabilisatrice','Pièce testée en conditions réelles avant commercialisation.',137.16,'/public/image/amortisseur avant.jpg',3,40),(35,'Enjoliveur de jante','Idéal pour un remplacement fiable et durable.',175.05,'/public/image/pneu.jpg',4,0),(36,'Faisceau électrique moteur','Fabrication haute qualité, résistance renforcée à l\'usure.',134.84,'/public/image/phare avant.jpg',5,18),(37,'Triangle de signalisation','Finition soignée, garantie satisfaction.',22.29,'/public/image/siège auto.jpg',6,35),(38,'Flexible de frein','Compatible avec de nombreux modèles, livrée avec notice de montage.',49.66,'/public/image/plaquette de frein.jpg',1,18),(39,'Kit distribution complet','Compatible avec de nombreux modèles, livrée avec notice de montage.',181.63,'/public/image/durite.jpg',2,5),(40,'Barre stabilisatrice','Idéal pour un remplacement fiable et durable.',187.54,'/public/image/ammortisseur arrière.jpg',3,50),(41,'Pneu été 195/65 R15','Produit certifié aux normes constructeur.',35.14,'/public/image/jante avant.jpg',4,10),(42,'Calculateur moteur','Pièce compatible origine, montage direct sans modification.',119.20,'/public/image/batterie.jpg',5,45),(43,'Gilet de sécurité','Pièce compatible origine, montage direct sans modification.',22.34,'/public/image/support téléphone.jpg',6,25),(44,'Maître-cylindre de frein','Idéal pour un remplacement fiable et durable.',31.87,'/public/image/disque de frein.jpg',1,15),(45,'Courroie d\'accessoire','Fabrication haute qualité, résistance renforcée à l\'usure.',37.29,'/public/image/capot.jpg',2,45),(46,'Rotule de suspension','Fabrication haute qualité, résistance renforcée à l\'usure.',215.49,'/public/image/ammortisseur2.jpg',3,8),(47,'Pneu hiver 205/55 R16','Compatible avec de nombreux modèles, livrée avec notice de montage.',121.82,'/public/image/pneu.jpg',4,10),(48,'Calculateur ABS','Idéal pour un remplacement fiable et durable.',105.73,'/public/image/batterie 12volt.jpg',5,35),(49,'Extincteur voiture','Produit certifié aux normes constructeur.',148.98,'/public/image/tapis sol voiture.jpg',6,12),(50,'Liquide de frein DOT4','Idéal pour un remplacement fiable et durable.',45.12,'/public/image/étrier de frein.jpg',1,25),(51,'Galet tendeur','Montage simple, compatible la plupart des véhicules récents.',315.67,'/public/image/support moteur.jpg',2,40),(52,'Triangle de suspension','Fabrication haute qualité, résistance renforcée à l\'usure.',65.82,'/public/image/rotule de suspension.jpg',3,3),(53,'Pneu toutes saisons 205/60 R16','Finition soignée, garantie satisfaction.',12.60,'/public/image/jante avant.jpg',4,15),(54,'Capteur ABS avant','Produit certifié aux normes constructeur.',7.36,'/public/image/capteur abs.jpg',5,0),(55,'Kit de premiers secours','Produit certifié aux normes constructeur.',15.45,'/public/image/chargeur usb.jpg',6,0),(56,'Kit de frein complet avant','Finition soignée, garantie satisfaction.',17.88,'/public/image/kit de frein.jpg',1,15),(57,'Pompe à eau','Idéal pour un remplacement fiable et durable.',236.79,'/public/image/filtre a huile.jpg',2,12),(58,'Silent bloc de suspension','Compatible avec de nombreux modèles, livrée avec notice de montage.',163.29,'/public/image/triangle de suspension.jpg',3,45),(59,'Valve de pneu','Produit certifié aux normes constructeur.',143.17,'/public/image/pneu.jpg',4,35),(60,'Capteur ABS arrière','Produit certifié aux normes constructeur.',23.83,'/public/image/capteur de temperature.jpg',5,35),(61,'Chargeur USB voiture','Finition soignée, garantie satisfaction.',70.65,'/public/image/coffre de toit.jpg',6,40),(62,'Mâchoire de frein tambour','Pièce compatible origine, montage direct sans modification.',67.89,'/public/image/liquide de frein.jpg',1,5),(63,'Joint de culasse','Pièce compatible origine, montage direct sans modification.',145.70,'/public/image/filtre a air.jpg',2,22),(64,'Roulement de roue avant','Fabrication haute qualité, résistance renforcée à l\'usure.',65.97,'/public/image/amortisseur avant.jpg',3,12),(65,'Écrou de roue','Montage simple, compatible la plupart des véhicules récents.',32.97,'/public/image/jante avant.jpg',4,10),(66,'Capteur de vitesse','Idéal pour un remplacement fiable et durable.',93.44,'/public/image/klaxon.jpg',5,3),(67,'Support téléphone voiture','Montage simple, compatible la plupart des véhicules récents.',130.24,'/public/image/extincteur.jpg',6,5),(68,'Capteur usure plaquette','Pièce compatible origine, montage direct sans modification.',66.13,'/public/image/cilyndre de roue.jpg',1,0),(69,'Carter d\'huile','Fabrication haute qualité, résistance renforcée à l\'usure.',324.82,'/public/image/filtre a carburant.jpg',2,15),(70,'Roulement de roue arrière','Compatible avec de nombreux modèles, livrée avec notice de montage.',98.31,'/public/image/ammortisseur arrière.jpg',3,45),(71,'Boulon de roue','Produit certifié aux normes constructeur.',156.86,'/public/image/pneu.jpg',4,0),(72,'Capteur de température','Compatible avec de nombreux modèles, livrée avec notice de montage.',77.63,'/public/image/phare avant.jpg',5,30),(73,'Désodorisant voiture','Idéal pour un remplacement fiable et durable.',148.61,'/public/image/gilet jaune.jpg',6,40),(74,'Servofrein','Idéal pour un remplacement fiable et durable.',47.11,'/public/image/plaquette de frein.jpg',1,45),(75,'Turbo compresseur','Compatible avec de nombreux modèles, livrée avec notice de montage.',72.95,'/public/image/bougie allumage.jpg',2,12),(76,'Moyeu de roue','Pièce compatible origine, montage direct sans modification.',133.73,'/public/image/ammortisseur2.jpg',3,0),(77,'Chapeau de roue central','Finition soignée, garantie satisfaction.',18.78,'/public/image/jante avant.jpg',4,45),(78,'Relais de démarreur','Compatible avec de nombreux modèles, livrée avec notice de montage.',16.75,'/public/image/batterie.jpg',5,50),(79,'Grattoir à glace','Fabrication haute qualité, résistance renforcée à l\'usure.',136.96,'/public/image/kit de secours.jpg',6,3),(80,'Cylindre de roue','Fabrication haute qualité, résistance renforcée à l\'usure.',68.04,'/public/image/disque de frein.jpg',1,15),(81,'Injecteur essence','Pièce testée en conditions réelles avant commercialisation.',49.00,'/public/image/injecteur essence.jpg',2,15),(82,'Cardan avant','Pièce compatible origine, montage direct sans modification.',141.97,'/public/image/rotule de suspension.jpg',3,35),(83,'Kit de réparation pneu','Finition soignée, garantie satisfaction.',168.83,'/public/image/pneu.jpg',4,12),(84,'Boîte à fusibles','Finition soignée, garantie satisfaction.',51.11,'/public/image/batterie 12volt.jpg',5,30),(85,'Chaînes à neige','Compatible avec de nombreux modèles, livrée avec notice de montage.',109.11,'/public/image/siège auto.jpg',6,20),(86,'Kit accessoires plaquettes','Montage simple, compatible la plupart des véhicules récents.',38.24,'/public/image/étrier de frein.jpg',1,3),(87,'Injecteur diesel','Pièce compatible origine, montage direct sans modification.',164.73,'/public/image/pompe a carburant.jpg',2,5),(88,'Soufflet de cardan','Fabrication haute qualité, résistance renforcée à l\'usure.',125.22,'/public/image/triangle de suspension.jpg',3,50),(89,'Roue de secours compacte','Idéal pour un remplacement fiable et durable.',31.65,'/public/image/jante avant.jpg',4,25),(90,'Ampoule H7','Fabrication haute qualité, résistance renforcée à l\'usure.',172.18,'/public/image/capteur abs.jpg',5,25),(91,'Bâche de protection voiture','Idéal pour un remplacement fiable et durable.',29.45,'/public/image/support téléphone.jpg',6,20),(92,'Plaquette de frein avant V2','Pièce compatible origine, montage direct sans modification.',67.43,'/public/image/kit de frein.jpg',1,20),(93,'Pompe à carburant','Fabrication haute qualité, résistance renforcée à l\'usure.',329.11,'/public/image/durite.jpg',2,8),(94,'Barre de torsion','Idéal pour un remplacement fiable et durable.',38.66,'/public/image/amortisseur avant.jpg',3,5),(95,'Jante alliage 15 pouces V2','Compatible avec de nombreux modèles, livrée avec notice de montage.',55.57,'/public/image/pneu.jpg',4,12),(96,'Ampoule H4','Finition soignée, garantie satisfaction.',44.48,'/public/image/capteur de temperature.jpg',5,18),(97,'Antivol volant','Montage simple, compatible la plupart des véhicules récents.',43.92,'/public/image/tapis sol voiture.jpg',6,0),(98,'Plaquette de frein arrière V2','Fabrication haute qualité, résistance renforcée à l\'usure.',64.65,'/public/image/liquide de frein.jpg',1,18),(99,'Collecteur d\'admission','Pièce compatible origine, montage direct sans modification.',9.21,'/public/image/capot.jpg',2,8),(100,'Amortisseur avant V2','Idéal pour un remplacement fiable et durable.',48.12,'/public/image/ammortisseur arrière.jpg',3,40),(101,'Jante alliage 16 pouces V2','Pièce testée en conditions réelles avant commercialisation.',104.92,'/public/image/jante avant.jpg',4,5),(102,'Kit LED H7','Fabrication haute qualité, résistance renforcée à l\'usure.',184.61,'/public/image/klaxon.jpg',5,8),(103,'Caméra de recul','Pièce compatible origine, montage direct sans modification.',134.36,'/public/image/chargeur usb.jpg',6,8),(104,'Disque de frein avant V2','Pièce testée en conditions réelles avant commercialisation.',22.58,'/public/image/cilyndre de roue.jpg',1,20),(105,'Collecteur d\'échappement','Finition soignée, garantie satisfaction.',315.45,'/public/image/support moteur.jpg',2,0),(106,'Amortisseur arrière V2','Finition soignée, garantie satisfaction.',58.07,'/public/image/ammortisseur2.jpg',3,15),(107,'Jante alliage 17 pouces V2','Fabrication haute qualité, résistance renforcée à l\'usure.',69.48,'/public/image/pneu.jpg',4,35),(108,'Phare avant droit','Compatible avec de nombreux modèles, livrée avec notice de montage.',180.97,'/public/image/phare avant.jpg',5,15),(109,'Dashcam embarquée','Compatible avec de nombreux modèles, livrée avec notice de montage.',156.31,'/public/image/coffre de toit.jpg',6,10),(110,'Disque de frein arrière V2','Pièce testée en conditions réelles avant commercialisation.',14.06,'/public/image/plaquette de frein.jpg',1,22),(111,'Catalyseur','Pièce testée en conditions réelles avant commercialisation.',282.36,'/public/image/filtre a huile.jpg',2,15),(112,'Ressort de suspension V2','Idéal pour un remplacement fiable et durable.',47.64,'/public/image/rotule de suspension.jpg',3,5),(113,'Jante alliage 18 pouces V2','Pièce testée en conditions réelles avant commercialisation.',158.14,'/public/image/jante avant.jpg',4,45),(114,'Phare avant gauche','Produit certifié aux normes constructeur.',43.72,'/public/image/batterie.jpg',5,40),(115,'Essuie-glace avant','Finition soignée, garantie satisfaction.',52.30,'/public/image/extincteur.jpg',6,15),(116,'Étrier de frein avant V2','Produit certifié aux normes constructeur.',13.96,'/public/image/disque de frein.jpg',1,12),(117,'Sonde lambda','Pièce testée en conditions réelles avant commercialisation.',120.27,'/public/image/filtre a air.jpg',2,3),(118,'Coupelle d\'amortisseur V2','Idéal pour un remplacement fiable et durable.',86.98,'/public/image/triangle de suspension.jpg',3,50),(119,'Jante acier 15 pouces V2','Pièce testée en conditions réelles avant commercialisation.',125.20,'/public/image/pneu.jpg',4,22),(120,'Feu arrière droit','Pièce compatible origine, montage direct sans modification.',27.80,'/public/image/batterie 12volt.jpg',5,18),(121,'Essuie-glace arrière','Compatible avec de nombreux modèles, livrée avec notice de montage.',94.99,'/public/image/gilet jaune.jpg',6,18),(122,'Étrier de frein arrière V2','Pièce compatible origine, montage direct sans modification.',21.00,'/public/image/étrier de frein.jpg',1,35),(123,'Vanne EGR','Finition soignée, garantie satisfaction.',257.16,'/public/image/filtre a carburant.jpg',2,22),(124,'Butée d\'amortisseur V2','Pièce testée en conditions réelles avant commercialisation.',139.27,'/public/image/amortisseur avant.jpg',3,50),(125,'Enjoliveur de jante V2','Fabrication haute qualité, résistance renforcée à l\'usure.',74.87,'/public/image/jante avant.jpg',4,12),(126,'Feu arrière gauche','Idéal pour un remplacement fiable et durable.',14.39,'/public/image/capteur abs.jpg',5,35),(127,'Siège auto enfant','Pièce compatible origine, montage direct sans modification.',85.59,'/public/image/kit de secours.jpg',6,12),(128,'Flexible de frein V2','Finition soignée, garantie satisfaction.',47.80,'/public/image/kit de frein.jpg',1,22),(129,'Durite moteur','Finition soignée, garantie satisfaction.',234.88,'/public/image/bougie allumage.jpg',2,5),(130,'Biellette de barre stabilisatrice V2','Idéal pour un remplacement fiable et durable.',118.96,'/public/image/ammortisseur arrière.jpg',3,35),(131,'Pneu été 195/65 R15 V2','Finition soignée, garantie satisfaction.',77.81,'/public/image/pneu.jpg',4,20),(132,'Clignotant avant','Compatible avec de nombreux modèles, livrée avec notice de montage.',42.26,'/public/image/capteur de temperature.jpg',5,30),(133,'Tapis de sol caoutchouc V2','Compatible avec de nombreux modèles, livrée avec notice de montage.',100.40,'/public/image/siège auto.jpg',6,20),(134,'Maître-cylindre de frein V2','Pièce testée en conditions réelles avant commercialisation.',57.48,'/public/image/liquide de frein.jpg',1,0),(135,'Support moteur','Idéal pour un remplacement fiable et durable.',106.12,'/public/image/injecteur essence.jpg',2,35),(136,'Barre stabilisatrice V2','Finition soignée, garantie satisfaction.',110.32,'/public/image/ammortisseur2.jpg',3,40),(137,'Pneu hiver 205/55 R16 V2','Produit certifié aux normes constructeur.',96.41,'/public/image/jante avant.jpg',4,10),(138,'Klaxon','Fabrication haute qualité, résistance renforcée à l\'usure.',59.64,'/public/image/klaxon.jpg',5,22),(139,'Housse de siège universelle V2','Fabrication haute qualité, résistance renforcée à l\'usure.',131.86,'/public/image/support téléphone.jpg',6,15),(140,'Liquide de frein DOT4 V2','Idéal pour un remplacement fiable et durable.',30.65,'/public/image/cilyndre de roue.jpg',1,12),(141,'Capot moteur','Compatible avec de nombreux modèles, livrée avec notice de montage.',16.35,'/public/image/pompe a carburant.jpg',2,15),(142,'Rotule de suspension V2','Montage simple, compatible la plupart des véhicules récents.',140.31,'/public/image/rotule de suspension.jpg',3,3),(143,'Pneu toutes saisons 205/60 R16 V2','Montage simple, compatible la plupart des véhicules récents.',79.87,'/public/image/pneu.jpg',4,12),(144,'Capteur de pluie','Pièce testée en conditions réelles avant commercialisation.',99.44,'/public/image/phare avant.jpg',5,15),(145,'Barre de toit aluminium V2','Compatible avec de nombreux modèles, livrée avec notice de montage.',106.69,'/public/image/tapis sol voiture.jpg',6,0),(146,'Kit de frein complet avant V2','Fabrication haute qualité, résistance renforcée à l\'usure.',76.61,'/public/image/plaquette de frein.jpg',1,15),(147,'Radiateur moteur','Compatible avec de nombreux modèles, livrée avec notice de montage.',283.01,'/public/image/durite.jpg',2,50),(148,'Triangle de suspension V2','Montage simple, compatible la plupart des véhicules récents.',25.29,'/public/image/triangle de suspension.jpg',3,15),(149,'Valve de pneu V2','Fabrication haute qualité, résistance renforcée à l\'usure.',87.05,'/public/image/jante avant.jpg',4,40),(150,'Moteur d\'essuie-glace','Finition soignée, garantie satisfaction.',185.56,'/public/image/batterie.jpg',5,40),(151,'Coffre de toit 400L V2','Pièce testée en conditions réelles avant commercialisation.',133.74,'/public/image/chargeur usb.jpg',6,40),(152,'Mâchoire de frein tambour V2','Compatible avec de nombreux modèles, livrée avec notice de montage.',73.72,'/public/image/disque de frein.jpg',1,45),(153,'Ventilateur de radiateur','Montage simple, compatible la plupart des véhicules récents.',96.64,'/public/image/capot.jpg',2,15),(154,'Silent bloc de suspension V2','Idéal pour un remplacement fiable et durable.',171.99,'/public/image/amortisseur avant.jpg',3,50),(155,'Écrou de roue V2','Montage simple, compatible la plupart des véhicules récents.',116.17,'/public/image/pneu.jpg',4,18),(156,'Moteur lève-vitre avant','Montage simple, compatible la plupart des véhicules récents.',20.64,'/public/image/batterie 12volt.jpg',5,20),(157,'Attelage remorque V2','Produit certifié aux normes constructeur.',47.12,'/public/image/coffre de toit.jpg',6,22),(158,'Capteur usure plaquette V2','Fabrication haute qualité, résistance renforcée à l\'usure.',23.49,'/public/image/étrier de frein.jpg',1,15),(159,'Thermostat moteur','Pièce testée en conditions réelles avant commercialisation.',245.33,'/public/image/support moteur.jpg',2,12),(160,'Roulement de roue avant V2','Fabrication haute qualité, résistance renforcée à l\'usure.',100.05,'/public/image/ammortisseur arrière.jpg',3,22),(161,'Boulon de roue V2','Montage simple, compatible la plupart des véhicules récents.',80.10,'/public/image/jante avant.jpg',4,12),(162,'Batterie 12V 60Ah V2','Pièce testée en conditions réelles avant commercialisation.',79.61,'/public/image/capteur abs.jpg',5,0),(163,'Triangle de signalisation V2','Pièce testée en conditions réelles avant commercialisation.',78.93,'/public/image/extincteur.jpg',6,25),(164,'Servofrein V2','Idéal pour un remplacement fiable et durable.',74.54,'/public/image/kit de frein.jpg',1,35),(165,'Vase d\'expansion','Produit certifié aux normes constructeur.',174.97,'/public/image/filtre a huile.jpg',2,18),(166,'Roulement de roue arrière V2','Pièce testée en conditions réelles avant commercialisation.',114.56,'/public/image/ammortisseur2.jpg',3,30),(167,'Chapeau de roue central V2','Finition soignée, garantie satisfaction.',123.38,'/public/image/pneu.jpg',4,30),(168,'Batterie 12V 70Ah V2','Compatible avec de nombreux modèles, livrée avec notice de montage.',164.86,'/public/image/capteur de temperature.jpg',5,8),(169,'Gilet de sécurité V2','Pièce compatible origine, montage direct sans modification.',145.57,'/public/image/gilet jaune.jpg',6,0),(170,'Cylindre de roue V2','Fabrication haute qualité, résistance renforcée à l\'usure.',65.35,'/public/image/liquide de frein.jpg',1,8),(171,'Pompe à huile','Montage simple, compatible la plupart des véhicules récents.',70.15,'/public/image/filtre a air.jpg',2,18),(172,'Moyeu de roue V2','Pièce testée en conditions réelles avant commercialisation.',82.11,'/public/image/rotule de suspension.jpg',3,40),(173,'Kit de réparation pneu V2','Finition soignée, garantie satisfaction.',66.71,'/public/image/jante avant.jpg',4,30),(174,'Batterie 12V 90Ah V2','Idéal pour un remplacement fiable et durable.',148.13,'/public/image/klaxon.jpg',5,35),(175,'Extincteur voiture V2','Idéal pour un remplacement fiable et durable.',134.41,'/public/image/kit de secours.jpg',6,45),(176,'Kit accessoires plaquettes V2','Pièce compatible origine, montage direct sans modification.',74.17,'/public/image/cilyndre de roue.jpg',1,0),(177,'Silencieux d\'échappement','Finition soignée, garantie satisfaction.',84.68,'/public/image/filtre a carburant.jpg',2,3),(178,'Cardan avant V2','Pièce compatible origine, montage direct sans modification.',169.62,'/public/image/triangle de suspension.jpg',3,15),(179,'Roue de secours compacte V2','Produit certifié aux normes constructeur.',152.51,'/public/image/pneu.jpg',4,8),(180,'Alternateur V2','Produit certifié aux normes constructeur.',29.86,'/public/image/phare avant.jpg',5,5),(181,'Kit de premiers secours V2','Produit certifié aux normes constructeur.',77.08,'/public/image/siège auto.jpg',6,18),(182,'Plaquette de frein avant V3','Finition soignée, garantie satisfaction.',25.93,'/public/image/plaquette de frein.jpg',1,5),(183,'Filtre à huile V2','Compatible avec de nombreux modèles, livrée avec notice de montage.',337.93,'/public/image/bougie allumage.jpg',2,5),(184,'Soufflet de cardan V2','Pièce compatible origine, montage direct sans modification.',205.42,'/public/image/amortisseur avant.jpg',3,30),(185,'Jante alliage 15 pouces V3','Pièce testée en conditions réelles avant commercialisation.',169.99,'/public/image/jante avant.jpg',4,12),(186,'Démarreur V2','Fabrication haute qualité, résistance renforcée à l\'usure.',117.91,'/public/image/batterie.jpg',5,15),(187,'Chargeur USB voiture V2','Fabrication haute qualité, résistance renforcée à l\'usure.',113.06,'/public/image/support téléphone.jpg',6,20),(188,'Plaquette de frein arrière V3','Fabrication haute qualité, résistance renforcée à l\'usure.',78.09,'/public/image/disque de frein.jpg',1,0),(189,'Filtre à air V2','Finition soignée, garantie satisfaction.',190.20,'/public/image/injecteur essence.jpg',2,25),(190,'Barre de torsion V2','Fabrication haute qualité, résistance renforcée à l\'usure.',118.72,'/public/image/ammortisseur arrière.jpg',3,22),(191,'Jante alliage 16 pouces V3','Pièce compatible origine, montage direct sans modification.',154.28,'/public/image/pneu.jpg',4,45),(192,'Faisceau électrique moteur V2','Fabrication haute qualité, résistance renforcée à l\'usure.',87.94,'/public/image/batterie 12volt.jpg',5,25),(193,'Support téléphone voiture V2','Montage simple, compatible la plupart des véhicules récents.',114.63,'/public/image/tapis sol voiture.jpg',6,35),(194,'Disque de frein avant V3','Compatible avec de nombreux modèles, livrée avec notice de montage.',72.91,'/public/image/étrier de frein.jpg',1,18),(195,'Filtre à carburant V2','Montage simple, compatible la plupart des véhicules récents.',166.99,'/public/image/pompe a carburant.jpg',2,18),(196,'Amortisseur avant V3','Finition soignée, garantie satisfaction.',189.60,'/public/image/ammortisseur2.jpg',3,3),(197,'Jante alliage 17 pouces V3','Idéal pour un remplacement fiable et durable.',159.76,'/public/image/jante avant.jpg',4,15),(198,'Calculateur moteur V2','Montage simple, compatible la plupart des véhicules récents.',113.70,'/public/image/capteur abs.jpg',5,30),(199,'Désodorisant voiture V2','Finition soignée, garantie satisfaction.',9.45,'/public/image/chargeur usb.jpg',6,22),(200,'Disque de frein arrière V3','Compatible avec de nombreux modèles, livrée avec notice de montage.',52.47,'/public/image/kit de frein.jpg',1,25),(201,'Bougie d\'allumage V2','Idéal pour un remplacement fiable et durable.',124.40,'/public/image/durite.jpg',2,18);
/*!40000 ALTER TABLE `product` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_commande`
--

DROP TABLE IF EXISTS `product_commande`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_commande` (
  `id_commande` int NOT NULL,
  `id_product` int NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `prix_achat` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id_commande`,`id_product`),
  KEY `id_product` (`id_product`),
  CONSTRAINT `product_commande_ibfk_1` FOREIGN KEY (`id_commande`) REFERENCES `commande` (`id_commande`) ON DELETE CASCADE,
  CONSTRAINT `product_commande_ibfk_2` FOREIGN KEY (`id_product`) REFERENCES `product` (`id_product`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_commande`
--

LOCK TABLES `product_commande` WRITE;
/*!40000 ALTER TABLE `product_commande` DISABLE KEYS */;
INSERT INTO `product_commande` VALUES (2,5,11,25.02),(2,10,1,211.23),(3,8,2,74.98),(3,15,2,205.45),(4,13,2,118.11),(5,8,3,74.98),(5,11,2,24.86);
/*!40000 ALTER TABLE `product_commande` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_panier`
--

DROP TABLE IF EXISTS `product_panier`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_panier` (
  `id_product` int NOT NULL,
  `id_panier` int NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  PRIMARY KEY (`id_product`,`id_panier`),
  KEY `id_panier` (`id_panier`),
  CONSTRAINT `product_panier_ibfk_1` FOREIGN KEY (`id_product`) REFERENCES `product` (`id_product`) ON DELETE CASCADE,
  CONSTRAINT `product_panier_ibfk_2` FOREIGN KEY (`id_panier`) REFERENCES `panier` (`id_panier`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_panier`
--

LOCK TABLES `product_panier` WRITE;
/*!40000 ALTER TABLE `product_panier` DISABLE KEYS */;
/*!40000 ALTER TABLE `product_panier` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_vehicule`
--

DROP TABLE IF EXISTS `product_vehicule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_vehicule` (
  `id_product` int NOT NULL,
  `id_vehicule` int NOT NULL,
  PRIMARY KEY (`id_product`,`id_vehicule`),
  KEY `id_vehicule` (`id_vehicule`),
  CONSTRAINT `product_vehicule_ibfk_1` FOREIGN KEY (`id_product`) REFERENCES `product` (`id_product`) ON DELETE CASCADE,
  CONSTRAINT `product_vehicule_ibfk_2` FOREIGN KEY (`id_vehicule`) REFERENCES `vehicule` (`id_vehicule`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_vehicule`
--

LOCK TABLES `product_vehicule` WRITE;
/*!40000 ALTER TABLE `product_vehicule` DISABLE KEYS */;
INSERT INTO `product_vehicule` VALUES (44,1),(46,1),(83,1),(94,1),(104,1),(156,1),(165,1),(171,1),(179,1),(181,1),(31,2),(57,2),(66,2),(68,2),(75,2),(90,2),(111,2),(130,2),(131,2),(155,2),(188,2),(189,2),(192,2),(4,3),(6,3),(19,3),(25,3),(63,3),(69,3),(87,3),(88,3),(110,3),(129,3),(134,3),(135,3),(143,3),(144,3),(156,3),(173,3),(175,3),(176,3),(179,3),(183,3),(186,3),(187,3),(196,3),(201,3),(3,4),(7,4),(8,4),(9,4),(15,4),(29,4),(33,4),(49,4),(51,4),(55,4),(100,4),(107,4),(108,4),(157,4),(164,4),(167,4),(192,4),(2,5),(5,5),(14,5),(21,5),(25,5),(27,5),(29,5),(52,5),(111,5),(118,5),(139,5),(142,5),(196,5),(197,5),(200,5),(3,7),(14,7),(50,7),(55,7),(57,7),(64,7),(108,7),(110,7),(124,7),(191,7),(7,8),(12,8),(33,8),(54,8),(61,8),(84,8),(107,8),(121,8),(139,8),(10,9),(93,9),(95,9),(100,9),(102,9),(116,9),(148,9),(169,9),(190,9),(193,9),(11,10),(41,10),(46,10),(56,10),(59,10),(93,10),(102,10),(121,10),(122,10),(138,10),(180,10),(184,10),(185,10),(186,10),(23,11),(32,11),(37,11),(70,11),(89,11),(125,11),(126,11),(150,11),(167,11),(170,11),(12,12),(18,12),(42,12),(45,12),(105,12),(141,12),(154,12),(157,12),(170,12),(13,13),(72,13),(74,13),(77,13),(81,13),(85,13),(96,13),(109,13),(113,13),(115,13),(128,13),(158,13),(169,13),(4,14),(15,14),(58,14),(96,14),(120,14),(153,14),(162,14),(174,14),(198,14),(9,15),(41,15),(43,15),(72,15),(79,15),(80,15),(139,15),(144,15),(162,15),(183,15),(188,15),(35,16),(99,16),(115,16),(149,16),(173,16),(175,16),(178,16),(199,16),(45,17),(59,17),(65,17),(69,17),(77,17),(97,17),(99,17),(115,17),(122,17),(151,17),(166,17),(179,17),(197,17),(199,17),(28,18),(38,18),(40,18),(76,18),(113,18),(135,18),(136,18),(140,18),(142,18),(148,18),(177,18),(21,19),(30,19),(34,19),(98,19),(132,19),(153,19),(175,19),(185,19),(201,19),(12,20),(17,20),(20,20),(63,20),(69,20),(152,20),(182,20),(16,21),(26,21),(47,21),(99,21),(107,21),(112,21),(118,21),(129,21),(145,21),(173,21),(184,21),(20,22),(23,22),(26,22),(81,22),(130,22),(132,22),(147,22),(172,22),(26,23),(31,23),(32,23),(40,23),(70,23),(75,23),(78,23),(83,23),(155,23),(164,23),(174,23),(3,24),(17,24),(47,24),(57,24),(60,24),(67,24),(70,24),(78,24),(172,24),(59,25),(168,25),(176,25),(184,25),(191,25),(200,25),(9,26),(36,26),(38,26),(49,26),(50,26),(51,26),(73,26),(87,26),(88,26),(117,26),(133,26),(138,26),(161,26),(187,26),(5,27),(11,27),(40,27),(100,27),(101,27),(116,27),(128,27),(148,27),(7,28),(16,28),(39,28),(86,28),(119,28),(137,28),(160,28),(30,29),(53,29),(78,29),(103,29),(111,29),(131,29),(159,29),(171,29),(16,30),(17,30),(27,30),(49,30),(62,30),(91,30),(101,30),(123,30),(131,30),(146,30),(194,30),(60,31),(62,31),(65,31),(82,31),(83,31),(85,31),(92,31),(106,31),(108,31),(114,31),(158,31),(196,31),(15,32),(20,32),(24,32),(27,32),(33,32),(36,32),(75,32),(125,32),(145,32),(199,32),(22,33),(48,33),(71,33),(102,33),(112,33),(113,33),(114,33),(133,33),(145,33),(154,33),(158,33),(161,33),(163,33),(177,33),(186,33),(188,33),(193,33),(195,33);
/*!40000 ALTER TABLE `product_vehicule` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id_user` int NOT NULL AUTO_INCREMENT,
  `nom` varchar(50) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `mot_de_passe` varchar(255) NOT NULL,
  `adresse` varchar(150) NOT NULL,
  `role` varchar(100) NOT NULL DEFAULT 'user',
  `pseudo` varchar(200) DEFAULT NULL,
  PRIMARY KEY (`id_user`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (4,'robert','tom','xeatteam@gmail.com','$2b$10$Ves8DoC9LZ3TVpR4qgX1V.nW6gvzLYXB2woDtymqCAyC4fG0JoE02','641 Rue Henri Sainte-Claire Deville','admin','xeatteam'),(5,'robert','tom','quizzmaster1998@gmail.com','$2b$10$91E/naJA.YnDLqau7YGe1ep3q13451IuhU8qtXEe6iqto3V59t83i','641 Rue Henri Sainte-Claire Deville','client','quizzer2');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vehicule`
--

DROP TABLE IF EXISTS `vehicule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vehicule` (
  `id_vehicule` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `id_model` int NOT NULL,
  `id_annees` int NOT NULL,
  PRIMARY KEY (`id_vehicule`),
  KEY `id_model` (`id_model`),
  KEY `id_annees` (`id_annees`),
  CONSTRAINT `vehicule_ibfk_1` FOREIGN KEY (`id_model`) REFERENCES `model` (`id_model`) ON DELETE CASCADE,
  CONSTRAINT `vehicule_ibfk_2` FOREIGN KEY (`id_annees`) REFERENCES `annees` (`id_annees`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vehicule`
--

LOCK TABLES `vehicule` WRITE;
/*!40000 ALTER TABLE `vehicule` DISABLE KEYS */;
INSERT INTO `vehicule` VALUES (1,'6ch blue edition',3,11),(2,'truc muche',3,18),(3,'Hybride rechargeable',13,13),(4,'1.2 essence',6,13),(5,'hybride 1.8',10,8),(6,'hybride rechargeable',13,2),(7,'Diesel',15,17),(8,'1.2 puretech 82ch essence',6,23),(9,'V8 4L essence',17,13),(10,'V8 5L essence',18,8),(11,'V8 4L bi-turbo essence',19,7),(12,'1.2 essence 69ch',1,4),(13,'Hybride mild-hybrid',1,22),(14,'1.3 TCe 140ch essence',3,20),(15,'1.2 PureTech 100ch essence',5,23),(16,'1.5 BlueHDi 100ch diesel',6,18),(17,'2.0 BlueHDi 150ch diesel',7,19),(18,'Électrique 135ch R135',8,24),(19,'1.6 THP 165ch essence',9,17),(20,'1.8 Hybrid 122ch',10,21),(21,'0.9 TCe 90ch essence',11,12),(22,'2.0 TDI 150ch diesel',12,16),(23,'1.6 PureTech Hybrid4 300ch',13,24),(24,'3.0 TDI 249ch diesel',14,23),(25,'1.2 8V 69ch essence',15,10),(26,'V8 4.4L Bi-Turbo 600ch',16,24),(27,'V8 4.4L Bi-Turbo 625ch Competition',17,23),(28,'V8 4.0L Bi-Turbo 557ch',18,22),(29,'V8 4.0L TFSI 600ch',19,21),(30,'V8 5.0L Supercharged 525ch',20,20),(31,'V8 6.2L 495ch',21,24),(32,'V12 6.5L 800ch',22,24),(33,'V12 6.5L 770ch',23,23);
/*!40000 ALTER TABLE `vehicule` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-05 17:31:53
