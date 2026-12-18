 Pseudokodi – Shtimi i pajisjes në inventar

 Funksioni
Shtimi i një pajisjeje të re në inventarin e laboratorit të TIK-ut.

 Pseudokodi


FILLIM

LEXO emrin, kategorinë, numrin_serik dhe statusin e pajisjes

NËSE emri është bosh OSE kategoria është bosh
    SHFAQ "Plotësoni fushat e detyrueshme"

PËRNDRYSHE
    ekziston ← GABIM

    PËR çdo pajisje në inventar
        NËSE pajisja.numri_serik = numri_serik
            ekziston ← E VËRTETË
        FUND NËSE
    FUND PËR

    NËSE ekziston = E VËRTETË
        SHFAQ "Kjo pajisje ekziston tashmë"

    PËRNDRYSHE
        SHTO pajisjen në inventar
        RUAJ inventarin në localStorage
        SHFAQ "Pajisja u shtua me sukses"
    FUND NËSE

FUND NËSE

FUND

 Shpjegimi

1. Programi merr të dhënat e pajisjes.
2. Kontrollon nëse fushat e detyrueshme janë plotësuar.
3. Kontrollon nëse numri serik ekziston në inventar.
4. Nëse numri serik është i përsëritur, shfaqet një mesazh gabimi.
5. Nëse pajisja nuk ekziston, ajo shtohet në inventar dhe ruhet në localStorage.