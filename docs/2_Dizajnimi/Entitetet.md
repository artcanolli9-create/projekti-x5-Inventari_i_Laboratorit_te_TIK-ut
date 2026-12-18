 Entitetet e databazës GGLab:

 1. Tabela: Perdoruesit

Kjo tabelë ruan të dhënat e përdoruesve të aplikacionit, si administratorët, mësimdhënësit dhe drejtori.

| Atributi | Tipi i të dhënave | Kufizimet |

| ID_Perdoruesi | INT | PK, NOT NULL, AUTO_INCREMENT |
| Emri | VARCHAR(50) | NOT NULL |
| Mbiemri | VARCHAR(50) | NOT NULL |
| Email | VARCHAR(100) | NOT NULL, UNIQUE |
| Fjalekalimi | VARCHAR(255) | NOT NULL |
| Roli | VARCHAR(20) | NOT NULL, CHECK (Roli IN ('Admin', 'Mesimdhenes', 'Drejtor')) |

 2. Tabela: Kategorite

Kjo tabelë ruan kategoritë e pajisjeve të laboratorit të TIK-ut.

| Atributi | Tipi i të dhënave | Kufizimet |

| ID_Kategoria | INT | PK, NOT NULL, AUTO_INCREMENT |
| Emri_Kategorise | VARCHAR(50) | NOT NULL, UNIQUE |
| Pershkrimi | VARCHAR(255) | DEFAULT NULL |

 3. Tabela: Pajisjet

Kjo tabelë ruan të dhënat për të gjitha pajisjet që gjenden në laboratorin e TIK-ut.

| Atributi | Tipi i të dhënave | Kufizimet |

| ID_Pajisja | INT | PK, NOT NULL, AUTO_INCREMENT |
| Emri | VARCHAR(100) | NOT NULL |
| Numri_Serik | VARCHAR(100) | NOT NULL, UNIQUE |
| ID_Kategoria | INT | FK, NOT NULL |
| Statusi | VARCHAR(20) | NOT NULL, DEFAULT 'Ne perdorim', CHECK (Statusi IN ('Ne perdorim', 'Jashte perdorimit', 'E demtuar')) |
| Data_Regjistrimit | DATE | NOT NULL, DEFAULT CURRENT_DATE |

**Lidhja me tabelën Kategorite:**

`ID_Kategoria` është FK dhe lidhet me `Kategorite.ID_Kategoria`.

Kjo do të thotë se çdo pajisje i përket një kategorie, ndërsa një kategori mund të përmbajë shumë pajisje.

 4. Tabela: Raportimet_Demtimit

Kjo tabelë ruan informacionet për dëmtimet e raportuara në pajisjet e laboratorit.

| Atributi | Tipi i të dhënave | Kufizimet |

| ID_Raportimi | INT | PK, NOT NULL, AUTO_INCREMENT |
| ID_Pajisja | INT | FK, NOT NULL |
| ID_Perdoruesi | INT | FK, NOT NULL |
| Pershkrimi_Demtimit | VARCHAR(500) | NOT NULL |
| Data_Raportimit | DATE | NOT NULL, DEFAULT CURRENT_DATE |
| Statusi | VARCHAR(20) | NOT NULL, DEFAULT 'Ne pritje', CHECK (Statusi IN ('Ne pritje', 'Ne proces', 'Zgjidhur')) |

**Lidhjet me tabelat e tjera:**

- `ID_Pajisja` lidhet me `Pajisjet.ID_Pajisja`.
- `ID_Perdoruesi` lidhet me `Perdoruesit.ID_Perdoruesi`.

Kjo mundëson që çdo raportim të lidhet me pajisjen e dëmtuar dhe përdoruesin që e ka raportuar.

 5. Tabela: Kerkesat

Kjo tabelë ruan kërkesat e mësimdhënësve për pajisje të ndryshme.

| Atributi | Tipi i të dhënave | Kufizimet |
| ID_Kerkesa | INT | PK, NOT NULL, AUTO_INCREMENT |
| ID_Perdoruesi | INT | FK, NOT NULL |
| Pershkrimi | VARCHAR(500) | NOT NULL |
| Arsyeja | VARCHAR(500) | NOT NULL |
| Statusi | VARCHAR(20) | NOT NULL, DEFAULT 'Ne pritje', CHECK (Statusi IN ('Ne pritje', 'Aprovuar', 'Refuzuar')) |
| Data_Kerkeses | DATE | NOT NULL, DEFAULT CURRENT_DATE |

**Lidhja me tabelën Perdoruesit:**

`ID_Perdoruesi` lidhet me `Perdoruesit.ID_Perdoruesi`.

Kjo tregon se çdo kërkesë është dërguar nga një përdorues i regjistruar.

 6. Tabela: Kerkesa_Pajisje

Kjo tabelë lidh kërkesat me pajisjet që kërkohen. Një kërkesë mund të përmbajë disa pajisje dhe një pajisje mund të paraqitet në disa kërkesa të ndryshme.

| Atributi | Tipi i të dhënave | Kufizimet |

| ID_Kerkesa | INT | PK, FK, NOT NULL |
| ID_Pajisja | INT | PK, FK, NOT NULL |
| Sasia | INT | NOT NULL, CHECK (Sasia > 0) |

**Lidhjet me tabelat e tjera:**

- `ID_Kerkesa` lidhet me `Kerkesat.ID_Kerkesa`.
- `ID_Pajisja` lidhet me `Pajisjet.ID_Pajisja`.

**Çelësi primar (PK):**

Dy kolonat `ID_Kerkesa` dhe `ID_Pajisja` së bashku formojnë një çelës primar të përbërë (Composite Primary Key).


