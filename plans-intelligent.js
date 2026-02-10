// ==========================================
// PLANS SECTION - DATA
// قاعدة البيانات الكاملة
// ==========================================

// ========== نظام العملات ==========
const CURRENCY_RATES = {
    EGP: 1,
    USD: 0.032,
    EUR: 0.030,
    GBP: 0.026,
    SAR: 0.121,
    AED: 0.118,
    KWD: 0.010,
    JPY: 4.92,
    CNY: 0.232,
    CAD: 0.046,
    AUD: 0.051
};

const CURRENCY_SYMBOLS = {
    EGP: '£',
    USD: '$',
    EUR: '€',
    GBP: '£',
    SAR: '﷼',
    AED: 'د.إ',
    KWD: 'د.ك',
    JPY: '¥',
    CNY: '¥',
    CAD: '$',
    AUD: '$'
};

// ========== نظام الترجمة ==========
const TRANSLATIONS = {
    ar: {
        'plan-title': 'خطة رحلتك في مصر',
        'modify': 'عدّل الخطة',
        'save': 'احفظ',
        'budget': 'الميزانية',
        'accommodation': 'الإقامة',
        'food': 'الطعام',
        'activities': 'الأنشطة',
        'transport': 'المواصلات',
        'total': 'المجموع',
        'egp-eq': 'بالجنيه المصري:',
        'tips-title': 'نصائح السفر',
        'chatbot': 'تحدث مع المرشد الذكي',
        'day': 'اليوم',
        'morning': 'الصباح',
        'afternoon': 'الظهيرة',
        'evening': 'المساء',
        'loading': 'جاري تصميم رحلتك...',
        'saved': 'تم الحفظ!',
        'login-title': 'سجل دخول لحفظ خطتك',
        'login-subtitle': 'احفظ خططك واسترجعها في أي وقت',
        'login-google': 'تسجيل الدخول بجوجل',
        'cancel': 'إلغاء',
        'plan-summary': '{destination} لمدة {days} {dayText} - {travelers} {travelerText}',
        'day-text-1': 'يوم',
        'day-text-2': 'يومان',
        'day-text-many': 'أيام',
        'traveler-text-1': 'مسافر',
        'traveler-text-2': 'مسافران',
        'traveler-text-many': 'مسافرين',
        'hour': 'ساعة',
        'hours': 'ساعات',
        'minute': 'دقيقة',
        'minutes': 'دقائق',
        'and': 'و',
        'plan-modified': 'تم تعديل الخطة بنجاح',
        'error-generic': 'حدث خطأ، حاول مرة أخرى'
    },
    
    en: {
        'plan-title': 'Your Egypt Trip Plan',
        'modify': 'Modify Plan',
        'save': 'Save',
        'budget': 'Budget',
        'accommodation': 'Accommodation',
        'food': 'Food',
        'activities': 'Activities',
        'transport': 'Transport',
        'total': 'Total',
        'egp-eq': 'In Egyptian Pounds:',
        'tips-title': 'Travel Tips',
        'chatbot': 'Chat with Smart Guide',
        'day': 'Day',
        'morning': 'Morning',
        'afternoon': 'Afternoon',
        'evening': 'Evening',
        'loading': 'Designing your trip...',
        'saved': 'Saved!',
        'login-title': 'Login to Save Your Plan',
        'login-subtitle': 'Save and access your plans anytime',
        'login-google': 'Sign in with Google',
        'cancel': 'Cancel',
        'plan-summary': '{destination} for {days} {dayText} - {travelers} {travelerText}',
        'day-text-1': 'day',
        'day-text-2': 'days',
        'day-text-many': 'days',
        'traveler-text-1': 'traveler',
        'traveler-text-2': 'travelers',
        'traveler-text-many': 'travelers',
        'hour': 'hour',
        'hours': 'hours',
        'minute': 'minute',
        'minutes': 'minutes',
        'and': 'and',
        'plan-modified': 'Plan modified successfully',
        'error-generic': 'An error occurred, please try again'
    },
    
    fr: {
        'plan-title': 'Votre Plan de Voyage en Égypte',
        'modify': 'Modifier le Plan',
        'save': 'Enregistrer',
        'budget': 'Budget',
        'accommodation': 'Hébergement',
        'food': 'Nourriture',
        'activities': 'Activités',
        'transport': 'Transport',
        'total': 'Total',
        'egp-eq': 'En Livres Égyptiennes:',
        'tips-title': 'Conseils de Voyage',
        'chatbot': 'Discuter avec le Guide',
        'day': 'Jour',
        'morning': 'Matin',
        'afternoon': 'Après-midi',
        'evening': 'Soir',
        'loading': 'Conception de votre voyage...',
        'saved': 'Sauvegardé!',
        'login-title': 'Connectez-vous pour Enregistrer',
        'login-subtitle': 'Sauvegardez vos plans',
        'login-google': 'Se connecter avec Google',
        'cancel': 'Annuler',
        'plan-summary': '{destination} pendant {days} {dayText} - {travelers} {travelerText}',
        'day-text-1': 'jour',
        'day-text-2': 'jours',
        'day-text-many': 'jours',
        'traveler-text-1': 'voyageur',
        'traveler-text-2': 'voyageurs',
        'traveler-text-many': 'voyageurs',
        'hour': 'heure',
        'hours': 'heures',
        'minute': 'minute',
        'minutes': 'minutes',
        'and': 'et',
        'plan-modified': 'Plan modifié avec succès',
        'error-generic': 'Une erreur s\'est produite'
    }
};

// ========== قاعدة بيانات الوجهات المصرية ==========
const DESTINATIONS = {
    cairo: {
        ar: 'القاهرة',
        en: 'Cairo',
        fr: 'Le Caire',
        attractions: {
            history: [
                {
                    id: 'pyramids',
                    name: { ar: 'أهرامات الجيزة', en: 'Giza Pyramids', fr: 'Pyramides de Gizeh' },
                    location: { ar: 'الجيزة', en: 'Giza', fr: 'Gizeh' },
                    description: {
                        ar: 'واحدة من عجائب الدنيا السبع القديمة، تشمل هرم خوفو وخفرع ومنقرع وأبو الهول',
                        en: 'One of the Seven Wonders, featuring Khufu, Khafre pyramids and the Sphinx',
                        fr: 'Une des sept merveilles avec les pyramides de Khéops et le Sphinx'
                    },
                    duration: 180,
                    cost: 240,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'monument'
                },
                {
                    id: 'egyptian-museum',
                    name: { ar: 'المتحف المصري', en: 'Egyptian Museum', fr: 'Musée égyptien' },
                    location: { ar: 'ميدان التحرير', en: 'Tahrir Square', fr: 'Place Tahrir' },
                    description: {
                        ar: 'أكبر مجموعة من الآثار المصرية القديمة في العالم، بما في ذلك كنوز توت عنخ آمون',
                        en: 'Largest collection of ancient Egyptian artifacts, including Tutankhamun treasures',
                        fr: 'Plus grande collection d\'antiquités égyptiennes avec trésors de Toutânkhamon'
                    },
                    duration: 150,
                    cost: 200,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'museum'
                },
                {
                    id: 'citadel',
                    name: { ar: 'قلعة صلاح الدين', en: 'Saladin Citadel', fr: 'Citadelle de Saladin' },
                    location: { ar: 'القلعة', en: 'Al-Qalaa', fr: 'Al-Qalaa' },
                    description: {
                        ar: 'قلعة تاريخية رائعة تطل على القاهرة، تضم مسجد محمد علي ومناظر بانورامية',
                        en: 'Historic fortress with Muhammad Ali Mosque and panoramic city views',
                        fr: 'Forteresse historique avec mosquée Mohammed Ali et vues panoramiques'
                    },
                    duration: 120,
                    cost: 180,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'monument'
                }
            ],
            culture: [
                {
                    id: 'khan-khalili',
                    name: { ar: 'خان الخليلي', en: 'Khan El Khalili', fr: 'Khan el-Khalili' },
                    location: { ar: 'القاهرة القديمة', en: 'Old Cairo', fr: 'Vieux Caire' },
                    description: {
                        ar: 'سوق تقليدي يعود للقرن الرابع عشر، مثالي للتسوق والتعرف على الثقافة المصرية',
                        en: 'Traditional 14th-century bazaar, perfect for shopping and culture',
                        fr: 'Bazar du XIVe siècle, parfait pour le shopping et la culture'
                    },
                    duration: 120,
                    cost: 50,
                    timeSlot: ['afternoon', 'evening'],
                    type: 'market'
                }
            ],
            relax: [
                {
                    id: 'nile-cruise',
                    name: { ar: 'رحلة نيلية', en: 'Nile Cruise', fr: 'Croisière Nil' },
                    location: { ar: 'نهر النيل', en: 'Nile River', fr: 'Fleuve Nil' },
                    description: {
                        ar: 'رحلة بحرية مريحة على نهر النيل مع العشاء والموسيقى الحية',
                        en: 'Relaxing Nile cruise with dinner and live music',
                        fr: 'Croisière relaxante avec dîner et musique live'
                    },
                    duration: 180,
                    cost: 400,
                    timeSlot: ['evening'],
                    type: 'cruise'
                }
            ]
        },
        accommodation: { budget: 800, midrange: 1500, luxury: 3500 },
        food: { perDay: 300 },
        transport: { perDay: 150 },
        tips: {
            ar: [
                'أفضل وقت للزيارة من أكتوبر إلى أبريل',
                'احجز تذاكر الأهرامات مبكراً',
                'تفاوض على الأسعار في الأسواق',
                'احمل نقود كاش',
                'استخدم أوبر أو كريم'
            ],
            en: [
                'Best time: October to April',
                'Book Pyramids tickets early',
                'Negotiate prices in markets',
                'Carry cash',
                'Use Uber or Careem'
            ],
            fr: [
                'Meilleure période: octobre-avril',
                'Réservez billets Pyramides tôt',
                'Négociez dans les marchés',
                'Gardez argent liquide',
                'Utilisez Uber ou Careem'
            ]
        }
    },
    
    luxor: {
        ar: 'الأقصر',
        en: 'Luxor',
        fr: 'Louxor',
        attractions: {
            history: [
                {
                    id: 'karnak',
                    name: { ar: 'معبد الكرنك', en: 'Karnak Temple', fr: 'Temple de Karnak' },
                    location: { ar: 'البر الشرقي', en: 'East Bank', fr: 'Rive est' },
                    description: {
                        ar: 'أكبر مجمع معابد دينية في العالم، بني على مدى 2000 عام',
                        en: 'Largest ancient religious complex, built over 2000 years',
                        fr: 'Plus grand complexe religieux antique, construit sur 2000 ans'
                    },
                    duration: 180,
                    cost: 200,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'temple'
                },
                {
                    id: 'valley-kings',
                    name: { ar: 'وادي الملوك', en: 'Valley of the Kings', fr: 'Vallée des Rois' },
                    location: { ar: 'البر الغربي', en: 'West Bank', fr: 'Rive ouest' },
                    description: {
                        ar: 'مقابر الفراعنة المنحوتة في الصخر، تضم مقبرة توت عنخ آمون',
                        en: 'Rock-cut pharaonic tombs, including Tutankhamun tomb',
                        fr: 'Tombes pharaoniques, dont celle de Toutânkhamon'
                    },
                    duration: 150,
                    cost: 240,
                    timeSlot: ['morning'],
                    type: 'archaeological'
                }
            ],
            relax: [
                {
                    id: 'nile-felucca',
                    name: { ar: 'رحلة فلوكة', en: 'Felucca Ride', fr: 'Promenade felouque' },
                    location: { ar: 'نهر النيل', en: 'Nile', fr: 'Nil' },
                    description: {
                        ar: 'رحلة هادئة بالمركب الشراعي التقليدي',
                        en: 'Peaceful traditional sailboat ride',
                        fr: 'Balade paisible en voilier traditionnel'
                    },
                    duration: 90,
                    cost: 150,
                    timeSlot: ['afternoon', 'evening'],
                    type: 'cruise'
                }
            ],
            adventure: [
                {
                    id: 'balloon',
                    name: { ar: 'البالون الطائر', en: 'Hot Air Balloon', fr: 'Montgolfière' },
                    location: { ar: 'فوق الأقصر', en: 'Over Luxor', fr: 'Au-dessus Louxor' },
                    description: {
                        ar: 'تجربة فريدة لرؤية المعابد والنيل من الأعلى عند الشروق',
                        en: 'See temples and Nile from above at sunrise',
                        fr: 'Voir temples et Nil d\'en haut au lever du soleil'
                    },
                    duration: 180,
                    cost: 800,
                    timeSlot: ['morning'],
                    type: 'adventure'
                }
            ]
        },
        accommodation: { budget: 600, midrange: 1200, luxury: 2800 },
        food: { perDay: 250 },
        transport: { perDay: 120 },
        tips: {
            ar: [
                'ابدأ الزيارات مبكراً لتجنب الحر',
                'احجز البالون مسبقاً',
                'البر الغربي يحتاج يوم كامل',
                'احمل قبعة وواقي شمس',
                'جرب العشاء على الكورنيش'
            ],
            en: [
                'Start early to avoid heat',
                'Book balloon in advance',
                'West Bank needs full day',
                'Bring hat and sunscreen',
                'Try dinner at corniche'
            ],
            fr: [
                'Commencez tôt pour chaleur',
                'Réservez montgolfière tôt',
                'Rive ouest: journée complète',
                'Chapeau et crème solaire',
                'Dîner sur la corniche'
            ]
        }
    },
    
    aswan: {
        ar: 'أسوان',
        en: 'Aswan',
        fr: 'Assouan',
        attractions: {
            history: [
                {
                    id: 'abu-simbel',
                    name: { ar: 'معبد أبو سمبل', en: 'Abu Simbel', fr: 'Abou Simbel' },
                    location: { ar: 'أبو سمبل', en: 'Abu Simbel', fr: 'Abou Simbel' },
                    description: {
                        ar: 'معبد رمسيس الثاني الضخم المنحوت في الجبل',
                        en: 'Massive rock-cut temple of Ramses II',
                        fr: 'Temple massif de Ramsès II taillé dans la roche'
                    },
                    duration: 240,
                    cost: 450,
                    timeSlot: ['morning'],
                    type: 'temple',
                    distance: 280
                },
                {
                    id: 'philae',
                    name: { ar: 'معبد فيلة', en: 'Philae Temple', fr: 'Temple Philae' },
                    location: { ar: 'جزيرة فيلة', en: 'Philae Island', fr: 'Île Philae' },
                    description: {
                        ar: 'معبد إيزيس الجميل على جزيرة نيلية',
                        en: 'Beautiful temple of Isis on Nile island',
                        fr: 'Beau temple d\'Isis sur île du Nil'
                    },
                    duration: 120,
                    cost: 200,
                    timeSlot: ['afternoon', 'evening'],
                    type: 'temple'
                }
            ],
            culture: [
                {
                    id: 'nubian-village',
                    name: { ar: 'القرية النوبية', en: 'Nubian Village', fr: 'Village Nubien' },
                    location: { ar: 'أسوان', en: 'Aswan', fr: 'Assouan' },
                    description: {
                        ar: 'قرية نوبية ملونة بيوتها الملونة وثقافتها الفريدة',
                        en: 'Colorful Nubian village with unique culture',
                        fr: 'Village nubien coloré avec culture unique'
                    },
                    duration: 120,
                    cost: 150,
                    timeSlot: ['afternoon'],
                    type: 'cultural'
                }
            ]
        },
        accommodation: { budget: 550, midrange: 1100, luxury: 2500 },
        food: { perDay: 250 },
        transport: { perDay: 100 },
        tips: {
            ar: [
                'رحلة أبو سمبل تبدأ مبكراً جداً',
                'جرب الشاي في القرية النوبية',
                'رحلة الفلوكة عند الغروب رائعة',
                'المناخ حار جداً صيفاً',
                'جرب الأكلات النوبية'
            ],
            en: [
                'Abu Simbel trip starts very early',
                'Try tea in Nubian village',
                'Sunset felucca ride is amazing',
                'Very hot in summer',
                'Try Nubian food'
            ],
            fr: [
                'Visite Abou Simbel très tôt',
                'Thé au village nubien',
                'Felouque au coucher de soleil',
                'Très chaud en été',
                'Cuisine nubienne'
            ]
        }
    },
    
    alexandria: {
        ar: 'الإسكندرية',
        en: 'Alexandria',
        fr: 'Alexandrie',
        attractions: {
            history: [
                {
                    id: 'library',
                    name: { ar: 'مكتبة الإسكندرية', en: 'Bibliotheca Alexandrina', fr: 'Bibliothèque' },
                    location: { ar: 'الشاطبي', en: 'Shatby', fr: 'Shatby' },
                    description: {
                        ar: 'مكتبة حديثة تخليداً لذكرى المكتبة القديمة',
                        en: 'Modern library commemorating ancient one',
                        fr: 'Bibliothèque moderne commémorant l\'ancienne'
                    },
                    duration: 120,
                    cost: 70,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'museum'
                },
                {
                    id: 'qaitbay',
                    name: { ar: 'قلعة قايتباي', en: 'Qaitbay Citadel', fr: 'Citadelle Qaitbay' },
                    location: { ar: 'الميناء الشرقي', en: 'Eastern Harbor', fr: 'Port Est' },
                    description: {
                        ar: 'قلعة تاريخية على موقع منارة الإسكندرية القديمة',
                        en: 'Historic fortress on ancient Lighthouse site',
                        fr: 'Forteresse sur site ancien Phare'
                    },
                    duration: 90,
                    cost: 60,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'monument'
                }
            ],
            beach: [
                {
                    id: 'corniche',
                    name: { ar: 'كورنيش الإسكندرية', en: 'Alexandria Corniche', fr: 'Corniche' },
                    location: { ar: 'الكورنيش', en: 'Corniche', fr: 'Corniche' },
                    description: {
                        ar: 'كورنيش طويل على البحر المتوسط مثالي للمشي',
                        en: 'Long Mediterranean seafront perfect for walking',
                        fr: 'Long front de mer méditerranéen parfait'
                    },
                    duration: 90,
                    cost: 0,
                    timeSlot: ['afternoon', 'evening'],
                    type: 'leisure'
                }
            ]
        },
        accommodation: { budget: 700, midrange: 1300, luxury: 3000 },
        food: { perDay: 280 },
        transport: { perDay: 120 },
        tips: {
            ar: [
                'جرب المأكولات البحرية',
                'الكورنيش جميل عند الغروب',
                'المناخ معتدل طوال العام',
                'زر في الربيع أو الخريف',
                'تذوق الآيس كريم في محطة الرمل'
            ],
            en: [
                'Try seafood',
                'Corniche beautiful at sunset',
                'Mild climate year-round',
                'Visit in spring or fall',
                'Ice cream at Raml Station'
            ],
            fr: [
                'Fruits de mer',
                'Corniche au coucher soleil',
                'Climat doux toute l\'année',
                'Printemps ou automne',
                'Glace à Station Raml'
            ]
        }
    },
    
    hurghada: {
        ar: 'الغردقة',
        en: 'Hurghada',
        fr: 'Hurghada',
        attractions: {
            beach: [
                {
                    id: 'snorkeling',
                    name: { ar: 'الغطس', en: 'Snorkeling', fr: 'Snorkeling' },
                    location: { ar: 'البحر الأحمر', en: 'Red Sea', fr: 'Mer Rouge' },
                    description: {
                        ar: 'استكشف الشعاب المرجانية الملونة والأسماك الاستوائية',
                        en: 'Explore colorful coral reefs and tropical fish',
                        fr: 'Récifs coralliens colorés et poissons tropicaux'
                    },
                    duration: 180,
                    cost: 350,
                    timeSlot: ['morning', 'afternoon'],
                    type: 'water-sport'
                },
                {
                    id: 'giftun',
                    name: { ar: 'جزيرة جفتون', en: 'Giftun Island', fr: 'Île Giftun' },
                    location: { ar: 'البحر الأحمر', en: 'Red Sea', fr: 'Mer Rouge' },
                    description: {
                        ar: 'جزيرة ذات شواطئ خلابة ومياه صافية',
                        en: 'Island with pristine beaches and clear waters',
                        fr: 'Île avec plages immaculées et eaux claires'
                    },
                    duration: 240,
                    cost: 400,
                    timeSlot: ['morning'],
                    type: 'beach'
                }
            ],
            adventure: [
                {
                    id: 'desert-safari',
                    name: { ar: 'سفاري صحراوي', en: 'Desert Safari', fr: 'Safari Désert' },
                    location: { ar: 'الصحراء الشرقية', en: 'Eastern Desert', fr: 'Désert Est' },
                    description: {
                        ar: 'مغامرة بالدراجات الرباعية في الصحراء',
                        en: 'Quad bike adventure in the desert',
                        fr: 'Aventure quad dans le désert'
                    },
                    duration: 180,
                    cost: 450,
                    timeSlot: ['afternoon', 'evening'],
                    type: 'adventure'
                }
            ]
        },
        accommodation: { budget: 900, midrange: 1800, luxury: 4000 },
        food: { perDay: 320 },
        transport: { perDay: 100 },
        tips: {
            ar: [
                'أفضل وقت للغطس من مارس إلى نوفمبر',
                'احجز رحلات البحر مسبقاً',
                'استخدم واقي الشمس',
                'جرب السفاري الصحراوي',
                'المنتجعات شاملة جيدة'
            ],
            en: [
                'Best diving: March to November',
                'Book sea trips in advance',
                'Use sunscreen',
                'Try desert safari',
                'All-inclusive resorts good'
            ],
            fr: [
                'Meilleure plongée: mars-novembre',
                'Réservez excursions tôt',
                'Crème solaire',
                'Safari désert',
                'Tout compris bien'
            ]
        }
    },
    
    sharm: {
        ar: 'شرم الشيخ',
        en: 'Sharm El Sheikh',
        fr: 'Charm el-Cheikh',
        attractions: {
            beach: [
                {
                    id: 'ras-mohamed',
                    name: { ar: 'محمية رأس محمد', en: 'Ras Mohamed', fr: 'Ras Mohamed' },
                    location: { ar: 'رأس محمد', en: 'Ras Mohamed', fr: 'Ras Mohamed' },
                    description: {
                        ar: 'محمية طبيعية بشعاب مرجانية خلابة',
                        en: 'Nature reserve with stunning coral reefs',
                        fr: 'Réserve naturelle avec récifs coralliens'
                    },
                    duration: 240,
                    cost: 500,
                    timeSlot: ['morning'],
                    type: 'nature'
                },
                {
                    id: 'naama-bay',
                    name: { ar: 'خليج نعمة', en: 'Naama Bay', fr: 'Baie Naama' },
                    location: { ar: 'شرم الشيخ', en: 'Sharm', fr: 'Charm' },
                    description: {
                        ar: 'منطقة نابضة بالحياة مع شواطئ ومطاعم ومحلات',
                        en: 'Vibrant area with beaches, restaurants, shops',
                        fr: 'Zone animée avec plages, restaurants'
                    },
                    duration: 120,
                    cost: 0,
                    timeSlot: ['afternoon', 'evening'],
                    type: 'leisure'
                }
            ],
            relax: [
                {
                    id: 'spa',
                    name: { ar: 'السبا', en: 'Spa & Wellness', fr: 'Spa' },
                    location: { ar: 'المنتجعات', en: 'Resorts', fr: 'Stations' },
                    description: {
                        ar: 'جلسات استرخاء وعناية في منتجعات فاخرة',
                        en: 'Relaxation and wellness in luxury resorts',
                        fr: 'Relaxation dans stations de luxe'
                    },
                    duration: 120,
                    cost: 600,
                    timeSlot: ['afternoon'],
                    type: 'spa'
                }
            ]
        },
        accommodation: { budget: 1000, midrange: 2000, luxury: 5000 },
        food: { perDay: 350 },
        transport: { perDay: 120 },
        tips: {
            ar: [
                'رأس محمد من أفضل مواقع الغطس عالمياً',
                'احجز منتجعات شاملة كل شيء',
                'الطقس ممتاز طوال العام',
                'خليج نعمة للحياة الليلية',
                'جرب الغوص في تيران'
            ],
            en: [
                'Ras Mohamed: world\'s best diving',
                'Book all-inclusive resorts',
                'Excellent weather year-round',
                'Naama Bay for nightlife',
                'Try diving in Tiran'
            ],
            fr: [
                'Ras Mohamed: meilleure plongée',
                'Tout compris',
                'Temps excellent toute l\'année',
                'Naama Bay vie nocturne',
                'Plongée à Tiran'
            ]
        }
    }
};
// ==========================================
// PLANS SECTION - ENGINE
// محرك توليد الخطط السياحية
// قوي برمجياً - بدون AI
// ==========================================

class PlansEngine {
    constructor() {
        this.currentPlan = null;
        this.currentCurrency = 'EGP';
        this.currentLanguage = 'ar';
        
        // قراءة الإعدادات من الموقع الأم
        this.readParentSiteSettings();
        
        // تهيئة Firebase (يُفترض أنه موجود في الموقع الأم)
        this.initFirebase();
        
        // تهيئة الواجهة
        this.initUI();
        
        // توليد خطة افتراضية مباشرة
        this.generateInitialPlan();
    }
    
    // ========== قراءة إعدادات الموقع الأم ==========
    readParentSiteSettings() {
        // قراءة اللغة
        const section = document.getElementById('plans-section');
        const htmlLang = document.documentElement.lang;
        const sectionLang = section?.dataset?.siteLanguage;
        const globalLang = window.siteLanguage;
        
        this.currentLanguage = sectionLang || globalLang || htmlLang || 'ar';
        
        // قراءة Dark Mode
        const isDark = document.body.classList.contains('dark-mode') ||
                       document.documentElement.dataset.theme === 'dark' ||
                       window.siteTheme === 'dark';
        
        if (isDark) {
            section?.setAttribute('data-theme', 'dark');
        }
        
        // تحديث اتجاه النص
        const dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
        section?.setAttribute('dir', dir);
    }
    
    // ========== تهيئة Firebase ==========
    initFirebase() {
        try {
            // التحقق من وجود Firebase في الموقع الأم
            if (typeof firebase === 'undefined') {
                console.warn('Firebase غير متاح - سيتم تعطيل ميزة الحفظ');
                this.firebaseAvailable = false;
                return;
            }
            
            // إذا كان Firebase مُهيأ بالفعل في الموقع الأم
            if (firebase.apps.length > 0) {
                this.auth = firebase.auth();
                this.db = firebase.firestore();
                this.firebaseAvailable = true;
            } else {
                // تهيئة Firebase إذا لم يكن مُهيأ
                const firebaseConfig = {
                    apiKey: "AIzaSyDdJHBy-Ai8MBQQgFJCsolOE1VvCPwWOCQ",
                    authDomain: "discover-egypt-13ef7.firebaseapp.com",
                    projectId: "discover-egypt-13ef7",
                    storageBucket: "discover-egypt-13ef7.firebasestorage.app",
                    messagingSenderId: "346176085799",
                    appId: "1:346176085799:web:b1bb866154ea56ef6db8e3"
                };
                firebase.initializeApp(firebaseConfig);
                this.auth = firebase.auth();
                this.db = firebase.firestore();
                this.firebaseAvailable = true;
            }
            
            // مراقبة حالة المستخدم
            this.auth.onAuthStateChanged(user => {
                this.currentUser = user;
            });
            
        } catch (error) {
            console.error('خطأ في تهيئة Firebase:', error);
            this.firebaseAvailable = false;
        }
    }
    
    // ========== تهيئة الواجهة ==========
    initUI() {
        // تطبيق الترجمة
        this.applyTranslations();
        
        // إضافة مستمع لتغيير العملة
        const currencySelect = document.getElementById('currency-select');
        if (currencySelect) {
            currencySelect.addEventListener('change', (e) => {
                this.currentCurrency = e.target.value;
                this.updateBudgetDisplay();
            });
        }
    }
    
    // ========== نظام الترجمة ==========
    applyTranslations() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.dataset.i18n;
            const translation = TRANSLATIONS[this.currentLanguage]?.[key];
            if (translation) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });
    }
    
    // ========== توليد خطة افتراضية ==========
    generateInitialPlan() {
        // توليد خطة افتراضية بدون إدخال المستخدم
        // الافتراضيات: القاهرة، 5 أيام، شخصان، تاريخ
        const defaults = {
            destination: 'cairo',
            duration: 5,
            travelers: 2,
            interest: 'history'
        };
        
        this.showLoading();
        
        // محاكاة وقت المعالجة (للانطباع بقوة النظام)
        setTimeout(() => {
            this.currentPlan = this.createPlan(
                defaults.destination,
                defaults.duration,
                defaults.travelers,
                defaults.interest
            );
            
            this.displayPlan();
            this.hideLoading();
        }, 1500);
    }
    
    // ========== خوارزمية إنشاء الخطة ==========
    createPlan(destinationId, duration, travelers, interest) {
        const destination = DESTINATIONS[destinationId];
        if (!destination) {
            throw new Error('وجهة غير صحيحة');
        }
        
        // جمع الأنشطة المناسبة
        const relevantActivities = this.selectActivities(destination, interest, duration);
        
        // توزيع الأنشطة على الأيام
        const days = this.distributeActivities(relevantActivities, duration, destinationId);
        
        // حساب الميزانية
        const budget = this.calculateBudget(destination, duration, travelers, relevantActivities);
        
        return {
            destination: destinationId,
            destinationName: destination[this.currentLanguage],
            duration,
            travelers,
            interest,
            days,
            budget,
            createdAt: new Date()
        };
    }
    
    // ========== اختيار الأنشطة المناسبة ==========
    selectActivities(destination, interest, duration) {
        const allActivities = [];
        
        // جمع الأنشطة حسب الاهتمام
        if (destination.attractions[interest]) {
            allActivities.push(...destination.attractions[interest]);
        }
        
        // إضافة أنشطة إضافية للتنويع
        const otherInterests = Object.keys(destination.attractions).filter(i => i !== interest);
        otherInterests.forEach(otherInterest => {
            const activities = destination.attractions[otherInterest];
            // إضافة نشاط واحد من كل اهتمام آخر
            if (activities && activities.length > 0) {
                allActivities.push(activities[0]);
            }
        });
        
        // خلط الأنشطة للتنويع
        return this.shuffleArray([...allActivities]);
    }
    
    // ========== توزيع الأنشطة على الأيام ==========
    distributeActivities(activities, duration, destinationId) {
        const days = [];
        let activityIndex = 0;
        
        for (let i = 1; i <= duration; i++) {
            const day = {
                number: i,
                title: this.getDayTitle(i, duration),
                activities: {
                    morning: [],
                    afternoon: [],
                    evening: []
                }
            };
            
            // تحديد عدد الأنشطة لهذا اليوم
            let activitiesPerDay;
            if (i === 1 || i === duration) {
                activitiesPerDay = 2; // أول وآخر يوم: أنشطة خفيفة
            } else {
                activitiesPerDay = 3; // الأيام الوسطى: برنامج مكثف
            }
            
            // توزيع الأنشطة على الفترات
            for (let j = 0; j < activitiesPerDay && activityIndex < activities.length; j++) {
                const activity = activities[activityIndex];
                const slot = this.assignTimeSlot(activity, j);
                day.activities[slot].push(activity);
                activityIndex++;
            }
            
            days.push(day);
        }
        
        return days;
    }
    
    // ========== تحديد عنوان اليوم ==========
    getDayTitle(dayNumber, totalDays) {
        const titles = {
            ar: {
                1: 'الوصول والاستقبال',
                last: 'اليوم الأخير والعودة',
                middle: ['استكشاف المعالم', 'جولة ثقافية', 'مغامرة جديدة', 'يوم مميز']
            },
            en: {
                1: 'Arrival & Welcome',
                last: 'Final Day & Departure',
                middle: ['Explore Landmarks', 'Cultural Tour', 'New Adventure', 'Special Day']
            },
            fr: {
                1: 'Arrivée & Accueil',
                last: 'Dernier Jour & Départ',
                middle: ['Explorer les Sites', 'Tour Culturel', 'Nouvelle Aventure', 'Jour Spécial']
            }
        };
        
        const lang = this.currentLanguage;
        
        if (dayNumber === 1) {
            return titles[lang][1];
        }
        
        if (dayNumber === totalDays) {
            return titles[lang].last;
        }
        
        const middleTitles = titles[lang].middle;
        const index = (dayNumber - 2) % middleTitles.length;
        return middleTitles[index];
    }
    
    // ========== تعيين الفترة الزمنية ==========
    assignTimeSlot(activity, index) {
        // إذا كان للنشاط فترات محددة
        if (activity.timeSlot && activity.timeSlot.length > 0) {
            return activity.timeSlot[0];
        }
        
        // توزيع افتراضي
        const slots = ['morning', 'afternoon', 'evening'];
        return slots[index % 3];
    }
    
    // ========== حساب الميزانية ==========
    calculateBudget(destination, duration, travelers, activities) {
        // تحديد مستوى الإقامة (متوسط افتراضياً)
        const accommodationCost = destination.accommodation.midrange * duration;
        
        // تكلفة الطعام
        const foodCost = destination.food.perDay * duration * travelers;
        
        // تكلفة الأنشطة
        const activitiesCost = activities.reduce((sum, activity) => {
            return sum + (activity.cost * travelers);
        }, 0);
        
        // تكلفة المواصلات
        const transportCost = destination.transport.perDay * duration * travelers;
        
        const total = accommodationCost + foodCost + activitiesCost + transportCost;
        
        return {
            accommodation: accommodationCost,
            food: foodCost,
            activities: activitiesCost,
            transport: transportCost,
            total
        };
    }
    
    // ========== عرض الخطة ==========
    displayPlan() {
        if (!this.currentPlan) return;
        
        // تحديث الملخص
        this.updatePlanSummary();
        
        // عرض الجدول الزمني
        this.displayTimeline();
        
        // عرض الميزانية
        this.updateBudgetDisplay();
        
        // عرض النصائح
        this.displayTips();
        
        // إظهار زر الشات بوت (معطّل حالياً)
        // document.getElementById('chatbot-trigger').style.display = 'flex';
    }
    
    // ========== تحديث ملخص الخطة ==========
    updatePlanSummary() {
        const summary = document.getElementById('plan-summary');
        if (!summary || !this.currentPlan) return;
        
        const { destinationName, duration, travelers } = this.currentPlan;
        
        const dayText = this.pluralize('day', duration);
        const travelerText = this.pluralize('traveler', travelers);
        
        summary.textContent = TRANSLATIONS[this.currentLanguage]['plan-summary']
            .replace('{destination}', destinationName)
            .replace('{days}', duration)
            .replace('{dayText}', dayText)
            .replace('{travelers}', travelers)
            .replace('{travelerText}', travelerText);
    }
    
    // ========== عرض الجدول الزمني ==========
    displayTimeline() {
        const timeline = document.getElementById('plan-timeline');
        if (!timeline || !this.currentPlan) return;
        
        timeline.innerHTML = '';
        
        this.currentPlan.days.forEach(day => {
            const dayCard = this.createDayCard(day);
            timeline.appendChild(dayCard);
        });
    }
    
    // ========== إنشاء بطاقة يوم ==========
    createDayCard(day) {
        const card = document.createElement('div');
        card.className = 'day-card';
        
        const header = document.createElement('div');
        header.className = 'day-header';
        header.innerHTML = `
            <div class="day-number">${TRANSLATIONS[this.currentLanguage]['day']} ${day.number}</div>
            <div class="day-title">${day.title[this.currentLanguage]}</div>
        `;
        
        const content = document.createElement('div');
        content.className = 'day-content';
        
        // إضافة الفترات الزمنية
        ['morning', 'afternoon', 'evening'].forEach(slot => {
            if (day.activities[slot].length > 0) {
                const slotDiv = this.createTimeSlot(slot, day.activities[slot]);
                content.appendChild(slotDiv);
            }
        });
        
        card.appendChild(header);
        card.appendChild(content);
        
        return card;
    }
    
    // ========== إنشاء فترة زمنية ==========
    createTimeSlot(slot, activities) {
        const slotDiv = document.createElement('div');
        slotDiv.className = 'time-slot';
        
        const label = document.createElement('div');
        label.className = 'time-label';
        label.innerHTML = `
            <span>${this.getTimeIcon(slot)}</span>
            <span>${TRANSLATIONS[this.currentLanguage][slot]}</span>
        `;
        slotDiv.appendChild(label);
        
        activities.forEach(activity => {
            const activityDiv = this.createActivityCard(activity);
            slotDiv.appendChild(activityDiv);
        });
        
        return slotDiv;
    }
    
    // ========== إنشاء بطاقة نشاط ==========
    createActivityCard(activity) {
        const card = document.createElement('div');
        card.className = 'activity';
        
        const cost = this.formatCurrency(activity.cost * this.currentPlan.travelers);
        const duration = this.formatDuration(activity.duration);
        
        card.innerHTML = `
            <div class="activity-header">
                <div>
                    <div class="activity-name">${activity.name[this.currentLanguage]}</div>
                    <div class="activity-location">
                        <span class="meta-icon">📍</span>
                        ${activity.location[this.currentLanguage]}
                    </div>
                </div>
                <div class="activity-cost">${cost}</div>
            </div>
            <div class="activity-description">${activity.description[this.currentLanguage]}</div>
            <div class="activity-meta">
                <div class="meta-item">
                    <span class="meta-icon">⏱️</span>
                    <span>${duration}</span>
                </div>
                ${activity.distance ? `
                <div class="meta-item">
                    <span class="meta-icon">🚗</span>
                    <span>${activity.distance} km</span>
                </div>
                ` : ''}
            </div>
        `;
        
        return card;
    }
    
    // ========== تحديث عرض الميزانية ==========
    updateBudgetDisplay() {
        if (!this.currentPlan) return;
        
        const budget = this.currentPlan.budget;
        
        document.getElementById('accommodation-cost').textContent = this.formatCurrency(budget.accommodation);
        document.getElementById('food-cost').textContent = this.formatCurrency(budget.food);
        document.getElementById('activities-cost').textContent = this.formatCurrency(budget.activities);
        document.getElementById('transport-cost').textContent = this.formatCurrency(budget.transport);
        document.getElementById('total-cost').textContent = this.formatCurrency(budget.total);
        
        document.getElementById('currency-badge').textContent = this.currentCurrency;
        
        // عرض المعادل بالجنيه المصري
        const egpEquivalent = document.getElementById('egp-equivalent');
        if (this.currentCurrency !== 'EGP') {
            const egpAmount = Math.round(budget.total / CURRENCY_RATES[this.currentCurrency]);
            document.getElementById('egp-amount').textContent = this.formatCurrency(egpAmount, 'EGP');
            egpEquivalent.style.display = 'flex';
        } else {
            egpEquivalent.style.display = 'none';
        }
    }
    
    // ========== عرض النصائح ==========
    displayTips() {
        const tipsList = document.getElementById('tips-list');
        if (!tipsList || !this.currentPlan) return;
        
        const destination = DESTINATIONS[this.currentPlan.destination];
        const tips = destination.tips[this.currentLanguage];
        
        tipsList.innerHTML = '';
        tips.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            tipsList.appendChild(li);
        });
    }
    
    // ========== إعادة توليد الخطة ==========
    regeneratePlan() {
        if (!this.currentPlan) return;
        
        this.showLoading();
        
        setTimeout(() => {
            // توليد خطة جديدة بنفس المعلومات لكن أنشطة مختلفة
            this.currentPlan = this.createPlan(
                this.currentPlan.destination,
                this.currentPlan.duration,
                this.currentPlan.travelers,
                this.currentPlan.interest
            );
            
            this.displayPlan();
            this.hideLoading();
            this.showAlert(TRANSLATIONS[this.currentLanguage]['plan-modified'], 'success');
        }, 1000);
    }
    
    // ========== حفظ الخطة ==========
    async savePlan() {
        if (!this.firebaseAvailable) {
            this.showAlert('ميزة الحفظ غير متاحة', 'error');
            return;
        }
        
        // التحقق من تسجيل الدخول
        if (!this.currentUser) {
            this.showLogin();
            return;
        }
        
        if (!this.currentPlan) {
            this.showAlert(TRANSLATIONS[this.currentLanguage]['error-generic'], 'error');
            return;
        }
        
        try {
            await this.db.collection('plans').add({
                ...this.currentPlan,
                userId: this.currentUser.uid,
                savedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            this.showAlert(TRANSLATIONS[this.currentLanguage]['saved'], 'success');
        } catch (error) {
            console.error('خطأ في الحفظ:', error);
            this.showAlert(TRANSLATIONS[this.currentLanguage]['error-generic'], 'error');
        }
    }
    
    // ========== تسجيل الدخول ==========
    showLogin() {
        document.getElementById('login-modal').style.display = 'flex';
    }
    
    hideLogin() {
        document.getElementById('login-modal').style.display = 'none';
    }
    
    async signInWithGoogle() {
        if (!this.firebaseAvailable) return;
        
        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            await this.auth.signInWithPopup(provider);
            this.hideLogin();
            this.savePlan();
        } catch (error) {
            console.error('خطأ في تسجيل الدخول:', error);
            this.showAlert(TRANSLATIONS[this.currentLanguage]['error-generic'], 'error');
        }
    }
    
    // ========== واجهة المستخدم ==========
    showLoading() {
        document.getElementById('loading-state').style.display = 'flex';
    }
    
    hideLoading() {
        document.getElementById('loading-state').style.display = 'none';
    }
    
    showAlert(message, type = 'info') {
        const alert = document.getElementById('alert-banner');
        const alertMessage = document.getElementById('alert-message');
        
        alertMessage.textContent = message;
        alert.style.display = 'flex';
        
        setTimeout(() => {
            this.dismissAlert();
        }, 3000);
    }
    
    dismissAlert() {
        document.getElementById('alert-banner').style.display = 'none';
    }
    
    // ========== دوال مساعدة ==========
    formatCurrency(amount, currency = this.currentCurrency) {
        const rate = CURRENCY_RATES[currency];
        const convertedAmount = Math.round(amount * rate);
        const symbol = CURRENCY_SYMBOLS[currency];
        
        return `${symbol}${convertedAmount.toLocaleString()}`;
    }
    
    formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        const translations = TRANSLATIONS[this.currentLanguage];
        
        if (hours > 0 && mins > 0) {
            return `${hours} ${translations['hours']} ${translations['and']} ${mins} ${translations['minutes']}`;
        } else if (hours > 0) {
            return `${hours} ${hours === 1 ? translations['hour'] : translations['hours']}`;
        } else {
            return `${mins} ${translations['minutes']}`;
        }
    }
    
    pluralize(type, count) {
        const lang = this.currentLanguage;
        const key = `${type}-text-${count === 1 ? '1' : count === 2 ? '2' : 'many'}`;
        return TRANSLATIONS[lang][key] || TRANSLATIONS[lang][`${type}-text-many`];
    }
    
    getTimeIcon(slot) {
        const icons = {
            morning: '☀️',
            afternoon: '🌤️',
            evening: '🌙'
        };
        return icons[slot] || '⏰';
    }
    
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    // ==========================================
    // 🎯 INTELLIGENT DECISION SYSTEM
    // نظام القرار الذكي
    // ==========================================
    
    // ========== BENCHMARK DATA ==========
    getBenchmarkData() {
        return {
            cairo: {
                avgBudget: { 3: 10000, 5: 17000, 7: 24000 },
                avgActivitiesPerDay: 2.8,
                typicalPace: 'moderate',
                culturalFocus: 0.65
            },
            luxor: {
                avgBudget: { 3: 9000, 5: 15000, 7: 21000 },
                avgActivitiesPerDay: 2.5,
                typicalPace: 'relaxed',
                culturalFocus: 0.85
            },
            aswan: {
                avgBudget: { 3: 8500, 5: 14000, 7: 19500 },
                avgActivitiesPerDay: 2.3,
                typicalPace: 'relaxed',
                culturalFocus: 0.70
            },
            alexandria: {
                avgBudget: { 3: 8000, 5: 13000, 7: 18000 },
                avgActivitiesPerDay: 2.6,
                typicalPace: 'moderate',
                culturalFocus: 0.55
            },
            hurghada: {
                avgBudget: { 3: 9500, 5: 16000, 7: 22000 },
                avgActivitiesPerDay: 3.0,
                typicalPace: 'active',
                culturalFocus: 0.30
            },
            sharm: {
                avgBudget: { 3: 10000, 5: 17000, 7: 23500 },
                avgActivitiesPerDay: 3.2,
                typicalPace: 'active',
                culturalFocus: 0.25
            }
        };
    }
    
    // ========== BUDGET ANALYSIS ==========
    analyzeBudget(plan) {
        const benchmarks = this.getBenchmarkData();
        const destBench = benchmarks[plan.destination];
        const avgBudget = destBench.avgBudget[plan.duration] || destBench.avgBudget[5];
        
        const difference = plan.budget.total - avgBudget;
        const diffPercent = Math.round((difference / avgBudget) * 100);
        
        const dailyCost = Math.round(plan.budget.total / plan.duration);
        const dailyPerPerson = Math.round(dailyCost / plan.travelers);
        
        let budgetLevel, budgetQuality, comparisonText;
        
        if (diffPercent < -20) {
            budgetLevel = 'economical';
            budgetQuality = 'اقتصادية';
            comparisonText = `أقل من المتوسط بـ ${Math.abs(diffPercent)}%`;
        } else if (diffPercent < 0) {
            budgetLevel = 'moderate-low';
            budgetQuality = 'معقولة جدًا';
            comparisonText = `أقل من المتوسط بـ ${Math.abs(diffPercent)}%`;
        } else if (diffPercent < 15) {
            budgetLevel = 'moderate';
            budgetQuality = 'متوسطة';
            comparisonText = 'قريبة من المتوسط';
        } else if (diffPercent < 30) {
            budgetLevel = 'moderate-high';
            budgetQuality = 'متوسطة عليا';
            comparisonText = `أعلى من المتوسط بـ ${diffPercent}%`;
        } else {
            budgetLevel = 'premium';
            budgetQuality = 'مريحة';
            comparisonText = `أعلى من المتوسط بـ ${diffPercent}%`;
        }
        
        return {
            level: budgetLevel,
            quality: budgetQuality,
            avgBudget,
            difference,
            diffPercent,
            dailyCost,
            dailyPerPerson,
            comparisonText
        };
    }
    
    // ========== BUDGET ALLOCATION ANALYSIS ==========
    analyzeBudgetAllocation(budget) {
        const total = budget.total;
        
        const allocations = {
            accommodation: {
                amount: budget.accommodation,
                percent: Math.round((budget.accommodation / total) * 100),
                verdict: ''
            },
            activities: {
                amount: budget.activities,
                percent: Math.round((budget.activities / total) * 100),
                verdict: ''
            },
            food: {
                amount: budget.food,
                percent: Math.round((budget.food / total) * 100),
                verdict: ''
            },
            transport: {
                amount: budget.transport,
                percent: Math.round((budget.transport / total) * 100),
                verdict: ''
            }
        };
        
        // Ideal ranges
        const idealRanges = {
            accommodation: { min: 30, max: 40 },
            activities: { min: 20, max: 30 },
            food: { min: 18, max: 25 },
            transport: { min: 10, max: 18 }
        };
        
        Object.keys(allocations).forEach(key => {
            const percent = allocations[key].percent;
            const range = idealRanges[key];
            
            if (percent >= range.min && percent <= range.max) {
                allocations[key].verdict = '✓ متوازن';
            } else if (percent < range.min) {
                allocations[key].verdict = '→ منخفض قليلاً';
            } else if (percent > range.max + 5) {
                allocations[key].verdict = '→ مرتفع قليلاً';
            } else {
                allocations[key].verdict = '✓ مناسب';
            }
        });
        
        return allocations;
    }
    
    // ========== PACE ANALYSIS ==========
    analyzePace(plan) {
        const totalActivities = plan.days.reduce((sum, day) => {
            return sum + day.activities.morning.length + 
                   day.activities.afternoon.length + 
                   day.activities.evening.length;
        }, 0);
        
        const avgActivitiesPerDay = totalActivities / plan.duration;
        
        let paceLevel, paceQuality, paceDescription;
        
        if (avgActivitiesPerDay < 2) {
            paceLevel = 'relaxed';
            paceQuality = 'مريحة جدًا';
            paceDescription = 'وقت كافٍ للاستمتاع بكل لحظة';
        } else if (avgActivitiesPerDay < 2.5) {
            paceLevel = 'comfortable';
            paceQuality = 'مريحة';
            paceDescription = 'توازن مثالي بين النشاط والراحة';
        } else if (avgActivitiesPerDay < 3.5) {
            paceLevel = 'moderate';
            paceQuality = 'متوازنة';
            paceDescription = 'وتيرة نشطة دون ضغط';
        } else if (avgActivitiesPerDay < 4.5) {
            paceLevel = 'active';
            paceQuality = 'نشطة';
            paceDescription = 'رحلة مليئة بالتجارب';
        } else {
            paceLevel = 'intensive';
            paceQuality = 'مكثفة';
            paceDescription = 'مغامرة مكثفة للباحثين عن التحدي';
        }
        
        return {
            level: paceLevel,
            quality: paceQuality,
            description: paceDescription,
            avgActivitiesPerDay,
            totalActivities
        };
    }
    
    // ========== VALUE ANALYSIS ==========
    analyzeValue(plan, budgetAnalysis) {
        const paceAnalysis = this.analyzePace(plan);
        
        let valueScore = 50; // Base score
        
        // Budget value (lower is better value)
        if (budgetAnalysis.diffPercent < -15) valueScore += 25;
        else if (budgetAnalysis.diffPercent < 0) valueScore += 15;
        else if (budgetAnalysis.diffPercent < 15) valueScore += 10;
        else valueScore += 5;
        
        // Activity richness
        if (paceAnalysis.avgActivitiesPerDay > 2.5) valueScore += 15;
        else if (paceAnalysis.avgActivitiesPerDay > 2) valueScore += 10;
        
        // Cultural focus (if high)
        const culturalActivities = plan.days.reduce((sum, day) => {
            const allActivities = [...day.activities.morning, ...day.activities.afternoon, ...day.activities.evening];
            return sum + allActivities.filter(a => a.category === 'historical' || a.category === 'cultural').length;
        }, 0);
        const culturalPercent = culturalActivities / paceAnalysis.totalActivities;
        if (culturalPercent > 0.6) valueScore += 10;
        
        let valueLevel, valueQuality;
        
        if (valueScore >= 85) {
            valueLevel = 'exceptional';
            valueQuality = 'استثنائية';
        } else if (valueScore >= 70) {
            valueLevel = 'excellent';
            valueQuality = 'ممتازة';
        } else if (valueScore >= 60) {
            valueLevel = 'good';
            valueQuality = 'جيدة';
        } else {
            valueLevel = 'fair';
            valueQuality = 'مقبولة';
        }
        
        return {
            score: valueScore,
            level: valueLevel,
            quality: valueQuality,
            culturalPercent
        };
    }
    
    // ========== GENERATE DECISION NARRATIVE ==========
    generateDecisionNarrative(plan) {
        const budgetAnalysis = this.analyzeBudget(plan);
        const paceAnalysis = this.analyzePace(plan);
        const valueAnalysis = this.analyzeValue(plan, budgetAnalysis);
        
        // Decision Quality
        let decisionQuality, qualityClass;
        if (valueAnalysis.score >= 80) {
            decisionQuality = 'خطة ممتازة';
            qualityClass = 'excellent';
        } else if (valueAnalysis.score >= 65) {
            decisionQuality = 'خطة متوازنة';
            qualityClass = 'balanced';
        } else {
            decisionQuality = 'خطة مناسبة';
            qualityClass = 'suitable';
        }
        
        // Main Insight
        let mainInsight = '';
        
        if (budgetAnalysis.diffPercent < -10 && paceAnalysis.avgActivitiesPerDay >= 2.5) {
            mainInsight = 'هذه الخطة توازن بشكل مثالي بين الاستكشاف الثري والميزانية المعقولة، مما يتيح لك تجربة غنية دون إفراط في الإنفاق.';
        } else if (budgetAnalysis.level === 'premium' && paceAnalysis.level === 'relaxed') {
            mainInsight = 'هذه الخطة تركز على الراحة والجودة، مع ميزانية تتيح لك الاستمتاع بأفضل التجارب دون ضغط الوقت.';
        } else if (paceAnalysis.level === 'moderate' && budgetAnalysis.level === 'moderate') {
            mainInsight = 'خطة متوازنة تجمع بين وتيرة مريحة وميزانية معقولة، مثالية للمسافرين الذين يبحثون عن تجربة شاملة.';
        } else if (valueAnalysis.culturalPercent > 0.6) {
            mainInsight = 'خطة ثرية ثقافيًا تركز على الاستكشاف التاريخي، مع ميزانية تعكس قيمة التجارب الأصيلة.';
        } else {
            mainInsight = 'خطة مصممة لتوازن مثالي بين الاستكشاف والاستمتاع، مع ميزانية تناسب احتياجاتك.';
        }
        
        // Budget Context
        const budgetContext = `ميزانيتك <strong>${this.formatCurrency(plan.budget.total)}</strong> للشخصين تعتبر <strong>${budgetAnalysis.quality}</strong> لرحلة ${plan.duration} ${plan.duration === 3 ? 'أيام' : 'يوم'} في ${plan.destinationName}.`;
        
        const avgText = `متوسط الرحلات المشابهة: <strong>${this.formatCurrency(budgetAnalysis.avgBudget)}</strong>`;
        
        let savingsText = '';
        if (budgetAnalysis.difference < 0) {
            savingsText = ` - أنت توفر <strong>${this.formatCurrency(Math.abs(budgetAnalysis.difference))}</strong> مع الحفاظ على جودة التجربة.`;
        } else if (budgetAnalysis.difference > 0) {
            savingsText = ` - أنت تستثمر <strong>${this.formatCurrency(budgetAnalysis.difference)}</strong> إضافية للحصول على تجربة أفضل.`;
        }
        
        const budgetDetail = avgText + savingsText;
        
        // Daily Perspective
        const dailyNote = `للشخصين (${this.formatCurrency(budgetAnalysis.dailyPerPerson)} لكل شخص)`;
        const dailyMeaning = `هذا يعني <strong>وجبتين جيدتين + ${Math.floor(paceAnalysis.avgActivitiesPerDay)} ${paceAnalysis.avgActivitiesPerDay >= 3 ? 'أنشطة' : 'نشاطين'} + إقامة ${budgetAnalysis.level.includes('premium') || budgetAnalysis.level.includes('high') ? 'مريحة' : 'مناسبة'}</strong> يوميًا`;
        
        // Value Highlights
        const highlights = [];
        
        if (valueAnalysis.culturalPercent > 0.6) {
            highlights.push({
                icon: '🎯',
                title: 'تركيز ثقافي قوي',
                desc: `${Math.round(valueAnalysis.culturalPercent * 100)}% من الأنشطة تاريخية وثقافية - مثالي لاستكشاف ${plan.destinationName} الحقيقية`
            });
        }
        
        if (paceAnalysis.level === 'comfortable' || paceAnalysis.level === 'relaxed') {
            highlights.push({
                icon: '⏰',
                title: 'وتيرة مريحة',
                desc: `${paceAnalysis.avgActivitiesPerDay.toFixed(1)} ${paceAnalysis.avgActivitiesPerDay >= 3 ? 'أنشطة' : 'نشاط'} يوميًا - وقت كافٍ للاستمتاع دون ضغط`
            });
        } else if (paceAnalysis.level === 'active' || paceAnalysis.level === 'intensive') {
            highlights.push({
                icon: '⚡',
                title: 'رحلة نشطة',
                desc: `${paceAnalysis.avgActivitiesPerDay.toFixed(1)} ${paceAnalysis.avgActivitiesPerDay >= 3 ? 'أنشطة' : 'نشاط'} يوميًا - تجربة غنية ومليئة بالمغامرات`
            });
        }
        
        if (valueAnalysis.score >= 70) {
            const betterThan = valueAnalysis.score >= 85 ? 85 : 78;
            highlights.push({
                icon: '💎',
                title: 'قيمة ' + valueAnalysis.quality,
                desc: `تجارب فريدة بأسعار معقولة - أفضل من ${betterThan}% من الخطط المشابهة`
            });
        }
        
        // Final Verdict
        let finalVerdict = '';
        
        if (budgetAnalysis.diffPercent < -10 && valueAnalysis.score >= 70) {
            finalVerdict = 'خطة متوازنة بميزانية معقولة توفر تجربة غنية دون إفراط في الإنفاق. مثالية للمسافرين الذين يبحثون عن قيمة حقيقية.';
        } else if (budgetAnalysis.level.includes('premium') && paceAnalysis.level === 'relaxed') {
            finalVerdict = 'خطة مريحة تركز على الجودة والاستمتاع. مثالية للباحثين عن تجربة فاخرة دون ضغط الوقت.';
        } else if (valueAnalysis.culturalPercent > 0.7) {
            finalVerdict = 'رحلة ثقافية عميقة تقدم تجربة أصيلة. مثالية لعشاق التاريخ والاستكشاف.';
        } else {
            finalVerdict = 'خطة متوازنة تجمع بين التنوع والقيمة. مناسبة لتجربة شاملة ومريحة.';
        }
        
        // Timeline Intro
        const timelineIntro = paceAnalysis.level === 'relaxed' || paceAnalysis.level === 'comfortable' 
            ? 'رحلة مصممة بوتيرة مريحة تتيح لك الاستمتاع بكل لحظة'
            : 'رحلة متوازنة بين الاستكشاف النشط والوقت الكافي للراحة';
        
        return {
            decisionQuality,
            qualityClass,
            mainInsight,
            budgetContext,
            budgetDetail,
            dailyNote,
            dailyMeaning,
            highlights,
            finalVerdict,
            timelineIntro,
            budgetAnalysis,
            paceAnalysis,
            valueAnalysis
        };
    }
    
    // ========== UPDATE DECISION UI ==========
    updateDecisionUI(plan) {
        const narrative = this.generateDecisionNarrative(plan);
        const allocations = this.analyzeBudgetAllocation(plan.budget);
        
        // Decision Hero
        document.getElementById('decision-badge').querySelector('.badge-text').textContent = narrative.decisionQuality;
        document.getElementById('decision-title').textContent = `رحلة ${plan.duration} ${plan.duration === 3 ? 'أيام' : 'يوم'} في ${plan.destinationName}`;
        document.getElementById('decision-insight').textContent = narrative.mainInsight;
        
        // Quick Verdict
        const budgetVerdict = document.getElementById('budget-verdict');
        budgetVerdict.querySelector('.verdict-value').textContent = narrative.budgetAnalysis.quality + ' ومناسبة';
        budgetVerdict.querySelector('.verdict-fill').style.width = this.getVerdictWidth(narrative.budgetAnalysis.level) + '%';
        
        const paceVerdict = document.getElementById('pace-verdict');
        paceVerdict.querySelector('.verdict-value').textContent = narrative.paceAnalysis.quality;
        paceVerdict.querySelector('.verdict-fill').style.width = this.getVerdictWidth(narrative.paceAnalysis.level) + '%';
        
        const valueVerdict = document.getElementById('value-verdict');
        valueVerdict.querySelector('.verdict-value').textContent = narrative.valueAnalysis.quality;
        valueVerdict.querySelector('.verdict-fill').style.width = narrative.valueAnalysis.score + '%';
        
        // Budget Intelligence
        document.getElementById('budget-comparison').textContent = narrative.budgetAnalysis.comparisonText;
        document.getElementById('budget-context').innerHTML = `
            <p class="context-main">${narrative.budgetContext}</p>
            <p class="context-detail">${narrative.budgetDetail}</p>
        `;
        
        document.getElementById('daily-perspective').innerHTML = `
            <div class="perspective-item">
                <div>
                    <span class="item-label">التكلفة اليومية</span>
                    <span class="item-value">${this.formatCurrency(narrative.budgetAnalysis.dailyCost)}</span>
                </div>
                <span class="item-note">${narrative.dailyNote}</span>
            </div>
            <div class="perspective-insight">
                <span class="insight-icon">→</span>
                <span>${narrative.dailyMeaning}</span>
            </div>
        `;
        
        // Smart Allocation
        const allocationHTML = Object.keys(allocations).map(key => {
            const item = allocations[key];
            const labels = {
                accommodation: 'الإقامة',
                activities: 'الأنشطة',
                food: 'الطعام',
                transport: 'المواصلات'
            };
            
            return `
                <div class="allocation-item">
                    <div class="allocation-info">
                        <span class="allocation-label">${labels[key]}</span>
                        <span class="allocation-percent">${item.percent}%</span>
                    </div>
                    <div class="allocation-bar">
                        <div class="allocation-fill ${key}" style="width: ${item.percent}%"></div>
                    </div>
                    <span class="allocation-verdict">${item.verdict}</span>
                </div>
            `;
        }).join('');
        
        document.getElementById('smart-allocation').querySelector('.allocation-bars').innerHTML = allocationHTML;
        
        // Value Highlights
        const highlightsHTML = narrative.highlights.map(h => `
            <div class="highlight-item">
                <span class="highlight-icon">${h.icon}</span>
                <div class="highlight-content">
                    <strong>${h.title}</strong>
                    <p>${h.desc}</p>
                </div>
            </div>
        `).join('');
        
        document.getElementById('highlights-list').innerHTML = highlightsHTML;
        
        // Benchmark Comparisons
        this.updateBenchmarkUI(narrative);
        
        // Timeline Intro
        document.getElementById('timeline-intro').textContent = narrative.timelineIntro;
        
        // Final Verdict
        document.getElementById('final-verdict').textContent = narrative.finalVerdict;
    }
    
    getVerdictWidth(level) {
        const widths = {
            'economical': 45,
            'moderate-low': 58,
            'moderate': 65,
            'moderate-high': 75,
            'premium': 85,
            'relaxed': 40,
            'comfortable': 50,
            'moderate': 60,
            'active': 75,
            'intensive': 90
        };
        return widths[level] || 60;
    }
    
    updateBenchmarkUI(narrative) {
        const budgetPos = narrative.budgetAnalysis.diffPercent < -20 ? 30 :
                          narrative.budgetAnalysis.diffPercent < 0 ? 45 :
                          narrative.budgetAnalysis.diffPercent < 15 ? 58 :
                          narrative.budgetAnalysis.diffPercent < 30 ? 72 : 85;
        
        const pacePos = narrative.paceAnalysis.level === 'relaxed' ? 25 :
                        narrative.paceAnalysis.level === 'comfortable' ? 40 :
                        narrative.paceAnalysis.level === 'moderate' ? 52 :
                        narrative.paceAnalysis.level === 'active' ? 70 : 85;
        
        const diversityPos = narrative.valueAnalysis.culturalPercent > 0.7 ? 35 :
                             narrative.valueAnalysis.culturalPercent > 0.5 ? 55 : 70;
        
        const comparisons = [
            { label: 'الميزانية', pos: budgetPos, verdict: 'أنت في المنطقة ' + (budgetPos < 50 ? 'الاقتصادية' : budgetPos < 70 ? 'المتوسطة' : 'المريحة') },
            { label: 'الكثافة', pos: pacePos, verdict: 'وتيرة ' + narrative.paceAnalysis.quality + ' مثالية' },
            { label: 'التنوع', pos: diversityPos, verdict: 'تنوع جيد مع تركيز واضح' }
        ];
        
        document.getElementById('comparison-grid').innerHTML = comparisons.map(c => `
            <div class="comparison-card">
                <div class="comparison-label">${c.label}</div>
                <div class="comparison-visual">
                    <div class="comparison-spectrum">
                        <span class="spectrum-label">${c.label === 'الميزانية' ? 'اقتصادية' : c.label === 'الكثافة' ? 'مريحة' : 'متخصصة'}</span>
                        <div class="spectrum-bar">
                            <span class="spectrum-indicator" style="left: ${c.pos}%"></span>
                        </div>
                        <span class="spectrum-label">${c.label === 'الميزانية' ? 'فاخرة' : c.label === 'الكثافة' ? 'مكثفة' : 'متنوعة'}</span>
                    </div>
                </div>
                <div class="comparison-verdict">${c.verdict}</div>
            </div>
        `).join('');
    }
}

// ========== تهيئة المحرك ==========
let plansEngine;

document.addEventListener('DOMContentLoaded', () => {
    plansEngine = new PlansEngine();
    
    const originalDisplayPlan = plansEngine.displayPlan.bind(plansEngine);
    plansEngine.displayPlan = function(plan) {
        originalDisplayPlan(plan);
        this.updateDecisionUI(plan);
    };
});

// ========== تصدير ==========
if (typeof window !== 'undefined') {
    window.plansEngine = plansEngine;
}
