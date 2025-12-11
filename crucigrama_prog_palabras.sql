CREATE DATABASE  IF NOT EXISTS `crucigrama_prog` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `crucigrama_prog`;
-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: crucigrama_prog
-- ------------------------------------------------------
-- Server version	8.0.36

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
-- Table structure for table `palabras`
--

DROP TABLE IF EXISTS `palabras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `palabras` (
  `id` int NOT NULL AUTO_INCREMENT,
  `palabra` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `pista` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `categoria` varchar(100) COLLATE utf8mb4_general_ci DEFAULT 'Programacion',
  `dificultad` tinyint DEFAULT '1',
  `fecha_creacion` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `palabras`
--

LOCK TABLES `palabras` WRITE;
/*!40000 ALTER TABLE `palabras` DISABLE KEYS */;
INSERT INTO `palabras` VALUES (1,'VARIABLE','Lugar donde se guarda un valor.','Conceptos',1,'2025-12-08 00:13:38'),(2,'METODO','Conjunto de instrucciones que realiza una tarea.','Conceptos',1,'2025-12-08 00:13:38'),(3,'PARAMETRO','Valor que se pasa a una función o método.','Conceptos',2,'2025-12-08 00:13:38'),(4,'ARREGLO','Colección indexada de elementos.','Estructuras',2,'2025-12-08 00:13:38'),(5,'OBJETO','Entidad con estado y comportamiento.','POO',2,'2025-12-08 00:13:38'),(6,'CLASE','Plantilla para crear objetos.','POO',2,'2025-12-08 00:13:38'),(7,'HERENCIA','Mecanismo para reutilizar y extender clases.','POO',3,'2025-12-08 00:13:38'),(8,'ENCAPSULACION','Ocultar detalles internos y exponer interfaz.','POO',3,'2025-12-08 00:13:38'),(9,'PROMESA','Objeto que representa el resultado futuro de una operación asincrona.','Asincrono',2,'2025-12-08 00:13:38'),(10,'ASYNC','Palabra clave para funciones asincronas en JS.','Asincrono',2,'2025-12-08 00:13:38'),(11,'AWAIT','Palabra clave para esperar una promesa en JS.','Asincrono',2,'2025-12-08 00:13:38'),(12,'FETCH','API para obtener recursos a través de la red.','Asincrono',1,'2025-12-08 00:13:38'),(13,'CALLBACK','Función pasada como argumento para ejecutarla despues.','Asincrono',1,'2025-12-08 00:13:38'),(14,'JSON','Formato ligero para intercambio de datos.','Datos',1,'2025-12-08 00:13:38'),(15,'API','Interfaz para comunicarse entre componentes o servicios.','Conceptos',1,'2025-12-08 00:13:38'),(16,'HTML','Lenguaje de marcado usado para páginas web.','Frontend',1,'2025-12-08 00:13:38'),(17,'CSS','Lenguaje para estilos en páginas web.','Frontend',1,'2025-12-08 00:13:38'),(18,'DOM','Modelo de objetos del documento en el navegador.','Frontend',2,'2025-12-08 00:13:38'),(19,'EVENTO','Acción que puede ser detectada y manejada por el código.','Frontend',1,'2025-12-08 00:13:38'),(20,'COMPILACION','Proceso de transformar código fuente a binario.','General',3,'2025-12-08 00:13:38'),(21,'STACK','Estructura LIFO o pila de tecnologías.','Datos',2,'2025-12-08 00:13:38'),(22,'QUEUE','Estructura FIFO, cola.','Datos',2,'2025-12-08 00:13:38'),(23,'RECURSION','Función que se llama a sí misma.','Algoritmos',3,'2025-12-08 00:13:38'),(24,'BIFURCACION','Toma de decisiones (if/else).','Algoritmos',1,'2025-12-08 00:13:38'),(25,'LOOP','Estructura repetitiva (for/while).','Algoritmos',1,'2025-12-08 00:13:38'),(26,'SCOPE','Ámbito donde una variable es visible.','Conceptos',2,'2025-12-08 00:13:38'),(27,'CLOSURE','Función con acceso a su scope externo.','JS',3,'2025-12-08 00:13:38'),(28,'MODULE','Unidad de código reutilizable.','Arquitectura',2,'2025-12-08 00:13:38'),(29,'FRAMEWORK','Conjunto de herramientas predefinidas.','Arquitectura',1,'2025-12-08 00:13:38'),(30,'DEPENDENCIA','Biblioteca de la que depende una app.','Arquitectura',2,'2025-12-08 00:13:38'),(31,'RESPONSIVE','Adaptable a diferentes tamaños de pantalla.','Frontend',1,'2025-12-08 00:13:38');
/*!40000 ALTER TABLE `palabras` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-10 22:24:47
