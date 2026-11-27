/* =========================================================
   BMW WORLD — data, rendering & interactions
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Real Wikimedia Commons image files ---------- */
  const FILE = {
    m2: "BMW_G87_M2_1X7A1838.jpg",
    m3: "BMW_M3_Competition_(G80)_IMG_4041.jpg",
    m3e30: "BMW_M3_(E30)_of_Peter_Brock_at_the_2025_Adelaide_Grand_Final.jpg",
    m4: "2021_BMW_M4_Competition_Automatic_3.0_Front.jpg",
    m5: "BMW_M5_(G90)_IMG_3266.jpg",
    m5e34: "BMW_M5_3.8_E34_(8517447471).jpg",
    m8: "BMW_M8_Competition_IMG_3364.jpg",
    xm: "BMW_XM_(G09)_IMG_7778.jpg",
    e21: "E21_BMW_316.jpg",
    e30: "BMW_E30_in_silver_(facelift),_front_left_2024-08-18.jpg",
    e36: "1991-1996_BMW_318i_(E36)_sedan_(2011-04-02)_01.jpg",
    e46: "BMW_E46_front_20080328.jpg",
    e90: "2005-2008_BMW_320i_(E90)_sedan_(2011-07-17)_01.jpg",
    f30: "2012_BMW_318d_Sport_Automatic_2.0.jpg",
    g20: "2019_BMW_318d_SE_Automatic_2.0_Front.jpg",
    e12: "BMW_525_(3538948081).jpg",
    e28: "1983_BMW_528i_(E28)_sedan_(21539857803).jpg",
    e34: "1989_BMW_525i_(E34)_sedan_(2015-11-13)_01.jpg",
    e39: "2000-2003_BMW_525i_(E39)_Executive_sedan_(2010-10-02)_01.jpg",
    e60: "2003_BMW_520i_SE_2.2_Front.jpg",
    f10: "BMW_550i_(F10)_–_Frontansicht_(2),_17._Juli_2011,_Mettmann.jpg",
    g30: "2018_BMW_520d_M_Sport_Automatic_2.0_(1).jpg",
    g60: "BMW_G60_520i_1X7A2443.jpg",
    x1: "BMW_U11_1X7A6826.jpg",
    x2: "BMW_U10_1X7A2456.jpg",
    x3: "BMW_G45_20_IMG_3794.jpg",
    x4: "2018_BMW_X4_xDrive20d_M_Sport_Automatic_2.0.jpg",
    x5: "2019_BMW_X5_M50d_Automatic_3.0.jpg",
    x6: "BMW_G06_IMG_3142.jpg",
    x7: "BMW_G07_1X7A1696.jpg",
    ix: "BMW_iX_IAA_2021_1X7A0204.jpg",
    i3: "BMW_i3_front.jpg",
    i3charge: "BMW_i3_und_Opel_Ampera_an_einer_Ladestation_in_Den_Burg.jpg",
    i4: "BMW_i4_IMG_6695.jpg",
    i5: "BMW_i5_(G60)_China.jpg",
    i7: "BMW_7-Series_(G70)_750e_1X7A1895_(Hintergrund_retuschiert).jpg",
    i8: "2016_BMW_i8.jpg",
    s7: "BMW_730d_(G11,_Facelift)_–_f_16012021.jpg",
    s1: "BMW_120_(F70)_Leonberg_2024_IMG_1068.jpg",
    s2: "BMW_G42_1X7A5766.jpg",
    s4: "2021_BMW_420i_M_Sport_Automatic_2.0.jpg",
    z4: "BMW_G29_Z4_M40i_(Facelift)_1X7A6946-with-less-seller-info.jpg",
    s8: "2022_BMW_M850i_xDrive_Coupe,_front_right,_10-17-2022.jpg",
    dixi: "Dixi_3-15_DA_(1929).jpg",
    r32: "BMW_R32_vl_TCE.jpg",
    engine: "BMW_801D_Duxford.jpg",
    hq: "4_cilindros_y_museo_BMW,_Múnich,_Alemania_2012-04-28,_DD_02.JPG",
    dingolfing: "Luftaufnahme_BMW_Group_Werk_Dingolfing,_Cropped_and_Straightened.jpg",
    munichCity: "Frauenkirche_and_Neues_Rathaus_Munich_March_2013.JPG",
    regensburg: "Regensburger_Altstadt_von_oben_.jpg",
    leipzig: "Blick_vom_City-Hochhaus_Leipzig_05.jpg",
    spartanburg: "Love_Where_You_Live_mural_in_downtown_Spartanburg.jpg",
    shenyang: "瀋陽青年公園.jpg",
    sanLuis: "Cerro_del_Fraile_-_Matehuala,_San_Luis_Potosí,_México.jpg",
    museum: "Musée_BMW_004.jpg",
    idrive: "Idrive-Controller.jpg",
    xdrive: "BMW_xDrive.jpg"
  };

  const img = (key, width = 900) =>
    "https://commons.wikimedia.org/wiki/Special:FilePath/" +
    encodeURIComponent(FILE[key] || FILE.m3) + "?width=" + width;

  /* ---------- SVG fallback so no image is ever broken ---------- */
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function fallbackImage(label) {
    const safe = esc(label || "BMW WORLD");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d1a2c"/><stop offset="0.55" stop-color="#142a45"/><stop offset="1" stop-color="#05070d"/>
      </linearGradient><radialGradient id="r"><stop offset="0" stop-color="#2e9dff" stop-opacity=".45"/><stop offset="1" stop-color="#2e9dff" stop-opacity="0"/></radialGradient></defs>
      <rect width="900" height="560" fill="url(#g)"/><circle cx="660" cy="160" r="300" fill="url(#r)"/>
      <g opacity=".12" stroke="#6fe4ff" stroke-width="1">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${60 + i * 60}H900"/>`).join("")}${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 70} 0V560"/>`).join("")}</g>
      <circle cx="450" cy="250" r="112" fill="#05070d" stroke="#dcecff" stroke-width="7"/>
      <path d="M450 138 A112 112 0 0 1 562 250 H450 Z" fill="#2e9dff"/><path d="M450 362 A112 112 0 0 1 338 250 H450 Z" fill="#2e9dff"/>
      <circle cx="450" cy="250" r="38" fill="#05070d" stroke="#fff" stroke-width="5"/>
      <text x="450" y="424" text-anchor="middle" font-family="Arial" font-size="40" font-weight="700" fill="#f2f8ff">${safe}</text>
      <text x="450" y="462" text-anchor="middle" font-family="Arial" font-size="15" letter-spacing="6" fill="#6fe4ff">BMW WORLD · THE ULTIMATE DRIVING EXPERIENCE</text>
      </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  document.addEventListener("error", (e) => {
    const el = e.target;
    if (el && el.tagName === "IMG" && !el.dataset.fallbackApplied) {
      el.dataset.fallbackApplied = "1";
      el.src = fallbackImage(el.dataset.label || "BMW WORLD");
    }
  }, true);

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------------------------------------------------------
     Telegram feedback settings.
     ⚠️ The bot token below is visible in this client-side file.
     Anyone opening the page can read it. For production, move the
     sendMessage request to a server or serverless function and keep
     the token private there. This setup is for a demo project.
     --------------------------------------------------------------- */
  const TELEGRAM_CONFIG = {
    botToken: "9098030069:AAHfptFGaHJzePT9mOjw-jMUfp34LucXiK0",
    chatId: "-1004473159289"
  };

  /* ---------- 40+ cars: name, code, category, series, year, city, country,
     plants, generation, body, engine, history, fact, image, power(hp), 0-100(s) ---------- */
  const carRows = [
    ["BMW 3 Series E21", "E21", "3-series", "3 SERIES", 1975, "Myunxen", "Germaniya", "BMW Group Plant Munich; Regensburg zavodi (1980-yildan)", "1-avlod", "Sedan, kupe, kabriolet", "R4 benzin 1.6–2.3 L", "3 seriyasining ilk avlodi 1975-yilda taqdim etildi va BMWni kichik hashamatli sedanlar bozoriga olib kirdi.", "E21 dastlab 'Compact' deb nomlangan; bugungi 3 seriyasining barcha belgilari aynan shu avlodda shakllangan.", "e21", 155, 11.8],
    ["BMW 3 Series E30", "E30", "3-series", "3 SERIES", 1982, "Myunxen, Regensburg", "Germaniya", "Munich, Regensburg va Dingolfing zavodlari", "2-avlod", "Sedan, kupe, kabriolet, Touring", "R4/R6 benzin, R4 dizel", "E30 1980-yillarning dizayn belgisiga aylandi va BMW M3ning ilk avlodi aynan unga asoslangan.", "E30 Touring — BMWning ilk zamonaviy universal kuzovi; M3 E30 esa poyga homologatsiyasi uchun yaratilgan.", "e30", 175, 10.2],
    ["BMW 3 Series E36", "E36", "3-series", "3 SERIES", 1990, "Regensburg, Myunxen", "Germaniya", "Regensburg, Munich va Dingolfing zavodlari", "3-avlod", "Sedan, kupe, kabriolet, Touring, Compact", "R4/R6 benzin, R4/R6 dizel", "E36 Aerodinamika, yangi shassi va M3 uchun mashhur S50/S52 dvigatellarini olib keldi.", "E36 Compact — orqa qismi qisqartirilgan, arzonroq versiya; bugungi 1 seriyasining oldingi shakli.", "e36", 192, 9.0],
    ["BMW 3 Series E46", "E46", "3-series", "3 SERIES", 1998, "Regensburg, Myunxen", "Germaniya", "Regensburg, Munich va Dingolfing zavodlari", "4-avlod", "Sedan, kupe, kabriolet, Touring", "R4/R6 benzin, R4/R6 dizel", "E46 BMWning eng ko‘p sotilgan avlodlaridan biri bo‘lib, boshqaruv qulayligi bilan mashhur.", "E46 M3 CSL — uglerod tolali yengil konstruksiya va 360 kuchli S54 dvigateli bilan afsonaga aylangan.", "e46", 194, 8.1],
    ["BMW 3 Series E90", "E90", "3-series", "3 SERIES", 2005, "Myunxen, Regensburg", "Germaniya", "Munich va Regensburg zavodlari", "5-avlod", "Sedan, kupe, kabriolet, Touring", "R4/R6 benzin, R4/R6 dizel", "E90 avlodi iDrive, yangi elektron tizimlar va kuchliroq xavfsizlik paketlarini joriy etdi.", "E90 E92 kupe kuzovi bilan birga ishlab chiqarilgan; M3 versiyasida V8 dvigatel paydo bo‘lgan.", "e90", 272, 7.7],
    ["BMW 3 Series F30", "F30", "3-series", "3 SERIES", 2011, "Myunxen, Regensburg", "Germaniya", "Munich, Regensburg va Dingolfing zavodlari", "6-avlod", "Sedan, Touring, kupe (F32)", "R4/R6 benzin, R4 dizel", "F30 turbo dvigatellar va 8 pog‘onali avtomat quti bilan yangi davrni boshladi.", "F30 320d butun dunyoda eng ko‘p sotilgan dizel modellaridan biri hisoblanadi.", "f30", 245, 6.8],
    ["BMW 3 Series G20", "G20", "3-series", "3 SERIES", 2018, "Myunxen, Regensburg", "Germaniya", "Munich va Regensburg zavodlari; Shenyang (Xitoy)", "7-avlod", "Sedan, Touring", "R4/R6 benzin, R4 dizel, MHEV", "G20 CLAR platformasida yaratilib, ko‘proq joy, raqamli kokpit va yangi xavfsizlik tizimlariga ega.", "G20 330i ning 258 kuchli dvigateli 0–100 km/soat tezlikni 5.9 soniyada oladi.", "g20", 258, 5.9],

    ["BMW 5 Series E12", "E12", "5-series", "5 SERIES", 1972, "Myunxen", "Germaniya", "BMW Group Plant Munich", "1-avlod", "Sedan", "R4/R6 benzin", "E12 5 seriyasining birinchi avlodi bo‘lib, BMWni o‘rta hashamatli sedanlar segmentiga olib kirdi.", "E12 dizayni 1970-yillarning 'Neue Klasse' uslubini davom ettirgan.", "e12", 170, 10.5],
    ["BMW 5 Series E28", "E28", "5-series", "5 SERIES", 1981, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "2-avlod", "Sedan", "R4/R6 benzin, R6 dizel", "E28 avlodi M5 E28 va birinchi BMW dizel sedanlarini dunyoga tanishtirdi.", "Dingolfing zavodi ushbu avlod bilan BMWning asosiy katta sedan markaziga aylandi.", "e28", 190, 9.2],
    ["BMW 5 Series E34", "E34", "5-series", "5 SERIES", 1988, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "3-avlod", "Sedan, Touring", "R4/R6/V8 benzin, R6 dizel", "E34 5 seriyasiga V8 dvigatel va Touring kuzovini olib keldi.", "E34 540i M Sport bugun kolleksionerlar orasida eng talabgir modellardan biri.", "e34", 286, 6.9],
    ["BMW 5 Series E39", "E39", "5-series", "5 SERIES", 1995, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "4-avlod", "Sedan, Touring", "R4/R6/V8 benzin, R6 dizel", "E39 o‘z davrining eng yaxshi boshqariladigan sedani deb hisoblangan va M5 E39 afsonaviy bo‘lgan.", "E39 M5 dagi 4.9 litrli V8 dvigatel 400 kuch ishlab chiqargan.", "e39", 400, 5.3],
    ["BMW 5 Series E60", "E60", "5-series", "5 SERIES", 2003, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "5-avlod", "Sedan, Touring", "R6/V8/V10 benzin, R6 dizel", "E60 iDrive tizimi, boshqaruv paneli va keskin dizayni bilan bahs-munozaralarga sabab bo‘lgan.", "E60 M5 dunyodagi eng mashhur V10 sedanlardan biri — 507 kuch va 8250 aylantirish/daqiqa.", "e60", 507, 4.7],
    ["BMW 5 Series F10", "F10", "5-series", "5 SERIES", 2010, "Dingolfing, Shenyang", "Germaniya, Xitoy", "Dingolfing zavodi; BMW Brilliance Shenyang", "6-avlod", "Sedan, Touring", "R4/R6/V8 benzin, R4/R6 dizel", "F10 dizaynda klassikaga qaytish bo‘lib, dunyoning ko‘p bozorlarida sotildi.", "F10 M5 dagi TwinPower Turbo V8 ilk bor turboni M5ga olib keldi.", "f10", 560, 4.3],
    ["BMW 5 Series G30", "G30", "5-series", "5 SERIES", 2016, "Dingolfing, Shenyang", "Germaniya, Xitoy", "Dingolfing zavodi; BMW Brilliance Shenyang", "7-avlod", "Sedan, Touring", "R4/R6/V8 benzin, R4/R6 dizel", "G30 yengil CLAR platformasi va ilg‘or haydovchi yordam tizimlarini taklif qildi.", "G30 520d butun dunyoda tijorat va shaxsiy foydalanishda eng keng tarqalgan versiyalardan.", "g30", 272, 5.8],
    ["BMW 5 Series G60", "G60", "5-series", "5 SERIES", 2023, "Dingolfing, Shenyang", "Germaniya, Xitoy", "Dingolfing zavodi; BMW Brilliance Shenyang", "8-avlod", "Sedan", "R4/R6 benzin, dizel, plagin-gibrid", "G60 i5 bilan bir platformada yaratilgan va butunlay yangi dizayn tiliga ega.", "G60 i5 bilan birgalikda Shenyang zavodida ham ishlab chiqariladi.", "g60", 293, 5.6],

    ["BMW M2", "M2", "m-series", "M SERIES", 2015, "Myunxen; San Luis Potosí", "Germaniya; Meksika", "Munich zavodi (F87); San Luis Potosí (G87, 2022-yildan)", "1–2-avlod (F87 / G87)", "Kupe", "R6 TwinPower Turbo benzin", "M2 2015-yilda M3/M4ning kichik va eng o‘ynoqi versiyasi sifatida paydo bo‘ldi.", "Yangi G87 M2 AQShning San Luis Potosí zavodida yig‘iladi — M modeli Germaniyadan tashqarida ham ishlab chiqariladi.", "m2", 460, 4.1],
    ["BMW M3", "M3", "m-series", "M SERIES", 1986, "Myunxen, Regensburg", "Germaniya", "Munich va Regensburg zavodlari", "E30 / E36 / E46 / E90 / F80 / G80", "Sedan, kupe", "R4/R6/V8 benzin, S58 R6 turbo", "M3 1986-yilda E30 asosida tug‘ilgan va sport sedanlar sinfini yaratgan.", "M3 CS ning yangi avlodi 543 kuchga ega; M4 bilan bir dvigatel va platformani bo‘lishadi.", "m3", 523, 3.4],
    ["BMW M4", "M4", "m-series", "M SERIES", 2014, "Regensburg, Myunxen", "Germaniya", "Regensburg va Munich zavodlari", "F82 / G82", "Kupe, kabriolet", "R6 TwinPower Turbo (S55 / S58)", "M4 2014-yilda M3 kupesining mustaqil nomi sifatida ajralib chiqdi.", "G82 M4 nilufar shaklidagi katta panjara bilan M seriyasining yangi dizayn davrini boshladi.", "m4", 523, 3.3],
    ["BMW M5", "M5", "m-series", "M SERIES", 1984, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "E28 / E34 / E39 / E60 / F10 / F90 / G90", "Sedan", "R6/V8/V10 benzin, S63 V8 turbo", "M5 1984-yilda E28 asosida yaratilgan va yuqori unumli sedanlar davrini ochgan.", "Yangi G90 M5 plagin-gibrid bo‘lib, 727 kuch va elektr yordamida harakatlanadi.", "m5", 727, 3.0],
    ["BMW M8", "M8", "m-series", "M SERIES", 2018, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "F91 / F92 / F93", "Kupe, kabriolet, Gran Coupe", "V8 TwinPower Turbo (S63)", "M8 2018-yilda 8 seriyasining sport versiyasi sifatida taqdim etildi.", "M8 Competition 625 kuch va 3.2 soniyada 100 km/soat tezlikni oladi.", "m8", 625, 3.2],
    ["BMW XM", "XM", "m-series", "M SERIES", 2022, "Spartanburg", "AQSH", "BMW Group Plant Spartanburg", "1-avlod (G09)", "SUV", "V8 plagin-gibrid", "XM — M seriyasining birinchi mustaqil SUV modeli va birinchi M gibridi.", "XM AQShdagi Spartanburg zavodida ishlab chiqarilib, 653 kuchli gibrid tizimga ega.", "xm", 653, 3.8],

    ["BMW X1", "X1", "x-series", "X SERIES", 2009, "Regensburg, Shenyang", "Germaniya, Xitoy", "Regensburg zavodi; BMW Brilliance Shenyang", "E84 / F48 / U11", "Krossover SUV", "R4 benzin, dizel, plagin-gibrid", "X1 2009-yilda BMWning eng kichik SUVi sifatida chiqqan va shahar haydovchilari orasida mashhur bo‘lgan.", "Yangi U11 X1 old g‘ildirakli va xDrive versiyalarida ham mavjud.", "x1", 300, 5.4],
    ["BMW X2", "X2", "x-series", "X SERIES", 2017, "Regensburg", "Germaniya", "BMW Group Plant Regensburg", "F39 / U10", "Kupe krossover", "R4 benzin, dizel", "X2 2017-yilda X1dan ko‘ra sportroq, kupe uslubidagi krossover sifatida taqdim etildi.", "X2 M35i 300 kuchli dvigatel va sport shassisi bilan M Performance xususiyatlariga ega.", "x2", 300, 4.9],
    ["BMW X3", "X3", "x-series", "X SERIES", 2003, "Regensburg, Spartanburg, Shenyang", "Germaniya, AQSH, Xitoy", "Regensburg; Spartanburg; BMW Brilliance Shenyang", "E83 / F25 / G01 / G45", "SUV", "R4/R6 benzin, R6 dizel", "X3 2003-yilda chiqqan va BMWning o‘rta o‘lchamli SUV segmentidagi asosiy modeliga aylangan.", "X3 bir vaqtning o‘zida uch qit’ada ishlab chiqariladi.", "x3", 382, 4.6],
    ["BMW X4", "X4", "x-series", "X SERIES", 2014, "Spartanburg, Regensburg", "AQSH, Germaniya", "Spartanburg zavodi; keyingi avlod Regensburgda", "F26 / G02 / G26", "Kupe SUV", "R4/R6 benzin, R6 dizel", "X4 2014-yilda X3ning kupe uslubidagi versiyasi sifatida paydo bo‘ldi.", "X4 M Competition 510 kuchli dvigatel bilan kupe SUVlar orasida eng kuchlilaridan.", "x4", 510, 3.8],
    ["BMW X5", "X5", "x-series", "X SERIES", 1999, "Spartanburg", "AQSH", "BMW Group Plant Spartanburg", "E53 / E70 / F15 / G05", "Katta SUV", "R6/V8 benzin, R6 dizel", "X5 1999-yilda BMWning ilk SUVi bo‘lib, AQSH bozori uchun yaratilgan.", "Spartanburg zavodi dunyodagi eng katta BMW zavodi hisoblanadi.", "x5", 523, 3.8],
    ["BMW X6", "X6", "x-series", "X SERIES", 2008, "Spartanburg", "AQSH", "BMW Group Plant Spartanburg", "E71 / F16 / G06", "Kupe SUV", "R6/V8 benzin, R6 dizel", "X6 2008-yilda 'Sports Activity Coupé' deb nomlangan yangi kuzov turini boshladi.", "X6 M Competition 625 kuchli V8 bilan katta kupe SUVlar sinfida yetakchi.", "x6", 625, 3.7],
    ["BMW X7", "X7", "x-series", "X SERIES", 2018, "Spartanburg", "AQSH", "BMW Group Plant Spartanburg", "G07", "Hashamatli katta SUV", "R6/V8 benzin, R6 dizel", "X7 2018-yilda BMWning yetti o‘rindiqli flagman SUVi sifatida chiqqan.", "X7 7 seriyasi bilan bir xil dizayn tiliga ega, lekin butunlay AQSHda yig‘iladi.", "x7", 530, 3.9],
    ["BMW iX", "iX", "electric", "X SERIES / ELECTRIC", 2021, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "I20", "Elektr SUV", "Ikki motorli elektr tizim", "iX 2021-yilda BMWning elektr flagmani sifatida taqdim etildi.", "iX xDrive50 ning 105.6 kWh batareyasi 600 km dan ortiq masofani ta’minlaydi.", "ix", 523, 3.8],

    ["BMW i3 (I01)", "i3", "electric", "ELECTRIC", 2013, "Leipzig", "Germaniya", "BMW Group Plant Leipzig", "I01", "Xetchbek", "Elektr motor; keyinchalik plagin-gibrid", "i3 2013-yilda BMWning ilk ommaviy elektromobili bo‘lib, Leipzigda yig‘ilgan.", "i3 uglerod tolali yengil kuzovga ega; ishlab chiqarish 2022-yilda yakunlangan.", "i3", 170, 7.2],
    ["BMW i4", "i4", "electric", "ELECTRIC", 2021, "Myunxen", "Germaniya", "BMW Group Plant Munich", "G26", "Gran Coupe", "Elektr motor (eDrive)", "i4 2021-yilda chiqqan va BMWning ilk elektr Gran Coupe modelidir.", "i4 M50 ikki motorli tizim bilan 536 kuch ishlab chiqaradi.", "i4", 536, 3.7],
    ["BMW i5", "i5", "electric", "ELECTRIC", 2023, "Dingolfing, Shenyang", "Germaniya, Xitoy", "Dingolfing zavodi; BMW Brilliance Shenyang", "G60", "Sedan", "Elektr motor (eDrive)", "i5 2023-yilda 5 seriyasining elektr versiyasi sifatida taqdim etildi.", "i5 M60 xDrive 601 kuch va 3.8 soniyada 100 km/soatga yetadi.", "i5", 601, 3.8],
    ["BMW i7", "i7", "electric", "ELECTRIC", 2022, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "G70", "Hashamatli sedan", "Ikki motorli elektr tizim", "i7 2022-yilda BMWning elektr flagman sedani sifatida chiqqan.", "i7 xDrive60 ning 101.7 kWh batareyasi 625 km gacha yurish imkonini beradi.", "i7", 544, 4.5],
    ["BMW i8", "i8", "electric", "ELECTRIC", 2014, "Leipzig", "Germaniya", "BMW Group Plant Leipzig", "I12 / I15", "Sport kupe", "Plagin-gibrid: R3 turbo + elektr", "i8 2014-yilda chiqqan va BMWning eng mashhur plagin-gibrid sport avtomobiliga aylangan.", "i8 uglerod tolali kuzovga ega bo‘lib, 2018-yilda kabriolet versiyasi ham chiqqan.", "i8", 369, 4.4],

    ["BMW 7 Series E32", "7 Series", "other", "7 SERIES", 1986, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "E32", "Hashamatli sedan", "R6/V8 benzin", "E32 7 seriyasining ikkinchi avlodi bo‘lib, zamonaviy hashamatli sedan standartlarini belgilagan.", "E32 750i dunyodagi ilk elektron cheklangan V8 dvigatelli sedanlardan biri edi.", "s7", 300, 7.4],
    ["BMW 1 Series", "1 Series", "other", "1 SERIES", 2004, "Regensburg, Myunxen", "Germaniya", "Regensburg va Munich zavodlari", "E81 / F20 / F70", "Xetchbek", "R3/R4 benzin, R4 dizel", "1 seriyasi 2004-yilda BMWning eng kichik modeli sifatida chiqqan.", "Hozirgi F70 avlodi 2024-yildan ishlab chiqariladi.", "s1", 300, 5.4],
    ["BMW 2 Series", "2 Series", "other", "2 SERIES", 2014, "Regensburg", "Germaniya", "BMW Group Plant Regensburg", "F22 / G42", "Kupe, aktiv kabriolet", "R4/R6 benzin, R4 dizel", "2 seriyasi 2014-yilda 1 seriyasi kupesining o‘rnini egalladi.", "M240i xDrive 374 kuchli R6 dvigatel bilan ixcham sport kupega aylangan.", "s2", 374, 4.7],
    ["BMW 4 Series", "4 Series", "other", "4 SERIES", 2013, "Regensburg, Dingolfing", "Germaniya", "Regensburg va Dingolfing zavodlari", "F32 / G22", "Kupe, kabriolet, Gran Coupe", "R4/R6 benzin, R4 dizel", "4 seriyasi 2013-yilda 3 seriyasi kupesidan mustaqil modelga ajralib chiqqan.", "G22 kattalar bilan ajralib turadigan panjara dizayni bilan tanilgan.", "s4", 374, 4.5],
    ["BMW Z4", "Z4", "other", "Z SERIES", 2002, "Regensburg, Spartanburg", "Germaniya, AQSH", "Regensburg; Spartanburg (eyngi avlodlar)", "E85 / E89 / G29", "Rodster", "R6 benzin", "Z4 2002-yilda BMWning ikki o‘rindiqli rodsteri sifatida chiqqan.", "Yangi Z4 Toyota Supra bilan bir platformada yaratilgan.", "z4", 340, 4.8],
    ["BMW 8 Series", "8 Series", "other", "8 SERIES", 1989, "Dingolfing", "Germaniya", "BMW Group Plant Dingolfing", "E31 / G14 / G15 / G16", "Gran Coupe, kupe, kabriolet", "V12/V8 benzin", "8 seriyasi 1989-yilda BMWning eng qimmat va texnologik flagman kupesi edi.", "E31 850CSi dunyodagi eng mashhur V12 sport kupelaridan biri.", "s8", 530, 3.9]
  ];

  const CARS = carRows.map((r) => ({
    name: r[0], code: r[1], cat: r[2], series: r[3], year: r[4], city: r[5], country: r[6],
    plants: r[7], gen: r[8], body: r[9], engine: r[10], story: r[11], fact: r[12],
    image: r[13], power: r[14], accel: r[15],
    tags: [r[2], ...(r[1] === "iX" ? ["x-series"] : []), ...(r[2] === "electric" ? ["electric"] : [])]
  }));
  const carByCode = (code) => CARS.find((c) => c.code === code);

  /* ---------- Other content data ---------- */
  const HISTORY = [
    ["1916", "Tashkil topgan yil", "BMW 1916-yil 7-martda Myunxenda tashkil etildi. Dastlab kompaniya samolyot dvigatellarini ishlab chiqargan.", "ASOS"],
    ["Myunxen", "Tashkil topgan shahar", "Kompaniyaning tug‘ilgan shahri — Germaniyaning Bavariya shtati poytaxti Myunxen. Bosh qarorgoh va muzey ham shu yerda.", "LOKATSIYA"],
    ["Germaniya", "Davlat", "BMW Bavariyada tug‘ilgan va butun dunyoga Germaniya muhandisligi timsoli sifatida tanilgan.", "MAMLAVAT"],
    ["Bayerische Motoren Werke", "To‘liq nomi", "Nomi so‘zma-so‘z 'Bavariya motor zavodlari' degan ma’noni anglatadi. Qisqartmasi — BMW.", "NOM"],
    ["Rivojlanish tarixi", "Samolyot dvigatelidan avtomobilgacha", "Birinchi jahon urushida BMW samolyot dvigatellari bilan mashhur bo‘ldi. 1920-yillarda mototsikl, keyin avtomobil ishlab chiqarishga o‘tdi.", "RIVOJLANISH"],
    ["Birinchi mahsulotlar", "Dvigatel va mototsikl", "BMW ning dastlabki mahsulotlari samolyot dvigatellari va 1923-yildagi R32 mototsikli bo‘lgan. R32 zamonaviy mototsikl konstruksiyasining asosini qo‘ygan.", "MAHSULOT"],
    ["Birinchi avtomobil", "BMW Dixi 3/15 (1929)", "BMW 1928-yilda Dixi kompaniyasini sotib oldi va 1929-yilda o‘zining ilk avtomobili — Dixi 3/15 DA-1ni chiqardi.", "AVTOMOBIL"],
    ["Logotip tarixi", "Ko‘k va oq disk", "Logotip 1917-yilda Rapp Motorenwerke belgisidan kelib chiqqan. Ko‘k-oq bo‘laklar Bavariya ranglari va aylanuvchi pervane tasviridir.", "IDENTITET"],
    ["Dunyoga mashhurlik", "M seriyasi va global bozor", "1972-yilda BMW Motorsport tashkil etildi. 2002 turbo, M3 va 3 seriyasi brendni butun dunyoda mashhur qildi.", "OBRO"],
    ["Zamonaviy texnologiyalar", "Elektr va raqamli davr", "Bugun BMW TwinPower Turbo, xDrive, iDrive, ConnectedDrive hamda i seriyali elektr avtomobillari bilan mashhur.", "KELAJAK"]
  ];

  const TIMELINE = [
    [1916, "Kompaniya tug‘ildi", "Myunxenda Bayerische Motoren Werke asos solindi."],
    [1923, "R32 mototsikli", "Birinchi BMW mototsikli muhandislik obro‘sini oshirdi."],
    [1929, "Dixi 3/15", "BMWning birinchi avtomobili ishlab chiqarildi."],
    [1936, "BMW 326", "Yangi kuzov tili va R6 dvigatel davri boshlandi."],
    [1955, "BMW 502", "V8 dvigatelli hashamatli sedan taqdim etildi."],
    [1972, "BMW Motorsport", "M bo‘limi tashkil topdi; 2002 turbo chiqqan yil."],
    [1977, "7 seriyasi", "BMW hashamatli sedanlar bozoriga kirdi."],
    [1999, "BMW X5", "Brendning ilk SUVi Spartanburgda ishlab chiqarildi."],
    [2013, "BMW i3", "Birinci ommaviy elektromobil Leipzigda tug‘ildi."],
    [2022, "i7 va XM", "Elektr flagmani va birinchi mustaqil M SUV chiqqan yil."]
  ];

  const M_FEATURES = [
    ["Motorsport merosi", "1972-yildan beri poyga texnologiyalari yo‘l avtomobillariga o‘tkazilib keladi."],
    ["Yuqori unumli dvigatellar", "S55, S58, S63 kabi dvigatellar yuqori aylantirish va turboga ega."],
    ["Sport dizayni", "Keng havo kirishlari, diffuzor va M ko‘k/Red qizil aksentlari."],
    ["M xDrive", "Orqa g‘ildiraklarga ustunlik beruvchi aqlli to‘rt g‘ildirakli tizim."],
    ["Yengil konstruksiya", "Uglerod tolali tom, sport o‘rindiqlari va optimallashtirilgan shassi."]
  ];

  const FACTORIES = [
    ["Munich", "Germaniya", "1916", "1 seriyasi, 3 seriyasi, M3, M4", "BMW tug‘ilgan shahar; bosh qarorgoh, muzey va 4 silindrli dvigatel zavodi shu yerda.", "munichCity", "Myunxen"],
    ["Dingolfing", "Germaniya", "1965", "5, 7 seriyalari, M5, i7, i5", "BMWning eng katta germaniya zavodlaridan biri; katta sedanlar va elektr flagmanlar shu yerda yig‘iladi.", "dingolfing", "Dingolfing"],
    ["Regensburg", "Germaniya", "1964", "1, 2, 3, X1, X2, X3", "Zavod yuqori moslashuvchanligi bilan mashhur — bir necha model bir liniyada ishlab chiqariladi.", "regensburg", "Regensburg"],
    ["Leipzig", "Germaniya", "2001", "i3, i8, 1 seriyasi", "BMWning birinchi 'yashil' zavodi: i3 va i8 aynan shu yerda tug‘ilgan.", "leipzig", "Leypsig"],
    ["Spartanburg", "AQSH", "1994", "X3, X5, X6, X7, XM", "Dunyodagi eng katta BMW zavodi; barcha katta SUVlar AQSHda yig‘iladi.", "spartanburg", "Spartanburg"],
    ["Shenyang", "Xitoy", "1994", "3, 5 seriyalari, X1, X3, i5", "BMW Brilliance qo‘shma korxonasi Xitoy bozori uchun keng modellar ishlab chiqaradi.", "shenyang", "Shenyang"],
    ["San Luis Potosí", "Meksika", "2014", "3 seriyasi, M2", "Zamonaviy zavod 2022-yildan yangi M2 avlodini ham ishlab chiqaradi.", "sanLuis", "San Luis Potosí"]
  ];

  const TECHS = [
    ["TwinPower Turbo", "Turbo, to‘g‘ridan-to‘g‘ri inyeksiya va o‘zgaruvchan klapan vaqti birgalikda kuch va samaradorlikni oshiradi.", "m5", "DVIGATEL"],
    ["BMW xDrive", "Elektron boshqariladigan to‘rt g‘ildirakli tizim tortishish va barqarorlikni yo‘l sharoitiga qarab sozlaydi.", "xdrive", "SHassi"],
    ["EfficientDynamics", "Energiya tiklash, start-stop va yengil konstruksiya orqali yoqilg‘i sarfini kamaytiradi.", "g20", "SAMARADORLIK"],
    ["BMW iDrive", "1998-yilda paydo bo‘lgan markaziy boshqaruv tizimi bugun sensorli ekran, tugma va ovoz bilan boshqariladi.", "idrive", "INTERFEYS"],
    ["ConnectedDrive", "Navigatsiya, masofaviy xizmatlar, smartfon integratsiyasi va haydovchi yordamchilarini birlashtiradi.", "i7", "RAQAMLI"],
    ["M Performance", "M bo‘limining dvigatel, tormoz, shassi va aerodinamika bo‘yicha yuqori unumli echimlari.", "m8", "SPORT"],
    ["Elektr texnologiyalari", "eDrive motorlari, yuqori voltli batareyalar va 350 kW gacha tez zaryadlash imkoniyati.", "i4", "ELEKTR"],
    ["Xavfsizlik tizimlari", "Aktiv haydovchi yordamchilari, kamera va radarlar, kuchli kuzov konstruksiyasi va havo yostig‘lari.", "x5", "XAVFSIZLIK"]
  ];

  const LOGO_ERAS = [
    ["1917–1918", "Birinchi belgi", "Rapp Motorenwerke logotipi — ot degan so‘z va halqa. BMW kelajakdagi logotipining asosi shu yerda shakllangan.", ""],
    ["1918–1923", "Ko‘k-oq disk", "Bavariya ranglari va samolyot pervanesi tasviri birlashtirilib, dumaloq BMW belgisi yaratildi.", ""],
    ["1923–1950", "Mototsikl davri", "Logotip mototsikllarda keng tarqaldi; harflar va halqa proporsiyalari bir necha bor o‘zgartirildi.", ""],
    ["1950–2020", "Zamonaviy klassika", "Qora fondli ko‘k-oq kvadrantlar va oq 'BMW' yozuvi 100 yil davomida deyarli o‘zgarmadi.", ""],
    ["2021–hozirgi", "Yangi BMW Group logotipi", "2021-yilda shaffof fond va yangi tipografiya joriy etildi; klassikroundel esa brend belgisi bo‘lib qoldi.", "logo-card--modern"]
  ];

  const GALLERY = [
    ["m5", "BMW M5", "G90 · 2023"],
    ["m4", "BMW M4", "G82 · 2020"],
    ["m3", "BMW M3", "G80 · 2021"],
    ["x6", "BMW X6", "G06 · 2019"],
    ["x7", "BMW X7", "G07 · 2018"],
    ["i8", "BMW i8", "I12 · 2014"],
    ["s7", "BMW 7 Series", "G11 · 2017"],
    ["xm", "BMW XM", "G09 · 2022"]
  ];

  const FACTS = [
    "BMW 1916-yilda samolyot dvigatelli kompaniya sifatida tashkil etilgan.",
    "Birinchi BMW avtomobili 1929-yildagi Dixi 3/15 bo‘lgan.",
    "BMW logotipidagi ko‘k-oq ranglar Bavariya bayrog‘idan olingan.",
    "Logotip aylanuvchi samolyot pervanesini ham anglatadi.",
    "BMW R32 mototsikli 1923-yilda chiqqan va zamonaviy mototsikl asosini qo‘ygan.",
    "BMW Motorsport bo‘limi 1972-yilda tashkil etilgan.",
    "Birinchi M3 1986-yilda E30 kuzovida chiqqan.",
    "BMW M5 dunyodagi eng mashhur yuqori unumli sedanlardan biri.",
    "BMW X5 1999-yilda chiqqan va brendning ilk SUVi bo‘lgan.",
    "Spartanburg zavodi dunyodagi eng katta BMW zavodidir.",
    "BMW Group 1994-yilda Rolls-Royce brendini sotib olgan.",
    "BMW i3 2013-yilda birinchi ommaviy elektromobil bo‘lgan.",
    "BMW i8 uglerod tolali kuzov va plagin-gibrid dvigatelga ega.",
    "BMW TwinPower Turbo dvigatellari 2000-yillarning oxirida joriy etilgan.",
    "BMW xDrive tizimi ilk bor 2003-yilda X3 va 5 seriyasida paydo bo‘lgan.",
    "BMW muzeyi Myunxenda joylashgan va har yili millionlab mehmon qabul qiladi.",
    "BMW 801 samolyot dvigateli Ikkinchi jahon urushida keng ishlatilgan.",
    "Yangi BMW logotipi 2021-yilda taqdim etilgan."
  ];

  const QUIZ = [
    { q: "BMW kompaniyasi qaysi yilda tashkil etilgan?", o: ["1916", "1928", "1936", "1945"], a: 0, e: "BMW 1916-yil 7-martda Myunxenda tashkil etilgan." },
    { q: "BMW qaysi shaharda tashkil topgan?", o: ["Berlin", "Myunxen", "Gamburg", "Regensburg"], a: 1, e: "Kompaniyaning tug‘ilgan shahri — Myunxen, Bavariya." },
    { q: "BMW ning to‘liq nomi nima?", o: ["Bayerische Motoren Werke", "Bavarian Motor Works", "Berliner Motoren Werke", "Bayerische Maschinen Werke"], a: 0, e: "Bayerische Motoren Werke — 'Bavariya motor zavodlari'." },
    { q: "BMW ning birinchi avtomobili qaysi?", o: ["BMW 327", "BMW Dixi 3/15", "BMW 2002", "BMW 501"], a: 1, e: "1929-yildagi BMW Dixi 3/15 kompaniyaning ilk avtomobilidir." },
    { q: "Birinchi BMW mototsikli qaysi yilda chiqqan?", o: ["1916", "1923", "1939", "1955"], a: 1, e: "BMW R32 mototsikli 1923-yilda taqdim etilgan." },
    { q: "BMW Motorsport bo‘limi qachon tashkil etilgan?", o: ["1962", "1972", "1982", "1992"], a: 1, e: "BMW Motorsport 1972-yilda tashkil etilgan." },
    { q: "Birinchi BMW M3 qaysi kuzov avlodida chiqqan?", o: ["E21", "E30", "E36", "E46"], a: 1, e: "Birinchi M3 1986-yilda E30 asosida yaratilgan." },
    { q: "BMW ning birinchi SUV modeli qaysi?", o: ["X1", "X3", "X5", "X7"], a: 2, e: "BMW X5 1999-yilda chiqqan va brendning ilk SUVi bo‘lgan." },
    { q: "BMW X5 qaysi mamlakatda ishlab chiqariladi?", o: ["Germaniya", "AQSH", "Xitoy", "Meksika"], a: 1, e: "X5 AQSHning Spartanburg zavodida yig‘iladi." },
    { q: "BMW i3 birinchi marta qaysi yilda chiqqan?", o: ["2011", "2013", "2015", "2017"], a: 1, e: "BMW i3 2013-yilda Leipzigda ishlab chiqarila boshlangan." },
    { q: "BMW logotipidagi ko‘k va oq ranglar nimani anglatadi?", o: ["Bavariya ranglari", "Germaniya bayrog‘i", "M seriyasi ranglari", "Elektr energiyasi"], a: 0, e: "Ko‘k-oq bo‘laklar Bavariya bayrog‘idan kelgan." },
    { q: "BMW xDrive nima?", o: ["Dvigatel tizimi", "To‘rt g‘ildirakli boshqaruv tizimi", "Ko‘ngilochar tizim", "Tormoz tizimi"], a: 1, e: "xDrive — aqlli to‘rt g‘ildirakli tortish tizimi." },
    { q: "BMW iDrive qachon joriy etilgan?", o: ["1988", "1998", "2008", "2018"], a: 1, e: "iDrive tizimi 1998-yilda taqdim etilgan." },
    { q: "BMW XM qaysi zavodda ishlab chiqariladi?", o: ["Dingolfing", "Regensburg", "Spartanburg", "Leipzig"], a: 2, e: "XM AQSHning Spartanburg zavodida yig‘iladi." },
    { q: "Yangi BMW Group logotipi qaysi yilda taqdim etilgan?", o: ["2016", "2019", "2021", "2024"], a: 2, e: "Yangi logotip 2021-yilda e’lon qilingan." }
  ];

  /* ---------- HTML builders ---------- */
  const metaCell = (label, value, wide = false) =>
    `<div class="meta-cell${wide ? " meta-cell--wide" : ""}"${micro()}><span${micro()}>${esc(label)}</span><strong${micro()} title="${esc(value)}">${esc(value)}</strong></div>`;

  const reveal = (kind, delay = 0) => `data-reveal="${kind}" style="transition-delay:${delay}ms"`;

  /* 120 unique animations — every data element receives its own name + delay */
  const ANIM_COUNT = 120;
  let animCounter = 0;
  const micro = () => {
    const n = animCounter++;
    const name = "bwAnim" + String((n % ANIM_COUNT) + 1).padStart(3, "0");
    const delay = ((n % 9) * 0.06).toFixed(2);
    return ` data-anim style="--anim:${name};--delay:${delay}s"`;
  };

  /* Each car card gets its own image entrance animation (1...8) */
  let carAnimIndex = 0;

  function carCard(car, className = "", delay = 0) {
    const anim = carAnimIndex++ % 8;
    const revealKinds = ["zoom", "up", "left", "right", "flip"];
    return `<article class="card car-card car-card--a${anim + 1} ${className} tilt" ${reveal(revealKinds[anim % 5], delay)} data-code="${esc(car.code)}">
      <div class="car-card__media">
        <img src="${img(car.image, 900)}" data-label="${esc(car.name)}" alt="${esc(car.name)}" loading="lazy">
        <span class="card__year-badge"${micro()}>${car.year}</span>
        <span class="car-card__series"${micro()}>${esc(car.series)}</span>
      </div>
      <div class="car-card__body">
        <h3 class="car-card__title"${micro()}>${esc(car.name)}</h3>
        <p class="car-card__subtitle"${micro()}>${esc(car.gen)} · ${esc(car.body)}</p>
        <div class="meta-grid">
          ${metaCell("Birinchi yili", car.year + "-yil")}
          ${metaCell("Avlod", car.gen)}
          ${metaCell("Shahar", car.city)}
          ${metaCell("Davlat", car.country)}
          ${metaCell("Zavod", car.plants, true)}
          ${metaCell("Kuzov turi", car.body, true)}
          ${metaCell("Dvigatel", car.engine, true)}
        </div>
        <p class="car-card__story"${micro()}>${esc(car.story)}</p>
        <p class="car-card__fact"${micro()}>✦ ${esc(car.fact)}</p>
        <div class="car-card__foot"${micro()}>
          <span class="car-card__code"${micro()}>${esc(car.code.toUpperCase())} · ${car.power} HP</span>
          <button type="button" class="detail-btn"${micro()} data-detail="${esc(car.code)}">Batafsil →</button>
        </div>
      </div>
    </article>`;
  }

  function renderStaticSections() {
    $("#historyGrid").innerHTML = HISTORY.map((h, i) => `
      <article class="card history-card" ${reveal("up", (i % 3) * 90)}>
        <span class="card__number"${micro()}>${esc(h[0])}</span>
        <h3 class="card__title"${micro()}>${esc(h[1])}</h3>
        <p class="card__text"${micro()}>${esc(h[2])}</p>
        <span class="history-card__tag"${micro()}>${esc(h[3])}</span>
      </article>`).join("");

    $("#timelineTrack").innerHTML = TIMELINE.map((t, i) => `
      <div class="timeline-item" ${reveal(i % 2 ? "right" : "left", i * 60)}>
        <div class="timeline-item__dot"${micro()}></div>
        <div class="timeline-item__year"${micro()}>${t[0]}</div>
        <h3 class="timeline-item__title"${micro()}>${esc(t[1])}</h3>
        <p class="timeline-item__text"${micro()}>${esc(t[2])}</p>
      </div>`).join("");

    $("#catalogGrid").innerHTML = CARS.map((c, i) => carCard(c, "", (i % 4) * 70)).join("");

    $("#mFeatures").innerHTML = M_FEATURES.map((f, i) => `
      <div class="feature-box" ${reveal("up", i * 70)}><strong${micro()}>${esc(f[0])}</strong><span${micro()}>${esc(f[1])}</span></div>`).join("");
    $("#mGrid").innerHTML = CARS.filter((c) => c.cat === "m-series").map((c, i) => carCard(c, "m-card", (i % 3) * 90)).join("");
    $("#xGrid").innerHTML = ["X1", "X2", "X3", "X4", "X5", "X6", "X7", "iX"].map((code, i) => carCard(carByCode(code), "x-card", (i % 3) * 80)).join("");
    $("#evGrid").innerHTML = ["i3", "i4", "i5", "i7", "iX", "i8"].map((code, i) => carCard(carByCode(code), "ev-card", (i % 3) * 80)).join("");

    $("#factoryGrid").innerHTML = FACTORIES.map((f, i) => `
      <article class="card factory-card tilt" ${reveal(i % 2 ? "right" : "left", (i % 3) * 80)}>
        <div class="factory-card__media">
          <img src="${img(f[5], 900)}" data-label="${esc(f[0])}" alt="${esc(f[0])} zavodi" loading="lazy">
          <span class="factory-card__flag"${micro()}>${esc(f[1].toUpperCase())}</span>
        </div>
        <div class="factory-card__body">
          <h3 class="factory-card__title"${micro()}>${esc(f[0])}</h3>
          <p class="factory-card__country"${micro()}>${esc(f[1])}</p>
          <div class="factory-card__row"><b${micro()}>Ochilgan yili</b><span${micro()}>${esc(f[2])}</span></div>
          <div class="factory-card__row"><b${micro()}>Mahsulotlar</b><span${micro()}>${esc(f[3])}</span></div>
          <div class="factory-card__fact"${micro()}>✦ ${esc(f[4])}</div>
        </div>
      </article>`).join("");

    $("#techGrid").innerHTML = TECHS.map((t, i) => `
      <article class="card tech-card tilt" ${reveal(i % 3 === 0 ? "up" : i % 3 === 1 ? "left" : "right", (i % 3) * 90)}>
        <div class="tech-card__media"><img src="${img(t[2], 700)}" data-label="${esc(t[0])}" alt="${esc(t[0])}" loading="lazy"></div>
        <div class="tech-card__body">
          <span class="card__icon"${micro()}>${String(i + 1).padStart(2, "0")}</span>
          <h3${micro()}>${esc(t[0])}</h3>
          <p${micro()}>${esc(t[1])}</p>
          <span class="tech-card__tag"${micro()}>${esc(t[3])}</span>
        </div>
      </article>`).join("");

    $("#logoGrid").innerHTML = LOGO_ERAS.map((l, i) => `
      <article class="card logo-card ${l[3]}" ${reveal("flip", i * 90)}>
        <div class="logo-card__visual"${micro()} aria-hidden="true"><i></i><i></i><b></b></div>
        <span class="logo-card__years"${micro()}>${esc(l[0])}</span>
        <h3${micro()}>${esc(l[1])}</h3>
        <p${micro()}>${esc(l[2])}</p>
      </article>`).join("");

    $("#galleryGrid").innerHTML = GALLERY.map((g, i) => `
      <button type="button" class="gallery-item" data-gallery="${i}" ${reveal(i % 2 ? "right" : "left", (i % 4) * 70)} aria-label="${esc(g[1])} rasmini ochish">
        <img src="${img(g[0], 1100)}" data-label="${esc(g[1])}" alt="${esc(g[1])}" loading="lazy">
        <span class="gallery-item__overlay"><span${micro()}><strong${micro()}>${esc(g[1])}</strong><br><small${micro()}>${esc(g[2])}</small></span><span class="gallery-item__zoom"${micro()}>＋</span></span>
      </button>`).join("");

    $("#factsGrid").innerHTML = FACTS.map((f, i) => `
      <article class="card fact-card" ${reveal(i % 4 === 0 ? "zoom" : i % 4 === 1 ? "up" : i % 4 === 2 ? "left" : "right", (i % 4) * 80)}>
        <span class="fact-card__num"${micro()}>FACT ${String(i + 1).padStart(2, "0")}</span>
        <p${micro()}>${esc(f)}</p>
      </article>`).join("");
  }

  /* ---------- Scroll reveal, tilt, parallax, counters ---------- */
  function initReveal() {
    const items = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    items.forEach((el) => obs.observe(el));
  }

  function initTilt() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    $$(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-10px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  function initParallax() {
    const hero = $(".hero");
    const content = $(".hero__content");
    if (!hero || !content) return;
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        content.style.transform = `translateY(${y * 0.14}px)`;
        content.style.opacity = String(Math.max(0.1, 1 - y / (window.innerHeight * 1.1)));
        ticking = false;
      });
    }, { passive: true });
  }

  function animateCounters() {
    $$("[data-count]").forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.textContent.includes("+") ? "+" : "";
      const start = performance.now();
      const dur = 1500;
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- Navigation & scroll UI ---------- */
  function initNavigation() {
    const navbar = $("#navbar");
    const toggle = $("#navToggle");
    const menu = $("#navMenu");
    const toTop = $("#toTop");
    const progress = $("#scrollProgress");

    const closeMenu = () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    };
    toggle.addEventListener("click", () => {
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("no-scroll", open);
    });
    $$(".nav-link").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains("is-open")) closeMenu();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
    $$("[data-scroll-to]").forEach((btn) => btn.addEventListener("click", () => {
      const target = $(btn.dataset.scrollTo);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        closeMenu();
      }
    }));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        navbar.classList.toggle("is-scrolled", y > 40);
        toTop.classList.toggle("is-visible", y > 600);
        progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    if ("IntersectionObserver" in window) {
      const sections = $$("main section[id]");
      const navObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          $$(".nav-link").forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id));
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach((s) => navObs.observe(s));
    }
  }

  function initLoader() {
    const loader = $("#loader");
    const fill = $("#loaderFill");
    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(pct + Math.random() * 14 + 4, 92);
      fill.style.width = pct + "%";
    }, 120);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      fill.style.width = "100%";
      setTimeout(() => {
        loader.classList.add("is-hidden");
        animateCounters();
      }, 420);
    };
    window.addEventListener("load", finish);
    setTimeout(finish, 2600);
  }

  /* ---------- Catalog filters ---------- */
  function initCatalog() {
    const cards = $$("#catalogGrid .car-card");
    const chips = $$("#catalogFilters .chip");
    const search = $("#catalogSearch");
    const count = $("#catalogCount");
    const empty = $("#catalogEmpty");
    let active = "all";

    const apply = () => {
      const term = search.value.trim().toLocaleLowerCase("uz");
      let shown = 0;
      cards.forEach((card) => {
        const car = carByCode(card.dataset.code);
        const matchCat = active === "all" || car.tags.includes(active);
        const haystack = [car.name, car.code, car.gen, car.city, car.engine, car.body].join(" ").toLocaleLowerCase("uz");
        const matchTerm = !term || haystack.includes(term);
        const visible = matchCat && matchTerm;
        card.hidden = !visible;
        if (visible) shown++;
      });
      count.textContent = `${shown} ta model ko‘rsatilmoqda / jami ${CARS.length} ta`;
      empty.hidden = shown !== 0;
      $("#catalogGrid").hidden = shown === 0;
      initReveal();
    };
    chips.forEach((chip) => chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      active = chip.dataset.filter;
      apply();
    }));
    search.addEventListener("input", apply);
    $("#resetFilters").addEventListener("click", () => {
      chips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "all"));
      active = "all";
      search.value = "";
      apply();
    });
    apply();
  }

  /* ---------- Car detail modal ---------- */
  function initCarModal() {
    const modal = $("#carModal");
    const content = $("#carModalContent");
    const open = (code) => {
      const c = carByCode(code);
      if (!c) return;
      content.innerHTML = `
        <div class="modal-hero"><img src="${img(c.image, 1400)}" data-label="${esc(c.name)}" alt="${esc(c.name)}"><h3 id="carModalTitle"${micro()}>${esc(c.name)}</h3></div>
        <div class="modal-content">
          <div class="meta-grid">
            ${metaCell("Birinchi ishlab chiqarilgan yili", c.year + "-yil")}
            ${metaCell("Avlod", c.gen)}
            ${metaCell("Ishlab chiqarilgan shahar", c.city)}
            ${metaCell("Davlat", c.country)}
            ${metaCell("Zavod nomi", c.plants, true)}
            ${metaCell("Kuzov turi", c.body, true)}
            ${metaCell("Dvigatel turi", c.engine, true)}
            ${metaCell("Quvvat", c.power + " HP")}
            ${metaCell("0–100 km/soat", c.accel + " s")}
          </div>
          <h4${micro()}>Qisqacha tarixi</h4><p${micro()}>${esc(c.story)}</p>
          <h4${micro()}>Qiziqarli ma'lumot</h4><p${micro()}>✦ ${esc(c.fact)}</p>
        </div>`;
      modal.hidden = false;
      document.body.classList.add("no-scroll");
      $(".modal__close", modal).focus();
    };
    const close = () => { modal.hidden = true; document.body.classList.remove("no-scroll"); };
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-detail]");
      if (btn) open(btn.dataset.detail);
      if (e.target.closest("[data-close-modal]")) close();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });
  }

  /* ---------- Gallery lightbox ---------- */
  function initGallery() {
    const box = $("#lightbox");
    const image = $("#lightboxImage");
    const caption = $("#lightboxCaption");
    let index = 0;
    const show = (i) => {
      index = (i + GALLERY.length) % GALLERY.length;
      const g = GALLERY[index];
      image.src = img(g[0], 1600);
      image.dataset.label = g[1];
      image.alt = g[1];
      caption.textContent = `${g[1]} — ${g[2]} (${index + 1}/${GALLERY.length})`;
    };
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery]");
      if (btn) {
        show(parseInt(btn.dataset.gallery, 10));
        box.hidden = false;
        document.body.classList.add("no-scroll");
        return;
      }
      if (e.target === box) close();
    });
    const close = () => { box.hidden = true; document.body.classList.remove("no-scroll"); };
    $("#lightboxClose").addEventListener("click", close);
    $("#lightboxPrev").addEventListener("click", () => show(index - 1));
    $("#lightboxNext").addEventListener("click", () => show(index + 1));
    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  /* ---------- Compare ---------- */
  function initCompare() {
    const a = $("#compareA");
    const b = $("#compareB");
    const out = $("#compareResult");
    const options = CARS.map((c) => `<option value="${esc(c.code)}">${esc(c.name)}</option>`).join("");
    a.innerHTML = options;
    b.innerHTML = options;
    a.value = "M5";
    b.value = "M3";

    const run = () => {
      const x = carByCode(a.value);
      const y = carByCode(b.value);
      if (!x || !y) return;
      const rows = [
        ["Model nomi", x.name, y.name],
        ["Chiqqan yili", x.year + "-yil", y.year + "-yil"],
        ["Dvigatel turi", x.engine, y.engine],
        ["Kuzov turi", x.body, y.body],
        ["Ishlab chiqarilgan joyi", x.plants, y.plants],
        ["Avlod", x.gen, y.gen],
        ["Quvvat", x.power + " HP", y.power + " HP", x.power === y.power ? null : x.power > y.power ? 1 : 2],
        ["0–100 km/soat", x.accel + " s", y.accel + " s", x.accel === y.accel ? null : x.accel < y.accel ? 1 : 2],
        ["Asosiy xususiyatlari", x.fact, y.fact]
      ];
      out.innerHTML = `<table class="compare-table">
        <thead><tr><th${micro()}>Ko‘rsatkich</th><th${micro()}>${esc(x.name)}</th><th${micro()}>${esc(y.name)}</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><th${micro()}>${esc(r[0])}</th><td${micro()} class="${r[3] === 1 ? "win" : ""}">${esc(r[1])}</td><td${micro()} class="${r[3] === 2 ? "win" : ""}">${esc(r[2])}</td></tr>`).join("")}</tbody>
      </table>`;
    };
    $("#compareRun").addEventListener("click", run);
    $("#compareSwap").addEventListener("click", () => {
      const v = a.value; a.value = b.value; b.value = v; run();
    });
    a.addEventListener("change", run);
    b.addEventListener("change", run);
    run();
  }

  /* ---------- Quiz ---------- */
  function initQuiz() {
    const body = $("#quizBody");
    const bar = $("#quizProgressBar");
    const counter = $("#quizQuestionCount");
    const live = $("#quizScoreLive");
    let i = 0, score = 0, wrong = 0, answered = false;

    const renderQuestion = () => {
      answered = false;
      counter.textContent = `${i + 1}-savol / ${QUIZ.length}`;
      live.textContent = `${score} ball`;
      bar.style.width = (i / QUIZ.length) * 100 + "%";
      const q = QUIZ[i];
      body.innerHTML = `
        <h3 class="quiz-question"${micro()}>${esc(q.q)}</h3>
        <div class="quiz-options">${q.o.map((o, n) => `<button type="button" class="quiz-option"${micro()} data-answer="${n}">${String.fromCharCode(65 + n)}. ${esc(o)}</button>`).join("")}</div>
        <div id="quizFeedback"></div>`;
      $$(".quiz-option", body).forEach((btn) => btn.addEventListener("click", () => answer(parseInt(btn.dataset.answer, 10))));
    };

    const answer = (n) => {
      if (answered) return;
      answered = true;
      const q = QUIZ[i];
      const correct = n === q.a;
      if (correct) score += 10; else wrong++;
      $$(".quiz-option", body).forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.a) btn.classList.add("is-correct");
        if (idx === n && !correct) btn.classList.add("is-wrong");
      });
      $("#quizFeedback").innerHTML = `
        <div class="quiz-explain">${correct ? "✅ To‘g‘ri! " : "❌ Noto‘g‘ri. "}${esc(q.e)}</div>
        <button type="button" class="btn btn--primary quiz-next" id="quizNext">${i === QUIZ.length - 1 ? "Natijani ko‘rish" : "Keyingi savol"} →</button>`;
      live.textContent = `${score} ball`;
      $("#quizNext").addEventListener("click", () => {
        i++;
        if (i < QUIZ.length) renderQuestion(); else renderResult();
      });
    };

    const renderResult = () => {
      bar.style.width = "100%";
      counter.textContent = "Test yakunlandi";
      const pct = Math.round((score / (QUIZ.length * 10)) * 100);
      const msg = pct >= 90 ? "Ajoyib! Siz haqiqiy BMW mutaxassisisiz." : pct >= 60 ? "Yaxshi natija! BMW haqida yetarli bilimga egasiz." : "Yaxshi boshlang‘ich! Katalog va tarix bo‘limlarini qayta o‘qib, yana sinab ko‘ring.";
      body.innerHTML = `
        <div class="quiz-result">
          <div class="quiz-result__score">${pct}%</div>
          <div class="quiz-result__label">Umumiy natija</div>
          <div class="quiz-result__grid">
            <div class="quiz-result__cell"><strong>${QUIZ.length}</strong><span>Jami savollar</span></div>
            <div class="quiz-result__cell"><strong>${QUIZ.length - wrong}</strong><span>To‘g‘ri javoblar</span></div>
            <div class="quiz-result__cell"><strong>${wrong}</strong><span>Noto‘g‘ri javoblar</span></div>
            <div class="quiz-result__cell"><strong>${score}</strong><span>Umumiy ball</span></div>
          </div>
          <p class="quiz-result__message">${esc(msg)}</p>
          <button type="button" class="btn btn--primary" id="quizRestart">Qayta boshlash ↻</button>
        </div>`;
      $("#quizRestart").addEventListener("click", () => { i = 0; score = 0; wrong = 0; renderQuestion(); });
    };

    renderQuestion();
  }

  /* ---------- Telegram feedback ---------- */
  function initFeedback() {
    const form = $("#telegramForm");
    if (!form) return;
    const nameInput = $("#feedbackName");
    const messageInput = $("#feedbackMessage");
    const status = $("#feedbackStatus");
    const submit = $("#feedbackSubmit");
    const share = $("#feedbackShare");

    const buildText = () => {
      const name = nameInput.value.trim() || "Anonim";
      const message = messageInput.value.trim() || "BMW WORLD haqida fikr";
      return `💬 BMW WORLD fikri\n\n👤 ${name}\n\n${message}\n\n🔗 ${location.href}`;
    };
    const updateShare = () => {
      share.href = "https://t.me/share/url?url=" + encodeURIComponent(location.href) + "&text=" + encodeURIComponent(buildText());
    };
    const setStatus = (text, kind = "") => {
      status.textContent = text;
      status.classList.remove("is-success", "is-error");
      if (kind) status.classList.add(kind);
    };

    nameInput.addEventListener("input", updateShare);
    messageInput.addEventListener("input", updateShare);
    updateShare();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const message = messageInput.value.trim();
      if (message.length < 3) {
        setStatus("Iltimos, kamida 3 ta belgidan iborat fikr yozing.", "is-error");
        messageInput.focus();
        return;
      }

      const originalLabel = submit.textContent;
      submit.disabled = true;
      submit.textContent = "Yuborilmoqda…";
      setStatus("Telegramga yuborilmoqda…");

      try {
        const response = await fetch(
          `https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: TELEGRAM_CONFIG.chatId,
              text: buildText(),
              disable_web_page_preview: true
            })
          }
        );
        const data = await response.json().catch(() => null);
        if (!response.ok || !data || !data.ok) {
          throw new Error(data && data.description ? data.description : "HTTP " + response.status);
        }
        setStatus("✅ Fikringiz Telegramga yuborildi. Rahmat!", "is-success");
        messageInput.value = "";
        updateShare();
      } catch (err) {
        setStatus("❌ Xatolik: " + err.message + ". ", "is-error");
        status.insertAdjacentHTML("beforeend", '<a href="' + share.href + '" target="_blank" rel="noopener noreferrer">Telegram orqali qo‘lda yuborish ↗</a>');
      } finally {
        submit.disabled = false;
        submit.textContent = originalLabel;
      }
    });
  }

  /* ---------- Boot ---------- */
  renderStaticSections();
  initReveal();
  initTilt();
  initParallax();
  initNavigation();
  initLoader();
  initCatalog();
  initCarModal();
  initGallery();
  initCompare();
  initQuiz();
  initFeedback();
})();
