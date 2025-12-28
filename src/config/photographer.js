// ============================================
// LOYSUNK WEDDING COMPANY CONFIGURATION
// Edit these values to customize your landing page
// ============================================

export const photographerConfig = {
  // Basic Info
  name: 'LOYSUNK',
  tagline: 'Wedding Company',
  logo: '/logo.svg',

  // Contact Information
  phone: '+374 00 123 456',
  whatsapp: '+37400123456',
  email: 'info@photovideographer.am',
  
  // Location
  location: {
    hy: 'Երևան, Հայաստան',
    en: 'Yerevan, Armenia',
    ru: 'Ереван, Армения'
  },
  
  // Availability / Working Hours
  availability: {
    hy: 'Երկ-Կիր: 09:00 - 21:00',
    en: 'Mon-Sun: 09:00 - 21:00',
    ru: 'Пн-Вс: 09:00 - 21:00'
  },
  
  // Social Media Links
  social: {
    instagram: 'https://instagram.com/photovideographer',
    facebook: 'https://facebook.com/photovideographer',
    youtube: 'https://youtube.com/@photovideographer',
    tiktok: 'https://tiktok.com/@photovideographer',
  },
  
  // WhatsApp message template
  whatsappMessage: {
    hy: 'Բարև ձեզ, ցանկանում եմ ամրագրել օր՝ ֆոտո/վիդեո նկարահանման համար։',
    en: 'Hello, I would like to book a date for photo/video filming',
    ru: 'Здравствуйте, я хотел бы забронировать дату для фото/видео съёмки'
  },
  
  // Stats/Badges displayed in hero
  stats: {
    yearsExperience: '10+',
    projects: '500+',
    clients: '300+'
  },
  
  // Services - Wedding focused
  services: [
    {
      id: 'wedding',
      icon: 'Heart',
      title: {
        hy: 'Հարսանեկան ֆոտո և վիդեո',
        en: 'Wedding Photo & Video',
        ru: 'Свадебное фото и видео'
      },
      description: {
        hy: 'Հարսանեկան օրվա ամբողջական նկարահանում՝ կինեմատոգրաֆիկ պատմությամբ, որը ֆիքսում է ամենաթանկ պահերը',
        en: 'Complete wedding day coverage with cinematic storytelling that captures every precious moment',
        ru: 'Полное покрытие свадебного дня с кинематографической историей, запечатлевающей каждый драгоценный момент'
      }
    },
    {
      id: 'lovestory',
      icon: 'Sparkles',
      title: {
        hy: 'Love Story',
        en: 'Love Stories',
        ru: 'Лав стори'
      },
      description: {
        hy: 'Ռոմանտիկ նախահարսանեկան ֆոտո/վիդեո նկարահանումներ՝ ձեր սիրո պատմությունը գեղեցիկ վայրերում ներկայացնելու համար',
        en: 'Romantic pre-wedding sessions that tell your unique love story in beautiful locations',
        ru: 'Романтические предсвадебные съёмки, рассказывающие вашу уникальную историю любви'
      }
    },
    {
      id: 'baptism',
      icon: 'Baby',
      title: {
        hy: 'Մկրտություն',
        en: 'Baptisms',
        ru: 'Крещение'
      },
      description: {
        hy: 'Մկրտության արարողության նվիրական պահերի նկարահանում՝ հարգանքով և արվեստով',
        en: 'Capturing the sacred moments of baptism ceremonies with reverence and artistry',
        ru: 'Запечатление священных моментов крещения с почтением и мастерством'
      }
    },
    {
      id: 'family',
      icon: 'Users',
      title: {
        hy: 'Ընտանեկան ֆոտոշարք',
        en: 'Family Portraits',
        ru: 'Семейные портреты'
      },
      description: {
        hy: 'Ժամանակից դուրս ընտանիքի լուսանկարներ՝ ձեր կապը ընդգծելու և հիշողություններ ստեղծելու համար',
        en: 'Timeless family portraits that celebrate your bonds and create lasting memories',
        ru: 'Вневременные семейные портреты, которые прославляют ваши связи и создают воспоминания'
      }
    },
    {
      id: 'corporate',
      icon: 'Building',
      title: {
        hy: 'Կորպորատիվ միջոցառումներ',
        en: 'Corporate Events',
        ru: 'Корпоративные события'
      },
      description: {
        hy: 'Պրոֆեսիոնալ նկարահանում՝ կորպորատիվ միջոցառումների, կոնֆերանսների և բիզնես տոնակատարությունների համար',
        en: 'Professional coverage of corporate events, conferences, and business celebrations',
        ru: 'Профессиональное покрытие корпоративных событий, конференций и бизнес-мероприятий'
      }
    }
  ],
  
  // Why Choose Us items
  whyChooseUs: [
    {
      id: 'equipment',
      icon: 'Camera',
      title: {
        hy: 'Պրոֆեսիոնալ սարքավորում',
        en: 'Professional Equipment',
        ru: 'Профессиональное оборудование'
      },
      description: {
        hy: 'Բարձրակարգ տեսախցիկներ, օբյեկտիվներ և լուսավորություն՝ բացառիկ (կինեմատոգրաֆիկ) որակի համար',
        en: 'Top-tier cameras, lenses, and lighting for exceptional cinematic quality',
        ru: 'Лучшие камеры, объективы и освещение для исключительного кинематографического качества'
      }
    },
    {
      id: 'cinematic',
      icon: 'Film',
      title: {
        hy: 'Արվեստային ու կինեմատոգրաֆիկ ոճ',
        en: 'Artistic & Cinematic Style',
        ru: 'Художественный и кинематографический стиль'
      },
      description: {
        hy: 'Անհատական մոտեցում՝ զգացմունքային, ֆիլմի նման պատմություն ստեղծելու համար',
        en: 'Unique artistic vision creating emotional, movie-like storytelling',
        ru: 'Уникальное художественное видение, создающее эмоциональную, киношную историю'
      }
    },
    {
      id: 'experience',
      icon: 'Award',
      title: {
        hy: 'Հարսանիքների ու միջոցառումների փորձ',
        en: 'Wedding & Event Experts',
        ru: 'Эксперты свадеб и событий'
      },
      description: {
        hy: '10+ տարվա փորձ՝ հարսանիքների և կյանքի կարևոր միջոցառումների նկարահանման մեջ',
        en: '10+ years of experience capturing weddings and life events',
        ru: '10+ лет опыта в съёмке свадеб и жизненных событий'
      }
    },
    {
      id: 'details',
      icon: 'Eye',
      title: {
        hy: 'Ուշադրություն մանրուքներին',
        en: 'Attention to Details',
        ru: 'Внимание к деталям'
      },
      description: {
        hy: 'Յուրաքանչյուր փոքր պահ կարևոր է․ մենք ֆիքսում ենք այն մանրուքները, որոնք ձեր օրը յուրահատուկ են դարձնում',
        en: 'Every small moment matters - we capture the details that make your day unique',
        ru: 'Каждый маленький момент важен - мы запечатлеваем детали, делающие ваш день уникальным'
      }
    },
    {
      id: 'delivery',
      icon: 'Clock',
      title: {
        hy: 'Ժամանակին հանձնում',
        en: 'On-Time Delivery',
        ru: 'Своевременная доставка'
      },
      description: {
        hy: 'Ձեր հիշողությունները կհանձնենք պայմանավորված ժամկետում՝ առանց որակի վրա զիջումների',
        en: 'Your memories delivered on schedule without compromising quality',
        ru: 'Ваши воспоминания доставлены вовремя без ущерба качеству'
      }
    }
  ],
  
  // Portfolio items - Wedding focused
  portfolio: [
    {
      id: 1,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
      category: 'wedding',
      title: { hy: 'Հարսանեկան արարողություն', en: 'Wedding Ceremony', ru: 'Свадебная церемония' }
    },
    {
      id: 2,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop',
      category: 'wedding',
      title: { hy: 'Առաջին պար', en: 'First Dance', ru: 'Первый танец' }
    },
    {
      id: 3,
      type: 'video',
      image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=400&fit=crop',
      category: 'lovestory',
      title: { hy: 'Love Story ֆիլմ', en: 'Love Story Film', ru: 'Лав стори фильм' }
    },
    {
      id: 4,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=600&h=400&fit=crop',
      category: 'wedding',
      title: { hy: 'Հարսանեկան մանրուքներ', en: 'Wedding Details', ru: 'Свадебные детали' }
    },
    {
      id: 5,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=600&h=400&fit=crop',
      category: 'family',
      title: { hy: 'Ընտանեկան դիմանկար', en: 'Family Portrait', ru: 'Семейный портрет' }
    },
    {
      id: 6,
      type: 'video',
      image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600&h=400&fit=crop',
      category: 'wedding',
      title: { hy: 'Հարսանիքի հոլովակ (Highlights)', en: 'Wedding Highlights', ru: 'Свадебные моменты' }
    },
    {
      id: 7,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=400&fit=crop',
      category: 'baptism',
      title: { hy: 'Մկրտության արարողություն', en: 'Baptism Ceremony', ru: 'Церемония крещения' }
    },
    {
      id: 8,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=600&h=400&fit=crop',
      category: 'lovestory',
      title: { hy: 'Նշանադրության ֆոտոշարք', en: 'Engagement Session', ru: 'Помолвка' }
    }
  ],
  
  // Pricing packages - Wedding focused
  showPricing: true,
  pricing: [
    {
      id: 'basic',
      name: {
        hy: 'Բազային',
        en: 'Basic',
        ru: 'Базовый'
      },
      price: {
        hy: 'Կապ հաստատել գնի համար',
        en: 'Contact for price',
        ru: 'Узнать цену'
      },
      features: {
        hy: ['4 ժամ նկարահանում', '100+ մշակված լուսանկար', 'Օնլայն գալերիա', 'Թվային հանձնում'],
        en: ['4 hours coverage', '100+ edited photos', 'Online gallery', 'Digital delivery'],
        ru: ['4 часа съёмки', '100+ обработанных фото', 'Онлайн галерея', 'Цифровая доставка']
      },
      popular: false
    },
    {
      id: 'standard',
      name: {
        hy: 'Ստանդարտ',
        en: 'Standard',
        ru: 'Стандарт'
      },
      price: {
        hy: 'Կապ հաստատել գնի համար',
        en: 'Contact for price',
        ru: 'Узнать цену'
      },
      features: {
        hy: ['Ամբողջ օր նկարահանում', '300+ մշակված լուսանկար', '3-5 րոպե հոլովակ (Highlights)', 'Երկրորդ օպերատոր/ֆոտոգրաֆ', 'Պրեմիում ալբոմ'],
        en: ['Full day coverage', '300+ edited photos', '3-5 min highlight video', 'Second photographer', 'Premium album'],
        ru: ['Полный день съёмки', '300+ обработанных фото', '3-5 мин ролик', 'Второй фотограф', 'Премиум альбом']
      },
      popular: true
    },
    {
      id: 'premium',
      name: {
        hy: 'Պրեմիում',
        en: 'Premium',
        ru: 'Премиум'
      },
      price: {
        hy: 'Կապ հաստատել գնի համար',
        en: 'Contact for price',
        ru: 'Узнать цену'
      },
      features: {
        hy: ['Բազմօրյա նկարահանում', '500+ մշակված լուսանկար', 'Ամբողջական հարսանեկան ֆիլմ', 'Դրոնով նկարահանում', 'Love Story նկարահանում', 'Առաջնահերթ մոնտաժ'],
        en: ['Multi-day coverage', '500+ edited photos', 'Full wedding film', 'Drone footage', 'Love story session', 'Priority editing'],
        ru: ['Многодневная съёмка', '500+ обработанных фото', 'Полный свадебный фильм', 'Съёмка с дрона', 'Лав стори съёмка', 'Приоритетный монтаж']
      },
      popular: false
    }
  ],
  
  // Testimonials - Wedding focused
  testimonials: [
    {
      id: 1,
      name: {
        hy: 'Աննա և Դավիթ',
        en: 'Anna & David',
        ru: 'Анна и Давид'
      },
      text: {
        hy: 'LOYSUNK-ը մեր հարսանիքի օրը ֆիքսեց իդեալական։ Ամեն հույզ, ամեն մանրուք՝ կարծես նորից ապրում էինք օրը նրանց աշխատանքի միջոցով։ Խիստ խորհուրդ ենք տալիս։',
        en: 'LOYSUNK captured our wedding day perfectly. Every emotion, every detail - it was like reliving the day through their lens. Absolutely recommend!',
        ru: 'LOYSUNK идеально запечатлел наш свадебный день. Каждая эмоция, каждая деталь - это было как пережить день заново. Абсолютно рекомендуем!'
      },
      rating: 5,
      eventType: { hy: 'Հարսանիք', en: 'Wedding', ru: 'Свадьба' }
    },
    {
      id: 2,
      name: {
        hy: 'Մարիամ Կ․',
        en: 'Maria K.',
        ru: 'Мария К.'
      },
      text: {
        hy: 'Մկրտության լուսանկարներն ու վիդեոն գերազանցեցին մեր սպասելիքները։ Այդքան կարևոր օրը ֆիքսված էր մեծ հարգանքով և արվեստով։ Շնորհակալություն։',
        en: 'The baptism photos and video were beyond our expectations. Such a sacred day captured with respect and artistry. Thank you!',
        ru: 'Фото и видео крещения превзошли наши ожидания. Такой священный день запечатлён с уважением и мастерством. Спасибо!'
      },
      rating: 5,
      eventType: { hy: 'Մկրտություն', en: 'Baptism', ru: 'Крещение' }
    },
    {
      id: 3,
      name: {
        hy: 'Արման և Լիլիթ',
        en: 'Arman & Lilit',
        ru: 'Арман и Лилит'
      },
      text: {
        hy: 'Մեր Love Story վիդեոն իրական ֆիլմի նման ստացվեց։ Նկարահանման ընթացքում մեզ շատ հարմարավետ էին զգացնել տալիս, իսկ արդյունքը պարզապես հիանալի է։',
        en: 'Our love story video is like a movie! They made us feel so comfortable during the shoot. The results are stunning.',
        ru: 'Наше лав стори видео - как фильм! Нам было так комфортно во время съёмки. Результаты потрясающие.'
      },
      rating: 5,
      eventType: { hy: 'Love Story', en: 'Love Story', ru: 'Лав стори' }
    },
    {
      id: 4,
      name: {
        hy: 'Սարգսյանների ընտանիք',
        en: 'The Sargsyan Family',
        ru: 'Семья Саргсян'
      },
      text: {
        hy: 'Ընտանեկան ֆոտոշարքը դարձավ մեր տան ամենաթանկ հիշողություններից մեկը։ Պրոֆեսիոնալ, համբերատար և ստեղծագործ թիմ։',
        en: 'We did a family portrait session and the photos are now treasured in our home. Professional, patient, and creative team!',
        ru: 'Мы сделали семейную фотосессию и эти фото теперь украшают наш дом. Профессиональная, терпеливая и креативная команда!'
      },
      rating: 5,
      eventType: { hy: 'Ընտանիք', en: 'Family Portrait', ru: 'Семейный портрет' }
    }
  ]
};

export default photographerConfig;
