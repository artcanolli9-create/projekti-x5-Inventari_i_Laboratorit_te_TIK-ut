# CRUD Matrix – GGLab

CRUD Matrix paraqet veprimet që secili rol mund t'i kryejë në tabelat e databazës së aplikacionit GGLab.

 1. Kuptimi i CRUD

- **C (Create):** Krijimi ose shtimi i të dhënave.
- **R (Read):** Leximi dhe shikimi i të dhënave.
- **U (Update):** Ndryshimi i të dhënave.
- **D (Delete):** Fshirja e të dhënave.

 2. CRUD Matrix

| Tabela | Admin | Mësimdhënësi | Drejtori |
|---|---|---|---|
| Perdoruesit | CRUD | – | R |
| Kategorite | CRUD | R | R |
| Pajisjet | CRUD | R | R |
| Raportimet_Demtimit | RU | CR | R |
| Kerkesat | RU | CR | R |
| Kerkesa_Pajisje | CRUD | CR | R |

 3. Shpjegimi i roleve

 Administratori (Admin)
- Menaxhon përdoruesit dhe kategoritë.
- Shton, ndryshon, shikon dhe fshin pajisjet.
- Shqyrton raportimet e dëmtimeve dhe ndryshon statusin e tyre.
- Shqyrton kërkesat dhe i aprovon ose refuzon ato.

  Mësimdhënësi
- Shikon pajisjet dhe kategoritë.
- Krijon dhe shikon raportimet e dëmtimeve.
- Krijon dhe shikon kërkesat për pajisje.

 Drejtori
- Shikon përdoruesit, kategoritë dhe pajisjet.
- Mbikëqyr raportimet e dëmtimeve dhe kërkesat.
- Nuk mund të ndryshojë ose të fshijë të dhënat.

 4. Përfundim

CRUD Matrix përcakton të drejtat e secilit rol dhe ndihmon në organizimin e sigurt të funksioneve të aplikacionit GGLab.