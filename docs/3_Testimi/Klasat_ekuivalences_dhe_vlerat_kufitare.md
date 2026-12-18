# Klasat e ekuivalencës dhe vlerat kufitare – GGLab

## 1. Klasat e ekuivalencës (Equivalence Partitioning)

Klasat e ekuivalencës ndajnë të dhënat hyrëse në grupe të vlefshme dhe të pavlefshme. Nga secili grup zgjidhen disa vlera për testim.

### 1.1 Testimi i sasisë së kërkesës

Sasia duhet të jetë numër i plotë më i madh ose i barabartë me 1.

| Klasa | Vlerat | Lloji |
|---|---|---|
| 1 | 1, 2, 5, 10 | E vlefshme |
| 2 | 0, -1, -5 | E pavlefshme |
| 3 | 1.5, 2.7 | E pavlefshme |
| 4 | Tekst ose shkronja | E pavlefshme |

### 1.2 Testimi i numrit serik

Numri serik duhet të plotësohet dhe të jetë unik.

| Klasa | Vlerat | Lloji |
|---|---|---|
| 1 | PC001, PC002 | E vlefshme |
| 2 | Fushë e zbrazët | E pavlefshme |
| 3 | Numër serik që ekziston | E pavlefshme |

### 1.3 Testimi i emrit të pajisjes

Emri i pajisjes është fushë e detyrueshme.

| Klasa | Vlerat | Lloji |
|---|---|---|
| 1 | Kompjuter, Laptop, Monitor | E vlefshme |
| 2 | Fushë e zbrazët | E pavlefshme |

## 2. Analiza e vlerave kufitare (Boundary Value Analysis)

Analiza e vlerave kufitare kontrollon vlerat në kufijtë e pranueshëm të një fushe.

### 2.1 Sasia e kërkesës

Vlera minimale e lejuar është 1.

| Vlera | Rezultati i pritur |
|---:|---|
| 0 | E pavlefshme |
| 1 | E vlefshme |
| 2 | E vlefshme |

### 2.2 Numri i pajisjeve në inventar

Testohen rastet kur inventari është bosh, ka një pajisje dhe ka disa pajisje.

| Numri i pajisjeve | Rezultati i pritur |
|---:|---|
| 0 | Shfaqet inventari bosh |
| 1 | Shfaqet një pajisje |
| 2 | Shfaqen dy pajisje |

## 3. Përfundimi

Klasat e ekuivalencës dhe analiza e vlerave kufitare ndihmojnë në identifikimin e gabimeve gjatë pranimit të të dhënave dhe sigurojnë që aplikacioni të funksionojë në mënyrë të saktë për vlera të ndryshme hyrëse.