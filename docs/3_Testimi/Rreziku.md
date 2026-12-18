# Vlerësimi i rrezikut – GGLab

## 1. Metoda e vlerësimit

Rreziku vlerësohet duke shumëzuar gjasën e ndodhjes së gabimit me dëmin që mund të shkaktojë.

**Rreziku = Gjasat × Dëmi**

Shkalla e vlerësimit:

- 1 – I ulët
- 2 – Mesatar
- 3 – I lartë

## 2. Tabela e vlerësimit të rrezikut

| Nr. | Funksioni | Gjasa | Dëmi | Rreziku |
|---|---|---:|---:|---:|
| 1 | Shtimi dhe ndryshimi i pajisjeve | 2 | 3 | 6 |
| 2 | Fshirja e pajisjeve | 2 | 3 | 6 |
| 3 | Raportimi i pajisjeve të dëmtuara | 2 | 2 | 4 |
| 4 | Ruajtja e të dhënave në LocalStorage | 2 | 3 | 6 |

## 3. Analiza e rreziqeve

### 1. Shtimi dhe ndryshimi i pajisjeve

Gabimi mund të shkaktojë regjistrimin e të dhënave të pasakta ose ndryshimin e gabuar të një pajisjeje.

Masë parandaluese: Validimi i formularëve dhe kontrollimi i numrit serik për të parandaluar përsëritjet.

### 2. Fshirja e pajisjeve

Gabimi mund të shkaktojë humbjen e të dhënave të një pajisjeje që ende ka raportime ose kërkesa të lidhura me të.

Masë parandaluese: Kontrollimi i lidhjeve me raportimet dhe kërkesat para fshirjes dhe shfaqja e mesazhit të konfirmimit.

### 3. Raportimi i pajisjeve të dëmtuara

Gabimi mund të shkaktojë regjistrimin e një raportimi pa pajisje ose pa përshkrim.

Masë parandaluese: Kontrollimi i fushave të detyrueshme para regjistrimit të raportimit.

### 4. Ruajtja e të dhënave në LocalStorage

Gabimi mund të shkaktojë humbjen ose mosruajtjen e të dhënave të aplikacionit.

Masë parandaluese: Testimi i ruajtjes dhe leximit të të dhënave pas rifreskimit të faqes.

## 4. Përfundimi

Funksionet me rrezikun më të lartë janë shtimi dhe ndryshimi i pajisjeve, fshirja e pajisjeve dhe ruajtja e të dhënave. Për këtë arsye, këtyre funksioneve duhet t'u kushtohet më shumë vëmendje gjatë testimit.