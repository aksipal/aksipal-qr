import type { Business, Menu, MenuCategory, MenuItem } from './types'

/* ===================================================================
   DEMO İŞLETME — "Mavra Kahve & Bistro"
   Ege esintili premium kafe/bistro. (Aşama 2'de Neon'dan gelecek.)
   =================================================================== */

const mavraBusiness: Business = {
  slug: 'mavra',
  name: 'Mavra Kahve & Bistro',
  tagline: {
    tr: 'Sabah kahvesinden gece sofrasına, Ege esintili lezzetler',
    en: 'From morning coffee to late-night dining, flavors with an Aegean breeze',
  },
  theme: 'gold',
  logoText: 'M',
  currencySymbol: '₺',
  phone: '+90 232 000 00 00',
  address: {
    street: 'Alaçatı Mah. Kemalpaşa Cad. No:12',
    district: 'Çeşme',
    city: 'İzmir',
    postalCode: '35930',
    country: 'TR',
    mapUrl: 'https://maps.google.com/?q=Mavra+Kahve+Bistro+Cesme',
  },
  hours: [
    { label: { tr: 'Hafta içi', en: 'Weekdays' }, value: '08:00 – 00:00' },
    { label: { tr: 'Hafta sonu', en: 'Weekend' }, value: '09:00 – 01:00' },
  ],
  social: {
    instagram: 'mavrakahve',
  },
  langs: ['tr', 'en'],
  defaultLang: 'tr',
}

const mavraCategories: MenuCategory[] = [
  { id: 'kahvalti', name: { tr: 'Kahvaltı', en: 'Breakfast' }, icon: 'croissant' },
  { id: 'baslangic', name: { tr: 'Başlangıçlar', en: 'Starters' }, icon: 'soup' },
  { id: 'ana-yemek', name: { tr: 'Ana Yemekler', en: 'Mains' }, icon: 'utensils' },
  { id: 'burger', name: { tr: 'Burger & Sandviç', en: 'Burgers & Sandwiches' }, icon: 'sandwich' },
  { id: 'bowl-salata', name: { tr: 'Bowl & Salatalar', en: 'Bowls & Salads' }, icon: 'salad' },
  { id: 'tatli', name: { tr: 'Tatlılar', en: 'Desserts' }, icon: 'cake' },
  { id: 'sicak-icecek', name: { tr: 'Sıcak İçecekler', en: 'Hot Drinks' }, icon: 'coffee' },
  { id: 'soguk-icecek', name: { tr: 'Soğuk İçecekler', en: 'Cold Drinks' }, icon: 'glass' },
]

const mavraItems: MenuItem[] = [
  // ── KAHVALTI ──────────────────────────────────────────────
  {
    id: 'i01',
    categoryId: 'kahvalti',
    name: { tr: 'Mavra Serpme Kahvaltı (2 Kişilik)', en: 'Mavra Sharing Breakfast (for 2)' },
    desc: {
      tr: 'Köy peynirleri, bal-kaymak, zeytin çeşitleri, ev reçelleri, sahanda yumurta ve sıcak simit',
      en: 'Village cheeses, honey & clotted cream, olives, homemade jams, pan eggs and warm simit',
    },
    price: 780,
    tags: ['popüler', 'vejetaryen'],
    image: 'https://images.unsplash.com/photo-1633040243823-6bf8d4edb0ec?auto=format&fit=crop&w=800&q=80',
    imageHint: 'turkish breakfast spread serpme kahvalti',
    photo: true,
    featured: true,
  },
  {
    id: 'i02',
    categoryId: 'kahvalti',
    name: { tr: 'Sucuklu Menemen', en: 'Menemen with Sucuk' },
    desc: {
      tr: 'Tava menemeni, domates, yeşil biber, sucuk dilimleri ve taze ekmekle',
      en: 'Skillet menemen with tomato, green pepper, sucuk slices and fresh bread',
    },
    price: 245,
    tags: ['popüler'],
    image: 'https://images.unsplash.com/photo-1582492710145-d723e0a219f8?auto=format&fit=crop&w=800&q=80',
    imageHint: 'menemen turkish eggs skillet',
    photo: true,
  },
  {
    id: 'i03',
    categoryId: 'kahvalti',
    name: { tr: 'Avokadolu Tost', en: 'Avocado Toast' },
    desc: {
      tr: 'Ekşi maya ekmeği, ezilmiş avokado, çeri domates, pul biber ve poşe yumurta',
      en: 'Sourdough bread, smashed avocado, cherry tomatoes, chili flakes and poached egg',
    },
    price: 285,
    tags: ['yeni', 'vejetaryen'],
    imageHint: 'avocado toast poached egg sourdough',
  },
  {
    id: 'i04',
    categoryId: 'kahvalti',
    name: { tr: 'Ispanaklı Gözleme', en: 'Spinach Gözleme' },
    desc: {
      tr: 'El açması yufka, taze ıspanak ve lor peyniri harcı, sacda pişmiş',
      en: 'Hand-rolled dough filled with fresh spinach and curd cheese, cooked on a griddle',
    },
    price: 195,
    tags: ['vejetaryen'],
    imageHint: 'gozleme turkish flatbread spinach',
  },
  {
    id: 'i05',
    categoryId: 'kahvalti',
    name: { tr: 'Su Böreği', en: 'Su Böreği (Water Pastry)' },
    desc: {
      tr: 'Katmanlı el açması yufka, beyaz peynir ve maydanoz, fırında altın rengi',
      en: 'Layered hand-rolled pastry with white cheese and parsley, baked golden',
    },
    price: 175,
    tags: ['vejetaryen', 'şefin önerisi'],
    imageHint: 'su boregi turkish layered cheese pastry',
  },
  {
    id: 'i06',
    categoryId: 'kahvalti',
    name: { tr: 'Granola Kasesi', en: 'Granola Bowl' },
    desc: {
      tr: 'Ev yapımı granola, süzme yoğurt, mevsim meyveleri ve çiçek balı',
      en: 'House-made granola, strained yogurt, seasonal fruits and wildflower honey',
    },
    price: 215,
    tags: ['vejetaryen', 'yeni'],
    imageHint: 'granola yogurt bowl fruits',
  },

  // ── BAŞLANGIÇLAR ──────────────────────────────────────────
  {
    id: 'i07',
    categoryId: 'baslangic',
    name: { tr: 'Sigara Böreği', en: 'Cheese Rolls (Sigara Böreği)' },
    desc: {
      tr: 'Çıtır yufka içinde beyaz peynir ve maydanoz, nar ekşili sosla (6 adet)',
      en: 'Crispy rolls filled with white cheese and parsley, with pomegranate dip (6 pcs)',
    },
    price: 185,
    tags: ['vejetaryen', 'popüler'],
    imageHint: 'sigara boregi cheese rolls fried',
  },
  {
    id: 'i08',
    categoryId: 'baslangic',
    name: { tr: 'Humus & Pastırma', en: 'Hummus with Pastırma' },
    desc: {
      tr: 'Tahinli nohut ezmesi, kavrulmuş pastırma, çam fıstığı ve zeytinyağı',
      en: 'Tahini chickpea purée, sautéed pastırma, pine nuts and olive oil',
    },
    price: 235,
    tags: ['şefin önerisi'],
    image: 'https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?auto=format&fit=crop&w=800&q=80',
    imageHint: 'hummus pastirma pine nuts mezze',
    photo: true,
  },
  {
    id: 'i09',
    categoryId: 'baslangic',
    name: { tr: 'Kalamar Tava', en: 'Fried Calamari' },
    desc: {
      tr: 'Çıtır kaplamalı kalamar halkaları, tartar sos ve limonla',
      en: 'Crispy battered calamari rings with tartar sauce and lemon',
    },
    price: 365,
    tags: ['popüler'],
    imageHint: 'fried calamari rings lemon',
  },
  {
    id: 'i10',
    categoryId: 'baslangic',
    name: { tr: 'Acılı Ezme', en: 'Spicy Ezme' },
    desc: {
      tr: 'İnce doğranmış domates, biber, ceviz ve nar ekşisi, bol acılı',
      en: 'Finely chopped tomato, pepper, walnut and pomegranate molasses, extra spicy',
    },
    price: 125,
    tags: ['vegan', 'acı'],
    imageHint: 'ezme spicy tomato salad meze',
  },
  {
    id: 'i11',
    categoryId: 'baslangic',
    name: { tr: 'Fırın Karnabahar', en: 'Roasted Cauliflower' },
    desc: {
      tr: 'Köz karnabahar, tahin sosu, nar taneleri ve nane',
      en: 'Charred cauliflower, tahini sauce, pomegranate seeds and mint',
    },
    price: 205,
    tags: ['vegan', 'glutensiz', 'yeni'],
    imageHint: 'roasted cauliflower tahini pomegranate',
    soldOut: true,
  },
  {
    id: 'i12',
    categoryId: 'baslangic',
    name: { tr: 'Mevsim Çorbası', en: 'Soup of the Day' },
    desc: {
      tr: 'Şefin günlük taze sebzelerle hazırladığı sıcak çorba',
      en: "Chef's daily soup prepared with fresh seasonal vegetables",
    },
    price: 115,
    tags: ['vejetaryen'],
  },

  // ── ANA YEMEKLER ──────────────────────────────────────────
  {
    id: 'i13',
    categoryId: 'ana-yemek',
    name: { tr: 'Izgara Köfte', en: 'Grilled Köfte' },
    desc: {
      tr: 'El yapımı dana köfte, közlenmiş biber, pilav ve ızgara domatesle',
      en: 'Handmade beef köfte with charred pepper, rice pilaf and grilled tomato',
    },
    price: 395,
    tags: ['popüler'],
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80',
    imageHint: 'turkish kofte grilled meatballs rice',
    photo: true,
  },
  {
    id: 'i14',
    categoryId: 'ana-yemek',
    name: { tr: 'Tavuk Şiş', en: 'Chicken Shish' },
    desc: {
      tr: 'Yoğurtlu marine tavuk şiş, közlenmiş sebzeler ve lavaşla',
      en: 'Yogurt-marinated chicken skewers with charred vegetables and lavash',
    },
    price: 375,
    tags: [],
    imageHint: 'chicken shish kebab skewers grilled',
  },
  {
    id: 'i15',
    categoryId: 'ana-yemek',
    name: { tr: 'Levrek Izgara', en: 'Grilled Sea Bass' },
    desc: {
      tr: 'Bütün levrek fileto, zeytinyağlı roka salatası ve limonla',
      en: 'Whole sea bass fillet with olive-oil arugula salad and lemon',
    },
    price: 485,
    tags: ['şefin önerisi', 'glutensiz'],
    image: 'https://images.unsplash.com/photo-1644784643137-b9073dd262f6?auto=format&fit=crop&w=800&q=80',
    imageHint: 'grilled sea bass fillet arugula',
    photo: true,
  },
  {
    id: 'i16',
    categoryId: 'ana-yemek',
    name: { tr: 'Mantı', en: 'Mantı (Turkish Dumplings)' },
    desc: {
      tr: 'El açması kıymalı mantı, sarımsaklı yoğurt ve tereyağlı pul biber sosu',
      en: 'Handmade beef dumplings with garlic yogurt and chili butter sauce',
    },
    price: 285,
    tags: ['popüler'],
    imageHint: 'manti turkish dumplings yogurt',
  },
  {
    id: 'i17',
    categoryId: 'ana-yemek',
    name: { tr: 'Fırın Sebzeli Risotto', en: 'Roasted Vegetable Risotto' },
    desc: {
      tr: 'Kremalı arborio pirinci, fırın sebzeleri ve parmesanla',
      en: 'Creamy arborio rice with roasted vegetables and parmesan',
    },
    price: 315,
    tags: ['vejetaryen', 'glutensiz'],
    imageHint: 'vegetable risotto parmesan',
  },
  {
    id: 'i18',
    categoryId: 'ana-yemek',
    name: { tr: 'Etli Güveç', en: 'Beef Casserole (Güveç)' },
    desc: {
      tr: 'Toprak güveçte yavaş pişmiş dana, patlıcan, biber ve domates',
      en: 'Slow-cooked beef in a clay pot with eggplant, pepper and tomato',
    },
    price: 425,
    tags: ['şefin önerisi'],
    imageHint: 'turkish guvec clay pot beef casserole',
  },

  // ── BURGER & SANDVİÇ ──────────────────────────────────────
  {
    id: 'i19',
    categoryId: 'burger',
    name: { tr: 'Mavra Burger', en: 'Mavra Burger' },
    desc: {
      tr: '180g dana köfte, cheddar, karamelize soğan, özel sos ve patates kızartması',
      en: '180g beef patty, cheddar, caramelized onion, house sauce and fries',
    },
    price: 365,
    tags: ['popüler', 'şefin önerisi'],
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80',
    imageHint: 'gourmet beef burger cheddar fries',
    photo: true,
  },
  {
    id: 'i20',
    categoryId: 'burger',
    name: { tr: 'Acılı Tavuk Burger', en: 'Spicy Chicken Burger' },
    desc: {
      tr: 'Çıtır tavuk göğsü, acı mayonez, turşu ve marul',
      en: 'Crispy chicken breast, spicy mayo, pickles and lettuce',
    },
    price: 325,
    tags: ['acı'],
    imageHint: 'crispy spicy chicken burger',
  },
  {
    id: 'i21',
    categoryId: 'burger',
    name: { tr: 'Mantar & Sebze Burger', en: 'Mushroom & Veggie Burger' },
    desc: {
      tr: 'Nohut-pancar köftesi, ızgara mantar, avokado ve vegan mayonez',
      en: 'Chickpea-beet patty, grilled mushroom, avocado and vegan mayo',
    },
    price: 295,
    tags: ['vegan', 'yeni'],
    imageHint: 'vegan veggie burger mushroom avocado',
  },
  {
    id: 'i22',
    categoryId: 'burger',
    name: { tr: 'Tavuklu Club Sandviç', en: 'Chicken Club Sandwich' },
    desc: {
      tr: 'Izgara tavuk, çıtır pastırma, domates, marul ve mayonez, patatesle',
      en: 'Grilled chicken, crispy pastrami, tomato, lettuce and mayo, with fries',
    },
    price: 305,
    tags: [],
    imageHint: 'chicken club sandwich triple decker fries',
  },
  {
    id: 'i23',
    categoryId: 'burger',
    name: { tr: 'Halloumi & Pesto Sandviç', en: 'Halloumi & Pesto Sandwich' },
    desc: {
      tr: 'Izgara hellim, ev yapımı pesto, közlenmiş biber ve roka, ekşi maya ekmekte',
      en: 'Grilled halloumi, house pesto, roasted pepper and arugula on sourdough',
    },
    price: 285,
    tags: ['vejetaryen', 'yeni'],
    imageHint: 'grilled halloumi pesto sandwich',
  },

  // ── BOWL & SALATALAR ──────────────────────────────────────
  {
    id: 'i24',
    categoryId: 'bowl-salata',
    name: { tr: 'Akdeniz Kasesi', en: 'Mediterranean Bowl' },
    desc: {
      tr: 'Kinoa, nohut, közlenmiş sebze, avokado, zeytin ve tahin sosu',
      en: 'Quinoa, chickpeas, roasted veg, avocado, olives and tahini dressing',
    },
    price: 285,
    tags: ['vegan', 'glutensiz', 'popüler'],
    image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&w=800&q=80',
    imageHint: 'mediterranean quinoa bowl avocado chickpeas',
    photo: true,
  },
  {
    id: 'i25',
    categoryId: 'bowl-salata',
    name: { tr: 'Izgara Tavuklu Sezar', en: 'Grilled Chicken Caesar' },
    desc: {
      tr: 'Marul, ızgara tavuk, kruton, parmesan ve sezar sosu',
      en: 'Romaine, grilled chicken, croutons, parmesan and Caesar dressing',
    },
    price: 295,
    tags: [],
    imageHint: 'caesar salad grilled chicken parmesan',
  },
  {
    id: 'i26',
    categoryId: 'bowl-salata',
    name: { tr: 'Somonlu Poke Kasesi', en: 'Salmon Poke Bowl' },
    desc: {
      tr: 'Marine somon, sushi pirinci, edamame, salatalık, avokado ve soya-susam sosu',
      en: 'Marinated salmon, sushi rice, edamame, cucumber, avocado and soy-sesame sauce',
    },
    price: 425,
    tags: ['şefin önerisi', 'yeni'],
    image: 'https://images.unsplash.com/photo-1597958792579-bd3517df6399?auto=format&fit=crop&w=800&q=80',
    imageHint: 'salmon poke bowl avocado edamame',
    photo: true,
  },
  {
    id: 'i27',
    categoryId: 'bowl-salata',
    name: { tr: 'Mevsim Yeşillikleri', en: 'Garden Greens Salad' },
    desc: {
      tr: 'Karışık yeşillikler, çeri domates, salatalık, ceviz ve nar ekşili sos',
      en: 'Mixed greens, cherry tomato, cucumber, walnut and pomegranate dressing',
    },
    price: 185,
    tags: ['vegan', 'glutensiz'],
    imageHint: 'green garden salad cherry tomato walnut',
  },
  {
    id: 'i28',
    categoryId: 'bowl-salata',
    name: { tr: 'Burrata & Domates', en: 'Burrata & Heirloom Tomato' },
    desc: {
      tr: 'Taze burrata, renkli domatesler, fesleğen, zeytinyağı ve deniz tuzu',
      en: 'Fresh burrata, heirloom tomatoes, basil, olive oil and sea salt',
    },
    price: 345,
    tags: ['vejetaryen', 'şefin önerisi'],
    imageHint: 'burrata heirloom tomato basil salad',
  },

  // ── TATLILAR ──────────────────────────────────────────────
  {
    id: 'i29',
    categoryId: 'tatli',
    name: { tr: 'Künefe', en: 'Künefe' },
    desc: {
      tr: 'Tel kadayıf arasında peynir, şerbet, Antep fıstığı ve dondurma topu',
      en: 'Shredded pastry with cheese, syrup, pistachio and a scoop of ice cream',
    },
    price: 245,
    tags: ['popüler', 'şefin önerisi'],
    image: 'https://images.unsplash.com/photo-1705663106388-6c1c51ff5a8d?auto=format&fit=crop&w=800&q=80',
    imageHint: 'kunefe turkish dessert pistachio cheese',
    photo: true,
  },
  {
    id: 'i30',
    categoryId: 'tatli',
    name: { tr: 'Sufle', en: 'Molten Chocolate Soufflé' },
    desc: {
      tr: 'Akışkan çikolatalı sıcak sufle, vanilyalı dondurma ile',
      en: 'Warm molten chocolate soufflé with vanilla ice cream',
    },
    price: 215,
    tags: ['vejetaryen', 'popüler'],
    imageHint: 'molten chocolate souffle ice cream',
  },
  {
    id: 'i31',
    categoryId: 'tatli',
    name: { tr: 'Fıstıklı Baklava (4 Dilim)', en: 'Pistachio Baklava (4 pcs)' },
    desc: {
      tr: 'Antep fıstıklı katmanlı baklava, kaymak eşliğinde',
      en: 'Layered pistachio baklava served with clotted cream',
    },
    price: 265,
    tags: ['şefin önerisi'],
    imageHint: 'pistachio baklava turkish dessert',
  },
  {
    id: 'i32',
    categoryId: 'tatli',
    name: { tr: 'San Sebastian Cheesecake', en: 'Basque Cheesecake' },
    desc: {
      tr: 'Üzeri karamelize, kremamsı Bask usulü cheesecake',
      en: 'Caramelized-top, creamy Basque-style cheesecake',
    },
    price: 195,
    tags: ['vejetaryen', 'yeni'],
    imageHint: 'basque burnt cheesecake slice',
  },
  {
    id: 'i33',
    categoryId: 'tatli',
    name: { tr: 'Sütlaç', en: 'Baked Rice Pudding (Sütlaç)' },
    desc: {
      tr: 'Fırında üzeri kızarmış geleneksel sütlaç, tarçınla',
      en: 'Oven-baked traditional rice pudding with cinnamon',
    },
    price: 145,
    tags: ['vejetaryen', 'glutensiz'],
    imageHint: 'sutlac turkish rice pudding baked',
  },

  // ── SICAK İÇECEKLER ───────────────────────────────────────
  {
    id: 'i34',
    categoryId: 'sicak-icecek',
    name: { tr: 'Türk Kahvesi', en: 'Turkish Coffee' },
    desc: {
      tr: 'Geleneksel közde pişmiş Türk kahvesi, lokum eşliğinde',
      en: 'Traditional coffee cooked over embers, served with Turkish delight',
    },
    price: 95,
    tags: ['popüler'],
    image: 'https://images.unsplash.com/photo-1658416439082-02fdbf7fb61c?auto=format&fit=crop&w=800&q=80',
    imageHint: 'turkish coffee copper cup lokum',
    photo: true,
  },
  {
    id: 'i35',
    categoryId: 'sicak-icecek',
    name: { tr: 'Espresso', en: 'Espresso' },
    desc: {
      tr: 'Özel kavrum tek shot espresso',
      en: 'Single shot of our specialty house roast',
    },
    price: 80,
    tags: [],
  },
  {
    id: 'i36',
    categoryId: 'sicak-icecek',
    name: { tr: 'Latte', en: 'Caffè Latte' },
    desc: {
      tr: 'Espresso ve kadifemsi buharlanmış süt',
      en: 'Espresso with velvety steamed milk',
    },
    price: 115,
    tags: ['popüler'],
    imageHint: 'latte art coffee cup',
  },
  {
    id: 'i37',
    categoryId: 'sicak-icecek',
    name: { tr: 'Sahlep', en: 'Sahlep' },
    desc: {
      tr: 'Sıcak, kremalı sahlep, üzerine tarçın ve Antep fıstığı',
      en: 'Warm, creamy sahlep topped with cinnamon and pistachio',
    },
    price: 125,
    tags: ['vejetaryen', 'yeni'],
    imageHint: 'sahlep hot drink cinnamon pistachio',
  },
  {
    id: 'i38',
    categoryId: 'sicak-icecek',
    name: { tr: 'Bitki Çayı', en: 'Herbal Tea' },
    desc: {
      tr: 'Ihlamur, ada çayı veya nane-limon seçenekleriyle',
      en: 'Choice of linden, sage or mint-lemon',
    },
    price: 85,
    tags: ['vegan'],
  },

  // ── SOĞUK İÇECEKLER ───────────────────────────────────────
  {
    id: 'i39',
    categoryId: 'soguk-icecek',
    name: { tr: 'Iced Latte', en: 'Iced Latte' },
    desc: { tr: 'Soğuk süt, espresso ve buz', en: 'Cold milk, espresso and ice' },
    price: 120,
    tags: ['popüler'],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    imageHint: 'iced latte glass cold coffee',
    photo: true,
  },
  {
    id: 'i40',
    categoryId: 'soguk-icecek',
    name: { tr: 'Cold Brew', en: 'Cold Brew' },
    desc: {
      tr: '12 saat demlenmiş, yumuşak içimli soğuk kahve',
      en: '12-hour steeped, smooth cold-brewed coffee',
    },
    price: 130,
    tags: ['yeni', 'vegan'],
    imageHint: 'cold brew coffee glass ice',
  },
  {
    id: 'i41',
    categoryId: 'soguk-icecek',
    name: { tr: 'Ev Yapımı Limonata', en: 'Homemade Lemonade' },
    desc: {
      tr: 'Taze sıkılmış limon, nane ve az şeker',
      en: 'Freshly squeezed lemon, mint and light sugar',
    },
    price: 110,
    tags: ['vegan', 'glutensiz'],
    imageHint: 'homemade lemonade mint glass',
  },
  {
    id: 'i42',
    categoryId: 'soguk-icecek',
    name: { tr: 'Ayran', en: 'Ayran' },
    desc: { tr: 'Geleneksel köpüklü yoğurt içeceği', en: 'Traditional frothy yogurt drink' },
    price: 65,
    tags: ['vejetaryen', 'glutensiz'],
  },
  {
    id: 'i43',
    categoryId: 'soguk-icecek',
    name: { tr: 'Yaban Mersinli Smoothie', en: 'Blueberry Smoothie' },
    desc: {
      tr: 'Yaban mersini, muz, badem sütü ve chia tohumu',
      en: 'Blueberry, banana, almond milk and chia seeds',
    },
    price: 165,
    tags: ['vegan', 'glutensiz', 'yeni'],
    imageHint: 'blueberry smoothie glass chia',
    soldOut: true,
  },
  {
    id: 'i44',
    categoryId: 'soguk-icecek',
    name: { tr: 'Taze Portakal Suyu', en: 'Fresh Orange Juice' },
    desc: {
      tr: 'Günlük sıkılmış %100 portakal suyu',
      en: 'Daily-squeezed 100% orange juice',
    },
    price: 125,
    tags: ['vegan', 'glutensiz'],
  },
]

export const mavraMenu: Menu = {
  business: mavraBusiness,
  categories: mavraCategories,
  items: mavraItems,
}

/* ===================================================================
   MENÜ KAYDI (slug → Menu). Aşama 2'de Neon sorgusuyla değişecek.
   =================================================================== */
const menuRegistry: Record<string, Menu> = {
  [mavraMenu.business.slug]: mavraMenu,
}

export function getMenuBySlug(slug: string): Menu | null {
  return menuRegistry[slug] ?? null
}

export function getAllMenuSlugs(): { slug: string; updatedAt: Date }[] {
  return Object.values(menuRegistry).map((m) => ({
    slug: m.business.slug,
    updatedAt: new Date('2026-06-01'),
  }))
}

/** Bir menüdeki kategorileri, içindeki ürünlerle birlikte gruplar. */
export function groupByCategory(menu: Menu) {
  return menu.categories.map((category) => ({
    category,
    items: menu.items.filter((item) => item.categoryId === category.id),
  }))
}

/** Öne çıkan (şef spot ışığı) ürünü döndürür. */
export function getFeaturedItem(menu: Menu): MenuItem | undefined {
  return menu.items.find((item) => item.featured && !item.soldOut)
}
