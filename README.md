# القلعة تحكي · The Citadel Speaks

دليل رقمي لزوار جبل القلعة ومتحف الآثار الأردني في عمّان، يُفتح من رمز QR على التذكرة.
مشروع أكاديمي غير رسمي — Pearson BTEC HND Art & Design, Unit 33: Applied Practice – Collaborative Project (LTUC / SAE Amman).

**الموقع:** https://amman-citadel.netlify.app

**الفريق:** زينة العيسة (24043908) · سوسن أبو خضير (24044951)

## المحتوى
- ست لغات: العربية، English، Français، Italiano، Español، 한국어 (الاتجاه يتغير تلقائيًا)
- خط زمني من تسع حقب، مسار من 11 محطة، خريطة ثلاثية الأبعاد تفاعلية (مواقع تقريبية)
- المتحف، متجر الهدايا، تذكرة مع رمز QR، قائمة المصادر

روابط مباشرة: `#ar` `#en` `#fr` `#it` `#es` `#ko` · التذكرة: `#ticket`

## التشغيل
موقع ثابت بلا خطوة بناء.
- **GitHub Pages:** Settings ← Pages ← Deploy from branch ← `main` / root.
- **Railway:** New Project ← Deploy from GitHub repo ← هذا المستودع. يشغّل Railway الأمر `npm start` (حزمة `serve`) على المنفذ `PORT`. ثم Settings ← Networking ← Generate Domain.
- محليًا: `npx serve .`

رمز QR في التذكرة يُولَّد تلقائيًا من رابط الصفحة الحالي، فيبقى صحيحًا على أي استضافة.

## الملكية الفكرية
- جميع الصور من تصوير الفريق (24 تشرين الثاني 2026).
- خط «ثمانية» غير مرفق: رخصته تمنع إتاحة ملفاته على الويب، فالعناوين رسومات متجهية مولّدة منه (`headings.js`).
- IBM Plex Sans Arabic و Cormorant Garamond: SIL Open Font License 1.1.
- three.js و OrbitControls: MIT · qrcode-generator: MIT · GSAP: GreenSock Standard License (مجاني).
- النصوص ملخّصة بصياغة الفريق مع ذكر المصادر داخل الموقع. لا يستخدم الموقع شعارات جهات رسمية.
