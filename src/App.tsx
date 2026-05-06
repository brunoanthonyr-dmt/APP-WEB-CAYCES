import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ElementType } from 'react';
import { 
  Stethoscope, 
  UserRound, 
  Baby, 
  Brain, 
  Dna, 
  Microscope, 
  ShieldCheck, 
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Award,
  Trophy,
  Users,
  Search,
  MessageCircle,
  Menu,
  X,
  Calendar,
  Laptop,
  Settings,
  Target,
  GraduationCap,
  Star,
  BookOpen,
  Briefcase,
  CheckCircle,
  Clock,
  ArrowRight,
  Copy,
  Check,
  Wallet,
  CreditCard,
  QrCode,
  Facebook,
  Instagram
} from 'lucide-react';

// --- Types ---
interface Career {
  id: string;
  name: string;
  specialty: string;
  logo: string;
  btnColor: string;
  url: string;
}

interface Student {
  id: string;
  name: string;
  score: number;
  rank?: number;
  location?: string;
  avatar?: string;
}

// --- Data ---
const CAREERS: Career[] = [
  { id: '1', name: 'Farmacia y Bioquímica', specialty: 'CIENCIA Q.F', logo: 'https://lh3.googleusercontent.com/d/1GKdZBkDDsaEmeWE37zx183ZnZq3hi3e7', btnColor: 'bg-linear-to-r from-brand-cyan to-brand-teal', url: 'https://serumsqf.com/aula' },
  { id: '2', name: 'Enfermería', specialty: 'SERUMS TURQUESA', logo: 'https://lh3.googleusercontent.com/d/1aRw3hbWDK_CIHN-mcI2otslk4xruS0lv', btnColor: 'bg-linear-to-r from-teal-500 to-emerald-500', url: 'https://caycesaula.com/aula' },
  { id: '3', name: 'Obstetricia', specialty: 'SERUMS GUINDA', logo: 'https://lh3.googleusercontent.com/d/1muoK0NL5J-pu5v8NOmq2uDstAMe_nd1M', btnColor: 'bg-[#800000]', url: 'https://caycesgroup.com/aula' },
  { id: '4', name: 'Psicología', specialty: 'PSICO SERUMS', logo: 'https://lh3.googleusercontent.com/d/12Uzz2kvrO4v7dZwjiMojstIyaFfe1yGE', btnColor: 'bg-[#00003d]', url: 'https://caycesaula.com' },
  { id: '5', name: 'Odontología', specialty: 'ODONTO SERUMS', logo: 'https://lh3.googleusercontent.com/d/1qLH6nKjiQsZemm0zey6qBI7RcdIoqVky', btnColor: 'bg-[#9370DB]', url: 'https://caycesaula.com/aula/aulaodonto' },
  { id: '6', name: 'Tecnología Médica', specialty: 'CAYCES TM', logo: 'https://lh3.googleusercontent.com/d/1MZvCg5KqVey3w6AAr6G9T6hEeEe0K9RY', btnColor: 'bg-[#0e0ed2]', url: 'https://caycesgroup.com/aula/aulatec/my/' },
  { id: '7', name: 'Medicina Humana', specialty: 'CAYCES MED', logo: 'https://lh3.googleusercontent.com/d/1oC0-kvCxPgi7J77RfndXsLa8gSv3IrT7', btnColor: 'bg-linear-to-r from-red-600 to-orange-500', url: 'https://caycesgroup.com/aula/aulamedicina/' },
];

const TOP_STUDENTS_2025: Student[] = [
  { id: 's1', name: 'POPE GUIDO CATHERINE', score: 15.4 },
  { id: 's2', name: 'ATACHAO MEDRANO DEIVY', score: 15.2 },
  { id: 's3', name: 'PARICAHUA HALLASI ELIANA', score: 15.0 },
  { id: 's4', name: 'FERNANDEZ STOJKIC MILAGROS', score: 14.4 },
];

const TOP_STUDENTS_2026: Student[] = [
  { id: 's5', name: 'YAQUELIN MILUSKA ORAICA', score: 15.8 },
  { id: 's6', name: 'JUNIOR BENITO SARMIENTO', score: 15.4 },
  { id: 's7', name: 'ANGEL URIEL ALVARADO', score: 15.2 },
  { id: 's8', name: 'QANTU LISAIA OCHOA', score: 15.2 },
];

const NATIONAL_RANKING: Student[] = [
  { id: 'n1', name: 'POPE GUIDO CATHERINE STEPHANY', score: 15.4, rank: 1, location: 'Lima centro' },
  { id: 'n2', name: 'ATACHAO MEDRANO DEIVY GILDX', score: 15.2, rank: 2, location: 'Lima centro' },
  { id: 'n3', name: 'PARICAHUA HALLASI ELIANA', score: 15.0, rank: 3, location: 'Tacna' },
  { id: 'n4', name: 'FERNANDEZ STOJKIC MILAGROS PATRICIA', score: 14.4, rank: 4, location: 'Arequipa' },
  { id: 'n5', name: 'PINEDA MONSALVE SOFIA ROSMERY', score: 14.4, rank: 5, location: 'Ancash' },
  { id: 'n6', name: 'LUJAN GONZALES LILIAN YAQUELI', score: 14.4, rank: 6, location: 'La Libertad' },
  { id: 'n7', name: 'CONDORI GAMARRA BEATRIZ', score: 14.2, rank: 7, location: 'Cusco' },
  { id: 'n8', name: 'MANCILLA SANTA CRUZ ROSY YESELA', score: 14.2, rank: 8, location: 'Apurimac' },
  { id: 'n9', name: 'PARI CCARITAYÑA ADRIANA BEATRIZ', score: 14.0, rank: 9, location: 'Cusco' },
  { id: 'n10', name: 'HUAROC CANCHARI YESICA YENI', score: 14.0, rank: 10, location: 'Lima Este' },
  { id: 'n11', name: 'CALLAPIÑA ALVAREZ MILAGROS', score: 13.8, rank: 11, location: 'Cusco' },
  { id: 'n12', name: 'GARCIA CAMACHO JENIFER MERCEDES', score: 13.8, rank: 12, location: 'Lima centro' },
  { id: 'n13', name: 'ARENAS RAMOS WILDER', score: 13.8, rank: 13, location: 'Junin' },
  { id: 'n14', name: 'LARA CABALLERO LUZ ANGELICA', score: 13.8, rank: 14, location: 'La Libertad' },
  { id: 'n15', name: 'CASTILLO JIMENEZ MARÍA BERTHA', score: 13.6, rank: 15, location: 'Lima Este' },
  { id: 'n16', name: 'LLAYQUE LLANOS LISBET', score: 13.6, rank: 16, location: 'Cusco' },
  { id: 'n17', name: 'ALCCA CUYO EUNICE', score: 13.6, rank: 17, location: 'Cusco' },
  { id: 'n18', name: 'DONAIRES CRUZ ROLY', score: 13.6, rank: 18, location: 'Lima Este' },
  { id: 'n19', name: 'ROMANI POMA SINDIA CELINA', score: 13.6, rank: 19, location: 'Lima centro' },
  { id: 'n20', name: 'MUÑOZ SUAREZ LILIANA SOFIA', score: 13.6, rank: 20, location: 'Lima centro' },
  { id: 'n21', name: 'CONTRERAS FLORES JUAN CARLOS', score: 13.6, rank: 21, location: 'Junin' },
  { id: 'n22', name: 'PARIONA HILARIO ESTEFANIA ISABEL', score: 13.6, rank: 22, location: 'Junin' },
  { id: 'n23', name: 'ESPINOLA SANDOVAL MARGARITA IRENE', score: 13.6, rank: 23, location: 'La Libertad' },
  { id: 'n24', name: 'HANCCO FERROFINO INGRID ALEXANDRA', score: 13.4, rank: 24, location: 'Cusco' },
  { id: 'n25', name: 'FERRER PAJUELO DOLORES LOURDES', score: 13.4, rank: 25, location: 'Lima Sur' },
  { id: 'n26', name: 'LOPEZ YARLEQUE NATALY KASANDRA JOIS', score: 13.4, rank: 26, location: 'Lima Región' },
  { id: 'n27', name: 'VIVAS RICRA JOSE LUIS', score: 13.4, rank: 27, location: 'Junin' },
  { id: 'n28', name: 'PESANTES MORENO LISBETH KAREN', score: 13.2, rank: 28, location: 'La Libertad' },
  { id: 'n29', name: 'DE LA CALLE SANCHEZ LIZBETH LEONELA', score: 13.0, rank: 29, location: 'Lima Este' },
  { id: 'n30', name: 'FARFAN BARRIENTOS KAROL EDUARDO', score: 13.0, rank: 30, location: 'Cusco' },
  { id: 'n31', name: 'TOLEDO MONTERROSO FRECIA GIADIRA', score: 13.0, rank: 31, location: 'Lima Este' },
  { id: 'n32', name: 'VARGAS MAYHUIRE JACOB PATROCINIO', score: 13.0, rank: 32, location: 'Lima centro' },
  { id: 'n33', name: 'CALDERON MARIN CHABELLY DARLING', score: 13.0, rank: 33, location: 'Ancash' },
  { id: 'n34', name: 'RIOS FERNANDEZ ELIZABETH SARAI', score: 13.0, rank: 34, location: 'Junin' },
  { id: 'n35', name: 'RAFAEL MANOSALVA YASSELI JHOMARA', score: 13.0, rank: 35, location: 'La Libertad' },
  { id: 'n36', name: 'PACHERREZ INGA CONSUELO DEL ROCIO', score: 13.0, rank: 36, location: 'La Libertad' },
  { id: 'n37', name: 'PAUCCARA TACUSI ALEX', score: 12.8, rank: 37, location: 'Apurimac' },
  { id: 'n38', name: 'LOPEZ DAMIAN ARTURO SALOMON', score: 12.8, rank: 38, location: 'Ancash' },
  { id: 'n39', name: 'ANCALLE LANDEO ELIA BETH', score: 12.8, rank: 39, location: 'Junin' },
  { id: 'n40', name: 'RODRIGUEZ CHANCAFE ANGELA MARGARITA', score: 12.8, rank: 40, location: 'La Libertad' },
  { id: 'n41', name: 'QUINTANA LUYO RUBBY ROXANA', score: 12.6, rank: 41, location: 'Lima Sur' },
  { id: 'n42', name: 'MEJIA DURAN CRISTHOPER UBALDO', score: 12.6, rank: 42, location: 'Callao' },
  { id: 'n43', name: 'BAUTISTA CULQUI ANTHONNY TERRY', score: 12.6, rank: 43, location: 'Lima centro' },
  { id: 'n44', name: 'ROJAS ESPINOZA LIS CAROLA', score: 12.6, rank: 44, location: 'Ayacucho' },
  { id: 'n45', name: 'ASTO OSORIO JHOSELING JHOLANDA', score: 12.6, rank: 45, location: 'Junin' },
  { id: 'n46', name: 'PISFIL CACHAY HILDA ESTHER', score: 12.6, rank: 46, location: 'La Libertad' },
  { id: 'n47', name: 'LUYO QUISPE FIDEL JEANPIER', score: 12.4, rank: 47, location: 'Lima Sur' },
  { id: 'n48', name: 'CONDORI HUILLCA MAYDER LILIANA', score: 12.4, rank: 48, location: 'Cusco' },
  { id: 'n49', name: 'FLORES BARRIOS ABEL', score: 12.4, rank: 49, location: 'Ancash' },
  { id: 'n50', name: 'ZANABRIA VALDERRAMA MERCEDES LUISA', score: 12.2, rank: 50, location: 'Lima Sur' },
  { id: 'n51', name: 'PANDIA HUAYHUA KATTY BRIGITTE', score: 12.2, rank: 51, location: 'Arequipa' },
  { id: 'n52', name: 'HUALLPA CCANTO NILTON', score: 12.2, rank: 52, location: 'Junin' },
  { id: 'n53', name: 'HIDALGO RODRIGUEZ LANMAN LARRY', score: 12.2, rank: 53, location: 'La Libertad' },
  { id: 'n54', name: 'MUÑOZ BRICEÑO BRENDA STEFANI', score: 12.2, rank: 54, location: 'La Libertad' },
  { id: 'n55', name: 'JARA ROJAS LUISA MARLYNG', score: 12.2, rank: 55, location: 'La Libertad' },
  { id: 'n56', name: 'CONTRERAS CRUZ JERSON JULIO', score: 12.2, rank: 56, location: 'La Libertad' },
  { id: 'n57', name: 'INUMA HUARATAPAIRO GRISELDA ARELI', score: 12.0, rank: 57, location: 'Lima Este' },
  { id: 'n58', name: 'ACUACHE ENCALADA JOSELIN BRIGITTE', score: 12.0, rank: 58, location: 'Lima Este' },
  { id: 'n59', name: 'AMAO ESPINOZA ELIZABETH', score: 12.0, rank: 59, location: 'Lima Este' },
  { id: 'n60', name: 'RIOS PINEDO SEGUNDO ARMANDO', score: 12.0, rank: 60, location: 'Loreto' },
  { id: 'n61', name: 'ALDUI MONTALVO JHON GUSTAVO', score: 12.0, rank: 61, location: 'San Martin' },
  { id: 'n62', name: 'MESCUA VILLALVA YANELA BEATRIZ', score: 12.0, rank: 62, location: 'Lima centro' },
  { id: 'n63', name: 'GONZALES REYES KETTY MELENIA', score: 12.0, rank: 63, location: 'Ancash' },
  { id: 'n64', name: 'MILLONES AGUILAR CYNTHIA VIRIDIANA', score: 12.0, rank: 64, location: 'Ancash' },
  { id: 'n65', name: 'VILCARROMERO CONTRERAS VERONICA', score: 12.0, rank: 65, location: 'Amazonas' },
  { id: 'n66', name: 'SOLIS ACOSTA SAHEDITH SONIA', score: 12.0, rank: 66, location: 'Huanuco' },
  { id: 'n67', name: 'CHAVEZ PELAEZ DEYCI JESUS', score: 12.0, rank: 67, location: 'Cajamarca' },
  { id: 'n68', name: 'YARANGA YUCRA YULIANA RAQUEL', score: 12.0, rank: 68, location: 'Ayacucho' },
  { id: 'n69', name: 'MENDIZABAL ROJAS EDWIN ARTURO', score: 12.0, rank: 69, location: 'Ayacucho' },
  { id: 'n70', name: 'JANAMPA ROBLES FLOR DE MARIA', score: 12.0, rank: 70, location: 'Junin' },
  { id: 'n71', name: 'AGUIRRE VELASQUEZ RORY ANTHONY', score: 12.0, rank: 71, location: 'La Libertad' },
  { id: 'n72', name: 'BAÑOS HUARCAYA JANNET VIVIANA', score: 11.8, rank: 72, location: 'Lima Este' },
  { id: 'n73', name: 'IBANA HUALLA YESSENIA CINDY', score: 11.8, rank: 73, location: 'Lima Este' },
  { id: 'n74', name: 'AYQUIPA PAUCAR HILDA BRISEIDA', score: 11.8, rank: 74, location: 'Lima Sur' },
  { id: 'n75', name: 'ESPIRILLA CRUZ HILDA DIANA', score: 11.8, rank: 75, location: 'Cusco' },
  { id: 'n76', name: 'CHAVARRIA CHAVEZ JHON EDWARD', score: 11.8, rank: 76, location: 'Lima Este' },
  { id: 'n77', name: 'JIMENEZ URRUTIA LUCIA VERONICA', score: 11.8, rank: 77, location: 'Lima Sur' },
  { id: 'n78', name: 'GIRON ASTO JULIO LESSNER', score: 11.8, rank: 78, location: 'Arequipa' },
  { id: 'n79', name: 'CHAVEZ TOCAS FLOR ESPERANZA', score: 11.8, rank: 79, location: 'Cajamarca' },
  { id: 'n80', name: 'MUÑOZ DIAZ ERLIN JHOEL', score: 11.8, rank: 80, location: 'Cajamarca' },
  { id: 'n81', name: 'MALDONADO VIVANCO YURY HILARION', score: 11.6, rank: 81, location: 'Lima Este' },
  { id: 'n82', name: 'CUSINGA SOLANO EDER', score: 11.6, rank: 82, location: 'Lima Sur' },
  { id: 'n83', name: 'SANCHEZ CASTRO YVAN EDUARDO', score: 11.6, rank: 83, location: 'Lima Región' },
  { id: 'n84', name: 'MELENA VARGAS CARMINA', score: 11.6, rank: 84, location: 'San Martin' },
  { id: 'n85', name: 'CABRERA ESPINO JACOBO ELISEO', score: 11.6, rank: 85, location: 'Ayacucho' },
  { id: 'n86', name: 'GUIZADO REGALADO MILAGROS MERCEDES', score: 11.6, rank: 86, location: 'Junin' },
  { id: 'n87', name: 'SILVIA YESENIA ARIAS MUÑOZ', score: 11.4, rank: 87, location: 'Lima este' },
  { id: 'n88', name: 'AUCCAYLLE DELGADO ROXANA', score: 11.4, rank: 88, location: 'Cusco' },
  { id: 'n89', name: 'CARDOZO CARRASCO ALICIA', score: 11.4, rank: 89, location: 'Lima Sur' },
  { id: 'n90', name: 'SANDOVAL RODRIGUEZ ALISA DERIBEL', score: 11.4, rank: 90, location: 'Lima Sur' },
  { id: 'n91', name: 'MAYTA JALIRI JESSYCA', score: 11.4, rank: 91, location: 'Tacna' },
  { id: 'n92', name: 'SARMIENTO CASAS ESMERALDA BEATRIZ', score: 11.4, rank: 92, location: 'Lima Este' },
  { id: 'n93', name: 'VALDIVIA DE LA CRUZ MIRIAN', score: 11.4, rank: 93, location: 'Lima Sur' },
  { id: 'n94', name: 'CANAZA PONCE GEORGINA MARIA', score: 11.4, rank: 94, location: 'Arequipa' },
  { id: 'n95', name: 'ZELAYA VERGARAY JESSENIA AYME', score: 11.4, rank: 95, location: 'Ancash' },
  { id: 'n96', name: 'ÑONTOL VASQUEZ LIZETH MILAGROS', score: 11.4, rank: 96, location: 'Cajamarca' },
  { id: 'n97', name: 'LLASAC ROJAS MILAGROS PATRICIA', score: 11.4, rank: 97, location: 'Cajamarca' },
  { id: 'n98', name: 'CORDOVA GALLARDO ERIC ANTHONY', score: 11.4, rank: 98, location: 'Cajamarca' },
  { id: 'n99', name: 'HUARCAYA ROJAS JANETT ROCIO', score: 11.4, rank: 99, location: 'Junin' },
  { id: 'n100', name: 'ARANA CHOCCA MARIELA', score: 11.4, rank: 100, location: 'Junin' },
  { id: 'n101', name: 'QUIROZ CARRILLO TATIANA MILAGROS', score: 11.4, rank: 101, location: 'La Libertad' },
  { id: 'n102', name: 'HERNANDEZ MALCA NIDIA PAQUITA', score: 11.4, rank: 102, location: 'La Libertad' },
  { id: 'n103', name: 'MAMANI CAUNA FLOR DE MARIA', score: 11.2, rank: 103, location: 'Tacna' },
  { id: 'n104', name: 'MESCCO HUAMAN MIGUEL ALAN', score: 11.2, rank: 104, location: 'Cusco' },
  { id: 'n105', name: 'VALENCIA QUISPE MILA YUREMA', score: 11.2, rank: 105, location: 'Cusco' },
  { id: 'n106', name: 'LINARES MELENDEZ MARJORIE BRILLITT', score: 11.2, rank: 106, location: 'Lima Sur' },
  { id: 'n107', name: 'PALIZA ROSAS AMERICO EUGENIO', score: 11.2, rank: 107, location: 'Lima centro' },
  { id: 'n108', name: 'GABRIEL LEON MINERVA YESSICA', score: 11.2, rank: 108, location: 'Ancash' },
  { id: 'n109', name: 'CASTRO LIZANA KATHERINE TATIANA', score: 11.2, rank: 109, location: 'Junin' },
  { id: 'n110', name: 'MATOS ROJAS JELDY JASMITH', score: 11.2, rank: 110, location: 'Junin' },
  { id: 'n111', name: 'AGUILAR GALLARDO EDUIN', score: 11.2, rank: 111, location: 'La Libertad' },
  { id: 'n112', name: 'QUISPE LAURA RUTH CINTIA', score: 11.0, rank: 112, location: 'Lima Sur' },
  { id: 'n113', name: 'APAZA IPANAQUE MANUEL ANGEL', score: 11.0, rank: 113, location: 'Lima Sur' },
  { id: 'n114', name: 'CCALTA TORREBLANCA SAYDA', score: 11.0, rank: 114, location: 'Cusco' },
  { id: 'n115', name: 'HUAMAN CARRASCO ABRAHAM', score: 11.0, rank: 115, location: 'Cusco' },
  { id: 'n116', name: 'RIVERA BORJA ROSARIO', score: 11.0, rank: 116, location: 'Lima centro' },
  { id: 'n117', name: 'VALENCIA DURAND LEONEL ANGEL', score: 11.0, rank: 117, location: 'Arequipa' },
  { id: 'n118', name: 'ROJAS CCALLOQUISPE YESSICA', score: 11.0, rank: 118, location: 'Arequipa' },
  { id: 'n119', name: 'NAVEDA ARAUJO KEVIN ENRIQUE', score: 11.0, rank: 119, location: 'Ayacucho' },
  { id: 'n120', name: 'VILLAVICENCIO ARAUJO NILS YONATAN', score: 11.0, rank: 120, location: 'Ayacucho' },
  { id: 'n121', name: 'PEREZ FERNANDEZ SANDRA URSULA', score: 11.0, rank: 121, location: 'Ayacucho' },
  { id: 'n122', name: 'QUISPE MONTES EVELYN MARIA', score: 11.0, rank: 122, location: 'Junin' },
  { id: 'n123', name: 'GUERRA JULCA PAOLA JUDITH', score: 11.0, rank: 123, location: 'La Libertad' },
];

// --- Components ---

const ENCAPS_2026_I_RANKING: Student[] = [
  { id: 'e1', name: 'Yaqueline Oraica', score: 15.8, rank: 1, location: 'Farmacia y Bioquímica' },
  { id: 'e2', name: 'Junior Sarmiento', score: 15.4, rank: 2, location: 'Farmacia y Bioquímica' },
  { id: 'e3', name: 'Ángel Alvarado', score: 15.2, rank: 3, location: 'Psicología' },
  { id: 'e4', name: 'Qantu Ochoa', score: 15.2, rank: 4, location: 'Farmacia y Bioquímica' },
  { id: 'e5', name: 'Rodríguez Elizabeth', score: 15.2, rank: 5, location: 'Farmacia y Bioquímica' },
  { id: 'e6', name: 'Joselin Huamani', score: 14.8, rank: 6, location: 'Farmacia y Bioquímica' },
  { id: 'e7', name: 'Paola Guerra', score: 14.6, rank: 7, location: 'Farmacia y Bioquímica' },
  { id: 'e8', name: 'Yaseli Vega', score: 14.4, rank: 8, location: 'Psicología' },
  { id: 'e9', name: 'Jorge García', score: 14.4, rank: 9, location: 'Farmacia y Bioquímica' },
  { id: 'e10', name: 'María Sanchez', score: 14.4, rank: 10, location: 'Farmacia y Bioquímica' },
  { id: 'e11', name: 'Tatiana Merino', score: 14.2, rank: 11, location: 'Obstetricia' },
  { id: 'e12', name: 'Olivares Tomacita', score: 14.2, rank: 12, location: 'Farmacia y Bioquímica' },
  { id: 'e13', name: 'Verónica Mendoza', score: 14.0, rank: 13, location: 'Psicología' },
  { id: 'e14', name: 'Helva Espinal', score: 14.0, rank: 14, location: 'Farmacia y Bioquímica' },
  { id: 'e15', name: 'Hair Zavaleta', score: 14.0, rank: 15, location: 'Farmacia y Bioquímica' },
  { id: 'e16', name: 'Nick Pinares', score: 13.8, rank: 16, location: 'Psicología' },
  { id: 'e17', name: 'Kerlly Sánchez', score: 13.8, rank: 17, location: 'Farmacia y Bioquímica' },
  { id: 'e18', name: 'Cristina Céspedes', score: 13.8, rank: 18, location: 'Farmacia y Bioquímica' },
  { id: 'e19', name: 'Pavlet Paz', score: 13.8, rank: 19, location: 'Odontología' },
  { id: 'e20', name: 'Sharmely Quinto', score: 13.8, rank: 20, location: 'Farmacia y Bioquímica' },
  { id: 'e21', name: 'Valencia Ramirez', score: 13.6, rank: 21, location: 'Farmacia y Bioquímica' },
  { id: 'e22', name: 'Anyela Flores', score: 13.6, rank: 22, location: 'Obstetricia' },
  { id: 'e23', name: 'Espillco Liz', score: 13.6, rank: 23, location: 'Farmacia y Bioquímica' },
  { id: 'e24', name: 'Noemí Arroyo', score: 13.6, rank: 24, location: 'Farmacia y Bioquímica' },
  { id: 'e25', name: 'Henry Araujo', score: 13.6, rank: 25, location: 'Farmacia y Bioquímica' },
  { id: 'e26', name: 'Mishell Cirineo', score: 13.6, rank: 26, location: 'Farmacia y Bioquímica' },
  { id: 'e27', name: 'Rory Aguirre', score: 13.6, rank: 27, location: 'Farmacia y Bioquímica' },
  { id: 'e28', name: 'Karol Salazar', score: 13.4, rank: 28, location: 'Farmacia y Bioquímica' },
  { id: 'e29', name: 'Kelly Loyola', score: 13.4, rank: 29, location: 'Farmacia y Bioquímica' },
  { id: 'e30', name: 'Silvia Tintaya', score: 13.4, rank: 30, location: 'Farmacia y Bioquímica' },
  { id: 'e31', name: 'Karem Farfan', score: 13.4, rank: 31, location: 'Farmacia y Bioquímica' },
  { id: 'e32', name: 'Rocio Palomino', score: 13.4, rank: 32, location: 'Farmacia y Bioquímica' },
  { id: 'e33', name: 'Espinoza Rosicela', score: 13.2, rank: 33, location: 'Obstetricia' },
  { id: 'e34', name: 'Sayumi Medrano', score: 13.2, rank: 34, location: 'Obstetricia' },
  { id: 'e35', name: 'Yesenia Vergara', score: 13.2, rank: 35, location: 'Odontología' },
  { id: 'e36', name: 'Gabriela Ramirez', score: 13.2, rank: 36, location: 'Psicología' },
  { id: 'e37', name: 'Jampiere Lulicha', score: 13.2, rank: 37, location: 'Farmacia y Bioquímica' },
  { id: 'e38', name: 'Yenifer Rojas', score: 13.2, rank: 38, location: 'Psicología' },
  { id: 'e39', name: 'Maritza Espinoza', score: 13.2, rank: 39, location: 'Farmacia y Bioquímica' },
  { id: 'e40', name: 'Flavia Barrantes', score: 13.0, rank: 40, location: 'Medicina' },
  { id: 'e41', name: 'Gesner Carrasco', score: 13.0, rank: 41, location: 'Farmacia y Bioquímica' },
  { id: 'e42', name: 'Derlys Arqque', score: 13.0, rank: 42, location: 'Farmacia y Bioquímica' },
  { id: 'e43', name: 'Luis Alvarez', score: 13.0, rank: 43, location: 'Psicología' },
  { id: 'e44', name: 'Paula Maza', score: 12.8, rank: 44, location: 'Psicología' },
  { id: 'e45', name: 'Aleida Sulca', score: 12.8, rank: 45, location: 'TM - Terapia' },
  { id: 'e46', name: 'Rosa Malpartida', score: 12.8, rank: 46, location: 'Farmacia y Bioquímica' },
  { id: 'e47', name: 'Maria Garcia', score: 12.8, rank: 47, location: 'Farmacia y Bioquímica' },
  { id: 'e48', name: 'Magdaleny Rivas', score: 12.8, rank: 48, location: 'Odontología' },
  { id: 'e49', name: 'Luz Quito', score: 12.8, rank: 49, location: 'Farmacia y Bioquímica' },
  { id: 'e50', name: 'Christian Flores', score: 12.8, rank: 50, location: 'Farmacia y Bioquímica' },
  { id: 'e51', name: 'Mirian Rafaele', score: 12.8, rank: 51, location: 'Farmacia y Bioquímica' },
  { id: 'e52', name: 'Vilcayauri Remon', score: 12.6, rank: 52, location: 'Farmacia y Bioquímica' },
  { id: 'e53', name: 'Melisa Sifuentes', score: 12.6, rank: 53, location: 'Farmacia y Bioquímica' },
  { id: 'e54', name: 'Sammy Onofre', score: 12.4, rank: 54, location: 'Odontología' },
  { id: 'e55', name: 'David Peñalva', score: 12.4, rank: 55, location: 'Farmacia y Bioquímica' },
  { id: 'e56', name: 'Sonali Gamero', score: 12.2, rank: 56, location: 'Odontología' },
  { id: 'e57', name: 'Durand Pinedo', score: 12.2, rank: 57, location: 'Obstetricia' },
  { id: 'e58', name: 'Vanesa Vargas', score: 12.2, rank: 58, location: 'Obstetricia' },
  { id: 'e59', name: 'Veronica Castro', score: 12.2, rank: 59, location: 'Psicología' },
  { id: 'e60', name: 'Karoll Cantera', score: 12.2, rank: 60, location: 'Psicología' },
  { id: 'e61', name: 'Jacqueline Hume', score: 12.2, rank: 61, location: 'Farmacia y Bioquímica' },
  { id: 'e62', name: 'Jeny Lázaro', score: 12.2, rank: 62, location: 'Farmacia y Bioquímica' },
  { id: 'e63', name: 'Milagros Linares', score: 12.2, rank: 63, location: 'Farmacia y Bioquímica' },
  { id: 'e64', name: 'Sthefany Reynaldo', score: 12.2, rank: 64, location: 'Farmacia y Bioquímica' },
  { id: 'e65', name: 'Guadalupe Carpio', score: 12.2, rank: 65, location: 'Farmacia y Bioquímica' },
  { id: 'e66', name: 'Marita Caballero', score: 12.2, rank: 66, location: 'Psicología' },
  { id: 'e67', name: 'Karin Cordova', score: 12.0, rank: 67, location: 'Odontología' },
  { id: 'e68', name: 'Juan Arroyo', score: 12.0, rank: 68, location: 'Farmacia y Bioquímica' },
  { id: 'e69', name: 'Neisser Rodriguez', score: 12.0, rank: 69, location: 'Farmacia y Bioquímica' },
  { id: 'e70', name: 'Berioska Condori', score: 12.0, rank: 70, location: 'Farmacia y Bioquímica' },
  { id: 'e71', name: 'Crhis Marquina', score: 12.0, rank: 71, location: 'Farmacia y Bioquímica' },
  { id: 'e72', name: 'César Mamani', score: 12.0, rank: 72, location: 'Psicología' },
  { id: 'e73', name: 'Ernilda Panduro', score: 12.0, rank: 73, location: 'Farmacia y Bioquímica' },
  { id: 'e74', name: 'Wilder Espinoza', score: 12.0, rank: 74, location: 'Psicología' },
  { id: 'e75', name: 'Rafael Parhuay', score: 12.0, rank: 75, location: 'Farmacia y Bioquímica' },
  { id: 'e76', name: 'Miguel Yucra', score: 11.8, rank: 76, location: 'Odontología' },
  { id: 'e77', name: 'Yrma Yntiquilla', score: 11.8, rank: 77, location: 'Farmacia y Bioquímica' },
  { id: 'e78', name: 'Kelly Arias', score: 11.8, rank: 78, location: 'Farmacia y Bioquímica' },
  { id: 'e79', name: 'Almendra Alcantara', score: 11.8, rank: 79, location: 'Farmacia y Bioquímica' },
  { id: 'e80', name: 'Diana Castillo', score: 11.8, rank: 80, location: 'Odontología' },
  { id: 'e81', name: 'Lucia Avila', score: 11.8, rank: 81, location: 'Farmacia y Bioquímica' },
  { id: 'e82', name: 'Janet Casafranca', score: 11.8, rank: 82, location: 'Psicología' },
  { id: 'e83', name: 'Martha Carhuapoma', score: 11.6, rank: 83, location: 'Enfermería' },
  { id: 'e84', name: 'Zapata Jacobin', score: 11.6, rank: 84, location: 'TM - Terapia' },
  { id: 'e85', name: 'Yannina Oblitas', score: 11.6, rank: 85, location: 'Farmacia y Bioquímica' },
  { id: 'e86', name: 'Jonathan Rodríguez', score: 11.6, rank: 86, location: 'Farmacia y Bioquímica' },
  { id: 'e87', name: 'Anibal Cabrera', score: 11.6, rank: 87, location: 'Farmacia y Bioquímica' },
  { id: 'e88', name: 'Luz Gomez', score: 11.4, rank: 88, location: 'Enfermería' },
  { id: 'e89', name: 'Ana Curazzi', score: 11.4, rank: 89, location: 'Enfermería' },
  { id: 'e90', name: 'Lisbeht Ccahua', score: 11.4, rank: 90, location: 'Psicología' },
  { id: 'e91', name: 'Grimelda Serrano', score: 11.4, rank: 91, location: 'Obstetricia' },
  { id: 'e92', name: 'Yessica Rossel', score: 11.4, rank: 92, location: 'Obstetricia' },
  { id: 'e93', name: 'Lesly Añanca', score: 11.4, rank: 93, location: 'Odontología' },
  { id: 'e94', name: 'Juan Espino', score: 11.4, rank: 94, location: 'Farmacia y Bioquímica' },
  { id: 'e95', name: 'Junior Loayza', score: 11.4, rank: 95, location: 'Farmacia y Bioquímica' },
  { id: 'e96', name: 'Juan Yarleque', score: 11.4, rank: 96, location: 'Farmacia y Bioquímica' },
  { id: 'e97', name: 'Livia Bejar', score: 11.4, rank: 97, location: 'Farmacia y Bioquímica' },
  { id: 'e98', name: 'Maria Lavanto', score: 11.4, rank: 98, location: 'Farmacia y Bioquímica' },
  { id: 'e99', name: 'Faviola Alberca', score: 11.4, rank: 99, location: 'TM - Laboratorio' },
  { id: 'e100', name: 'Fernando Javier', score: 11.4, rank: 100, location: 'Farmacia y Bioquímica' },
  { id: 'e101', name: 'Neila Guevara', score: 11.4, rank: 101, location: 'Farmacia y Bioquímica' },
  { id: 'e102', name: 'Karina Vidarte', score: 11.2, rank: 102, location: 'Biología' },
  { id: 'e103', name: 'Luis Martínez', score: 11.2, rank: 103, location: 'Farmacia y Bioquímica' },
  { id: 'e104', name: 'Lidia Llactas', score: 11.2, rank: 104, location: 'Farmacia y Bioquímica' },
  { id: 'e105', name: 'Jacqueline Goyas', score: 11.2, rank: 105, location: 'Odontología' },
  { id: 'e106', name: 'Anaís Leon', score: 11.2, rank: 106, location: 'Psicología' },
  { id: 'e107', name: 'Christian Diaz', score: 11.2, rank: 107, location: 'Farmacia y Bioquímica' },
  { id: 'e108', name: 'Mayra Cuba', score: 11.2, rank: 108, location: 'Psicología' },
  { id: 'e109', name: 'Mirian Farfán', score: 11.2, rank: 109, location: 'Farmacia y Bioquímica' },
  { id: 'e110', name: 'Katerin Principe', score: 11.2, rank: 110, location: 'Farmacia y Bioquímica' },
  { id: 'e111', name: 'Jhanet Mudarra', score: 11.2, rank: 111, location: 'Farmacia y Bioquímica' },
  { id: 'e112', name: 'Celene Ballasco', score: 11.2, rank: 112, location: 'Psicología' },
  { id: 'e113', name: 'Zulema Surichaqui', score: 11.2, rank: 113, location: 'Farmacia y Bioquímica' },
  { id: 'e114', name: 'Mariam Rocha', score: 11.0, rank: 114, location: 'Farmacia y Bioquímica' },
  { id: 'e115', name: 'Esther Bendezu', score: 11.0, rank: 115, location: 'Farmacia y Bioquímica' },
  { id: 'e116', name: 'Arumy Mamani', score: 11.0, rank: 116, location: 'Obstetricia' },
  { id: 'e117', name: 'Yerson Isidro', score: 11.0, rank: 117, location: 'Farmacia y Bioquímica' },
  { id: 'e118', name: 'Branny Pari', score: 11.0, rank: 118, location: 'Enfermería' },
  { id: 'e119', name: 'Roxana Escalaya', score: 11.0, rank: 119, location: 'Farmacia y Bioquímica' },
  { id: 'e120', name: 'Marisol Yanqui', score: 11.0, rank: 120, location: 'Farmacia y Bioquímica' },
  { id: 'e121', name: 'Mariza Palomino', score: 11.0, rank: 121, location: 'Farmacia y Bioquímica' },
  { id: 'e122', name: 'Leslie Rojas', score: 11.0, rank: 122, location: 'Farmacia y Bioquímica' },
  { id: 'e123', name: 'Lizbel Conde', score: 11.0, rank: 123, location: 'Farmacia y Bioquímica' },
  { id: 'e124', name: 'Lucero Meza', score: 11.0, rank: 124, location: 'Farmacia y Bioquímica' },
  { id: 'e125', name: 'Nayelly Gutierrez', score: 11.0, rank: 125, location: 'Farmacia y Bioquímica' },
  { id: 'e126', name: 'Liszet Uriol', score: 11.0, rank: 126, location: 'Farmacia y Bioquímica' },
  { id: 'e127', name: 'Rosmery López', score: 11.0, rank: 127, location: 'Farmacia y Bioquímica' },
];

const ScheduleSection = ({ onInscribete }: { onInscribete: () => void }) => {
  const [selectedWeeks, setSelectedWeeks] = useState(12);

  const modalities = [
    { num: 10, label: 'Semanas', price: '270.00', color: 'from-brand-cyan to-brand-teal' },
    { num: 12, label: 'Semanas', price: '320.00', color: 'from-brand-cyan/80 to-brand-teal/80' },
    { num: 15, label: 'Semanas', price: '400.00', color: 'from-emerald-500 to-cyan-500' },
  ];

  const weekDays = [
    { day: 'Lunes', activity: 'Clase 1 en Vivo Teórico-Práctico', icon: Laptop, desc: '8:00 - 10:00 pm + Examen 1' },
    { day: 'Miércoles', activity: 'Recursos Interactivos', icon: Settings, desc: 'Desarrollo de materiales' },
    { day: 'Jueves', activity: 'Banqueo en Vivo', icon: Search, desc: 'Preguntas tipo ENCAPS' },
    { day: 'Viernes', activity: 'Clase 2 en Vivo Teórico-Práctico', icon: Laptop, desc: '8:00 - 10:00 pm + Examen 2' },
    { day: 'Sábado', activity: 'Simulacro Total', icon: Trophy, desc: 'Tipo SERUMS MINSA' },
  ];

  const getCicloTemas = () => {
    const base = [
      { weeks: '1-2', topic: 'SALUD PÚBLICA', special: false },
      { weeks: '3-4', topic: 'GESTIÓN DE SERVICIOS DE SALUD', special: false },
      { weeks: '5-6', topic: 'INVESTIGACIÓN', special: false },
      { weeks: '7-8', topic: 'CUIDADO INTEGRAL DE LA SALUD', special: false },
      { weeks: '9-10', topic: 'ÉTICA E INTERCULTURALIDAD', special: false },
    ];

    if (selectedWeeks === 10) return base;

    if (selectedWeeks === 12) {
      return [
        ...base,
        { weeks: '11', topic: 'SALUD PÚBLICA', special: true },
        { weeks: '12', topic: 'GESTIÓN DE SERVICIOS DE SALUD', special: true },
      ];
    }

    return [
      ...base,
      { weeks: '11', topic: 'SALUD PÚBLICA', special: true },
      { weeks: '12', topic: 'GESTIÓN DE SERVICIOS DE SALUD', special: true },
      { weeks: '13', topic: 'CUIDADO INTEGRAL DE LA SALUD', special: true },
      { weeks: '14', topic: 'INVESTIGACIÓN', special: true },
      { weeks: '15', topic: 'ÉTICA E INTERCULTURALIDAD', special: true },
    ];
  };

  const cicloTemas = getCicloTemas();

  return (
    <section id="cronograma-full" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="border border-brand-teal/30 bg-brand-teal/5 text-emerald-400 px-6 py-2 rounded-full text-sm font-bold mb-6 backdrop-blur-sm"
        >
          Plan de Estudios
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-heading font-black uppercase tracking-tighter mb-4 flex flex-wrap justify-center gap-x-4"
        >
          <span className="text-white">Cronograma</span> 
          <span className="text-brand-cyan">Académico</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mb-12"
        >
          Selecciona el bloque de semanas para ver el temario detallado
        </motion.p>

        {/* New Selector UI from Image */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mb-20">
          {modalities.map((m) => (
            <div key={m.num} className="relative group">
              <motion.div 
                initial={false}
                animate={selectedWeeks === m.num ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
                whileHover={{ scale: 1.2, y: -8 }}
                className={`absolute -top-4 left-1/2 -translate-x-1/2 z-20 bg-[#FF8C00] text-white px-3 py-1 rounded-full text-[10px] font-black whitespace-nowrap shadow-xl cursor-default transition-colors ${selectedWeeks === m.num ? 'bg-orange-500' : 'bg-[#FF8C00]/80'}`}
              >
                S/ {m.price}
              </motion.div>
              <motion.button
                onClick={() => setSelectedWeeks(m.num)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-8 md:px-12 py-5 rounded-2xl border-2 transition-all duration-300 font-heading font-bold text-lg cursor-pointer ${
                  selectedWeeks === m.num 
                    ? 'border-brand-cyan bg-linear-to-r from-brand-cyan to-brand-teal text-white cronograma-active-shadow' 
                    : 'border-white/10 bg-brand-dark/40 text-gray-500 hover:border-white/20'
                }`}
              >
                {m.num} Semanas
              </motion.button>
            </div>
          ))}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onInscribete}
            className="px-10 py-5 rounded-full bg-brand-teal hover:bg-brand-cyan text-white font-heading font-bold text-lg flex items-center gap-3 shadow-2xl border-none cursor-pointer"
          >
            <GraduationCap size={24} />
            Inscríbete
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Tu Semana de Estudio */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 p-8 bg-brand-dark/20 border border-white/5 rounded-3xl backdrop-blur-md"
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.div 
              initial={{ rotate: -20, scale: 0.5 }}
              whileInView={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-3 bg-brand-teal/20 rounded-2xl text-brand-teal"
            >
              <Clock size={28} />
            </motion.div>
            <h3 className="text-2xl font-heading font-bold uppercase tracking-tight">Tu Semana de Estudio</h3>
          </div>
          <div className="space-y-4">
            {weekDays.map((w, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: i * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 12
                }}
                whileHover={{ x: 10, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group hover:border-brand-teal transition-all cursor-default"
              >
                <div className="flex items-center gap-4">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-10 h-10 rounded-xl bg-brand-deep flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-brand-deep transition-all shadow-lg"
                  >
                    <w.icon size={20} />
                  </motion.div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest">{w.day}</p>
                    <p className="text-base font-bold uppercase text-white leading-tight">{w.activity}</p>
                  </div>
                </div>
                <p className="text-xs text-brand-teal font-bold uppercase text-right max-w-[120px] leading-tight group-hover:scale-105 transition-transform">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Ciclo Dinámico */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-6 p-8 bg-brand-dark/20 border border-white/5 rounded-3xl backdrop-blur-md"
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.div 
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="p-3 bg-brand-cyan/20 rounded-2xl text-brand-cyan"
            >
              <Target size={28} />
            </motion.div>
            <h3 className="text-2xl font-heading font-bold uppercase tracking-tight">Ciclo de {selectedWeeks} Semanas</h3>
          </div>
          <div className="relative pl-8 space-y-4 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-linear-to-b before:from-brand-cyan before:to-transparent max-h-[600px] overflow-y-auto custom-scrollbar pr-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {cicloTemas.map((t, i) => (
                <motion.div 
                  key={t.weeks + t.topic}
                  layout
                  initial={{ opacity: 0, scale: 0.8, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -50 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 120,
                    damping: 14,
                    delay: i * 0.05
                  }}
                  className="relative"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + (i * 0.05) }}
                    className={`absolute -left-[32px] top-4 w-6 h-6 rounded-full border-4 border-brand-dark flex items-center justify-center z-10 
                      ${t.special ? 'bg-brand-gold shadow-[0_0_15px_rgba(255,184,0,0.4)]' : 'bg-brand-cyan shadow-[0_0_15px_rgba(0,185,211,0.4)]'}`}>
                  </motion.div>
                  <motion.div 
                    whileHover={{ x: 10, scale: 1.02 }}
                    className={`p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden ${t.special ? 'bg-linear-to-r from-brand-gold/20 to-brand-gold/10 border-brand-gold/30' : 'bg-white/5 border-white/5 hover:border-white/10 shadow-lg hover:shadow-cyan-500/5'}`}
                  >
                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${t.special ? 'text-brand-gold' : 'text-gray-500'}`}>SEMANA {t.weeks}</p>
                    <p className={`font-heading font-extrabold text-2xl ${t.special ? 'text-white' : 'text-white'}`}>{t.topic}</p>
                    {t.special && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 bg-brand-gold text-brand-deep px-3 py-1 rounded-lg text-[10px] font-black inline-block uppercase"
                      >
                        Contenido Avanzado
                      </motion.div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FacultySection = () => {
  const faculty = [
    {
      name: 'Dra. Mg. Q.F. Liz Zevallos Escobar',
      title: 'Doctorado en Salud Pública',
      bullets: [
        'Doctorado en Farmacia y Bioquímica',
        'Maestría en Farmacología experimental',
        'Diplomado en Investigación (U. de Chile)',
        'Investigadora RENACYT',
        'Experiencia en gestión universitaria'
      ],
      img: 'https://lh3.googleusercontent.com/d/1VO9Ks9ht2KcxmFxxL97BzjEY_n3Nfv_o'
    },
    {
      name: 'Dra. Mg. Obst. Carmen Aguirre Espinoza',
      title: 'Doctorado en Salud Pública',
      bullets: [
        'Maestría en Obstetricia (Docencia)',
        'Egresada de la UNMSM',
        'Diplomado en Atención Integral y SSR',
        'Diplomado en Psicoprofilaxis Obstétrica',
        'Maternidad de María de Chimbote'
      ],
      img: 'https://lh3.googleusercontent.com/d/1DhphinJuvQASZGz84werQZ4xGNs8idf4'
    },
    {
      name: 'Mg. Esp. Q.F. Alejandro Mesías Sánchez',
      title: 'Maestría en Salud Pública',
      bullets: [
        'Esp. en Gestión de Recursos Estratégicos',
        'Egresado de la UNMSM',
        'Líder en procesos de compra centralizada',
        'Experto en indicadores de stock (IF-2)',
        'Trayectoria en MINSA y DIGEMID'
      ],
      img: 'https://lh3.googleusercontent.com/d/1n6ZeIKVVs-EhKdhK9nuB1tZkPJ0lH2WL'
    },
    {
      name: 'Mg. Esp. C.D GÍLMER ASENCIO ORTIZ',
      title: 'Esp. en Salud Publica Estomatológica',
      bullets: [
        'Maestría en Gerencia de Servicio de Salud',
        'Auditor Odontológico',
        'Hospital Santa Gema de Yurimaguas',
        'Experto en Oficina de Calidad',
        'Amplia experiencia en sector público'
      ],
      img: 'https://lh3.googleusercontent.com/d/16bZmTJ7NJm7RFSa8DyNkthWq93T8zQRC'
    },
    {
      name: 'Mg. Esp. Lic. Enf. Nuria Katia Vega Farro',
      title: 'Especialista en UCI - Neonatología',
      bullets: [
        'Esp. en Emergencias y Desastres',
        'Maestría en Gestión Publica',
        'Maestría en Docencia Universitaria',
        'Resp. Estrategia No Transmisibles',
        'Hospital II - 1 Rioja'
      ],
      img: 'https://lh3.googleusercontent.com/d/1xIV9zEZDatewdDJO3dmbUkqft1A44GaE'
    },
    {
      name: 'Mg. Q.F. Anthony Rodriguez Sanchez',
      title: 'CEO - Corporación CAYCES',
      bullets: [
        'Maestría en Investigación y Docencia',
        'Diplomado en Interculturalidad (LatAm)',
        'Gerente General de Boticas privadas',
        'Experto en Gestión de Servicios Educativos',
        'Asesor en normativas MINSA/DIGEMID'
      ],
      img: 'https://lh3.googleusercontent.com/d/1ea0nYl1z2dwsz-GPUxSKYu6vgOjzuNGr'
    },
    {
      name: 'Mgtr. Esp. Psic. Azucena Vasquez Castañeda',
      title: 'Maestría en Gestión Pública',
      bullets: [
        'Esp. en Psicología Clínica y de la Salud',
        'Egresada de la UNMSM',
        'Área UPSS - Salud Mental - MINSA',
        'Formación en Terapia Dialectico Conductal',
        'Psicoterapia Gestáltica y de Pareja'
      ],
      img: 'https://lh3.googleusercontent.com/d/1RqbtUCTlW3Z-H9aDr30kKC7b0SCyBi_5'
    },
  ];

  return (
    <section id="docentes" className="py-24 px-6 max-w-7xl mx-auto relative z-10 bg-brand-dark/20 rounded-3xl mb-20 overflow-hidden">
      {/* Abstract Background Design */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl -ml-32 -mb-32" />

      <div className="relative text-center mb-16">
        <div className="flex flex-col items-center gap-4 mb-6">
           <img 
            src="https://lh3.googleusercontent.com/d/1qRMIQAQlReKAI4bzH79zT9QUlZkuGIyC" 
            alt="CAYCES Hex Logo" 
            className="h-12 w-12 object-contain filter grayscale invert brightness-200"
          />
        </div>
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-8xl font-heading font-black uppercase tracking-tight text-white mb-2"
        >
          Plana Docente <span className="text-brand-teal">Especializada</span>
        </motion.h2>
        <p className="text-gray-400 font-medium max-w-2xl mx-auto">Nuestro equipo está conformado por profesionales líderes en sus áreas, con amplia experiencia docente y clínica.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {faculty.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-brand-deep/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl relative group"
          >
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-brand-teal/20 rounded-full blur-xl scale-0 group-hover:scale-150 transition-transform duration-700" />
              <div className="w-32 h-32 rounded-full p-1 bg-linear-to-t from-brand-teal to-brand-cyan relative overflow-hidden shadow-xl">
                <div className="w-full h-full rounded-full bg-brand-deep overflow-hidden border-4 border-brand-deep">
                  <img 
                    src={f.img} 
                    alt={f.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                  />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-black uppercase text-white leading-tight mb-1">{f.name}</h3>
            <p className="text-brand-cyan text-[10px] font-black uppercase tracking-widest mb-6 opacity-80">{f.title}</p>

            <div className="w-full space-y-3 text-left">
              {f.bullets.map((b, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  {idx === 0 ? <GraduationCap size={14} className="text-brand-teal mt-0.5 shrink-0" /> : 
                   idx === 1 ? <BookOpen size={14} className="text-brand-teal mt-0.5 shrink-0" /> :
                   idx === 2 ? <Star size={14} className="text-brand-teal mt-0.5 shrink-0" /> :
                   <Briefcase size={14} className="text-brand-teal mt-0.5 shrink-0" />}
                  <span className="text-xs text-gray-300 font-medium leading-normal">{b}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 w-full">
              <div className="flex items-center justify-center gap-2 opacity-30 group-hover:opacity-100 transition-opacity">
                <CheckCircle size={12} className="text-brand-teal" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Verified Instructor</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Sparkles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0,
            x: Math.random() * 1500, // Approximate window width
            y: Math.random() * 1000  // Approximate window height
          }}
          animate={{ 
            opacity: [0, 0.2, 0],
            y: [null, "-=100"],
            x: [null, "+=20"]
          }}
          transition={{ 
            duration: Math.random() * 8 + 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 10
          }}
          className="absolute rounded-full"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            backgroundColor: i % 2 === 0 ? '#00B9D3' : '#00BBA7',
            boxShadow: `0 0 8px ${i % 2 === 0 ? '#00B9D3' : '#00BBA7'}`
          }}
        />
      ))}
    </div>
  );
};

const ScrollBackgroundImage = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.1, 0.4, 0.7, 0.9], [0, 0.15, 0.15, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  
  return (
    <motion.div 
      style={{ opacity, y, scale }}
      className="fixed inset-0 z-0 pointer-events-none origin-top"
    >
      <img 
        src="https://lh3.googleusercontent.com/d/1DK2hxVI-Z2uGfL4SJmcolAS6ninZkE_7"
        className="w-full h-full object-cover object-[center_10%]"
        alt=""
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-deep/30 mix-blend-multiply" />
    </motion.div>
  );
};

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="bg-brand-deep/90 backdrop-blur-xl border-b border-white/5 py-5 px-6 md:px-14 flex items-center justify-between">
        <div className="flex items-center gap-5 cursor-pointer group" onClick={() => scrollTo('inicio')}>
          <div className="relative">
            <img 
              src="https://lh3.googleusercontent.com/d/1qRMIQAQlReKAI4bzH79zT9QUlZkuGIyC" 
              alt="CAYCES Logo" 
              className="h-12 md:h-16 w-auto object-contain relative z-10"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/initials/svg?seed=CAYCES';
              }}
            />
            <div className="absolute inset-0 bg-brand-cyan blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-3xl font-heading font-black tracking-tighter leading-none text-white uppercase">CAYCES</h1>
            <p className="text-xs text-brand-cyan font-bold tracking-widest uppercase mt-1">ENCAPS 2026-II</p>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-10 text-[14px] font-black text-gray-300 uppercase tracking-[0.2em]">
          <button onClick={() => scrollTo('inicio')} className="hover:text-brand-cyan hover:scale-110 transition-all cursor-pointer bg-transparent border-none">Inicio</button>
          <button onClick={() => scrollTo('carreras')} className="hover:text-brand-cyan hover:scale-110 transition-all cursor-pointer bg-transparent border-none">Carreras</button>
          <button onClick={() => scrollTo('cronograma-full')} className="hover:text-brand-cyan hover:scale-110 transition-all cursor-pointer bg-transparent border-none">Cronograma</button>
          <button onClick={() => scrollTo('docentes')} className="hover:text-brand-cyan hover:scale-110 transition-all cursor-pointer bg-transparent border-none">Docentes</button>
          <button onClick={() => scrollTo('ranking')} className="hover:text-brand-cyan hover:scale-110 transition-all cursor-pointer bg-transparent border-none">Ranking</button>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative" ref={dropdownRef}>
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(0,185,211,0.6)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-brand-cyan text-brand-deep px-6 md:px-10 py-3 md:py-4 rounded-full font-black text-[12px] md:text-[14px] flex items-center gap-3 shadow-2xl transition-all border-none cursor-pointer"
            >
              <UserRound size={20} className="hidden sm:block" />
              <span className="tracking-widest whitespace-nowrap uppercase">Aula Virtual</span>
              <motion.div
                animate={{ rotate: showDropdown ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={14} />
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-64 md:w-72 bg-brand-deep/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden z-[60]"
                >
                  <div className="p-4 border-b border-white/5">
                    <p className="text-[10px] font-black text-brand-cyan uppercase tracking-widest">Selecciona tu carrera</p>
                  </div>
                  <div className="p-2 max-h-[400px] overflow-y-auto custom-scrollbar">
                    {CAREERS.map((career) => (
                      <button
                        key={career.id}
                        onClick={() => {
                          window.open(career.url, '_blank');
                          setShowDropdown(false);
                        }}
                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group text-left border-none bg-transparent cursor-pointer"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                          <img src={career.logo} alt={career.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-bold text-xs truncate group-hover:text-brand-cyan transition-colors">{career.name}</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight truncate">{career.specialty}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-deep/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {[
                { label: 'Inicio', id: 'inicio' },
                { label: 'Carreras', id: 'carreras' },
                { label: 'Cronograma', id: 'cronograma-full' },
                { label: 'Docentes', id: 'docentes' },
                { label: 'Ranking', id: 'ranking' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-left py-2 text-lg font-black uppercase tracking-[0.2em] text-gray-400 hover:text-brand-cyan transition-colors border-none bg-transparent cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CareerCard = ({ career, onSelect, onOpenModal, isSelected }: { career: Career, onSelect: (name: string) => void, onOpenModal: (name: string) => void, isSelected: boolean, key?: string | number }) => (
  <motion.div 
    layout
    whileHover={{ 
      y: -12, 
      scale: 1.05,
      boxShadow: "0 0 25px rgba(0, 185, 211, 0.4)",
      borderColor: "rgba(0, 185, 211, 0.5)",
      transition: { duration: 0.3 }
    }}
    onClick={() => onSelect(career.name)}
    className={`glass-card p-6 flex flex-col items-center text-center relative group overflow-hidden cursor-pointer transition-all duration-300 ${isSelected ? 'career-selected-glow ring-2 ring-brand-cyan/20 scale-105 z-10 opacity-100' : 'opacity-80 hover:opacity-100'}`}
  >
    <div className={`w-24 h-24 rounded-3xl bg-white p-3 flex items-center justify-center mb-4 shadow-xl transition-all duration-500 ring-4 ring-white/10 ${isSelected ? 'scale-110 rotate-3 shadow-brand-cyan/20' : 'group-hover:rotate-3'}`}>
      <img 
        src={career.logo} 
        alt={career.name} 
        className="w-full h-full object-contain" 
      />
    </div>
    
    <h3 className="font-bold text-lg leading-tight mb-1">{career.name}</h3>
    <p className="text-brand-teal text-xs font-bold tracking-widest mb-6 opacity-80">{career.specialty}</p>

    <div className="mt-auto w-full flex flex-col gap-2">
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation();
          window.open(career.url, '_blank');
        }}
        className={`w-full py-3 px-4 rounded-xl ${career.btnColor} text-white font-black text-[12px] uppercase flex items-center justify-center gap-2 transition-all shadow-lg group/btn cursor-pointer border-none`}
      >
        <span className="drop-shadow-md">Aula Virtual</span>
        <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform drop-shadow-md" />
      </motion.button>
      
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenModal(career.name);
        }}
        className={`w-full py-3 px-4 rounded-xl text-white font-black text-[12px] uppercase flex items-center justify-center gap-2 transition-all border border-white/10 cursor-pointer ${isSelected ? 'bg-brand-cyan shadow-[0_0_15px_rgba(0,185,211,0.5)]' : 'bg-white/10 hover:bg-white/20'}`}
      >
        <span>Inscribirse</span>
        <GraduationCap size={14} />
      </motion.button>
    </div>
    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <div className="bg-brand-teal/20 p-1.5 rounded-full border border-brand-teal/30">
        <ShieldCheck className="text-brand-teal w-3 h-3" />
      </div>
    </div>
  </motion.div>
);

const StudentAvatar = ({ student, isSmall = false }: { student: Student, isSmall?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    whileHover={{ scale: 1.1 }}
    className="flex flex-col items-center gap-2 group"
  >
    <div className="relative">
      <div className={`relative ${isSmall ? 'w-20 h-20' : 'w-28 h-28'} rounded-full p-1 bg-gradient-to-t from-brand-gold to-yellow-200`}>
        <div className="w-full h-full rounded-full bg-brand-deep overflow-hidden border-2 border-brand-deep">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}&backgroundColor=05142b`} 
            alt={student.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
          />
        </div>
      </div>
      {/* Laurel SVG overlay (CSS approximate) */}
      <div className="absolute -bottom-2 inset-x-0 flex justify-center">
        <div className="bg-brand-deep/80 backdrop-blur px-2 py-0.5 rounded-full border border-brand-gold/30 text-[10px] font-bold text-brand-gold">
          BRUNO
        </div>
      </div>
    </div>
    <div className="text-center mt-2">
      <p className={`font-bold leading-tight uppercase ${isSmall ? 'text-[10px]' : 'text-xs'} max-w-[120px]`}>
        {student.name.split(' ').slice(0, 2).join(' ')}
      </p>
      <p className="text-[9px] text-gray-500 font-medium">ESTUDIANTE DESTACADO</p>
    </div>
  </motion.div>
);

const Modal = ({ isOpen, onClose, imageUrl, title }: { isOpen: boolean, onClose: () => void, imageUrl: string, title: string }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-deep/90 backdrop-blur-md"
        />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-brand-card p-2 rounded-3xl border border-white/10 max-w-4xl w-full aspect-video overflow-hidden shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/50 p-2 rounded-full text-white hover:bg-brand-teal hover:text-brand-deep transition-all"
          >
            <X size={20} />
          </button>
          <div className="w-full h-full rounded-2xl overflow-hidden bg-brand-dark">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute bottom-6 left-8 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
            <h4 className="text-xl font-black text-white drop-shadow-lg">{title}</h4>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const Podium = ({ students, colorClass = "brand-gold" }: { students: Student[], colorClass?: string }) => {
  const top3 = students.slice(0, 3);
  // Sort into 2, 1, 3 order for visual podium
  const podiumOrder = [top3[1], top3[0], top3[2]];

  return (
    <div className="flex items-end justify-center gap-2 sm:gap-4 mb-4">
      {podiumOrder.map((student, idx) => {
        const isFirst = student?.score === top3[0]?.score;
        const isSecond = student?.score === top3[1]?.score;
        
        return (
          <motion.div 
            key={student?.id || idx}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`flex flex-col items-center w-1/3 max-w-[120px]`}
          >
            {isFirst && <Trophy className="text-brand-gold mb-3 w-6 h-6 animate-bounce" />}
            <div className={`w-full rounded-t-xl flex flex-col items-center justify-center p-2 text-center transition-all shadow-lg overflow-hidden relative
              ${isFirst ? 'h-32 bg-brand-gold shadow-brand-gold/20' : isSecond ? 'h-24 bg-gray-500/80 backdrop-blur' : 'h-20 bg-orange-700/80 backdrop-blur'}`}
            >
              <div className="absolute top-2 right-2 opacity-20 font-black text-4xl">
                 {isFirst ? '1' : isSecond ? '2' : '3'}
              </div>
              <p className={`font-black uppercase text-[8px] sm:text-[10px] leading-tight relative z-10 ${isFirst ? 'text-brand-deep' : 'text-white'}`}>
                {student?.name.split(' ')[0]}
              </p>
              <p className={`font-black text-sm sm:text-lg ${isFirst ? 'text-brand-deep' : 'text-white'}`}>
                {student?.score.toFixed(1)}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};


const VideoScrubBackground = ({ src, style }: { src: string, style: any }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause(); // Ensure it doesn't play on its own
    
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (video.duration) {
        // Scrub video currentTime based on scroll position
        video.currentTime = latest * video.duration;
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <motion.div 
      style={style}
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-20"
    >
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="w-full max-w-[1000px] aspect-square object-contain mix-blend-screen brightness-125 contrast-125"
      >
        <source src={src} type="video/webm" />
      </video>
    </motion.div>
  );
};

const RegistrationModal = ({ isOpen, onClose, defaultCareer }: { isOpen: boolean, onClose: () => void, defaultCareer?: string }) => {
  const [formData, setFormData] = useState({
    name: '',
    dni: '',
    phone: '',
    career: '',
    weeks: 12
  });

  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  useEffect(() => {
    if (isOpen && defaultCareer) {
      setFormData(prev => ({ ...prev, career: defaultCareer }));
    }
  }, [isOpen, defaultCareer]);

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = formData.weeks === 10 ? '270' : formData.weeks === 12 ? '320' : '400';
    const message = `Hola Cayces, deseo inscribirme:\n\n*Modalidad:* ${formData.weeks} Semanas (S/ ${price}.00)\n*Nombres:* ${formData.name}\n*DNI:* ${formData.dni}\n*Celular:* ${formData.phone}\n*Carrera:* ${formData.career}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/51973020673?text=${encodedMessage}`, '_blank');
    onClose();
  };

  const plans = [
    { weeks: 10, price: '270.00' },
    { weeks: 12, price: '320.00' },
    { weeks: 15, price: '400.00' }
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-brand-deep/95 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-brand-deep border border-white/10 p-6 md:p-8 rounded-3xl max-w-lg w-full shadow-2xl overflow-y-auto max-h-[95vh] custom-scrollbar overflow-x-hidden"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors border-none bg-white/5 p-2 rounded-full cursor-pointer z-50"
              >
                <X size={20} />
              </button>

              <div className="mb-8">
                <h3 className="text-3xl font-heading font-black uppercase text-white mb-1 tracking-tight">INSCRIPCIÓN AL SERUMS 2026-II</h3>
                <p className="text-sm text-brand-cyan/70 font-bold uppercase tracking-widest leading-relaxed">
                  {formData.career || "Tecnología Médica"}
                </p>
              </div>

              {/* Selector de Plan */}
              <div className="mb-8">
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mb-4">Selecciona tu plan:</p>
                <div className="grid grid-cols-3 gap-3">
                  {plans.map((plan) => (
                    <button
                      key={plan.weeks}
                      onClick={() => setFormData({...formData, weeks: plan.weeks})}
                      className={`relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 cursor-pointer bg-brand-deep/50 ${
                        formData.weeks === plan.weeks 
                          ? 'border-brand-cyan shadow-[0_0_20px_rgba(0,185,211,0.2)] scale-[1.02]' 
                          : 'border-white/5 hover:border-white/10'
                      }`}
                    >
                      <span className="text-[10px] font-black uppercase text-gray-400">{plan.weeks} Semanas</span>
                      <span className={`text-xl font-heading font-black uppercase ${formData.weeks === plan.weeks ? 'text-brand-cyan' : 'text-white'}`}>
                        S/ {plan.price.split('.')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Datos de Pago */}
              <div className="space-y-4 mb-8">
                <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard size={18} className="text-brand-cyan" />
                    <p className="text-xs font-black text-white uppercase tracking-widest">Cuenta Empresa - CORPORACIÓN CAYCES E.I.R.L.</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="relative bg-white/5 p-4 rounded-xl border border-white/5 group">
                      <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Cuenta Corriente</p>
                      <p className="text-white font-mono text-sm font-bold tracking-wider">6203007166900</p>
                      <button 
                        onClick={() => copyToClipboard('6203007166900', 'cc')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand-cyan transition-colors border-none bg-transparent cursor-pointer"
                      >
                        {copiedField === 'cc' ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                    <div className="relative bg-white/5 p-4 rounded-xl border border-white/5 group">
                      <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">CCI</p>
                      <p className="text-white font-mono text-xs font-bold tracking-wider">00362000300716690023</p>
                      <button 
                        onClick={() => copyToClipboard('00362000300716690023', 'cci')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand-cyan transition-colors border-none bg-transparent cursor-pointer"
                      >
                        {copiedField === 'cci' ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Wallet size={18} className="text-brand-cyan" />
                      <p className="text-xs font-black text-white uppercase tracking-widest">Yape / Plin</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsQRModalOpen(true)}
                      className="flex items-center gap-2 bg-brand-cyan/20 text-brand-cyan px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border border-brand-cyan/30 cursor-pointer"
                    >
                      <QrCode size={14} />
                      Ver QR
                    </motion.button>
                  </div>
                  <div className="relative bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Anthony Bruno Rodriguez Sanchez</p>
                    <p className="text-brand-cyan font-mono text-base font-black tracking-widest">+51 933 156 733</p>
                    <button 
                      onClick={() => copyToClipboard('933156733', 'yape')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-brand-cyan transition-colors border-none bg-transparent cursor-pointer"
                    >
                      {copiedField === 'yape' ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-center mb-6">
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Completa tus datos para la inscripción:</p>
                </div>

                <input 
                  required
                  type="text" 
                  value={formData.dni}
                  onChange={(e) => setFormData({...formData, dni: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-base focus:outline-none focus:border-brand-cyan transition-colors"
                  placeholder="Tu DNI"
                />

                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-base focus:outline-none focus:border-brand-cyan transition-colors"
                  placeholder="Tu nombre completo"
                />

                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-base focus:outline-none focus:border-brand-cyan transition-colors"
                  placeholder="Tu número de celular"
                />

                <div>
                  <select 
                    required
                    value={formData.career}
                    onChange={(e) => setFormData({...formData, career: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-base focus:outline-none focus:border-brand-cyan transition-colors appearance-none"
                  >
                    <option value="" disabled className="bg-brand-deep">Seleccionar carrera</option>
                    {CAREERS.map(c => (
                      <option key={c.id} value={c.name} className="bg-brand-deep">{c.name}</option>
                    ))}
                  </select>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-5 rounded-2xl font-heading font-black text-sm uppercase tracking-widest shadow-xl mt-6 flex items-center justify-center gap-3 border-none cursor-pointer overflow-hidden relative group"
                >
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <MessageCircle size={24} className="relative z-10" />
                  <span className="relative z-10">Enviar comprobante por WhatsApp</span>
                </motion.button>
                
                <p className="text-[10px] text-center text-gray-500 font-bold uppercase tracking-widest mt-4">
                  Envía tu voucher de pago y te daremos acceso inmediato al aula virtual
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isQRModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQRModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0, rotate: 10 }}
              className="relative z-10 bg-white p-2 rounded-[2rem] border-4 border-brand-cyan neon-shadow-cyan shadow-2xl overflow-hidden group"
            >
              <div className="bg-brand-cyan/10 absolute inset-0 -z-10 group-hover:bg-brand-cyan/20 transition-colors" />
              <img 
                src="https://lh3.googleusercontent.com/d/1xF9ZYDHMJQArS4-uj6InDnisBKfgZ2ws" 
                alt="YAPE QR" 
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-[1.5rem]"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setIsQRModalOpen(false)}
                className="absolute -top-1 -right-1 bg-brand-cyan text-brand-deep font-black p-2 rounded-bl-2xl border-none cursor-pointer shadow-lg hover:scale-110 transition-transform"
              >
                <X size={20} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const TESTIMONIALS = [
  { name: "Yaquelin Miluska Oraica Atausinchi", text: "Muchas gracias por la enseñanza Cayces, excelente academia" },
  { name: "Yovana Ccochachi Torres", text: "Agradecer a la academia CAYCES por brindarme la enseñanza con profesionales capacitados para el SERUMS y con clases interactivas." },
  { name: "Herminio Menor Nuñez", text: "Muchas Gracias x Brindar el apoyo en la preparacion en esta linda Academia CAYCES , tiene buenos profecionales que es un gran aporte para nuestro cococimiento" },
  { name: "Maritza Palomino Cxabanillas", text: "Gracias CAYCES por ser una pieza fundamental en nuestro éxito." },
  { name: "Maria Bautista Laura", text: "Excelente preparación, con Docentes preparados y aula virtual muy organizado." },
  { name: "Rocio Palomino", text: "Muchas gracias a la Academia CAYCES por la enseñanza que brinda con profesionales capacitados en cada bloque , aportando sus conocimientos ." },
  { name: "Joan Victor", text: "Excelente plana docente, las clases son interactivas y su aula virtual está muy bien organizada." },
  { name: "Hair Junior Zavaleta Cruz", text: "Excelentes profesores y clases muy didácticas. CAYCES es de calidad." },
  { name: "Thania Castillo Gonzales", text: "Muy buenos docentes y con excelente preparación 👍" },
  { name: "Alisson E. Vivas", text: "Gracias Academ Ciencia QF - Cayces por ayudarme a preparar para este nuevo reto" },
  { name: "Milpry OHgut", text: "Me estoy preparando con CAYCES; las clases son interactivas y el aula virtual está muy bien organizada." },
  { name: "Mana Esencial", text: "Quiero agradecer a la Academia CAYCES para el serums cada clase y simulacro están ayudando a fortalecer mi conocimiento" }
];

const VideoSection = () => {
  const containerRef = useRef(null);
  
  // Detectamos el scroll solo para esta sección para que no se "vaya" al seguir bajando
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  // Solo animamos la ENTRADA. Una vez visible, se mantiene en opacity 1 y scale 1
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section ref={containerRef} className="py-32 px-6 relative overflow-visible min-h-screen flex flex-col justify-center">
      <motion.div 
        style={{ scale, opacity }}
        className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,185,211,0.2)] border-4 border-white/10 bg-brand-dark/40 backdrop-blur-sm relative"
      >
        {/* Parte Superior: Video & Título */}
        <div className="relative aspect-video max-h-[350px] md:max-h-[450px] overflow-hidden">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://lh3.googleusercontent.com/d/1g3qmHx056jBtNLbvLplag6x50YjVSKKn" type="video/webm" />
          </video>
          <div className="absolute inset-0 bg-linear-to-t from-brand-deep via-brand-deep/20 to-transparent flex items-end p-8 sm:p-12">
            <div className="max-w-2xl relative z-10">
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-5xl md:text-8xl font-heading font-black uppercase mb-4 tracking-tighter"
              >
                Experiencia <span className="text-brand-cyan drop-shadow-[0_0_15px_rgba(0,185,211,0.5)]">Cayces</span>
              </motion.h3>
              <p className="text-white font-bold uppercase tracking-[0.3em] text-[10px] md:text-base border-l-4 border-brand-cyan pl-6 bg-brand-deep/20 backdrop-blur-xs py-2">
                Potenciando tu formación con las mejores herramientas digitales
              </p>
            </div>
          </div>
        </div>

        {/* Parte Inferior: Testimonios Estáticos dentro del Recuadro */}
        <div className="p-6 md:p-10 bg-brand-deep/40 relative z-10 border-t border-white/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-0.5 w-12 bg-brand-cyan" />
            <p className="text-[10px] text-brand-cyan font-black uppercase tracking-[0.4em]">Lo que dicen nuestros alumnos</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TESTIMONIALS.slice(0, 9).map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white/5 border border-white/5 p-5 rounded-2xl flex flex-col justify-between group hover:bg-white/10 transition-colors"
              >
                <div>
                  <p className="text-gray-400 text-[10px] font-bold uppercase leading-relaxed italic mb-3">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                  <p className="text-white font-heading font-bold text-[11px] tracking-tight group-hover:text-brand-cyan transition-colors">{t.name}</p>
                  <div className="w-1 h-1 rounded-full bg-brand-cyan" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.3em]">
              Más de 500 alumnos confían en nosotros cada ciclo
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

// Remove TestimonialCarousel component as it is no longer used

export default function App() {
  const [modalData, setModalData] = useState<{isOpen: boolean, url: string, title: string}>({
    isOpen: false,
    url: '',
    title: ''
  });
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedCareerName, setSelectedCareerName] = useState<string>('Tecnología Médica');

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.1, 0.4, 0.7, 1], [0, 0.4, 0.5, 0.3, 0.1]);

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ["#020b18", "#000307", "#010e20", "#000307", "#010814"]
  );

  const openAprobadosModal = (type: '180' | '130') => {
    if (type === '180') {
      setModalData({
        isOpen: true,
        url: 'https://lh3.googleusercontent.com/d/1ZJEdsh3rEHGeX0g2hApDWeTEpcgLny1g',
        title: 'Ranking ENCAPS 2025 +180 aprobados'
      });
    } else {
      setModalData({
        isOpen: true,
        url: 'https://lh3.googleusercontent.com/d/1Eisj4_2synRnRpfSZd4KuZsFFFLqryCz',
        title: 'Ranking ENCAPS 2026-I - +130 Aprobados'
      });
    }
  };

  return (
    <motion.div 
      id="inicio" 
      style={{ backgroundColor }}
      className="min-h-screen selection:bg-brand-cyan selection:text-brand-deep relative overflow-x-hidden"
    >
      <Sparkles />
      <ScrollBackgroundImage />
      {/* Parallax Wolf Video Background (Scrub on Scroll) */}
      <VideoScrubBackground 
        src="https://lh3.googleusercontent.com/d/1g3qmHx056jBtNLbvLplag6x50YjVSKKn"
        style={{ 
          y: backgroundY, 
          scale: backgroundScale, 
          opacity: backgroundOpacity,
        }}
      />

      <Navbar />

      {/* Hero Section */}
      <section id="carreras" className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-teal/10 text-brand-teal px-4 py-1.5 rounded-full text-xs font-bold tracking-widest border border-brand-teal/20"
          >
            NUESTRAS ESPECIALIDADES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-heading font-black mt-6 mb-4 uppercase"
          >
            Elige tu <span className="text-brand-cyan">Carrera</span>
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Selecciona tu carrera profesional para ver el cronograma y temario específico diseñado por expertos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAREERS.map((career) => (
            <CareerCard 
              key={career.id} 
              career={career} 
              isSelected={selectedCareerName === career.name}
              onSelect={(name) => setSelectedCareerName(name)}
              onOpenModal={(name) => {
                setSelectedCareerName(name);
                setIsRegisterModalOpen(true);
              }}
            />
          ))}
        </div>
      </section>

      <ScheduleSection onInscribete={() => setIsRegisterModalOpen(true)} />

      <FacultySection />

      {/* Comparative Ranking Section */}
      <section id="ranking" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-cyan bg-brand-cyan/10 px-4 py-1.5 rounded-full text-xs font-bold ring-1 ring-brand-cyan/30 uppercase tracking-widest">RANKING COMPARATIVO</span>
          <h2 className="text-5xl md:text-8xl font-heading font-black mt-6 tracking-tight uppercase">Evolución de <span className="gradient-text text-white">Excelencia</span></h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-medium">Comparamos los resultados históricos donde los alumnos de CAYCES lideran los primeros puestos nacionales.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="glass-card p-10 flex flex-col items-center text-center floating">
              <Trophy size={48} className="text-brand-gold mb-4" />
              <h3 className="text-3xl font-heading font-black uppercase text-white mb-2 leading-none">ENCAPS 2025</h3>
              <p className="text-gray-400 mb-8 font-medium">Liderazgo indiscutible en todas las regiones.</p>
              
              <Podium students={NATIONAL_RANKING} />

            <div className="w-full bg-brand-dark/50 rounded-2xl overflow-hidden border border-white/5">
                <div className="bg-teal-600/80 py-3 px-6">
                  <h4 className="text-white font-heading font-black uppercase tracking-widest text-[10px]">Rank Completo ENCAPS 2025</h4>
                </div>
                <div className="p-2 h-[450px] overflow-y-auto custom-scrollbar">
                  {NATIONAL_RANKING.map((student) => (
                    <motion.div 
                      key={student.id}
                      whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      className="flex items-center justify-between p-3 border-b border-white/5 last:border-0 rounded-lg group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 flex items-center justify-center text-xs font-black text-teal-400">
                          #{student.rank}
                        </span>
                        <div className="text-left">
                          <p className="font-bold text-[10px] uppercase truncate max-w-[120px]">{student.name}</p>
                          <p className="text-[8px] text-gray-500 font-medium">{student.location}</p>
                        </div>
                      </div>
                      <span className="text-teal-400 font-black text-sm">{student.score.toFixed(1)}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
           </div>

           <div className="glass-card p-10 flex flex-col items-center text-center border-brand-cyan/30 floating" style={{ animationDelay: '1s' }}>
              <Award size={48} className="text-brand-cyan mb-4" />
              <h3 className="text-3xl font-heading font-black uppercase text-white mb-2 leading-none">ENCAPS 2026-I</h3>
              <p className="text-gray-400 mb-8 font-medium">Proyección de +130 nuevos profesionales.</p>

              <Podium students={ENCAPS_2026_I_RANKING} colorClass="brand-cyan" />

              <div className="w-full bg-brand-dark/50 rounded-2xl overflow-hidden border border-white/5">
                <div className="bg-brand-cyan py-3 px-6">
                  <h4 className="text-brand-deep font-heading font-black uppercase tracking-widest text-[10px]">Rank Completo ENCAPS 2026-I</h4>
                </div>
                <div className="p-2 h-[450px] overflow-y-auto custom-scrollbar">
                  {ENCAPS_2026_I_RANKING.map((student) => (
                    <motion.div 
                      key={student.id}
                      whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      className="flex items-center justify-between p-3 border-b border-white/5 last:border-0 rounded-lg group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 flex items-center justify-center text-xs font-black text-brand-cyan">
                          #{student.rank}
                        </span>
                        <div className="text-left">
                          <p className="font-bold text-[10px] uppercase truncate max-w-[120px]">{student.name}</p>
                          <p className="text-[8px] text-brand-cyan font-medium opacity-80">{student.location}</p>
                        </div>
                      </div>
                      <span className="text-brand-cyan font-black text-sm">{student.score.toFixed(1)}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
           </div>
        </div>
      </section>

      <section id="cronograma" className="bg-brand-dark/50 py-24 relative z-10 mt-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Clic indicator */}
          <div className="flex justify-center mb-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 px-6 py-2 bg-brand-cyan/5 border border-brand-cyan/20 rounded-full"
            >
              <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              <p className="text-brand-cyan font-black uppercase tracking-[0.2em] text-[10px]">Clic para ver a los aprobados</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openAprobadosModal('180')}
            className="bg-linear-to-r from-emerald-500 to-teal-400 p-8 rounded-3xl relative overflow-hidden cursor-pointer group"
          >
            <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform">
              <Users size={200} />
            </div>
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-3xl font-heading font-black text-brand-deep">ENCAPS 2025</h3>
               <div className="bg-brand-deep/10 p-2 rounded-full backdrop-blur-xs">
                 <ExternalLink className="text-brand-deep" size={20} />
               </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-7xl font-heading font-black text-brand-deep tracking-tighter">+180</span>
              <span className="text-2xl font-heading font-black text-brand-deep uppercase leading-none">Aprobados</span>
            </div>
            <p className="text-brand-deep/70 font-bold mt-4 flex items-center gap-2">
               <ShieldCheck size={18} />
               Ver galería de honor
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openAprobadosModal('130')}
            className="bg-linear-to-r from-brand-teal to-cyan-400 p-8 rounded-3xl relative overflow-hidden cursor-pointer group"
          >
            <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform">
              <Trophy size={200} />
            </div>
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-3xl font-heading font-black text-brand-deep">ENCAPS 2026-I</h3>
               <div className="bg-brand-deep/10 p-2 rounded-full backdrop-blur-xs">
                 <ExternalLink className="text-brand-deep" size={20} />
               </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-7xl font-heading font-black text-brand-deep tracking-tighter">+130</span>
              <span className="text-2xl font-heading font-black text-brand-deep uppercase leading-none">Aprobados</span>
            </div>
            <p className="text-brand-deep/70 font-bold mt-4 flex items-center gap-2">
               <Award size={18} />
               Ver ranking comparativo
            </p>
          </motion.div>
        </div>
      </div>
    </section>

      {/* Modal Integration */}
      <Modal 
        isOpen={modalData.isOpen} 
        onClose={() => setModalData({...modalData, isOpen: false})} 
        imageUrl={modalData.url} 
        title={modalData.title} 
      />

      <RegistrationModal 
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        defaultCareer={selectedCareerName}
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4 items-end">
        <motion.button 
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsRegisterModalOpen(true)}
          className="bg-brand-cyan text-brand-deep px-8 py-4 rounded-full font-heading font-black text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(0,185,211,0.4)] flex items-center gap-2 border-none cursor-pointer group"
        >
          <GraduationCap size={18} className="group-hover:rotate-12 transition-transform" />
          <span className="drop-shadow-sm">Inscribirse</span>
        </motion.button>

        <div className="flex items-center gap-2">
          {/* Pointing Wolf Image (Left of WhatsApp) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="relative pointer-events-none"
          >
            <motion.img 
              src="https://lh3.googleusercontent.com/d/1RvgPLR6KtMdeFgkPHU_NGugAZXy1wU9I" 
              alt="Wolf pointing"
              className="w-20 h-20 md:w-28 md:h-28 object-contain"
              referrerPolicy="no-referrer"
              animate={{ 
                x: [0, -8, 0],
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          </motion.div>

          <motion.button 
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open('https://wa.me/51973020673', '_blank')}
            className="bg-emerald-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:shadow-emerald-500/50 transition-all border-none cursor-pointer"
          >
            <MessageCircle size={28} />
          </motion.button>
        </div>
      </div>

      <VideoSection />

      <footer className="py-12 border-t border-white/5 text-center px-6 relative z-10 bg-brand-deep/90">
        <div className="flex flex-col items-center gap-2 mb-6">
           <div className="flex items-center gap-2">
             <ShieldCheck className="text-brand-cyan w-5 h-5" />
             <span className="font-heading font-black tracking-tight text-white uppercase italic text-lg">CAYCES ENCAPS 2026-II</span>
           </div>
           <p className="text-[9px] text-gray-500 font-bold tracking-widest">RUC: 20614208822 | CORPORACIÓN CAYCES E.I.R.L.</p>
        </div>
        <p className="text-[10px] text-gray-500">© 2026 CORPORACIÓN CAYCES. Todos los derechos reservados.</p>
        <div className="flex justify-center gap-6 mt-8">
          <motion.a 
            href="https://www.facebook.com/profile.php?id=61563822317760" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#1877F2' }}
            className="text-gray-500 transition-colors"
          >
            <Facebook size={24} />
          </motion.a>
          <motion.a 
            href="https://www.instagram.com/cayces.serums/" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#E4405F' }}
            className="text-gray-500 transition-colors"
          >
            <Instagram size={24} />
          </motion.a>
          <motion.a 
            href="https://www.tiktok.com/@cayces.serums" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#00F2EA' }}
            className="text-gray-500 transition-colors"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.36-.54.38-.89.98-1.03 1.63-.14.71-.03 1.46.3 2.09.35.64.96 1.13 1.66 1.34.82.25 1.72.16 2.47-.28.53-.31.9-.81 1.06-1.38.16-.62.18-1.28.16-1.92V.02z"/>
            </svg>
          </motion.a>
        </div>
      </footer>
    </motion.div>
  );
}

