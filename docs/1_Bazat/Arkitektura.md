# Arkitektura e GGLab

## 1. Hyrje
GGLab përdor një arkitekturë të thjeshtë të bazuar në Frontend dhe ruajtjen lokale të të dhënave (localStorage).

## 2. Frontend
Frontend është pjesa vizuale e aplikacionit që përdoruesi e sheh dhe ndërvepron me të.

Përbëhet nga:
- HTML – Krijon strukturën e faqeve.
- CSS – Përcakton dizajnin dhe pamjen e aplikacionit.
- JavaScript – Mundëson funksionalitetet dhe ndërveprimin me përdoruesin.

## 3. Backend
GGLab nuk përdor backend tradicional ose server Node.js. Logjika e aplikacionit realizohet përmes JavaScript në browser.

## 4. Ruajtja e të dhënave
Të dhënat ruhen në localStorage të shfletuesit. Kjo mundëson që pajisjet dhe ndryshimet të ruhen edhe pas rifreskimit të faqes.

Për projektimin dhe demonstrimin e strukturës së databazës do të përdoret MySQL.

## 5. Funksionimi
1. Përdoruesi hap aplikacionin.
2. Identifikohet në sistem.
3. JavaScript kontrollon rolin e përdoruesit.
4. Shfaqen funksionet që i lejohen atij roli.
5. Përdoruesi ndërvepron me inventarin.
6. Të dhënat ruhen në localStorage.