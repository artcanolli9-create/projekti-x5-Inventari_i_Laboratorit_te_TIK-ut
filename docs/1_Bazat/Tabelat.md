 Tabelat e databazës – GGLab

Databaza e GGLab do të përmbajë pesë tabela kryesore:

 1. Perdoruesit
Përmban të dhënat e përdoruesve të aplikacionit.
- ID e përdoruesit PK
- Emri
- Mbiemri
- Email
- Fjalëkalimi
- Roli (Admin, Mësimdhënës, Drejtor)

 2. Kategorite
Përmban kategoritë e pajisjeve të laboratorit.
- ID e kategorisë PK
- Emri i kategorisë
- Përshkrimi

 3. Pajisjet
Përmban të dhënat për pajisjet e laboratorit të TIK-ut.
- ID e pajisjes PK
- Emri i pajisjes
- Numri serik
- Kategoria
- Statusi
- Data e regjistrimit

 4. Raportimet_Demtimit
Përmban raportimet për pajisjet e dëmtuara.
- ID e raportimit PK
- ID e pajisjes FK
- ID e përdoruesit që raporton FK
- Përshkrimi i dëmtimit
- Data e raportimit
- Statusi i raportimit

 5. Kerkesat
Përmban kërkesat e mësimdhënësve për pajisje.
- ID e kërkesës PK
- ID e përdoruesit FK
- Përshkrimi i kërkesës
- Sasia
- Arsyeja
- Statusi (Në pritje, Miratuar, Refuzuar)
- Data e kërkesës

 Përfundim
Këto tabela do të mundësojnë organizimin e përdoruesve, kategorive, pajisjeve, raportimeve të dëmtimeve dhe kërkesave në GGLab.