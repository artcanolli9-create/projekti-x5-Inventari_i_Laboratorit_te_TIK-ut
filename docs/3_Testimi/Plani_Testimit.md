# Plani i testimit – GGLab

## 1. Qëllimi i testimit

Qëllimi i testimit është të verifikohet nëse aplikacioni GGLab funksionon siç është planifikuar dhe nëse të gjitha funksionalitetet kryesore punojnë në mënyrë të saktë.

## 2. Fushëveprimi i testimit

Testimi përfshin këto funksionalitete:

- Shtimi, ndryshimi dhe fshirja e pajisjeve.
- Shtimi dhe fshirja e kategorive.
- Kërkimi dhe filtrimi i pajisjeve.
- Raportimi i pajisjeve të dëmtuara.
- Dërgimi dhe menaxhimi i kërkesave.
- Shtimi dhe fshirja e përdoruesve.
- Shfaqja e statistikave.
- Ruajtja e të dhënave në LocalStorage.
- Navigimi ndërmjet seksioneve.

## 3. Llojet e testimit

Gjatë testimit do të përdoren këto metoda:

- **Testimi funksional** – Kontrollimi nëse funksionet e aplikacionit punojnë siç duhet.
- **Testimi i validimit** – Kontrollimi i fushave të formularëve dhe parandalimi i të dhënave të pasakta.
- **Testimi i ndërfaqes** – Kontrollimi i paraqitjes dhe përdorimit të aplikacionit.
- **Testimi i ruajtjes së të dhënave** – Kontrollimi nëse të dhënat ruhen pas rifreskimit të faqes.
- **Testimi i regresionit** – Kontrollimi nëse ndryshimet e reja ndikojnë në funksionalitetet ekzistuese.

## 4. Mjedisi i testimit

Testimi do të realizohet në këtë mjedis:

- Sistemi operativ: Windows.
- Editori i kodit: Visual Studio Code.
- Shfletuesi: Google Chrome ose Microsoft Edge.
- Gjuhët programuese: HTML, CSS dhe JavaScript.
- Ruajtja e të dhënave: LocalStorage.

## 5. Të dhënat e testimit

Për testimin e aplikacionit do të përdoren të dhëna shembull, si:

- Emra të pajisjeve.
- Numra serikë.
- Kategori të ndryshme.
- Përshkrime të dëmtimeve.
- Kërkesa për pajisje.
- Të dhëna të përdoruesve.

Do të përdoren gjithashtu të dhëna të pavlefshme për të kontrolluar validimin e formularëve.

## 6. Kriteret e suksesit

Testimi konsiderohet i suksesshëm kur:

- Funksionalitetet kryesore punojnë pa gabime.
- Formularët nuk pranojnë të dhëna të pavlefshme.
- Të dhënat ruhen dhe shfaqen saktë.
- Kërkimi dhe filtrimi japin rezultatet e duhura.
- Përdoruesi merr mesazhe të përshtatshme gjatë veprimeve.

## 7. Rezultatet e testimit

Rezultatet e testimit do të dokumentohen në rastet e testimit (Test Cases), ku për secilin rast do të shënohen të dhënat hyrëse, rezultati i pritur, rezultati aktual dhe statusi i testimit.