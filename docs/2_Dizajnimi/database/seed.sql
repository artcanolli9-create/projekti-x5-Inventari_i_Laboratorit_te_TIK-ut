
USE GGLab;

INSERT INTO Perdoruesit (Emri, Mbiemri, Email, Fjalekalimi, Roli) VALUES
('Arben', 'Krasniqi', 'arben@gmail.com', 'demo123', 'Admin'),
('Blerina', 'Gashi', 'blerina@gmail.com', 'demo123', 'Mesimdhenes'),
('Driton', 'Berisha', 'driton@gmail.com', 'demo123', 'Drejtor'),
('Erion', 'Hoxha', 'erion@gmail.com', 'demo123', 'Mesimdhenes'),
('Lira', 'Rexhepi', 'lira@gmail.com', 'demo123', 'Mesimdhenes');

INSERT INTO Kategorite (Emri_Kategorise, Pershkrimi) VALUES
('Kompjuter', 'Kompjuteret e laboratorit'),
('Monitor', 'Monitorët e laboratorit'),
('Tastiere', 'Tastierat e kompjuterëve'),
('Mouse', 'Mausët e laboratorit'),
('Printer', 'Printerët e shkollës');

INSERT INTO Pajisjet (Emri, Numri_Serik, ID_Kategoria, Statusi, Data_Regjistrimit) VALUES
('Dell OptiPlex', 'PC001', 1, 'Ne perdorim', '2026-01-10'),
('HP Monitor', 'MON001', 2, 'Ne perdorim', '2026-01-11'),
('Logitech Keyboard', 'KEY001', 3, 'Ne perdorim', '2026-01-12'),
('Logitech Mouse', 'MOU001', 4, 'E demtuar', '2026-01-13'),
('HP Printer', 'PRI001', 5, 'Jashte perdorimit', '2026-01-14');

INSERT INTO Raportimet_Demtimit (ID_Pajisja, ID_Perdoruesi, Pershkrimi_Demtimit, Data_Raportimit, Statusi) VALUES
(4, 2, 'Mouse nuk funksionon', '2026-02-01', 'Ne pritje'),
(1, 4, 'Kompjuteri ka problem me ekranin', '2026-02-02', 'Ne proces'),
(2, 2, 'Monitori nuk ndizet', '2026-02-03', 'Ne pritje'),
(3, 5, 'Tastiera ka disa taste qe nuk punojne', '2026-02-04', 'Zgjidhur'),
(5, 4, 'Printeri nuk printon', '2026-02-05', 'Ne proces');

INSERT INTO Kerkesat (ID_Perdoruesi, Pershkrimi, Arsyeja, Statusi, Data_Kerkeses) VALUES
(2, 'Kerkese per kompjuter', 'Nevojitet per laborator', 'Ne pritje', '2026-02-10'),
(4, 'Kerkese per monitor', 'Monitor shtese', 'Aprovuar', '2026-02-11'),
(5, 'Kerkese per tastiere', 'Tastiera e vjeter eshte demtuar', 'Ne pritje', '2026-02-12'),
(2, 'Kerkese per mouse', 'Nevojitet per pune', 'Refuzuar', '2026-02-13'),
(4, 'Kerkese per printer', 'Per dokumentet e shkolles', 'Aprovuar', '2026-02-14');

INSERT INTO Kerkesa_Pajisje (ID_Kerkesa, ID_Pajisja, Sasia) VALUES
(1, 1, 2),
(2, 2, 1),
(3, 3, 5),
(4, 4, 2),
(5, 5, 1);
