# Skenarët e testimit – GGLab

## 1. Testimi i menaxhimit të pajisjeve

**Qëllimi:** Të verifikohet nëse administratori mund të shtojë, ndryshojë dhe fshijë pajisje.

| Nr. | Skenari | Rezultati i pritur |
|---|---|---|
| 1 | Shtimi i një pajisjeje me të dhëna të sakta | Pajisja regjistrohet me sukses. |
| 2 | Shtimi i pajisjes pa plotësuar fushat | Sistemi shfaq mesazh gabimi. |
| 3 | Shtimi i pajisjes me numër serik të përsëritur | Sistemi e refuzon regjistrimin. |
| 4 | Ndryshimi i të dhënave të pajisjes | Të dhënat përditësohen me sukses. |
| 5 | Fshirja e pajisjes | Pajisja largohet nga lista nëse nuk ka lidhje me raportime ose kërkesa. |

## 2. Testimi i kërkimit dhe filtrimit

**Qëllimi:** Të verifikohet nëse përdoruesi mund të gjejë pajisjet sipas emrit, numrit serik, kategorisë dhe gjendjes.

| Nr. | Skenari | Rezultati i pritur |
|---|---|---|
| 1 | Kërkimi sipas emrit të pajisjes | Shfaqen pajisjet që përputhen me kërkimin. |
| 2 | Kërkimi sipas numrit serik | Shfaqet pajisja përkatëse. |
| 3 | Filtrimi sipas kategorisë | Shfaqen vetëm pajisjet e kategorisë së zgjedhur. |
| 4 | Filtrimi sipas gjendjes | Shfaqen vetëm pajisjet me gjendjen e zgjedhur. |

## 3. Testimi i raportimeve

**Qëllimi:** Të verifikohet nëse raportimi i pajisjeve të dëmtuara funksionon siç duhet.

| Nr. | Skenari | Rezultati i pritur |
|---|---|---|
| 1 | Dërgimi i raportimit me të dhëna të sakta | Raportimi regjistrohet me sukses. |
| 2 | Dërgimi i raportimit pa përshkrim | Sistemi nuk e pranon raportimin. |
| 3 | Raportimi i një pajisjeje | Gjendja e pajisjes ndryshon në të dëmtuar. |
| 4 | Zgjidhja e raportimit | Statusi ndryshon në të zgjidhur. |

## 4. Testimi i kërkesave për pajisje

**Qëllimi:** Të verifikohet nëse kërkesat mund të dërgohen dhe të menaxhohen.

| Nr. | Skenari | Rezultati i pritur |
|---|---|---|
| 1 | Dërgimi i kërkesës me të dhëna të sakta | Kërkesa regjistrohet me sukses. |
| 2 | Dërgimi i kërkesës me sasi zero | Sistemi e refuzon kërkesën. |
| 3 | Aprovimi i kërkesës | Statusi ndryshon në aprovuar. |
| 4 | Refuzimi i kërkesës | Statusi ndryshon në refuzuar. |

## Përfundimi

Skenarët e testimit përcaktojnë funksionalitetet që duhet të kontrollohen dhe rezultatet që priten nga aplikacioni GGLab.