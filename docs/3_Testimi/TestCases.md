# Test Cases – GGLab

## TC-01 – Shtimi i pajisjes

- **Parakushti:** Aplikacioni është hapur.
- **Të dhënat hyrëse:** Emri: Kompjuter, Kategoria: Kompjuterë, Numri serik: PC001, Gjendja: Ne perdorim.
- **Hapat:** Hap formularin, plotëso fushat dhe kliko ruajtjen.
- **Rezultati i pritur:** Pajisja shtohet në listë.
- **Rezultati aktual:** Shtohet dhe Ruhet pajisje ne list te inventarit.
- **Statusi:** Kaloi.

## TC-02 – Shtimi i pajisjes me fusha të zbrazëta

- **Parakushti:** Formulari i pajisjes është hapur.
- **Të dhënat hyrëse:** Të gjitha fushat janë të zbrazëta.
- **Hapat:** Kliko butonin e ruajtjes pa plotësuar fushat.
- **Rezultati i pritur:** Sistemi shfaq mesazh gabimi dhe nuk e shton pajisjen.
- **Rezultati aktual:** Aplikacioni nuk e lejoi shtimin e pajisjes.
- **Statusi:** Kaloi.

## TC-03 – Numri serik i përsëritur

- **Parakushti:** Ekziston një pajisje me numër serik PC001.
- **Të dhënat hyrëse:** Numri serik PC001.
- **Hapat:** Provo të shtosh një pajisje tjetër me të njëjtin numër serik.
- **Rezultati i pritur:** Sistemi e refuzon regjistrimin.
- **Rezultati aktual:** Aplikacioni e refuzoi ruajtjen me te njejtin numer serik.
- **Statusi:** Kaloi.

## TC-04 – Ndryshimi i pajisjes

- **Parakushti:** Ekziston një pajisje në listë.
- **Të dhënat hyrëse:** Emri i ri: Laptop.
- **Hapat:** Kliko Ndrysho, ndrysho emrin dhe ruaje.
- **Rezultati i pritur:** Emri i pajisjes përditësohet.
- **Rezultati aktual:** Perditesohet pajisja.
- **Statusi:** Kaloi.

## TC-05 – Kërkimi i pajisjes

- **Parakushti:** Ekziston një pajisje me emrin Kompjuter.
- **Të dhënat hyrëse:** Fjala Kompjuter.
- **Hapat:** Shkruaj Kompjuter në fushën e kërkimit.
- **Rezultati i pritur:** Shfaqen pajisjet që përputhen me kërkimin.
- **Rezultati aktual:** Shfaqet vetem pajisja qe i perket emrit kompjuter.
- **Statusi:** Kaloi.

## TC-06 – Filtrimi sipas kategorisë

- **Parakushti:** Ekzistojnë pajisje në kategori të ndryshme.
- **Të dhënat hyrëse:** Kategoria Kompjuterë.
- **Hapat:** Zgjidh kategorinë Kompjuterë nga filtri.
- **Rezultati i pritur:** Shfaqen vetëm pajisjet e kësaj kategorie.
- **Rezultati aktual:** Shfaqen vetem Pajisjet ne Kategorine Kompjutere.
- **Statusi:** Kaloi.

## TC-07 – Raportimi i pajisjes së dëmtuar

- **Parakushti:** Ekziston një pajisje në inventar.
- **Të dhënat hyrëse:** Pajisja: Kompjuter, Përshkrimi: Pajisja nuk ndizet.
- **Hapat:** Hap formularin e raportimit, zgjedh pajisjen, shkruaj përshkrimin dhe dërgo raportimin.
- **Rezultati i pritur:** Raportimi regjistrohet dhe pajisja shënohet si e dëmtuar.
- **Rezultati aktual:** Regjistrohet raporti dhe pajisja behet e demtuar.
- **Statusi:** Kaloi.

## TC-08 – Kërkesa me sasi të pavlefshme

- **Parakushti:** Formulari i kërkesës është hapur.
- **Të dhënat hyrëse:** Sasia: 0.
- **Hapat:** Plotëso formularin me sasi zero dhe provo ta dërgosh.
- **Rezultati i pritur:** Sistemi e refuzon kërkesën.
- **Rezultati aktual:** Refuzohet kerkesa.
- **Statusi:** Kaloi.

## TC-09 – Fshirja e përdoruesit

- **Parakushti:** Ekziston një përdorues në listë.
- **Të dhënat hyrëse:** Një përdorues i regjistruar.
- **Hapat:** Kliko butonin Fshij dhe konfirmo fshirjen.
- **Rezultati i pritur:** Përdoruesi largohet nga lista.
- **Rezultati aktual:** Perdoruesi fshihet nga tabela.
- **Statusi:** Kaloi.

## TC-10 – Ruajtja e të dhënave

- **Parakushti:** Ekziston të paktën një pajisje në inventar.
- **Të dhënat hyrëse:** Një pajisje e regjistruar.
- **Hapat:** Rifresko faqen e aplikacionit.
- **Rezultati i pritur:** Pajisja vazhdon të shfaqet në listë.
- **Rezultati aktual:** Pajisja shfaqet perseri.
- **Statusi:** Kaloi.

## Përfundimi

Janë përgatitur 10 raste testimi për të kontrolluar funksionalitetet kryesore të aplikacionit GGLab.