/* ============================================================
   LE CAKÉRY · Menu data
   ------------------------------------------------------------
   كل محتوى المنيو هنا: الأصناف، الأسعار، السعرات، الأوصاف، والموسم.
   - تعديل سعر: غيّر الرقم بعد price
   - السعرات: اكتب الرقم بعد cal (مثال cal: 420). إذا كانت null ما تظهر.
   - إضافة صنف: انسخ صنف كامل { ... } والصقه تحته وعدّل بياناته
   - مسببات الحساسية: allergens: ['almond','walnut','egg','milk','gluten'] (لوز، جوز، بيض، حليب، قمح) + 'coconut' جوز الهند
   - صنف بدون صورة: احذف img وينعرض بدون صورة
   - إخفاء صنف مؤقتاً: أضف  hidden: true
   - متوفر في الصيف فقط: أضف  summer: true
   - الأكثر طلباً: أضف  best: true  و bestImg (صورة الرخام)
   - تغيير الموسم (مثلاً للشتاء): عدّل قسم season فقط
   ============================================================ */

window.MENU = {
  brand: {
    introEn: 'From the delights of our bakery to a space that feels as warm as home, whether in the company of family and friends or in the quiet solitude of your own thoughts over a cup of our speciality. LE CAKÉRY was designed to embody a spirit of its own and offer you a different notion of pleasure.',
    introAr: 'من مخبزنا اللذيذ، ومن مساحة تشبه البيت في دفئه، في حضرة الأصدقاء والعائلة، أو في عزلتك مع أفكارك برفقة قهوتنا المختصة. صُمّم LE CAKÉRY لينفرد بروحه ويمنحكم مفهوماً آخر للمتعة.',
    motto: ['Warm', 'Flavour', 'Sense'],
    currency: { en: 'SAR', ar: 'ر.س' }
  },

  /* ---------- الموسم الحالي (يظهر في الواجهة الرئيسية) ---------- */
  season: {
    id: 'autumn',
    nameEn: 'Autumn',
    nameAr: 'الخريف',
    heroLines: ['Discover', 'the magic', 'of autumn'],
    ctaAr: 'اكتشف سحر الخريف',
    ctaEn: 'Explore the season',
    heroImage: 'img/autumn-tall.webp',
    accent: '#C98A3F',
    accentDeep: '#7A3B1C',
    noteEn: 'Limited for the season',
    noteAr: 'متوفّر لفترة الموسم فقط',
    items: ['pumpkin-spice-cake', 'apple-strudel', 'cinnamon-roll', 'pumpkin-spice-latte']
  },

  /* ---------- الأكثر طلباً (صفحة كاملة) ---------- */
  bestIntroEn: 'The three our guests return for. Made in our bakery every morning.',
  bestIntroAr: 'الأصناف التي يعود إليها ضيوفنا في كل زيارة، تُحضَّر في مخبزنا كل صباح.',

  /* ---------- الأقسام ---------- */
  categories: [
    { id: 'bakery', en: 'Bakery', ar: 'المخبوزات' },
    { id: 'cakes', en: 'Cakes & Desserts', ar: 'الكيك والحلويات' },
    { id: 'drinks', en: 'Coffee & Drinks', ar: 'القهوة والمشروبات' },
    { id: 'matcha', en: 'Matcha', ar: 'الماتشا' },
    { id: 'celebrations', en: 'Little Celebrations', ar: 'احتفالات صغيرة' }
  ],

  /* ---------- الأصناف ---------- */
  items: [
    /* الموسم */
    { id: 'pumpkin-spice-cake', cat: 'season', en: 'Pumpkin Spice Cake', ar: 'بمبكن سبايس كيك', price: 33, cal: 366, allergens: ['egg', 'milk', 'gluten'], img: 'img/p-pumpkin.webp', seasonImg: 'img/s-pumpkin.webp',
      descAr: 'طبقات من كيكة اليقطين الطرية وكريمة الجبن الغنية بالتوابل الدافئة: القرفة والزنجبيل وجوزة الطيب.',
      descEn: 'Soft pumpkin sponge layered with rich cream cheese, warmed with cinnamon, ginger and nutmeg.' },
    { id: 'apple-strudel', cat: 'season', en: 'Apple Strudel', ar: 'آبل سترودل', price: 24, cal: 366, allergens: ['walnut', 'egg', 'milk', 'gluten'], img: 'img/p-apple-strudel.webp', seasonImg: 'img/s-strudel.webp',
      descAr: 'طبقات مقرمشة وهشّة من العجين تحتضن حشوة طرية من التفاح الطازج والتوابل، تُقدَّم مع كريمة الفانيلا الناعمة.',
      descEn: 'Crisp, flaky pastry around tender spiced fresh apple, served with smooth vanilla cream.' },
    { id: 'pumpkin-spice-latte', cat: 'season', en: 'Pumpkin Spice Latte', ar: 'بمبكن سبايس لاتيه', price: 18, cal: null, img: 'img/s-latte.webp', seasonImg: 'img/s-latte.webp', photo: true,
      descAr: 'مشروب دافئ يحضر في مخبز لي كيكري من هريس اليقطين الطازج وتوليفة من توابل الخريف تعلوه كريمة غنية.',
      descEn: 'A warm drink made at LE CAKÉRY with fresh pumpkin purée and a blend of autumn spices, topped with rich cream.' },
    { id: 'cinnamon-roll', cat: 'bakery', season: true, en: 'Carrot & Maple Cinnamon Roll', ar: 'سينامون رول بالجزر والقيقب', price: 22, cal: 310, allergens: ['walnut', 'egg', 'milk', 'gluten'], img: 'img/cinnamon-roll.webp', photo: true,
      descAr: 'لفائف القرفة الطرية بالجزر وشراب القيقب، تعلوها كريمة ناعمة وكرمبل مقرمش مع البيكان والتوت البري.',
      descEn: 'Soft carrot cinnamon roll with maple, topped with silky cream, crumble, pecans and cranberries.' },

    /* المخبوزات */
    { id: 'classic-cinnabon', cat: 'bakery', en: 'Classic Cinnabon', ar: 'سينابون كلاسيك', price: 16, cal: 310, allergens: ['walnut', 'egg', 'milk', 'gluten'], img: 'img/b-classic-cinnabon.webp', photo: true,
      descAr: 'لفائف القرفة والزبدة الطرية، مغطاة بالكريمة وكراميل لي كيكري والبيكان.',
      descEn: 'Soft cinnamon and butter rolls topped with cream, Le Cakéry caramel and pecans.' },
    { id: 'blueberry-lemon-cinnabon', cat: 'bakery', en: 'Blueberry & Lemon Cinnabon', ar: 'سينابون التوت والليمون', price: 18, cal: 366, allergens: ['egg', 'milk', 'gluten'], img: 'img/b-blueberry-cinnabon.webp', photo: true,
      descAr: 'لفائف القرفة بحشوة التوت الأزرق، مع الكريمة وكورد الليمون.',
      descEn: 'Cinnamon rolls filled with blueberry, finished with cream and lemon curd.' },

    /* الكيك والحلويات */
    { id: 'chocolate-caramel-fudge', cat: 'cakes', best: true, bestImg: 'img/bs-fudge.webp', en: 'Chocolate Caramel Fudge', ar: 'فدج الشوكولاتة بالكراميل', price: 21, cal: 375, allergens: ['egg', 'milk', 'gluten'], img: 'img/p-fudge.webp',
      descAr: 'كيكة شوكولاتة غنية مشرّبة بجاناش الشوكولاتة الداكنة مع طبقة وفيرة من الكراميل المحضّر على طريقة لي كيكري.',
      descEn: 'Rich chocolate cake soaked in dark ganache under a generous layer of our house caramel.' },
    { id: 'mille-feuille', cat: 'cakes', best: true, bestImg: 'img/bs-mille-feuille.webp', en: 'Le Cakéry Mille-Feuille', ar: 'لي كيكري ميلفيه', price: 28, cal: 300, allergens: ['walnut', 'egg', 'milk', 'gluten'], img: 'img/p-mille-feuille.webp',
      descAr: 'طبقات الميلفيه المقرمشة مع كريم الباتيسير وكرنشي البيكان والشوكولاتة البلجيكية.',
      descEn: 'Crisp mille-feuille layers with crème pâtissière, pecan crunch and Belgian chocolate.' },
    { id: 'sticky-date', cat: 'cakes', best: true, bestImg: 'img/bs-sticky-date.webp', en: 'Sticky Date Pudding', ar: 'بودينغ التمر', price: 21, cal: 380, allergens: ['almond', 'walnut', 'egg', 'milk', 'gluten'], img: 'img/p-sticky-date.webp',
      descAr: 'كيكة تمر غنية بالتوابل الدافئة مشرّبة بالتوفي، تُقدَّم مع الكرمبلز وآيسكريم الفانيلا.',
      descEn: 'Spiced date cake soaked in toffee, with crumbles and vanilla ice cream.' },
    { id: 'honey-pistachio', cat: 'cakes', en: 'Honey Cake with Pistachio & Raspberry', ar: 'كيكة العسل الروسية بالفستق والرازبيري', price: 33, cal: null, img: 'img/p-honey-pistachio.webp',
      descAr: 'طبقات رقيقة من كيكة العسل الروسية الطرية بالفستق، تتخللها كريمة الفستق الغنية وكومبوت الرازبيري المنعش.',
      descEn: 'Thin layers of Russian honey cake with pistachio cream and bright raspberry compote.' },
    { id: 'tropical-mango', cat: 'cakes', en: 'Tropical Mango Cake', ar: 'كيكة المانجو الاستوائية', price: 25, cal: 366, allergens: ['coconut', 'egg', 'milk', 'gluten'], img: 'img/p-mango.webp',
      descAr: 'مزيج استوائي فريد: كيكة الفانيلا تعلوها طبقات من موس المانجو وكريمة جوز الهند الناعمة والباشن فروت المنعش.',
      descEn: 'Vanilla sponge under mango mousse, silky coconut cream and fresh passion fruit.' },
    { id: 'no-1957', cat: 'cakes', en: 'No. 1957', ar: 'كيكة 1957', price: 26, cal: 380, allergens: ['walnut', 'egg', 'milk', 'gluten'], img: 'img/p-no-1957.webp',
      descAr: 'طبقات من كيكة الشوكولاتة الهشة مع كراميل غني ممزوج بالبيكان المحمّص وجوز الهند الرطب.',
      descEn: 'Light chocolate layers with rich caramel, toasted pecans and moist coconut.' },
    { id: 'triple-cherry', cat: 'cakes', summer: true, en: 'Triple Cherry', ar: 'تريبل تشيري', price: 27, cal: 320, allergens: ['egg', 'milk', 'gluten'], img: 'img/p-triple-cherry.webp',
      descAr: 'ثلاثية لا تُقاوم من التشيز كيك الكريمي والكرز الأسود الحلو وجاناش الشوكولاتة الداكنة، على قاعدة من بسكويت الشوكولاتة المقرمش.',
      descEn: 'Creamy cheesecake, sweet black cherries and dark ganache on a crisp chocolate biscuit base.' },
    { id: 'earl-grey-orange', cat: 'cakes', summer: true, en: 'Earl Grey Loaf with Orange Curd', ar: 'كيكة شاي الإيرل غراي والبرتقال', price: 19, cal: 220, allergens: ['egg', 'milk', 'gluten'], img: 'img/earl-grey-orange.webp', cut: 'img/earl-grey-orange.webp',
      descAr: 'لوف كيك زاخر بنكهات الشاي والحمضيات والبرغموت، يُقدَّم مع كريمة التشيز كيك وكورد البرتقال المنعش.',
      descEn: 'Loaf cake rich with tea, citrus and bergamot, with cheesecake cream and fresh orange curd.' },

    /* كيكات كاملة (تظهر في صفحة الكيك بدون صفحة تفاصيل) */
    { id: 'whole-fudge', cat: 'whole', en: 'Chocolate Caramel Fudge', ar: 'فدج الشوكولاتة بالكراميل', price: 158, cal: null, allergens: ['egg', 'milk', 'gluten'], img: 'img/w-fudge.webp',
      descAr: 'كيكة شوكولاتة غنية مشرّبة بجاناش الشوكولاتة الداكنة مع طبقة وفيرة من الكراميل المحضّر على طريقة لي كيكري.', descEn: 'Rich chocolate cake soaked in dark ganache under a generous layer of our house caramel.' },
    { id: 'whole-pecan', cat: 'whole', en: 'Pecan Cake', ar: 'كيكة البيكان', price: 189, cal: null, allergens: ['walnut', 'egg', 'milk', 'gluten'], img: 'img/w-pecan.webp',
      descAr: 'طبقات من كيكة الشوكولاتة الهشة مع كراميل غني ممزوج بالبيكان المحمّص وجوز الهند الرطب.', descEn: 'Light chocolate layers with rich caramel, toasted pecans and moist coconut.' },
    { id: 'whole-mango', cat: 'whole', en: 'Tropical Mango Cake', ar: 'كيكة المانجو الاستوائية', price: 180, cal: null, allergens: ['coconut', 'egg', 'milk', 'gluten'], img: 'img/w-mango.webp',
      descAr: 'مزيج استوائي فريد: كيكة الفانيلا تعلوها طبقات من موس المانجو وكريمة جوز الهند الناعمة والباشن فروت المنعش.', descEn: 'Vanilla sponge under mango mousse, silky coconut cream and fresh passion fruit.' },
    { id: 'whole-pumpkin', cat: 'whole', season: true, en: 'Pumpkin Spice Cake', ar: 'بمبكن سبايس كيك', price: 289, cal: null, allergens: ['egg', 'milk', 'gluten'], img: 'img/w-pumpkin.webp',
      descAr: 'طبقات من كيكة اليقطين الطرية وكريمة الجبن الغنية بالتوابل الدافئة: القرفة والزنجبيل وجوزة الطيب.', descEn: 'Soft pumpkin sponge layered with rich cream cheese, warmed with cinnamon, ginger and nutmeg.' },

    /* احتفالات صغيرة */
    { id: 'happy-pops', cat: 'cakes', en: 'Happy Pops', ar: 'هابي بوبز', price: 13, cal: null, img: 'img/p-happy-pops.webp',
      descAr: 'كرة من كيك الشوكولاتة الطري ممزوجة بجاناش الشوكولاتة الداكنة، ومغلّفة بشوكولاتة الحليب.',
      descEn: 'Soft chocolate cake blended with dark ganache, dipped in milk chocolate.' },

    { id: 'topper-birthday', cat: 'celebrations', en: 'Happy Birthday Topper', ar: 'توبر عيد ميلاد سعيد', price: 8, cal: null, img: 'img/cel-birthday.webp',
      descAr: 'توبر ذهبي لامع يزيّن كيكة عيد الميلاد.', descEn: 'A shiny gold topper for the birthday cake.' },
    { id: 'topper-grad', cat: 'celebrations', en: 'Congrats Grad Topper', ar: 'توبر تخرّج', price: 8, cal: null, img: 'img/cel-grad.webp',
      descAr: 'توبر أسود بقبعة التخرّج لاحتفال النجاح.', descEn: 'A black graduation-cap topper to celebrate the big day.' },
    { id: 'number-candles', cat: 'celebrations', en: 'Number Candles', ar: 'شموع أرقام', price: 8, cal: null, img: 'img/cel-candles.webp',
      descAr: 'شموع ذهبية بالأرقام من 0 إلى 9، السعر للشمعة الواحدة.', descEn: 'Gold number candles from 0 to 9, priced per candle.' },
    { id: 'small-candles', cat: 'celebrations', en: 'Small Candles', ar: 'شموع صغيرة', price: 8, cal: null, img: 'img/cel-small-candles.webp', photo: true,
      descAr: 'شموع ذهبية رفيعة تزيّن كيكتك.', descEn: 'Slim gold candles to top your cake.' },

    /* الماتشا (تظهر داخل المشروبات، ولها صفحة صور خاصة) */
    { id: 'cloud-matcha', cat: 'matcha', en: 'Cloud Matcha', ar: 'كلاود ماتشا', price: 23, cal: null, img: 'img/mx-cloud.webp', tint: '#B8C98F',
      descAr: 'ماتشا احتفالية فاخرة غنيّة بنكهة الفانيلا، يعلوها فوم الفانيلا الناعم وفوم الماتشا.', descEn: 'Premium ceremonial-grade matcha with a rich vanilla flavor, topped with silky vanilla foam and matcha foam.' },
    { id: 'mango-matcha', cat: 'matcha', en: 'Mango Matcha', ar: 'مانجو ماتشا', price: 23, cal: null, img: 'img/mx-mango.webp', tint: '#F1B23A',
      descAr: 'ماتشا احتفالية فاخرة غنيّة بسموذي المانجو الطازجة وكريمة المانجو.', descEn: 'Premium ceremonial-grade matcha with a rich blend of fresh mango smoothie and mango cream.' },
    { id: 'blush-matcha', cat: 'matcha', en: 'Blush Matcha', ar: 'بلش ماتشا', price: 23, cal: null, img: 'img/mx-blush.webp', tint: '#C9364F',
      descAr: 'ماتشا احتفالية فاخرة مع بيوريه الرازبيري المنعش والفراولة الطازجة.', descEn: 'Premium ceremonial-grade matcha with refreshing raspberry purée and fresh strawberries.' }
  ],
  matchaPoster: 'img/m-poster.webp',

  /* ---------- القهوة والمشروبات ----------
     temp: ['hot'] حار فقط، ['iced'] بارد فقط، ['hot','iced'] الاثنين
     origin: بطاقة المحصول (تظهر تحت الصنف) */
  drinks: [
    { group: 'Espresso', groupAr: 'الإسبريسو', rows: [
      { en: 'Espresso', ar: 'إسبريسو', price: 11, cal: null, temp: ['hot'] },
      { en: 'Premium Espresso', ar: 'إسبريسو فاخر', price: 14, cal: null, temp: ['hot'] },
      { en: 'Freddo', ar: 'فريدو', price: 13, cal: null, temp: ['iced'] },
      { en: 'Premium Freddo', ar: 'فريدو فاخر', price: 17, cal: null, temp: ['iced'] },
      { en: 'Americano', ar: 'أمريكانو', price: 13, cal: null, temp: ['hot', 'iced'] } ] },
    { group: 'V60', groupAr: 'V60', noteAr: 'قهوة مقطّرة من محاصيل مختارة', noteEn: 'Filter coffee from selected origins', rows: [
      { en: 'Colombia', ar: 'كولومبيا', price: 18, cal: null, temp: ['hot', 'iced'],
        origin: { img: 'img/o-colombia.webp', countryAr: 'كولومبيا', countryEn: 'Colombia', farmAr: 'فيلا', farmEn: 'Villa', varietyAr: 'كاتورا', varietyEn: 'Caturra', processAr: 'مجفف', processEn: 'Natural', altitude: '2100', notesAr: 'تفاح · توت · شوكولاتة', notesEn: 'Apple · Berries · Chocolate' } },
      { en: 'Premium', ar: 'فاخر', price: 24, cal: null, temp: ['hot', 'iced'],
        origin: { img: 'img/o-yemen.webp', countryAr: 'اليمن', countryEn: 'Yemen', farmAr: '', farmEn: '', varietyAr: '', varietyEn: '', processAr: 'مجفف لاهوائي', processEn: 'Natural Anaerobic', altitude: '2300', notesAr: 'يوسفي · خوخ أصفر · تين', notesEn: 'Mandarin · Yellow Peach · Fig' } },
      { en: 'Chelchele', ar: 'شيلشلي', price: 18, cal: null, temp: ['hot', 'iced'],
        origin: { img: 'img/o-ethiopia.webp', countryAr: 'إثيوبيا', countryEn: 'Ethiopia', farmAr: 'شيلشلي', farmEn: 'Chelchele', varietyAr: 'كورومي', varietyEn: 'Kurume', processAr: 'مجففة', processEn: 'Natural', altitude: '2100', notesAr: 'فراولة · توت أسود · شوكولاتة', notesEn: 'Strawberry · Blackcurrant · Chocolate' } } ] },
    { group: 'Coffee of the Day', groupAr: 'قهوة اليوم', rows: [
      { en: 'Coffee of the Day', ar: 'قهوة اليوم', price: 11, cal: null, temp: ['hot', 'iced'] } ] },
    { group: 'Milk-based', groupAr: 'مشروبات الحليب', rows: [
      { en: 'Latte', ar: 'لاتيه', price: 15, cal: null, temp: ['hot', 'iced'] },
      { en: 'Cappuccino', ar: 'كابتشينو', price: 15, cal: null, temp: ['hot'] },
      { en: 'Flat White', ar: 'فلات وايت', price: 14, cal: null, temp: ['hot'] },
      { en: 'Cortado', ar: 'كورتادو', price: 13, cal: null, temp: ['hot'] },
      { en: 'Spanish Latte', ar: 'سبانش لاتيه', price: 17, cal: null, temp: ['hot', 'iced'] } ] },
    { group: 'Cold Drinks', groupAr: 'المشروبات الباردة', rows: [
      { en: 'Iced Le Cakéry', ar: 'آيس لي كيكري', price: 22, cal: null, temp: ['iced'], img: 'img/d-iced-lecakery.webp',
        descAr: 'اسبريسو غني، يعلوه فوم LE CAKÉRY المميز.', descEn: 'Rich espresso topped with the signature LE CAKÉRY foam.' },
      { en: 'Hibiscus', ar: 'كركديه', price: 16, cal: null, temp: ['iced'], img: 'img/d-hibiscus.webp' },
      { en: 'Water', ar: 'ماء', price: 1, cal: 0 } ] }
  ]
};
