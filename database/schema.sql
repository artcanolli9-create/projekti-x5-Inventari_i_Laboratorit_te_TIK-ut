

USE GGLab;

CREATE TABLE Perdoruesit (
    ID_Perdoruesi INT AUTO_INCREMENT PRIMARY KEY,
    Emri VARCHAR(50) NOT NULL,
    Mbiemri VARCHAR(50) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Fjalekalimi VARCHAR(255) NOT NULL,
    Roli ENUM('Admin', 'Mesimdhenes', 'Drejtor') NOT NULL
);

CREATE TABLE Kategorite (
    ID_Kategoria INT AUTO_INCREMENT PRIMARY KEY,
    Emri_Kategorise VARCHAR(100) NOT NULL UNIQUE,
    Pershkrimi TEXT
);

CREATE TABLE Pajisjet (
    ID_Pajisja INT AUTO_INCREMENT PRIMARY KEY,
    Emri VARCHAR(100) NOT NULL,
    Numri_Serik VARCHAR(100) NOT NULL UNIQUE,
    ID_Kategoria INT NOT NULL,
    Statusi ENUM('Ne perdorim', 'Jashte perdorimit', 'E demtuar') NOT NULL,
    Data_Regjistrimit DATE NOT NULL,
    FOREIGN KEY (ID_Kategoria) REFERENCES Kategorite(ID_Kategoria)
);

CREATE TABLE Raportimet_Demtimit (
    ID_Raportimi INT AUTO_INCREMENT PRIMARY KEY,
    ID_Pajisja INT NOT NULL,
    ID_Perdoruesi INT NOT NULL,
    Pershkrimi_Demtimit TEXT NOT NULL,
    Data_Raportimit DATE NOT NULL,
    Statusi ENUM('Ne pritje', 'Ne proces', 'Zgjidhur') NOT NULL,
    FOREIGN KEY (ID_Pajisja) REFERENCES Pajisjet(ID_Pajisja),
    FOREIGN KEY (ID_Perdoruesi) REFERENCES Perdoruesit(ID_Perdoruesi)
);

CREATE TABLE Kerkesat (
    ID_Kerkesa INT AUTO_INCREMENT PRIMARY KEY,
    ID_Perdoruesi INT NOT NULL,
    Pershkrimi TEXT NOT NULL,
    Arsyeja TEXT NOT NULL,
    Statusi ENUM('Ne pritje', 'Aprovuar', 'Refuzuar') NOT NULL,
    Data_Kerkeses DATE NOT NULL,
    FOREIGN KEY (ID_Perdoruesi) REFERENCES Perdoruesit(ID_Perdoruesi)
);

CREATE TABLE Kerkesa_Pajisje (
    ID_Kerkesa INT NOT NULL,
    ID_Pajisja INT NOT NULL,
    Sasia INT NOT NULL CHECK (Sasia > 0),
    PRIMARY KEY (ID_Kerkesa, ID_Pajisja),
    FOREIGN KEY (ID_Kerkesa) REFERENCES Kerkesat(ID_Kerkesa),
    FOREIGN KEY (ID_Pajisja) REFERENCES Pajisjet(ID_Pajisja)
);
