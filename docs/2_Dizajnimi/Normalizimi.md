 Normalizimi i databazës – GGLab

 1. Forma e Parë Normale (1NF):
- Kam ndarë të dhënat në tabela të veçanta.
- Kam organizuar kolonat në mënyrë që secija të përmbajë vetëm një vlerë.
- Kam vendosur emrin dhe mbiemrin e përdoruesit në kolona të ndara.

 2. Forma e Dytë Normale (2NF):
- Kam vendosur çelës primar për secilën tabelë.
- Në tabelën `Kerkesa_Pajisje` kam përdorur çelës primar të përbërë nga `ID_Kerkesa` dhe `ID_Pajisja`.
- Kam vendosur sasinë në tabelën `Kerkesa_Pajisje`.

 3. Forma e Tretë Normale (3NF):
- Kam vendosur të dhënat e përdoruesve në tabelën `Perdoruesit`.
- Kam vendosur të dhënat e kategorive në tabelën `Kategorite`.
- Kam vendosur të dhënat e pajisjeve në tabelën `Pajisjet`.
- Kam ndarë raportimet dhe kërkesat në tabela të veçanta.
- Kam lidhur tabelat përmes çelësave të huaj (FK).

 Përfundim:
Kam organizuar databazën e GGLab në mënyrë që të shmang përsëritjen e panevojshme të të dhënave dhe të ruaj organizimin e saktë të tyre.