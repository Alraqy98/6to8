/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Trend = 'up' | 'down';

export const CONTENT = {
  hero: {
    brand: 'تقرير أداء مبيعات المنتجات',
    subtitle: 'صيف 2026 مقابل صيف 2025 (يونيو–أغسطس): عملاء أكثر بكثير… وسلال أصغر',
    badges: ['صيف 2025', 'صيف 2026'],
    consultant: 'د. محمد ابوعيسى',
    highlights: [
      { value: '+52.2%', label: 'المعاملات المكتملة', good: true },
      { value: '+17.7%', label: 'الوحدات المباعة', good: true },
      { value: '-22.8%', label: 'منتجات لكل معاملة', good: false },
    ],
  },

  kpis: {
    title: 'الحجم الكلي للمبيعات',
    subtitle: 'يونيو–أغسطس · 2025 مقابل 2026',
    prevLabel: 'صيف 2025',
    cards: [
      { label: 'المعاملات المكتملة', prev: '7,570', current: '11,524', unit: 'معاملة', delta: '+52.2%', trend: 'up' as Trend, good: true },
      { label: 'الوحدات المباعة', prev: '24,915', current: '29,321', unit: 'وحدة', delta: '+17.7%', trend: 'up' as Trend, good: true },
      { label: 'متوسط المعاملات اليومية', prev: '83.2', current: '126.6', unit: 'معاملة', delta: '+52.2%', trend: 'up' as Trend, good: true },
      { label: 'متوسط الوحدات اليومية', prev: '273.8', current: '322.2', unit: 'وحدة', delta: '+17.7%', trend: 'up' as Trend, good: true },
      { label: 'المنتجات لكل معاملة', prev: '3.29', current: '2.54', unit: 'منتج', delta: '-22.8%', trend: 'down' as Trend, good: false },
      { label: 'حصة الكرواسون من الوحدات', prev: '53%', current: '29%', unit: '', delta: '-24 نقطة', trend: 'down' as Trend, good: false },
    ],
    takeaway:
      'كل الحجم الإضافي تقريبًا جاء من معاملات جديدة (~43 معاملة إضافية يوميًا مقابل ~48 وحدة إضافية فقط). عملاء 2025 كانوا يشترون ثلاثة منتجات أو أكثر — عملاء 2026 أميل لمنتج واحد أو اثنين: اكتساب العملاء تحسّن كثيرًا، لكن البيع المتقاطع ضعف.',
  },

  categories: {
    title: 'أداء الفئات بالوحدات',
    subtitle: 'التحول الكبير: من الكرواسون إلى المشروبات والحلويات والدونات',
    max: 13286,
    items: [
      { name: 'كرواسون', prev: 13286, current: 8593, delta: '-35.3%', good: false },
      { name: 'قهوة ساخنة', prev: 2758, current: 4861, delta: '+76.3%', good: true },
      { name: 'حلويات', prev: 1438, current: 3557, delta: '+147.4%', good: true },
      { name: 'قهوة باردة', prev: 1796, current: 3026, delta: '+68.5%', good: true },
      { name: 'مياه', prev: 1071, current: 2087, delta: '+94.9%', good: true },
      { name: 'شاي', prev: 1473, current: 1882, delta: '+27.8%', good: true },
      { name: 'دونات', prev: 296, current: 1748, delta: '+490.5%', good: true },
      { name: 'عصير كركديه', prev: 29, current: 1106, delta: '+3,714%', good: true },
      { name: 'ليمونادة', prev: 428, current: 331, delta: '-22.7%', good: false },
      { name: 'فطور', prev: 248, current: 284, delta: '+14.5%', good: true },
      { name: 'إضافات', prev: 290, current: 103, delta: '-64.5%', good: false },
    ],
    takeaway:
      'الكرواسون فقد 4,693 وحدة، عوّضتها الحلويات (+2,119) والقهوة الساخنة (+2,103) والدونات (+1,452) والقهوة الباردة (+1,230) والكركديه (+1,077) والمياه (+1,016) — تنويع صحي قلّل الاعتماد على الكرواسون، لكنه ساهم في تصغير السلال.',
  },

  mixShift: {
    title: 'التحول الكبير في مزيج المنتجات',
    subtitle: 'لم نبِع القائمة نفسها بكميات أكبر — تغيّر جوهري فيما يشتريه العملاء',
    compare: [
      { period: 'صيف 2025 — حصة الكرواسون من الوحدات', revenue: '~53%', details: ['13,286 وحدة من أصل 24,915'], delta: null },
      { period: 'صيف 2026 — حصة الكرواسون من الوحدات', revenue: '~29%', details: ['8,593 وحدة من أصل 29,321'], delta: '-24 نقطة' },
    ],
    replacementsLabel: 'من أين جاء التعويض؟',
    replacements: [
      { name: 'حلويات إضافية', value: '+2,119' },
      { name: 'قهوة ساخنة إضافية', value: '+2,103' },
      { name: 'دونات إضافية', value: '+1,452' },
      { name: 'قهوة باردة إضافية', value: '+1,230' },
      { name: 'عصير كركديه إضافي', value: '+1,077' },
      { name: 'مياه إضافية', value: '+1,016' },
    ],
    takeaway:
      'كثير من العملاء باتوا يزورون المتجر من أجل مشروب واحد أو دونات أو حلوى أو عرض ترويجي، بدلًا من شراء عدة منتجات مخبوزة معًا — وهذا جوهر انكماش السلة.',
  },

  topSellers: {
    title: 'الأكثر مبيعًا في صيف 2026',
    subtitle: 'المياه والشاي والمشروبات الباردة في الصدارة',
    max: 1842,
    unit: 'وحدة',
    items: [
      { name: 'Water Premium', current: 1842, prev: '1,022', delta: '+820', good: true },
      { name: 'Çay Bardak', current: 1700, prev: '1,436', delta: '+264', good: true },
      { name: 'Iced Spanish Latte', current: 1538, prev: '726', delta: '+812', good: true },
      { name: 'Hibiscus Juice', current: 1106, prev: '29', delta: '+1,077', good: true },
      { name: 'Ice Latte', current: 980, prev: '634', delta: '+346', good: true },
      { name: 'Danish Tut Berries', current: 831, prev: '1,307', delta: '-476', good: false },
      { name: 'Standard Topped Donuts', current: 783, prev: '150', delta: '+633', good: true },
      { name: 'Danish Strawberry', current: 782, prev: '1,069', delta: '-287', good: false },
      { name: 'Signature Donut', current: 710, prev: '19', delta: '+691', good: true },
      { name: 'Medovik', current: 669, prev: '352', delta: '+317', good: true },
    ],
    takeaway:
      'وجود المياه والشاي على قمة القائمة يؤكد أن كثيرًا من معاملات 2026 كانت بقيادة المشروبات أو مشتريات إضافية صغيرة — لا سلال مخبوزات كاملة.',
  },

  gains: {
    title: 'أكبر المكاسب بالوحدات',
    subtitle: 'الكركديه والقهوة والدونات تقود النمو',
    max: 1077,
    items: [
      { name: 'Hibiscus Juice', current: 1077, prev: '29 ← 1,106', delta: '+1,077', good: true },
      { name: 'Water Premium', current: 820, prev: '1,022 ← 1,842', delta: '+820', good: true },
      { name: 'Iced Spanish Latte', current: 812, prev: '726 ← 1,538', delta: '+812', good: true },
      { name: 'Signature Donut', current: 691, prev: '19 ← 710', delta: '+691', good: true },
      { name: 'Standard Topped Donuts', current: 633, prev: '150 ← 783', delta: '+633', good: true },
      { name: 'V60 Specialty Coffee', current: 616, prev: '2 ← 618', delta: '+616', good: true },
      { name: 'Halloumi Croissant', current: 349, prev: 'جديد ← 349', delta: 'جديد', good: true },
      { name: 'Ice Latte + Chocolate Cookies', current: 346, prev: '+346 لكلٍّ منهما', delta: '+692', good: true },
      { name: 'Espresso Double', current: 337, prev: '74 ← 411', delta: '+337', good: true },
      { name: 'Pretzel', current: 328, prev: '1 ← 329', delta: '+328', good: true },
    ],
    takeaway:
      'نمو القهوة واسع النطاق (سبانيش لاتيه مثلج، V60، إسبريسو دبل، آيس أمريكانو +249، قهوة تركية +237)، والدونات أصبحت مجموعة منتجات مهمة، ونمو الحلويات موزّع على ميدوفيك والكوكيز ولندن كيك وتيراميسو وسان سباستيان — لا على منتج واحد.',
  },

  newItems: {
    title: 'أداء المنتجات الجديدة',
    subtitle: 'منتجات كانت غائبة في 2025 وأصبحت ذات مبيعات معتبرة',
    impact: { value: '2,107 وحدة', share: '≈ 7% من وحدات 2026', label: 'مبيعات الإطلاقات الجديدة مجتمعة' },
    unit: 'وحدة',
    items: [
      { name: 'V60 Specialty Coffee', value: '618' },
      { name: 'Halloumi Croissant', value: '349' },
      { name: 'Pretzel', value: '329' },
      { name: 'Mini Cookies Cup', value: '300' },
      { name: 'London Cake', value: '271' },
      { name: 'Tiramisu', value: '240' },
    ],
    more: '',
    takeaway:
      'إطلاقات ناجحة تجاريًا: V60 دخل قائمة أفضل 15 منتجًا رغم انعدام قاعدته تقريبًا، وكرواسون الحلومي والبريتزل يثبتان أن العملاء يتجاوبون مع الابتكار في المخبوزات — تراجع الكرواسون قد يعكس ضعف الأصناف القديمة لا رفض الفئة بأكملها.',
  },

  decliners: {
    title: 'أكبر التراجعات بالوحدات',
    subtitle: 'التراجع طال كل عائلات الكرواسون الراسخة تقريبًا',
    items: [
      { name: 'Plain Croissant', prev: '1,287', current: '635', delta: '-652' },
      { name: 'Magdous Croissant', prev: '847', current: '272', delta: '-575' },
      { name: 'Crokies Croissant', prev: '852', current: '323', delta: '-529' },
      { name: 'Pan Swiss Chocolate', prev: '732', current: '250', delta: '-482' },
      { name: 'Danish Tut Berries', prev: '1,307', current: '831', delta: '-476' },
      { name: 'Mini Chocolate Croissant', prev: '906', current: '441', delta: '-465' },
      { name: 'Croissant Badem', prev: '751', current: '365', delta: '-386' },
      { name: 'Dubai Chocolate Croissant', prev: '719', current: '372', delta: '-347' },
    ],
    readings: [
      {
        title: 'قراءتنا',
        desc: 'التراجع يشمل السادة والمالح والشوكولاتة واللوز والدانش والأصناف الفاخرة — نطاق أوسع من أن يُعامل كمشكلة منتج واحد. تراجعت أيضًا: دانش بيتزا -311، بان شوكولاتة -291، دانش فراولة -287، كرواسون فستق -277، رول شوكولاتة -272، وغيرها.',
        positive: false,
      },
      {
        title: 'أسباب تستوجب تحقيقًا تشغيليًا',
        desc: 'انخفاض التوافر في العرض، تكرار نفاد المخزون، تقليص الإنتاج، تغيّر الجودة أو الإبراز، إحلال الدونات والحلويات، وتحوّل الطلب مع العروض. لا خصومات تلقائية — حدّدوا أولًا: هل توقف العملاء عن الاختيار أم قلّ التوافر؟',
        positive: true,
      },
    ],
  },

  resilient: {
    title: 'منتجات راسخة حافظت على قوتها',
    subtitle: 'ليست كل الأصناف القديمة تراجعت — هذه مراسي الباقات القادمة',
    stats: [
      { label: 'Cinnabon', prev: '339 وحدة', current: '472 وحدة', delta: '+39.2%' },
      { label: 'Ice Americano', prev: '215 وحدة', current: '464 وحدة', delta: '+115.8%' },
      { label: 'Turkish Coffee', prev: '212 وحدة', current: '449 وحدة', delta: '+111.8%' },
    ],
    topLabel: 'مشروبات راسخة واصلت النمو',
    topItems: [
      { name: 'Iced Spanish Latte', count: 111.9, display: '+111.9%' },
      { name: 'Medovik', count: 90.1, display: '+90.1%' },
      { name: 'Ice Latte', count: 54.6, display: '+54.6%' },
      { name: 'Cappuccino', count: 18.5, display: '+18.5%' },
      { name: 'Çay Bardak', count: 18.4, display: '+18.4%' },
      { name: 'Latte', count: 8.0, display: '+8.0%' },
    ],
    takeaway:
      'هذه المنتجات القوية هي الأنسب لتكون مراسي باقات مع أصناف المخبوزات الأضعف — مشروب قوي + معجّنة تحتاج دفعة.',
  },

  time: {
    title: 'نمط المعاملات حسب وقت اليوم',
    subtitle: 'نمو عدد المعاملات لكل فترة — 2026 مقارنة بـ 2025',
    max: 72.1,
    slots: [
      { name: 'الصباح', range: '08:00–11:59', value: 26.0, delta: '+26.0%', highlight: false },
      { name: 'الظهيرة', range: '12:00–14:59', value: 47.7, delta: '+47.7%', highlight: false },
      { name: 'بعد الظهر', range: '15:00–17:59', value: 60.0, delta: '+60.0%', highlight: true },
      { name: 'المساء', range: '18:00–20:59', value: 72.1, delta: '+72.1%', highlight: true },
      { name: 'الليل', range: '21:00–23:59', value: 67.1, delta: '+67.1%', highlight: true },
    ],
    takeaway:
      'أقوى زيادة بعد الساعة 15:00 — أفضل فترة لحملات البيع المتقاطع: قهوة + كرواسون، شاي + معجنات، حلوى + قهوة، دونات + قهوة باردة، وصناديق منزلية متعددة الأصناف. حركة الصباح زادت بنسبة أقل بكثير وسلال الصباح أصغر مما كانت في 2025.',
  },

  diagnosis: {
    title: 'التشخيص التجاري',
    subtitle: 'نجحنا في زيادة الزيارات — لكن إرفاق المنتجات ضعف',
    compare: [
      { period: 'صيف 2025 — لكل 100 معاملة', revenue: '329 وحدة', details: ['3.29 منتج لكل معاملة'], delta: null },
      { period: 'صيف 2026 — لكل 100 معاملة', revenue: '254 وحدة', details: ['2.54 منتج لكل معاملة'], delta: '-75 وحدة' },
    ],
    tickets: {
      offer: { label: 'فجوة الفرصة لو حافظنا على معدل 3.29 (~37,900 وحدة)', value: '~8,600 وحدة' },
      normal: { label: 'مكسب واقعي بالانتقال إلى 2.8 منتج لكل معاملة', value: '~3,000 وحدة' },
    },
    takeaway:
      'الحفاظ على المعدل التاريخي كاملًا قد لا يكون واقعيًا لأن تركيبة العملاء تغيّرت — لكن الانتقال من 2.54 إلى 2.8 منتج لكل معاملة هدف واقعي يضيف وحده نحو 3,000 وحدة في الفترة نفسها.',
  },

  actions: {
    title: 'الإجراءات الموصى بها',
    subtitle: 'تحويل الحركة المتزايدة إلى سلال أقوى',
    items: [
      {
        title: 'إعادة بناء إرفاق المنتجات',
        desc: 'أقوى المشروبات تدعم المخبوزات الأضعف: سبانيش لاتيه مثلج مع كرواسون مختار، كابتشينو مع الكرواسون السادة، شاي بردق مع المالح، V60 مع الحلويات الفاخرة، كركديه مع الدونات. الهدف: إضافة صنف مخبوزات واحد لكل معاملة مشروبات.',
      },
      {
        title: 'مراجعة تشكيلة الكرواسون الراسخة',
        desc: 'مراجعة الأصناف الأضعف فرديًا: الإنتاج اليومي، الهدر، نفاد المخزون، موقع العرض، اتساق الوصفة، وملاحظات العملاء — بلا خصومات تلقائية قبل معرفة السبب الحقيقي.',
      },
      {
        title: 'حماية الإطلاقات الناجحة',
        desc: 'إبراز وتوافر قويان لـ V60 وكرواسون الحلومي والبريتزل وكوب ميني كوكيز ولندن كيك ودونات سيجنتشر والدونات بالتغطية العادية.',
      },
      {
        title: 'باقات فترتي الظهيرة والمساء',
        desc: 'النمو الأقوى بعد 15:00 — أفضل فترة لتشجيع منتج ثانٍ. تقيس الحملة: الوحدات لكل معاملة، معدل الإرفاق بالاتجاهين، وحدات الفئة بالساعة، الترويجي مقابل السعر الكامل، والهدر ونفاد المخزون.',
      },
    ],
  },

  conclusion: {
    title: 'التقييم النهائي',
    subtitle: 'نموّ حقيقي في الحجم — لكنه غير متوازن',
    stats: [
      { value: '+52.2%', label: 'المعاملات', good: true },
      { value: '+17.7%', label: 'الوحدات', good: true },
      { value: '-22.8%', label: 'وحدات لكل معاملة', good: false },
      { value: '-35.3%', label: 'وحدات الكرواسون', good: false },
    ],
    achieved:
      'نمو قوي في القهوة والحلويات والدونات والمياه والشاي والكركديه، عدة إطلاقات منتجات ناجحة، وتوسّع قوي في فترتي الظهيرة والمساء — المتجر أثبت قدرته على جذب العملاء.',
    next:
      'الهدف القادم ليس مزيدًا من العملاء — هذه القدرة أثبتناها. الأولوية: تحويل الزيادة في الحركة إلى سلال أقوى عبر إرفاق المعجنات والحلويات والمنتجات المنزلية بالمشروبات التي يشتريها العملاء أصلًا.',
  },

  thanks: {
    title: 'شكراً لكم',
    subtitle: 'نتطلع معًا إلى المزيد والمزيد من النجاح',
    contact: 'د. محمد ابوعيسى',
  },
};
