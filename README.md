# TabloX — Premium planshetlar do‘koni

TabloX — HTML, CSS, Vanilla JavaScript va Vercel Serverless Function asosidagi responsiv namoyish internet-do‘koni.

## Tarkib
- 36 ta foydalanuvchi yuborgan planshet rasmi `assets/images/` ichida WebP formatida.
- 4 til: O‘zbek lotin, O‘zbek kirill, Русский, English.
- Qidiruv, brend filtri, narx bo‘yicha saralash, chegirma filtri.
- Mahsulot tafsilotlari, sevimlilar, yengil solishtirish, savatcha va localStorage.
- Buyurtma formasi va Vercel API orqali Telegram xabari.
- Dark/light rejim.
- Kengaytirilgan “Biz haqimizda” bo‘limi: taxminan 3 250 so‘zli 20 mavzuli qo‘llanma.
- 6 ta namunaviy xaridor fikri; ular haqiqiy mijoz sharhlari emas, dizayn namunasi sifatida belgilangan.
- Demo login/registratsiya formasi.

## Muhim eslatma
Katalogdagi mahsulot nomlari, brend tasnifi, narxlar va texnik xususiyatlar hozircha **namunaviy**. Rasmlardan ayrim aniq model nomini ishonchli aniqlash imkoni bo‘lmagani sababli noto‘g‘ri model da’vo qilinmadi. Real savdodan oldin `script.js` ichidagi `products` massivini tekshirilgan ma’lumotlar bilan yangilang. Rasmlar foydalanuvchi yuborgan 36 ta rasm asosida tayyorlandi.

Login/registratsiya hozircha faqat frontend demo-validatsiya. Bu haqiqiy akkaunt yaratmaydi va parolni saqlamaydi. Haqiqiy autentifikatsiya uchun alohida backend, parol xeshlash va sessiya boshqaruvi qo‘shish zarur.

## Lokal ishga tushirish
Oddiy `index.html` ochish katalogni ko‘rish uchun yetarli. Telegram API esa serverless endpoint talab qiladi. Tavsiya: Node.js o‘rnating, loyiha papkasida terminal oching va:
```bash
npm install
npm run dev
```
Vercel CLI `vercel dev` orqali lokal API'ni ham ishga tushirish mumkin:
```bash
npm install -g vercel
vercel dev
```

## GitHub orqali yuklash
1. GitHub'da **New repository** yarating (masalan, `tablox-store`).
2. ZIP arxivni oching va loyiha ichidagi fayllarni repository'ga yuklang yoki Git orqali push qiling.
3. `.env` faylini hech qachon GitHub'ga yuklamang. `.gitignore` uni bloklaydi.

## Vercel deploy va Telegram bot
1. [Vercel](https://vercel.com/) hisobiga kiring.
2. **Add New → Project** ni tanlang.
3. GitHub repository'ni import qiling.
4. Project Settings → **Environment Variables** bo‘limini oching.
5. Quyidagi ikkita o‘zgaruvchini alohida qo‘shing:
   - `TELEGRAM_BOT_TOKEN` — BotFather bergan maxfiy token.
   - `TELEGRAM_CHAT_ID` — buyurtmalar keladigan shaxsiy chat yoki guruh ID raqami.
6. Har birini Production (kerak bo‘lsa Preview/Development) muhitiga belgilang va **Save** bosing.
7. Deployments bo‘limidan oxirgi deployni **Redeploy** qiling. Environment Variables o‘zgargach yangi deploy talab qilinadi.
8. Saytni oching, savatchaga mahsulot qo‘shing va test buyurtma yuboring.
9. Telegram'da bot bilan avval `/start` yuboring. Guruhga yuborilsa botni guruhga qo‘shib, kerakli ruxsatlarni bering.
10. Telegramga xabar kelishini tekshiring. Tokenni hech kimga yubormang va skrinshotda oshkor qilmang.

### Vercel Environment Variables oynasi
Vercel Dashboard → Project → Settings → Environment Variables. `Key` maydoniga `TELEGRAM_BOT_TOKEN`, `Value` maydoniga token kiriting. Ikkinchi qator uchun `TELEGRAM_CHAT_ID` va chat ID qiymatini kiriting. So‘ng Save va Redeploy. Bu README ichida interfeys skrinshoti o‘rniga aniq menyu yo‘li bilan ko‘rsatildi; Vercel interfeysi yangilanishi mumkin.

## Netlify haqida
Frontend statik qismini Netlify'ga joylash mumkin, ammo ushbu loyiha API'si Vercel Serverless Function formatida (`api/order.js`) yozilgan. Telegram buyurtmalari ishlashi uchun API'ni Vercel'da qoldiring yoki Netlify Functions formatiga alohida moslashtiring. Netlify'ga shunchaki statik deploy qilish Telegram API'ni avtomatik ishga tushirmaydi.

## Xavfsizlik
- Bot tokeni faqat server muhit o‘zgaruvchisida.
- Frontend faqat `/api/order` ga POST yuboradi.
- API inputlarni tekshiradi, HTML maxsus belgilarini escape qiladi, buyurtma summasini qayta hisoblaydi.
- Oddiy honeypot va qisqa interval rate-limit mavjud. Serverless instansiyalar orasida xotiraviy rate-limit global himoya emas; production uchun Redis/KV yoki WAF qo‘shish tavsiya etiladi.
- Haqiqiy to‘lov tizimi, inventar bazasi, admin panel va autentifikatsiya bu versiyaga kiritilmagan.

## Mahsulot ma’lumotlarini tahrirlash
`script.js` boshidagi `products` massivida `name`, `brand`, `price`, `oldPrice`, `screen`, `storage`, `ram`, `battery`, `os`, `description` qiymatlarini o‘zgartiring. Narxlar so‘mda butun son ko‘rinishida yoziladi. Rasm fayllari `assets/images/tablet-01.webp` dan `tablet-36.webp` gacha.
