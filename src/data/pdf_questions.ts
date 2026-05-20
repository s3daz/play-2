import { Question } from '../types';

export const MATH_PDF_QUESTIONS: Question[] = [
  {
    id: 'pdf-m1',
    category: 'رياضيات',
    difficulty: 1,
    text: 'إذا كانت DC = BC فإن AB + BC = AB + DC. ما هي الخاصية المستخدمة؟',
    options: ['خاصية الجمع', 'خاصية التعويض', 'خاصية التماثل', 'خاصية التعدي'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m2',
    category: 'رياضيات',
    difficulty: 2,
    text: 'ما هو المعاكس الإيجابي للعبارة الشرطية p -> q ؟',
    options: ['~p -> ~q', 'q -> p', '~q -> ~p', 'p -> q'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m3',
    category: 'رياضيات',
    difficulty: 3,
    text: 'أي العبارات الآتية منطقي بالنسبة لـ A و B: "أي عدد يقبل القسمة على 4 فإنه يقبل القسمة على 2"؟',
    options: [
      'إذا كان العدد يقبل القسمة على 4 فإنه يقبل القسمة على 2',
      'إذا كان العدد زوجي فإنه يقبل القسمة على 4',
      'إذا كان العدد يقبل القسمة على 2 فإنه زوجي',
      'إذا كان العدد غير زوجي فإنه لا يقبل القسمة على 4'
    ],
    correctAnswer: 0
  },
  {
    id: 'pdf-m4',
    category: 'رياضيات',
    difficulty: 4,
    text: 'في الشكل المجاور، ما قيمة x إذا كانت الزوايا المتبادلة داخلياً متطابقة؟',
    options: ['180', '360', '270', '340'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m5',
    category: 'رياضيات',
    difficulty: 5,
    text: 'المستقيمان y = 3x - 6 و 3y = 9x + 27 يكونان:',
    options: ['متعامدان', 'لهما المقطع y نفسه', 'متوازيان', 'لهما المقطع x نفسه'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m6',
    category: 'رياضيات',
    difficulty: 6,
    text: 'معادلة المستقيم العمودي على المستقيم y = 2x + 3 هي:',
    options: ['y = x + 1', 'y = 2x + 1/3', 'y = -1/2 x - 3', 'y = 2x - 3'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m7',
    category: 'رياضيات',
    difficulty: 7,
    text: 'كم البعد بين المستقيمين المتوازيين y = 5 و y = -3 ؟',
    options: ['5', '2', '8', '0'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m8',
    category: 'رياضيات',
    difficulty: 8,
    text: 'إذا كان طول ضلعين في مثلث 7cm و 9cm، فما أصغر عدد صحيح يمثل طول الضلع الثالث؟',
    options: ['2 cm', '4 cm', '3 cm', '9 cm'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m9',
    category: 'رياضيات',
    difficulty: 9,
    text: 'في مثلث قائم الزاوية طول ضلعي القائمة 6 و 8، ما طول الوتر؟',
    options: ['10', '14', '7', '12'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m10',
    category: 'رياضيات',
    difficulty: 10,
    text: 'كم عدد أضلاع المضلع المنتظم الذي قياس زاويته الداخلية 135 درجة؟',
    options: ['6', '7', '8', '10'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m11',
    category: 'رياضيات',
    difficulty: 11,
    text: 'إذا كانت A(1,3), B(0,0), C(5,-1), D(6,2) هي رؤوس متوازي أضلاع، فما نقطة تقاطع قطريه؟',
    options: ['(-2, -2)', '(3, 2)', '(2, 1)', '(3, 1)'],
    correctAnswer: 3
  },
  {
    id: 'pdf-m12',
    category: 'رياضيات',
    difficulty: 12,
    text: 'القطران متعامدان في المتوازي الأضلاع الذي يكون:',
    options: ['مستطيلاً', 'عيناً', 'شبه منحرف', 'طائرة ورقية'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m13',
    category: 'رياضيات',
    difficulty: 13,
    text: 'ما هو حجم منشور رباعي طول ضلع قاعدته 3cm وارتفاعه 12cm؟',
    options: ['36 cm³', '120 cm³', '108 cm³', '18 cm³'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m14',
    category: 'رياضيات',
    difficulty: 14,
    text: 'المضلع الذي مجموع قياسات زواياه الداخلية 1260 درجة، عدد أضلاعه يساوي:',
    options: ['8', '9', '6', '5'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m15',
    category: 'رياضيات',
    difficulty: 15,
    text: 'في التناسب (3x+4)/5 = (2x-1)/3، ما قيمة x؟',
    options: ['12', '17', '20', '25'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m16',
    category: 'رياضيات',
    difficulty: 16,
    text: 'تتغير m طردياً مع n وعكسياً مع z. التعبير الصحيح لهذه العلاقة هو:',
    options: ['m = knz', 'm = kn/z', 'm = kx/z', 'n = km/z'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m17',
    category: 'رياضيات',
    difficulty: 17,
    text: 'ما نوع العلاقة 7x + 8y = 5x + 5y ؟',
    options: ['طردي', 'عكسي', 'مشترك', 'مركب'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m18',
    category: 'رياضيات',
    difficulty: 18,
    text: 'ما حل المتباينة 5 + sqrt(2x + 4) >= 7 ؟',
    options: ['x >= 14', 'x >= 7', 'x >= 2', 'x >= 0'],
    correctAnswer: 3
  },
  {
    id: 'pdf-m19',
    category: 'رياضيات',
    difficulty: 19,
    text: 'إذا كان مجال الدالة f(x) = x² + 2x + 2 هو [-1, 5]، فما مداها؟',
    options: ['[5, 17]', '[5, 1]', '[1, 17]', '[1, 37]'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m20',
    category: 'رياضيات',
    difficulty: 20,
    text: 'قيمة المقدار sqrt(63)/sqrt(28) تساوي:',
    options: ['sqrt(3)/2', '3/sqrt(2)', '3/2', '2'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m21',
    category: 'رياضيات',
    difficulty: 21,
    text: 'إذا كانت المصفوفة A = [[0, 1], [1, 0]]، فإن A⁻¹ هي:',
    options: ['[[0, 0], [0, 0]]', '[[0, 1], [1, 0]]', '[[0, -1], [-1, 0]]', '[[1, 0], [0, 1]]'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m22',
    category: 'رياضيات',
    difficulty: 22,
    text: 'ما قيمة x التي تجعل المصفوفة [[2x, -2y], [y, x]] ليس لها نظير ضربي إذا كان x² + y² = 0؟',
    options: ['0', '1', '2', '-1'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m23',
    category: 'رياضيات',
    difficulty: 23,
    text: 'في مفكوك (1/x + x)^8، ما رقم الحد الذي قيمته 70؟',
    options: ['3', '4', '5', '6'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m24',
    category: 'رياضيات',
    difficulty: 24,
    text: 'مجموع متسلسلة هندسية لانهائية حدها الأول 25 وأساسها 1/2 يساوي:',
    options: ['25', '60', '50', '100'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m25',
    category: 'رياضيات',
    difficulty: 25,
    text: 'حسب النظرية الأساسية في الجبر، فإن عدد الجذور المركبة لكثيرة الحدود f(x) = 3x⁵ + 2x³ - 5x + 1 هو:',
    options: ['2', '3', '4', '5'],
    correctAnswer: 3
  },
  {
    id: 'pdf-m26',
    category: 'رياضيات',
    difficulty: 26,
    text: 'العبارة sin²x (1 - cos²x) تكافئ:',
    options: ['sin²x cos²x', 'sin⁴x', '2sin²x', 'sin⁴x cos²x'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m27',
    category: 'رياضيات',
    difficulty: 27,
    text: 'طول القوس المقابل للزاوية المركزية 45 درجة في دائرة نصف قطرها 8 هو:',
    options: ['2π', 'π', '4π', '8π'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m28',
    category: 'رياضيات',
    difficulty: 28,
    text: 'احسب معدل التغير للدالة f(x) = log2(x) في الفترة [1, 2]:',
    options: ['-2', '2', '-1', '1'],
    correctAnswer: 3
  },
  {
    id: 'pdf-m29',
    category: 'رياضيات',
    difficulty: 29,
    text: 'قيمة النهاية lim (x->2) (x² - 4)/(x - 2) تساوي:',
    options: ['0', '4', '2', '6'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m30',
    category: 'رياضيات',
    difficulty: 30,
    text: 'مشتقة الدالة f(x) = sqrt(2x) هي:',
    options: ['1/sqrt(2x)', 'sqrt(2)', '1/x', '2/sqrt(x)'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m31',
    category: 'رياضيات',
    difficulty: 5,
    text: 'ما ميل المستقيم المار بالنقطتين (4, -7) و (4, 7)؟',
    options: ['0', '1', 'غير معرف', '14'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m32',
    category: 'رياضيات',
    difficulty: 8,
    text: 'ما قيمة x في الشكل المجاور إذا كان المثلثان متشابهين؟',
    options: ['3', '3.5', '1', '2'],
    correctAnswer: 3
  },
  {
    id: 'pdf-m33',
    category: 'رياضيات',
    difficulty: 12,
    text: 'ما نوع العلاقة الممثلة بالمعادلة 8y + 5x = 5y + 7x ؟',
    options: ['طردي', 'عكسي', 'مشترك', 'مركب'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m34',
    category: 'رياضيات',
    difficulty: 15,
    text: 'إذا كان النظير الضربي للكسر (x-3)/x هو (4x)/(4x+h)، فما قيمة h؟',
    options: ['-12', '12', '-7', '7'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m35',
    category: 'رياضيات',
    difficulty: 20,
    text: 'قيمة x التي تحقق المعادلة 2 / (4^(1-x)) = -2 هي:',
    options: ['1', '2', '-2', '-1'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m36',
    category: 'رياضيات',
    difficulty: 10,
    text: 'ما هي الإزاحة التي نقلت النقطة (1, 5) إلى (-3, 5)؟',
    options: ['4 وحدات لليسار', '4 وحدات لليمين', '8 وحدات لأسفل', '8 وحدات لأعلى'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m37',
    category: 'رياضيات',
    difficulty: 7,
    text: 'ما الزاوية التي تم تدوير الشكل بها حول مركز تماثله حتى تنتقل النقطة T إلى T\'؟',
    options: ['90', '120', '135', '225'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m38',
    category: 'رياضيات',
    difficulty: 14,
    text: 'صورة النقطة (2, 6) عند إزاحة وحدتين لليسار وثلاث وحدات لأسفل هي:',
    options: ['(0, 3)', '(-2, -6)', '(4, 3)', '(0, -3)'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m39',
    category: 'رياضيات',
    difficulty: 18,
    text: 'ما الدوران حول نقطة الأصل الذي ينقل النقطة A إلى A\'؟',
    options: ['90', '180', '270', '360'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m40',
    category: 'رياضيات',
    difficulty: 11,
    text: 'صورة النقطة (3, 5) بالدوران بزاوية 90 عكس عقارب الساعة هي:',
    options: ['(-5, 3)', '(-3, -5)', '(5, -3)', '(5, 3)'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m41',
    category: 'رياضيات',
    difficulty: 9,
    text: 'إذا كان معامل التمدد -1/2 فما الإحداثيات الجديدة للنقطة (-2, 4)؟',
    options: ['(1, -2)', '(1, 2)', '(-1, -2)', '(2, -2)'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m42',
    category: 'رياضيات',
    difficulty: 13,
    text: 'صورة النقطة (1, 3) بالانعكاس حول نقطة الأصل هي:',
    options: ['(-1, -3)', '(1, -3)', '(-1, 3)', '(3, 1)'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m43',
    category: 'رياضيات',
    difficulty: 6,
    text: 'مقدار التماثل الدوراني لمضلع ثماني منتظم حول مركزه يساوي:',
    options: ['45', '80', '120', '125'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m44',
    category: 'رياضيات',
    difficulty: 16,
    text: 'في الشكل المقابل، ما قياس القوس AC إذا كانت الزاوية المحيطية المقابلة له 30 درجة؟',
    options: ['30', '60', '120', '240'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m45',
    category: 'رياضيات',
    difficulty: 17,
    text: 'أوجد قيمة x إذا كان قياس القوس AB يساوي 170 درجة في دائرة؟',
    options: ['4', '2', '3.5', '16'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m46',
    category: 'رياضيات',
    difficulty: 22,
    text: 'من الشكل المجاور، ما هي قيمة x في المثلث؟',
    options: ['5', '6', '8', '10'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m47',
    category: 'رياضيات',
    difficulty: 25,
    text: 'في الشكل المقابل، إذا كان AF = FT و FT = 3، فإن AF يساوي:',
    options: ['3', '6', '9', '12'],
    correctAnswer: 2
  },
  {
    id: 'pdf-m48',
    category: 'رياضيات',
    difficulty: 21,
    text: 'في الشكل المقابل مثلث متطابق الأضلاع محيطه 30 سم، كم طول القطعة المنصفة لضلعيه؟',
    options: ['5', '7.5', '10', '15'],
    correctAnswer: 0
  },
  {
    id: 'pdf-m49',
    category: 'رياضيات',
    difficulty: 28,
    text: 'إذا كان sin A = 1/2 و sin B = sqrt(3)/2، فإن قيمة x تساوي:',
    options: ['3', '4', '5', '6'],
    correctAnswer: 1
  },
  {
    id: 'pdf-m50',
    category: 'رياضيات',
    difficulty: 30,
    text: 'في الشكل المجاور، ما قيمة الزاوية الحادة في الشفرة؟',
    options: ['30', '45', '50', '60'],
    correctAnswer: 3
  }
];

export const PHYSICS_PDF_QUESTIONS: Question[] = [
  {
    id: 'phys-pdf-1',
    category: 'فيزياء',
    difficulty: 1,
    text: 'السنة الضوئية هي عبارة عن:',
    options: ['المسافة التي يقطعها الضوء في سنة', 'الزمن الذي يقطعه الضوء', 'سرعة الضوء في الفراغ', 'إزاحة الضوء'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-2',
    category: 'فيزياء',
    difficulty: 2,
    text: 'لتكون قياسات المسطرة أكثر دقة، يجب:',
    options: ['زيادة طول المسطرة', 'نقصان طول المسطرة', 'تقليل عدد الشرطات', 'زيادة عدد الشرطات'],
    correctAnswer: 3
  },
  {
    id: 'phys-pdf-3',
    category: 'فيزياء',
    difficulty: 3,
    text: 'الخطوة التي تأتي مباشرة بعد وضع الفرضية في البحث العلمي هي:',
    options: ['التجربة أو التحقق', 'الملاحظة', 'الاستنتاج', 'القياس'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-4',
    category: 'فيزياء',
    difficulty: 4,
    text: 'عندما يعود جسم لنفس نقطة البداية في مساره، فإن الإزاحة تساوي:',
    options: ['المسافة المقطوعة', 'صفر', 'نصف القطر', 'المحيط'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-5',
    category: 'فيزياء',
    difficulty: 5,
    text: 'مقياس لمقدرة القوة على إحداث دوران يسمى:',
    options: ['الشغل', 'القدرة', 'العزم', 'الطاقة'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-6',
    category: 'فيزياء',
    difficulty: 6,
    text: 'الخاصية التي تسمح للحشرات بالوقوف على سطح الماء تسمى:',
    options: ['اللزوجة', 'التوتر السطحي', 'الخاصية الشعرية', 'قوة الطفو'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-7',
    category: 'فيزياء',
    difficulty: 7,
    text: 'امتصاص الملابس القطنية للعرق تطبيق على:',
    options: ['الخاصية الشعرية', 'التوتر السطحي', 'قاعدة باسكال', 'مبدأ برنولي'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-8',
    category: 'فيزياء',
    difficulty: 8,
    text: 'وحدة قياس التردد هي:',
    options: ['جول', 'نيوتن', 'هيرتز', 'واط'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-9',
    category: 'فيزياء',
    difficulty: 9,
    text: 'مكتشف الإلكترون هو العالم:',
    options: ['طومسون', 'رذرفورد', 'شادويك', 'مليكان'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-10',
    category: 'فيزياء',
    difficulty: 10,
    text: 'الجهاز الذي يستخدم في اختبار استقامة الأنفاق هو:',
    options: ['الليزر', 'الأشعة السينية', 'أشعة جاما', 'الضوء العادي'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-11',
    category: 'فيزياء',
    difficulty: 11,
    text: 'ينص قانون نيوتن الأول على أن الجسم يبقى على حالته من السكون أو الحركة المنتظمة ما لم:',
    options: ['تؤثر فيه قوة خارجية', 'تزداد كتلته', 'تنقص طاقته', 'يتغير حجمه'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-12',
    category: 'فيزياء',
    difficulty: 12,
    text: 'القوة المؤثرة في قانون كولوم هي تطبيق على:',
    options: ['قانون نيوتن الثاني', 'قانون نيوتن الثالث', 'قانون الجذب الكوني', 'قانون حفظ الطاقة'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-13',
    category: 'فيزياء',
    difficulty: 13,
    text: 'المادة التي لها أعلى قدرة على التوصيل الكهربائي هي:',
    options: ['الجرافيت', 'الهواء', 'المطاط', 'الزجاج'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-14',
    category: 'فيزياء',
    difficulty: 14,
    text: 'الجهاز المستخدم لقياس فرق الجهد الكهربائي هو:',
    options: ['الأميتر', 'الفولتمتر', 'الجلفانومتر', 'الأوميتر'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-15',
    category: 'فيزياء',
    difficulty: 15,
    text: 'في الدائرة الكهربائية، المقاومة المكافئة لمجموعة مقاومات موصولة على التوالي تساوي:',
    options: ['مجموع المقاومات', 'مقلوب المجموع', 'ضرب المقاومات', 'أصغر مقاومة'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-16',
    category: 'فيزياء',
    difficulty: 16,
    text: 'الانعكاس الكلي الداخلي يحدث عندما تكون زاوية السقوط:',
    options: ['أكبر من الزاوية الحرجة', 'أقل من الزاوية الحرجة', 'تساوي الزاوية الحرجة', 'تساوي صفر'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-17',
    category: 'فيزياء',
    difficulty: 17,
    text: 'في تأثير دوبلر، ينزاح الطيف للون الأزرق عندما يكون المصدر:',
    options: ['مبتعداً عن المراقب', 'مقترباً من المراقب', 'ساكناً', 'يتحرك بشكل دائري'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-18',
    category: 'فيزياء',
    difficulty: 18,
    text: 'الجسم الأسود المثالي هو جسم:',
    options: ['يمتص جميع الأشعة الساقطة عليه', 'يعكس جميع الأشعة', 'ينفذ جميع الأشعة', 'لا يتأثر بالحرارة'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-19',
    category: 'فيزياء',
    difficulty: 19,
    text: 'شحنة نواة الهيليوم تساوي:',
    options: ['موجبة', 'سالبة', 'متعادلة', 'ليس لها شحنة'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-20',
    category: 'فيزياء',
    difficulty: 20,
    text: 'أي الكميات التالية تعتبر كمية فيزيائية متجهة؟',
    options: ['الكتلة', 'الزمن', 'القوة', 'درجة الحرارة'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-21',
    category: 'فيزياء',
    difficulty: 21,
    text: 'درجة الصفر المطلق تعادل بالسلسيوس:',
    options: ['-273', '0', '100', '273'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-22',
    category: 'فيزياء',
    difficulty: 22,
    text: 'تنتقل الحرارة في المواد الصلبة عن طريق:',
    options: ['الحمل', 'الإشعاع', 'التوصيل', 'التبخر'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-23',
    category: 'فيزياء',
    difficulty: 23,
    text: 'الموجات التي لا تحتاج لوسط مادي لانتقالها هي:',
    options: ['الموجات الصوتية', 'الموجات الميكانيكية', 'الموجات الكهرومغناطيسية', 'موجات الماء'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-24',
    category: 'فيزياء',
    difficulty: 24,
    text: 'المرايا التي تستخدم على جانبي السيارات لزيادة مدى الرؤية هي:',
    options: ['المقعرة', 'المحدبة', 'المستوية', 'الأسطوانية'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-25',
    category: 'فيزياء',
    difficulty: 25,
    text: 'عندما يسحب طفل صندوقاً خشبياً على سطح خشن، فإن قوة الاحتكاك تكون:',
    options: ['في اتجاه الحركة', 'عكس اتجاه الحركة', 'عمودية على الحركة', 'في اتجاه الجاذبية'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-26',
    category: 'فيزياء',
    difficulty: 26,
    text: 'وحدة قياس الشغل في النظام الدولي هي:',
    options: ['نيوتن', 'واط', 'جول', 'باسكال'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-27',
    category: 'فيزياء',
    difficulty: 27,
    text: 'الجهاز الذي يحول الطاقة الميكانيكية إلى طاقة كهربائية هو:',
    options: ['المحرك الكهربائي', 'المولد الكهربائي', 'المحول الكهربائي', 'المكثف'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-28',
    category: 'فيزياء',
    difficulty: 28,
    text: 'أي الألوان التالية له أكبر طول موجي في الطيف المرئي؟',
    options: ['البنفسجي', 'الأزرق', 'الأخضر', 'الأحمر'],
    correctAnswer: 3
  },
  {
    id: 'phys-pdf-29',
    category: 'فيزياء',
    difficulty: 29,
    text: 'عند مقارنة طاقة الفوتونات، فإن الفوتون ذو التردد العالي يكون له:',
    options: ['طاقة عالية', 'طاقة منخفضة', 'طول موجي كبير', 'لا علاقة بينهما'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-30',
    category: 'فيزياء',
    difficulty: 30,
    text: 'القوة المعيقة التي تؤثر في الأجسام الساقطة في الهواء تعتمد على:',
    options: ['الحجم فقط', 'السرعة والمساحة', 'الكتلة فقط', 'درجة الحرارة'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-31',
    category: 'فيزياء',
    difficulty: 5,
    text: 'ما وحدة قياس شدة الإضاءة؟',
    options: ['الكاندلا (cd)', 'المول (mol)', 'الأمبير (A)', 'الكلفن (K)'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-32',
    category: 'فيزياء',
    difficulty: 9,
    text: 'أي من الكميات التالية كمية قياسية؟',
    options: ['الكتلة', 'الإزاحة', 'القوة', 'التسارع'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-33',
    category: 'فيزياء',
    difficulty: 12,
    text: 'التسارع هو التغير في:',
    options: ['الموقع بالنسبة للزمن', 'السرعة المتجهة بالنسبة للزمن', 'المسافة بالنسبة للزمن', 'الزمن بالنسبة للسرعة'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-34',
    category: 'فيزياء',
    difficulty: 15,
    text: 'وحدة التسارع في النظام الدولي هي:',
    options: ['m/s', 'm/s²', 'kg.m/s', 'N.m'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-35',
    category: 'فيزياء',
    difficulty: 18,
    text: 'إذا سقط جسم سقوطاً حراً فإن تسارعه يساوي:',
    options: ['صفر', '9.8 m/s²', '98 m/s²', '1.6 m/s²'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-36',
    category: 'فيزياء',
    difficulty: 22,
    text: 'تتناسب القوة طردياً مع الكتلة والتسارع، هذا هو قانون:',
    options: ['نيوتن الأول', 'نيوتن الثاني', 'نيوتن الثالث', 'الجذب الكوني'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-37',
    category: 'فيزياء',
    difficulty: 25,
    text: 'القوة التي تؤثر بها الخيوط والحبال تسمى:',
    options: ['قوة الجاذبية', 'قوة الشد', 'القوة العمودية', 'قوة الاحتكاك'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-38',
    category: 'فيزياء',
    difficulty: 21,
    text: 'الحالة التي تكون فيها محصلة القوى تساوي صفراً تسمى:',
    options: ['السرعة النهائية', 'القصور الذاتي', 'الاتزان', 'التسارع المركزي'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-39',
    category: 'فيزياء',
    difficulty: 28,
    text: 'حركة الأجسام تحت تأثير الجاذبية الأرضية فقط هي:',
    options: ['المقذوفات', 'السقوط الحر', 'الحركة الدائرية', 'الحركة الاهتزازية'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-40',
    category: 'فيزياء',
    difficulty: 30,
    text: 'القوة المعيقة التي تؤثر في الأجسام الساقطة تعتمد على:',
    options: ['كتلة الجسم', 'سرعة الجسم ومساحته', 'لون الجسم', 'حجم الجسم فقط'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-41',
    category: 'فيزياء',
    difficulty: 7,
    text: 'لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه:',
    options: ['قانون نيوتن الأول', 'قانون نيوتن الثاني', 'قانون نيوتن الثالث', 'قانون كبلر'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-42',
    category: 'فيزياء',
    difficulty: 11,
    text: 'الجهاز الذي يستخدم لقياس التغير في الزخم هو:',
    options: ['جهاز القياس', 'لا يوجد جهاز محدد', 'الأميتر', 'البارومتر'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-43',
    category: 'فيزياء',
    difficulty: 14,
    text: 'حاصل ضرب متوسط القوة المؤثرة في جسم في زمن تأثيرها يسمى:',
    options: ['الزخم', 'الدفع', 'الشغل', 'القدرة'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-44',
    category: 'فيزياء',
    difficulty: 17,
    text: 'وحدة قياس الزخم هي:',
    options: ['kg.m/s', 'N/m', 'J.s', 'W'],
    correctAnswer: 0
  },
  {
    id: 'phys-pdf-45',
    category: 'فيزياء',
    difficulty: 20,
    text: 'إذا زادت سرعة جسم للضعف فإن زخمه:',
    options: ['يقل للنصف', 'يبقى ثابتاً', 'يزداد للضعف', 'يزداد لأربعة أمثال'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-46',
    category: 'فيزياء',
    difficulty: 13,
    text: 'انتقال الطاقة الحرارية بالتلامس المباشر يسمى:',
    options: ['الحمل', 'الإشعاع', 'التوصيل', 'التبخر'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-47',
    category: 'فيزياء',
    difficulty: 19,
    text: 'الموجات التي يكون فيها اتجاه الاهتزاز عمودياً على اتجاه الانتشار هي:',
    options: ['الموجات الطولية', 'الموجات المستعرضة', 'الموجات الميكانيكية', 'موجات الصوت'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-48',
    category: 'فيزياء',
    difficulty: 23,
    text: 'أقصر مسافة بين نقطتين يتكرر عندها نمط الموجة هي:',
    options: ['السعة', 'الطول الموجي', 'التردد', 'الزمن الدوري'],
    correctAnswer: 1
  },
  {
    id: 'phys-pdf-49',
    category: 'فيزياء',
    difficulty: 27,
    text: 'وحدة الشحنة الكهربائية هي:',
    options: ['الفولت', 'الأمبير', 'الكولوم', 'الأوم'],
    correctAnswer: 2
  },
  {
    id: 'phys-pdf-50',
    category: 'فيزياء',
    difficulty: 30,
    text: 'مقاومة موصل يمر به تيار 1A وفرق الجهد بين طرفيه 1V هي:',
    options: ['1 أوم', '1 كولوم', '1 جول', '1 واط'],
    correctAnswer: 0
  }
];

export const BIOLOGY_PDF_QUESTIONS: Question[] = [
  {
    id: 'bio-pdf-1',
    category: 'أحياء',
    difficulty: 1,
    text: 'تنظيم الظروف الداخلية للفرد من أجل الحفاظ على حياته يسمى...',
    options: ['اتزان داخلي', 'الاستجابة', 'التكيف', 'العذري'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-2',
    category: 'أحياء',
    difficulty: 2,
    text: 'كيف يمكن للعالم التأكد من صحة نتائج تجربة ما؟',
    options: ['استخدام النظام المتري', 'الاستنتاج', 'مراجعة الأقران', 'تكوين فرضية جديدة'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-3',
    category: 'أحياء',
    difficulty: 3,
    text: 'الاسم العلمي الصحيح للقط المنزلي هو:',
    options: ['felis catus', 'Felis catus', 'felis Catus', 'Felis Catus'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-4',
    category: 'أحياء',
    difficulty: 4,
    text: 'تتكيف النباتات الصحراوية مع قلة الماء بتحور أوراقها إلى ما يلي عدا:',
    options: ['وجود الثغور في تجاويف', 'التفاف الأوراق', 'زيادة مساحة سطح الورقة', 'قلة عدد الثغور'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-5',
    category: 'أحياء',
    difficulty: 5,
    text: 'عند فحص مياه الصرف الصحي، أي نوع من البدائيات توجد بها بكثرة؟',
    options: ['البدائيات المحبة للحرارة', 'البدائيات المنتجة للميثان', 'البدائيات المحبة للحموضة', 'البدائيات المحبة للملوحة'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-6',
    category: 'أحياء',
    difficulty: 6,
    text: 'أي من الخلايا الآتية لا يمكن مشاهدة الغشاء النووي فيها تحت المجهر؟',
    options: ['خلايا ورقة شجر', 'بكتيريا', 'خلية أرنب', 'خلية فطر'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-7',
    category: 'أحياء',
    difficulty: 7,
    text: 'ما هي المادة عديدة التسكر التي يتكون منها الجدار الخلوي للفطريات؟',
    options: ['كايتين', 'سيليلوز', 'جوانين', 'سكروز'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-8',
    category: 'أحياء',
    difficulty: 8,
    text: 'أي المخلوقات التالية ينتمي إلى فئة اللحميات؟',
    options: ['البلازموديوم', 'الأميبا', 'التريبانوسوما', 'البراميسيوم'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-9',
    category: 'أحياء',
    difficulty: 9,
    text: 'أي المخلوقات التالية ليس لها جهاز عصبي؟',
    options: ['غزال', 'سمك', 'اسفنج', 'صقر'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-10',
    category: 'أحياء',
    difficulty: 10,
    text: 'الجزء الذي يخلص الرخويات من الفضلات ويساعد على اتزان الماء هو:',
    options: ['النفريديا', 'الكلية', 'النفرون', 'الحالب'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-11',
    category: 'أحياء',
    difficulty: 11,
    text: 'ديدان الفيلاريا تصيب أي جهاز في جسم الإنسان؟',
    options: ['الجهاز اللمفي', 'الجهاز الدوري', 'الجهاز الاخراجي', 'الجهاز التنفسي'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-12',
    category: 'أحياء',
    difficulty: 12,
    text: 'حيوان بحري يفرز مادة حبرية للهرب من المفترسات:',
    options: ['الاخطبوط', 'الحبار', 'الجمبري', 'البيدح'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-13',
    category: 'أحياء',
    difficulty: 13,
    text: 'نوع التناظر في الأخطبوط هو:',
    options: ['عديم التناظر', 'تناظر جانبي', 'تناظر شعاعي', 'تناظر كروي'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-14',
    category: 'أحياء',
    difficulty: 14,
    text: 'أي من المفصليات التالية ليس له قرون استشعار؟',
    options: ['العنكبوت', 'الصرصور', 'النحل', 'السرطان'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-15',
    category: 'أحياء',
    difficulty: 15,
    text: 'مخلوق مفصلي يحتوي جسمه على خمسة أزواج من الأرجل:',
    options: ['الحشرات', 'العنكببيات', 'القشريات', 'المفصليات'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-16',
    category: 'أحياء',
    difficulty: 16,
    text: 'تساعد عملية الانسلاخ في العقرب على:',
    options: ['تدعيم الجسم', 'تقليل التبخر', 'النمو', 'حماية الأنسجة'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-17',
    category: 'أحياء',
    difficulty: 17,
    text: 'أين يتم إنتاج هرمون المانع لإدرار البول (ADH)؟',
    options: ['الغدة الكظرية', 'الغدة الجار درقية', 'الغدة الدرقية', 'منطقة تحت المهاد'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-18',
    category: 'أحياء',
    difficulty: 18,
    text: 'أي السكريات التالية يوجد في الجرجير ويصعب على الإنسان هضمه؟',
    options: ['الجلوكوز', 'السكروز', 'الجلايكوجين', 'السيليلوز'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-19',
    category: 'أحياء',
    difficulty: 19,
    text: 'ما هو الترتيب الصحيح لمستويات التصنيف من الأكبر للأصغر؟',
    options: [
      'مملكة، رتبة، طائفة، نوع',
      'فوق مملكة، مملكة، شعبة، طائفة، رتبة، فصيلة، جنس، نوع',
      'فوق مملكة، نوع، جنس، فصيلة',
      'مملكة، فصيلة، رتبة، نوع'
    ],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-20',
    category: 'أحياء',
    difficulty: 20,
    text: 'بلاستيدة خضراء حلزونية الشكل توجد في طحلب:',
    options: ['الاسبيروجيرا', 'الخميرة', 'الفولفكس', 'البراميسيوم'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-21',
    category: 'أحياء',
    difficulty: 21,
    text: 'خلايا بدائية النواة تتميز بـ:',
    options: ['وجود غشاء نووي', 'وجود فجوات كبيرة', 'وجود جدار خلوي من السليلوز', 'غياب العضيات المحاطة بأغشية'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-22',
    category: 'أحياء',
    difficulty: 22,
    text: 'يتم تبادل المادة الوراثية في البكتيريا (بدائيات النواة) عبر:',
    options: ['المحفظة', 'الهديبات', 'السياط', 'الكروموسومات'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-23',
    category: 'أحياء',
    difficulty: 23,
    text: 'أي الهرمونات التالية يعمل على رفع مستوى السكر في الدم؟',
    options: ['الثيروكسين', 'التستوستيرون', 'الأنسولين', 'الجلوكاجون'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-24',
    category: 'أحياء',
    difficulty: 24,
    text: 'تكمن خطورة مرض الإيدز في أنه يهاجم:',
    options: ['الخلايا الحمراء', 'خلايا الكبد', 'الخلايا التائية البائية', 'المادة الوراثية'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-25',
    category: 'أحياء',
    difficulty: 25,
    text: 'أكثر مكان يوجد فيه الأكسين في النبات هو:',
    options: ['الجذور', 'القمة النامية', 'الأزهار', 'الثمار'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-26',
    category: 'أحياء',
    difficulty: 26,
    text: 'التكاثر الذي يحدث دون تلقيح يسمى:',
    options: ['تبرعم', 'تجدد', 'اقتران', 'تكاثر عذري'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-27',
    category: 'أحياء',
    difficulty: 27,
    text: 'أي مما يلي ليس من خصائص الهضم الميكانيكي؟',
    options: ['طحن بالأسنان', 'تحريك الطعام باللسان', 'إفراز اللعاب', 'انقباض عضلات المعدة'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-28',
    category: 'أحياء',
    difficulty: 28,
    text: 'ما الفصيلة التي تعتبر "معطي عام" ويمكن نقلها لأي شخص في الطوارئ؟',
    options: ['A', 'B', 'AB', 'O'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-29',
    category: 'أحياء',
    difficulty: 29,
    text: 'عند تعقب حركة النمل، نلاحظ أنها تسير في خطوط محددة بسبب تحسسها لـ:',
    options: ['رائحة الفيرومونات', 'الضوء', 'أصوات بعضها', 'طعم التربة'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-30',
    category: 'أحياء',
    difficulty: 30,
    text: 'أي مما يلي يمثل حالة من سلوك التعلم المطبوع؟',
    options: ['النحل يجمع الرحيق', 'صغار الطيور تتبع أمها عند الفقس', 'الكلب يستجيب للجرس', 'الجرذ يهرب من الضوء'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-31',
    category: 'أحياء',
    difficulty: 5,
    text: 'أي من الطلائعيات التالية يشبه النباتات والحيوانات في آن واحد؟',
    options: ['اليوجلينا', 'البراميسيوم', 'الأسبروجيرا', 'الأميبا'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-32',
    category: 'أحياء',
    difficulty: 9,
    text: 'أي الطلائعيات الآتية تستخدم كتقنية للقضاء على الحشرات؟',
    options: ['الميكروسبوريديا', 'المثقبات', 'جذريات القدم', 'الأميبا'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-33',
    category: 'أحياء',
    difficulty: 12,
    text: 'ما السبب الذي يجعل الدياتومات تخزن غذائها على هيئة زيوت؟',
    options: ['لتطفو على سطح الماء', 'للحصول على الرطوبة', 'للغوص في الماء', 'لإنتاج الأملاح'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-34',
    category: 'أحياء',
    difficulty: 15,
    text: 'أي أنواع التكاثر الآتية تستخدمها فطرة الخميرة؟',
    options: ['الاندماج', 'التجزؤ', 'التبرعم', 'التجدد'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-35',
    category: 'أحياء',
    difficulty: 18,
    text: 'ما الذي يساعد تركيب الخيوط الفطرية غير المجزأة على النمو السريع؟',
    options: ['مساحة الامتصاص تزداد', 'المغذيات تنتقل بسرعة', 'سرعة الامتصاص تزداد', 'كثرة الخيوط الفطرية'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-36',
    category: 'أحياء',
    difficulty: 22,
    text: 'أي مخلوق من اللحميات؟',
    options: ['البلازموديوم', 'الأميبا', 'التريبانوسوما', 'البراميسيوم'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-37',
    category: 'أحياء',
    difficulty: 25,
    text: 'في مرحلة الجاسترولا، يسمى الجزء الذي يمثل بداية تكوين القناة الهضمية:',
    options: ['الفم', 'الطبقة الوسطى', 'عدد الخلايا', 'الذيل'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-38',
    category: 'أحياء',
    difficulty: 21,
    text: 'تعتبر التغذية في الإسفنج تغذية:',
    options: ['ترشيحية', 'ذاتية', 'تطفلية', 'رمية'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-39',
    category: 'أحياء',
    difficulty: 28,
    text: 'في دورة حياة البلهارسيا (Schistosoma)، أين تكون مرحلة السركاريا؟',
    options: ['في القوقعة', 'في الإنسان', 'في الماء', 'في الأسماك'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-40',
    category: 'أحياء',
    difficulty: 30,
    text: 'ما المادة المحتمل وجودها في جدار خلوي يحتوي على بلاستيدات خضراء؟',
    options: ['الببتيدوجلايكان', 'الكايتين', 'سيليلوز', 'خيوط فطرية'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-41',
    category: 'أحياء',
    difficulty: 7,
    text: 'لماذا الرايبوسومات لا تُعد من عضيات الخلية؟',
    options: ['حجمها', 'موقعها', 'عدم امتلاكها غشاء', 'عملها'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-42',
    category: 'أحياء',
    difficulty: 11,
    text: 'كم يعطي تحلل 10 جزيئات من الجلوكوز جزيئات طاقة [ATP] في عملية التحلل السكري؟',
    options: ['10 ATP', '20 ATP', '30 ATP', '40 ATP'],
    correctAnswer: 1
  },
  {
    id: 'bio-pdf-43',
    category: 'أحياء',
    difficulty: 14,
    text: 'أي الهرمونات التالية تنتج في المبيض؟',
    options: ['الجلوكاجون', 'التستوستيرون', 'البروجسترون', 'الأكسيتوسين'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-44',
    category: 'أحياء',
    difficulty: 17,
    text: 'ما المسئول عن نضج الخلايا التائية؟',
    options: ['الغدة الزعترية', 'اللوزتين', 'الطحال', 'الغدة الصنوبرية'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-45',
    category: 'أحياء',
    difficulty: 20,
    text: 'أي من الآتي لا يحتوي على DNA؟',
    options: ['الحزازيات', 'السرخسيات', 'الحشائش البوقية', 'الحشائش الكبدية'],
    correctAnswer: 0
  },
  {
    id: 'bio-pdf-46',
    category: 'أحياء',
    difficulty: 13,
    text: 'ما الطرز الجينية لأنثى مصابة بمتلازمة تيرنر؟',
    options: ['XYY', 'XXY', 'XO', 'YO'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-47',
    category: 'أحياء',
    difficulty: 19,
    text: 'ما الطراز الجيني لفصيلة دم AB؟',
    options: ['IA', 'IB', 'IAIB', 'ii'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-48',
    category: 'أحياء',
    difficulty: 23,
    text: 'الأب مصاب بعمى الألوان والأم حاملة للمرض، فإن أبنائهم يكونون:',
    options: ['جميع الأبناء مصابين', 'جميع الأبناء سليمين', 'جميع البنات مصابات', 'نصف البنات حاملات للمرض'],
    correctAnswer: 3
  },
  {
    id: 'bio-pdf-49',
    category: 'أحياء',
    difficulty: 27,
    text: 'رجل لديه أبناء نصفهم ذكور وفيهم مرض هيموفيليا الدم، فإن طرازهم الجيني هو:',
    options: ['XhXh', 'XHXh', 'XhY', 'XHY'],
    correctAnswer: 2
  },
  {
    id: 'bio-pdf-50',
    category: 'أحياء',
    difficulty: 30,
    text: 'دخلت عائشة غابة فسمعت صياح قردة، يدل ذلك التصرف على:',
    options: ['الصراع', 'السيادة', 'الإيثار', 'تحديد منطقة النفوذ'],
    correctAnswer: 3
  }
];

export const CHEMISTRY_PDF_QUESTIONS: Question[] = [
  {
    id: 'chem-pdf-1',
    category: 'كيمياء',
    difficulty: 1,
    text: 'أي الخواص الآتية نوعية؟',
    options: ['الكثافة', 'الحجم', 'الكتلة', 'السرعة'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-2',
    category: 'كيمياء',
    difficulty: 2,
    text: 'عدد جزيئات الأوزون الناتجة عن 12 ذرة أكسجين:',
    options: ['3', '4', '2', '6'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-3',
    category: 'كيمياء',
    difficulty: 3,
    text: 'أي من الآتي يتم فيه تشتيت الضوء بفعل جسيمات المذاب؟',
    options: ['المخلوط المتجانس', 'الذوبانية', 'تأثير تندال', 'الحركة البروانية'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-4',
    category: 'كيمياء',
    difficulty: 4,
    text: 'الهواء يحوي مذيب ومذاب من نوع:',
    options: ['سائل - سائل', 'غاز - سائل', 'سائل - صلب', 'غاز - غاز'],
    correctAnswer: 3
  },
  {
    id: 'chem-pdf-5',
    category: 'كيمياء',
    difficulty: 5,
    text: 'أي من الآتي لا يُعد مادة؟',
    options: ['الهواء', 'الماء', 'التراب', 'الحرارة'],
    correctAnswer: 3
  },
  {
    id: 'chem-pdf-6',
    category: 'كيمياء',
    difficulty: 6,
    text: 'أي البيانات الآتية كمية؟',
    options: ['الماء عديم اللون', 'الليمون طعمه حامض', 'الألعاب النارية ملونة', 'الدورق الزجاجي 10 ml'],
    correctAnswer: 3
  },
  {
    id: 'chem-pdf-7',
    category: 'كيمياء',
    difficulty: 7,
    text: 'غاز الأوزون يوجد في الهواء الجوي ضمن طبقة:',
    options: ['التروبوسفير', 'الستراتوسفير', 'الميزوسفير', 'الثيرموسفير'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-8',
    category: 'كيمياء',
    difficulty: 8,
    text: 'من الأمثلة على التوتر السطحي:',
    options: ['امتصاص الملابس للماء', 'المكبس الهيدروليكي', 'وقوف الحشرات على سطح الماء', 'ارتفاع الماء في جذور النباتات'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-9',
    category: 'كيمياء',
    difficulty: 9,
    text: 'ما سبب تكور سطح الزئبق؟',
    options: ['قوى التماسك أقوى من قوى التلاصق', 'قوى التلاصق أكبر من قوى التماسك', 'الخاصية الشعرية', 'الميوعة'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-10',
    category: 'كيمياء',
    difficulty: 10,
    text: 'نشم رائحة النفثالين الصلب في الهواء بسبب:',
    options: ['التبخر', 'التسامي', 'الانصهار', 'التكثف'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-11',
    category: 'كيمياء',
    difficulty: 11,
    text: 'المركبان H2O و H2O2 يحققان قانون:',
    options: ['النسب المتضاعفة', 'حفظ الطاقة', 'النسب الثابتة', 'حفظ الكتلة'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-12',
    category: 'كيمياء',
    difficulty: 12,
    text: 'أي مما يلي لا يؤثر في لزوجة السائل؟',
    options: ['الخاصية الشعرية', 'قوة التجاذب', 'حجم الجسيمات', 'درجة الحرارة'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-13',
    category: 'كيمياء',
    difficulty: 13,
    text: 'امتصاص الملابس القطنية للعرق تطبيق على:',
    options: ['التوتر السطحي', 'اللزوجة', 'الخاصية الشعرية', 'الجاذبية الأرضية'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-14',
    category: 'كيمياء',
    difficulty: 14,
    text: 'نقطة تمثل الضغط ودرجة الحرارة ولا يمكن للماء بعدها أن يكون في الحالة السائلة:',
    options: ['النقطة الثلاثية', 'نقطة الاتزان', 'النقطة الحرجة', 'النقطة الصفرية'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-15',
    category: 'كيمياء',
    difficulty: 15,
    text: 'جميع العبارات التالية صحيحة عن تركيب الذرة عدا:',
    options: ['لا وجود للفراغ في الذرة', 'تتكون المادة من أجزاء صغيرة تسمى ذرات', 'تختلف ذرات أي عنصر عن العناصر الأخرى', 'وحدة تركيب العناصر'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-16',
    category: 'كيمياء',
    difficulty: 16,
    text: 'تختلف النظائر في عدد:',
    options: ['البروتونات', 'الالكترونات', 'النيوترونات', 'البروتونات والنيوترونات'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-17',
    category: 'كيمياء',
    difficulty: 17,
    text: 'الجسيم الذي له طاقة وليس له كتلة يسمى:',
    options: ['الالكترون', 'البروتون', 'الفوتون', 'النيوترون'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-18',
    category: 'كيمياء',
    difficulty: 18,
    text: 'ما معنى أن طاقة الذرة مكماة؟',
    options: ['قيم فردية', 'قيم زوجية', 'قيم محددة صحيحة', 'قيم كسرية'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-19',
    category: 'كيمياء',
    difficulty: 19,
    text: 'التحول المسؤول عن انبعاث ضوء بأكبر تردد هو:',
    options: ['E6 -> E2', 'E6 -> E3', 'E2 -> E7', 'E3 -> E2'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-20',
    category: 'كيمياء',
    difficulty: 20,
    text: 'الأعلى درجة حرارة لـ 4 شموع مشتعلة بألوان لهب مختلفة هي الشمعة ذات اللون:',
    options: ['الزرقاء', 'الخضراء', 'الصفراء', 'الحمراء'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-21',
    category: 'كيمياء',
    difficulty: 21,
    text: 'التوزيع الإلكتروني لأيون الصوديوم Na+ (Na=11) هو:',
    options: ['1s2 2s2 2p6 3s2', '1s2 2s2 2p6 3s1', '1s2 2s2 2p6', '1s2 2s2 2p5 3s2'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-22',
    category: 'كيمياء',
    difficulty: 22,
    text: 'أي العناصر التالية أكثر استقراراً وأقل في النشاط الكيميائي؟',
    options: ['O8', 'Na11', 'Be4', 'Ne10'],
    correctAnswer: 3
  },
  {
    id: 'chem-pdf-23',
    category: 'كيمياء',
    difficulty: 23,
    text: 'أكبر العناصر كهروسالبية هو عنصر:',
    options: ['الأكسجين', 'الكلور', 'الكربون', 'الفلور'],
    correctAnswer: 3
  },
  {
    id: 'chem-pdf-24',
    category: 'كيمياء',
    difficulty: 24,
    text: 'عملية خلط المجالات الفرعية لتكوين مجالات جديدة تُسمى:',
    options: ['التهجين', 'التأين', 'الأكسدة', 'التشبع'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-25',
    category: 'كيمياء',
    difficulty: 25,
    text: 'المركب الأعلى طاقة شبكة بلورية هو:',
    options: ['LiF', 'LiCl', 'LiBr', 'LiI'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-26',
    category: 'كيمياء',
    difficulty: 26,
    text: 'ما هو المذيب في الهواء الجوي؟',
    options: ['الأكسجين', 'النيتروجين', 'ثاني أكسيد الكربون', 'بخار الماء'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-27',
    category: 'كيمياء',
    difficulty: 27,
    text: 'أي مما يلي يصنف كتفاعل تفكك؟',
    options: ['2Li + 2H2O -> 2LiOH + H2', 'C + O2 -> CO2', 'NH4NO3 -> N2O + 2H2O', 'Ag + HNO3 -> AgNO3'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-28',
    category: 'كيمياء',
    difficulty: 28,
    text: 'ما كتلة الماء بالجرام في عينة من ملح مائي كتلتها 10g تم تسخينها حتى تغير لونها وأصبحت 8.3g؟',
    options: ['0.7g', '1.7g', '10g', '9.2g'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-29',
    category: 'كيمياء',
    difficulty: 29,
    text: 'العنصر الأساسي في المركبات العضوية هو:',
    options: ['النيتروجين', 'الأكسجين', 'الكربون', 'الهيدروجين'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-30',
    category: 'كيمياء',
    difficulty: 30,
    text: 'نوع الروابط بين الأحماض الأمينية عندما ترتبط معاً لتكوين البروتين هي روابط:',
    options: ['ببتيدية', 'فلزية', 'إيثيرية', 'أيونية'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-31',
    category: 'كيمياء',
    difficulty: 5,
    text: 'الحالة التي تكون فيها المادة قابلة للانضغاط بسهولة هي:',
    options: ['الصلبة', 'السائلة', 'الغازية', 'المتأينة'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-32',
    category: 'كيمياء',
    difficulty: 9,
    text: 'قوة التجاذب بين جزيئات الأكسجين هي قوى:',
    options: ['التشتت', 'ثنائية القطب', 'هيدروجينية', 'أيونية'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-33',
    category: 'كيمياء',
    difficulty: 12,
    text: 'أي الروابط التالية هي الأقوى؟',
    options: ['C-H', 'H-O', 'N-H', 'Si-H'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-34',
    category: 'كيمياء',
    difficulty: 15,
    text: 'نوع التهجين في جزيء الميثان CH4 هو:',
    options: ['sp', 'sp2', 'sp3', 'dsp2'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-35',
    category: 'كيمياء',
    difficulty: 18,
    text: 'المادة التي تتفاعل مع محلول قاعدة قوية لتكوين أملاح كربوكسيلية وجليسرول هي:',
    options: ['الشموع', 'الجليسريد الثلاثي', 'النيوكليوتيد', 'القواعد النيتروجينية'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-36',
    category: 'كيمياء',
    difficulty: 22,
    text: 'شكل جزيء الماء H2O هو:',
    options: ['خطي', 'منحنٍ', 'مثلث مستوٍ', 'رباعي الأوجه'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-37',
    category: 'كيمياء',
    difficulty: 25,
    text: 'أي مما يلي لا يؤثر في سرعة التفاعل الكيميائي؟',
    options: ['التركيز', 'درجة الحرارة', 'طبيعة النواتج', 'المحفزات'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-38',
    category: 'كيمياء',
    difficulty: 21,
    text: 'المحلول الذي يحتوي على أكبر كمية من المذاب ذابت في المذيب عند درجة حرارة معينة:',
    options: ['محلول غير مشبع', 'محلول مشبع', 'محلول فوق مشبع', 'محلول مخفف'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-39',
    category: 'كيمياء',
    difficulty: 28,
    text: 'الحد الأدنى من الطاقة لدى الجزيئات المتفاعلة واللازم لتكوين المعقد المنشط هي طاقة:',
    options: ['الوضع', 'الحركة', 'التنشيط', 'التأين'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-40',
    category: 'كيمياء',
    difficulty: 30,
    text: 'المادة التي تُقلل من طاقة التنشيط هي:',
    options: ['المثبط', 'النواتج', 'المحفز', 'المتفاعلات'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-41',
    category: 'كيمياء',
    difficulty: 7,
    text: 'عند زيادة الضغط في تفاعل غازي متزن، يزاح الاتزان نحو جهة عدد المولات:',
    options: ['الأكثر', 'الأقل', 'لا يتأثر', 'المتساوية'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-42',
    category: 'كيمياء',
    difficulty: 11,
    text: 'أي الأحماض التالية يعتبر حمضاً قوياً؟',
    options: ['HCl', 'CH3COOH', 'H2CO3', 'H3PO4'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-43',
    category: 'كيمياء',
    difficulty: 14,
    text: 'المركب الذي يعد حمض لويس هو:',
    options: ['NH3', 'BF3', 'H2O', 'Cl-'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-44',
    category: 'كيمياء',
    difficulty: 17,
    text: 'المسئول عن الطعم الحامض في الليمون هو:',
    options: ['حمض الستريك', 'حمض الفورميك', 'حمض الهيدروكلوريك', 'القواعد'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-45',
    category: 'كيمياء',
    difficulty: 20,
    text: 'عملية خسارة ذرة لإلكترون تسمى:',
    options: ['اختزال', 'أكسدة', 'تهجين', 'تميه'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-46',
    category: 'كيمياء',
    difficulty: 13,
    text: 'عدد تأكسد الأكسجين في معظم مركباته هو:',
    options: ['+1', '-1', '-2', '0'],
    correctAnswer: 2
  },
  {
    id: 'chem-pdf-47',
    category: 'كيمياء',
    difficulty: 19,
    text: 'بلمرة الإيثيلين تنتج مادة:',
    options: ['البولي إيثيلين', 'النايلون', 'البوليستر', 'المطاط الطبيعي'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-48',
    category: 'كيمياء',
    difficulty: 23,
    text: 'المجموعة الوظيفية في الكحولات هي:',
    options: ['-COOH', '-OH', '-CHO', '-O-'],
    correctAnswer: 1
  },
  {
    id: 'chem-pdf-49',
    category: 'كيمياء',
    difficulty: 27,
    text: 'أي مما يلي يعتبر سكراً أحادياً؟',
    options: ['الجلوكوز', 'السكروز', 'النشا', 'السيليلوز'],
    correctAnswer: 0
  },
  {
    id: 'chem-pdf-50',
    category: 'كيمياء',
    difficulty: 30,
    text: 'الرابطة التي تربط بين وحدات النيوكليوتيدات في DNA هي رابطة:',
    options: ['ببتيدية', 'تساهمية فسفورية', 'أيونية', 'هيدروجينية'],
    correctAnswer: 1
  }
];

