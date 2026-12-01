# MLOps rejasi — no-show prognozi

## Maqsad

Bemorning qabulga kelmasligini 0/1 sifatida prognoz qilish va qabulxonaga oldindan ogohlantirish berish.

## Hayot sikli

1. Ma’lumot yig‘ish — qabullar, bemor profili, xizmat turi, tashrif vaqti.
2. Xususiyatlar — yosh, oldingi no-show, hafta kuni, vaqt, shifokor, xizmat.
3. Model — logistik regressiya baseline; gradient boosting keyingi qadam.
4. Baholash — ROC-AUC ≥ 0,75, recall ≥ 0,60, precision ≥ 0,50.
5. Deploy — kunlik batch prognoz, qabulxona panelida ro‘yxat.
6. Monitoring — haftalik drift, oylik AUC, qayta o‘qitish.

## Maxfiylik

Ism, telefon, manzil va izoh matni modelga berilmaydi. Faqat anonimlashtirilgan agregatlar ishlatiladi. Model qarori shifokor qarorini almashtirmaydi.
