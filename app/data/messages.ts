import { homeLine } from './home-line'
import type { Locale } from './locale'

const fa = {
  brand: {
    nameFa: 'نت وان',
    nameEn: 'Net One',
    homeLink: 'نت وان، رفتن به صفحه خانه',
    sample: 'نسخه نمونه',
  },
  nav: {
    primary: 'اصلی',
    footer: 'پاورقی',
    home: 'خانه',
    services: 'خدمات',
    portfolio: 'نمونه‌کار',
    pricing: 'قیمت‌ها',
    contact: 'تماس',
    open: 'باز کردن منو',
    close: 'بستن منو',
  },
  language: {
    label: 'زبان',
    fa: 'فارسی',
    en: 'English',
  },
  skip: 'پرش به محتوا',
  footer: {
    note: 'این نسخه نمونه وب‌سایت نت وان است. قیمت‌ها نمونه هستند و کارت‌های نمونه‌کار مشتری واقعی نیستند. فرم تماس پیامی ارسال نمی‌کند.',
  },
  home: {
    line: homeLine.fa,
    intro: 'خدمات، نمونه‌کار و قیمت را این‌جا کنار هم ببینید. نمونه‌کارها ساختگی‌اند و قیمت‌ها نمونه هستند تا در جلسه، قبل از تصمیم، تصویر روشنی داشته باشید.',
    seePrices: 'دیدن قیمت‌های نمونه',
    seeSamples: 'دیدن نمونه‌کارها',
    stepsTitle: 'در این نمونه چه چیزی مشخص است',
    stepsLede: 'طرح کار، عدد قیمت و یک نمونه را روی همین سایت ببینید.',
    steps: [
      {
        title: 'طرح',
        text: 'خدمات روی صفحه خودش توضیح داده شده تا محدوده کار روشن باشد.',
      },
      {
        title: 'قیمت',
        text: 'عددها به تومان نوشته شده‌اند و بالای جدول قید شده که قیمت نهایی نیستند.',
      },
      {
        title: 'نمونه',
        text: 'سه کسب‌وکار ساختگی در نمونه‌کار هست تا جنس صفحه را ببینید.',
      },
    ],
    servicesTitle: 'خدمات',
    servicesLede: 'سایت، اپ، راه‌اندازی وب، و کارهای آنلاین روزمره یک کسب‌وکار.',
    servicesLink: 'شرح خدمات',
    portfolioTitle: 'نمونه‌کار',
    portfolioLede: 'این کارت‌ها برای نمایش جنس کارند، نه فهرست مشتری.',
    portfolioLink: 'همه نمونه‌ها',
    pricingTitle: 'قیمت‌های نمونه',
    pricingLede: 'برای مقایسه سریع در جلسه. این عددها قیمت نهایی نیستند.',
    pricingLink: 'جدول قیمت',
    contactTitle: 'اگر خواستید ادامه بدهید',
    contactLede: 'نام و تلفن را در فرم بنویسید. در این نسخه هیچ پیامی فرستاده نمی‌شود.',
    contactLink: 'رفتن به فرم تماس',
  },
  services: {
    title: 'خدمات',
    lede: 'نت وان برای کسب‌وکارها سایت، اپ و کارهای آنلاین می‌سازد. جزئیات هر کار در جلسه با همان کسب‌وکار تنظیم می‌شود.',
    more: 'ادامه در صفحه خدمات',
    items: {
      website: {
        title: 'وب‌سایت',
        summary: 'یک سایت روشن برای معرفی کسب‌وکار، خدمات و راه‌های تماس که روی گوشی هم خوانا باشد.',
        points: [
          'صفحه معرفی و فهرست خدمات',
          'چیدمان مناسب موبایل',
          'راه‌های تماس و فرم',
          'متن قابل عوض کردن در جلسه',
        ],
      },
      app: {
        title: 'اپ موبایل',
        summary: 'یک اپ ساده برای معرفی، نوبت یا سفارش، هم‌نام با سایت.',
        points: [
          'مسیر کوتاه برای مشتری',
          'نمایش خدمات اصلی',
          'هماهنگ با نام کسب‌وکار',
          'نمونه قابل دیدن قبل از ساخت نهایی',
        ],
      },
      setup: {
        title: 'نصب و راه‌اندازی وب',
        summary: 'بردن سایت از طرح به اینترنت: دامنه، میزبانی و تحویل.',
        points: [
          'اتصال دامنه',
          'میزبانی و قفل امنیتی',
          'بالا آوردن نسخه قابل بازدید',
          'توضیح کوتاه برای کار روزمره',
        ],
      },
      online: {
        title: 'خدمات آنلاین',
        summary: 'هر بخش آنلاینی که کسب‌وکار لازم دارد، از منو و کاتالوگ تا هماهنگی با مشتری.',
        points: [
          'منو یا کاتالوگ ساده',
          'فرم درخواست',
          'پیوند به شبکه‌های اجتماعی',
          'تنظیم با نیاز همان کسب‌وکار',
        ],
      },
    },
  },
  portfolio: {
    title: 'نمونه‌کار',
    lede: 'سه نمونه ساختگی تا شکل سایت یک رستوران، یک پیرایشگاه و یک تعمیرگاه دیده شود. هیچ‌کدام مشتری واقعی نیستند.',
    fictionalPrices: 'قیمت‌های داخل قاب ساختگی است و به نت وان مربوط نیست.',
    openPage: 'دیدن این نمونه',
    items: {
      restaurant: {
        title: 'نمونه رستوران',
        summary: 'صفحه معرفی، چند غذا و راه‌های تماس، مناسب دیدن روی میز جلسه.',
        disclaimer: 'نمونه ساختگی، مشتری واقعی نیست',
        shopName: 'سفره نمونه',
        shopLine: 'غذای روز و سالاد، فقط برای نمایش چیدمان.',
        rows: [
          { name: 'چلوکباب', detail: 'با برنج' },
          { name: 'آش', detail: 'کاسه' },
          { name: 'دوغ', detail: 'بطری' },
        ],
      },
      barbershop: {
        title: 'نمونه پیرایشگاه',
        summary: 'فهرست خدمات اصلاح، مناسب یک پیرایشگاه محلی.',
        disclaimer: 'نمونه ساختگی، مشتری واقعی نیست',
        shopName: 'پیرایش نمونه',
        shopLine: 'اصلاح سر و صورت، فقط برای نمایش چیدمان.',
        rows: [
          { name: 'اصلاح سر', detail: 'کوتاهی ساده' },
          { name: 'اصلاح ریش', detail: 'کوتاه' },
          { name: 'کوتاهی کودک', detail: 'زیر ده سال' },
        ],
      },
      repair: {
        title: 'نمونه تعمیرگاه',
        summary: 'فهرست بررسی دستگاه، برای یک تعمیرگاه محلی.',
        disclaimer: 'نمونه ساختگی، مشتری واقعی نیست',
        shopName: 'تعمیرگاه نمونه',
        shopLine: 'بررسی گوشی و لپ‌تاپ، فقط برای نمایش چیدمان.',
        rows: [
          { name: 'بررسی گوشی', detail: 'عیب‌یابی اولیه' },
          { name: 'بررسی لپ‌تاپ', detail: 'روشن نشدن' },
          { name: 'لوازم کوچک', detail: 'پذیرش نمونه' },
        ],
      },
    },
  },
  pricing: {
    title: 'قیمت‌ها',
    lede: 'این عددها برای حرف زدن در جلسه است و قیمت نهایی نیستند.',
    note: 'این عددها جای‌نگهدار و فقط برای نمونه‌اند، نه قیمت نهایی. در جلسه می‌توانند با کار واقعی عوض شوند.',
    caption: 'جدول قیمت‌های نمونه نت وان، به تومان',
    columns: {
      plan: 'طرح',
      price: 'قیمت نمونه',
      includes: 'چه چیزی در این طرح نمونه است',
    },
    plans: {
      website: {
        name: 'وب‌سایت',
        items: ['صفحه معرفی', 'نسخه موبایل', 'فرم تماس'],
      },
      app: {
        name: 'اپ موبایل',
        items: ['اپ معرفی', 'فهرست خدمات', 'نمونه قابل نمایش'],
      },
      setup: {
        name: 'نصب و راه‌اندازی',
        items: ['دامنه', 'میزبانی', 'تحویل روی اینترنت'],
      },
      online: {
        name: 'بسته آنلاین',
        items: ['کاتالوگ یا منو', 'فرم درخواست', 'پیوند شبکه‌های اجتماعی'],
      },
    },
  },
  contact: {
    title: 'تماس',
    lede: 'اگر بعد از دیدن طرح و قیمت خواستید حرف بزنیم، این فرم را پر کنید.',
    area: 'نمایش حضوری برای کسب‌وکارهای کوچک در صادقیه و مرزداران تهران است.',
    localOnly: 'این فرم فقط روی همین صفحه بررسی می‌شود و به جایی فرستاده نمی‌شود.',
    fix: 'این موردها را اصلاح کنید.',
    fields: {
      name: 'نام',
      phone: 'تلفن همراه',
      business: 'نام کسب‌وکار',
      topic: 'موضوع',
      message: 'پیام',
    },
    required: 'الزامی',
    placeholders: {
      name: 'نام شما',
      phone: '۰۹۱۲۳۴۵۶۷۸۹',
      business: 'نام مغازه یا کسب‌وکار',
      message: 'کوتاه بنویسید چه کاری لازم است',
    },
    topicEmpty: 'انتخاب کنید',
    topics: {
      website: 'وب‌سایت',
      app: 'اپ موبایل',
      setup: 'نصب و راه‌اندازی وب',
      online: 'خدمات آنلاین',
    },
    submit: 'بررسی فرم',
    success: 'بررسی شد. این فرم فقط روی همین صفحه است و هیچ پیامی فرستاده نشد.',
    errors: {
      required: 'این مورد را پر کنید.',
      nameShort: 'نام را کامل‌تر بنویسید.',
      nameLong: 'نام خیلی بلند است.',
      phoneInvalid: 'شماره همراه را مثل ۰۹۱۲۳۴۵۶۷۸۹ بنویسید.',
      businessShort: 'نام کسب‌وکار را کامل‌تر بنویسید.',
      businessLong: 'نام کسب‌وکار خیلی بلند است.',
      topicInvalid: 'یکی از موضوع‌ها را انتخاب کنید.',
      messageShort: 'پیام را کمی بلندتر بنویسید، دست‌کم ده نویسه.',
      messageLong: 'پیام را کوتاه‌تر کنید.',
    },
  },
  meta: {
    homeTitle: 'نت وان',
    homeDescription: homeLine.fa,
    servicesTitle: 'خدمات | نت وان',
    servicesDescription: 'خدمات نت وان: وب‌سایت، اپ موبایل، نصب و راه‌اندازی وب، و خدمات آنلاین.',
    portfolioTitle: 'نمونه‌کار | نت وان',
    portfolioDescription: 'نمونه‌های ساختگی رستوران، پیرایشگاه و تعمیرگاه. مشتری واقعی نیستند.',
    pricingTitle: 'قیمت‌ها | نت وان',
    pricingDescription: 'قیمت‌های نمونه نت وان به تومان. عددها قیمت نهایی نیستند.',
    contactTitle: 'تماس | نت وان',
    contactDescription: 'فرم تماس نمونه نت وان. پیامی ارسال نمی‌شود.',
    errorTitle: 'صفحه پیدا نشد | نت وان',
  },
  error: {
    title: 'این صفحه پیدا نشد',
    lede: 'نشانی را بررسی کنید یا به صفحه خانه برگردید.',
    home: 'بازگشت به خانه',
  },
}

type Mirror<T> =
  T extends string ? string
    : T extends number ? number
      : T extends readonly (infer U)[] ? Mirror<U>[]
        : { [K in keyof T]: Mirror<T[K]> }

const en: Mirror<typeof fa> = {
  brand: {
    nameFa: 'نت وان',
    nameEn: 'Net One',
    homeLink: 'Net One, go to the home page',
    sample: 'Sample version',
  },
  nav: {
    primary: 'Primary',
    footer: 'Footer',
    home: 'Home',
    services: 'Services',
    portfolio: 'Portfolio',
    pricing: 'Pricing',
    contact: 'Contact',
    open: 'Open menu',
    close: 'Close menu',
  },
  language: {
    label: 'Language',
    fa: 'فارسی',
    en: 'English',
  },
  skip: 'Skip to content',
  footer: {
    note: 'This is a sample version of the Net One website. Prices are samples, and the portfolio cards are not real clients. The contact form does not send a message.',
  },
  home: {
    line: homeLine.en,
    intro: 'Look at services, sample work, and prices together here. The samples are fictional, and the prices are samples, so the picture is clear in a meeting before you decide.',
    seePrices: 'See sample prices',
    seeSamples: 'See sample work',
    stepsTitle: 'What is clear in this sample',
    stepsLede: 'See the plan, the price, and a demo on this site.',
    steps: [
      {
        title: 'The plan',
        text: 'Services are explained on their own page so the scope is clear.',
      },
      {
        title: 'The price',
        text: 'Amounts are in toman, and the table states that they are not a final price.',
      },
      {
        title: 'A demo',
        text: 'Three fictional businesses are in the portfolio so you can see the kind of page.',
      },
    ],
    servicesTitle: 'Services',
    servicesLede: 'Websites, apps, web setup, and the everyday online work a business needs.',
    servicesLink: 'Service details',
    portfolioTitle: 'Portfolio',
    portfolioLede: 'These cards show the kind of work, not a client list.',
    portfolioLink: 'All samples',
    pricingTitle: 'Sample prices',
    pricingLede: 'For a quick comparison in the meeting. These numbers are not a final price.',
    pricingLink: 'Price table',
    contactTitle: 'If you want to continue',
    contactLede: 'Write a name and phone number in the form. This version does not send a message.',
    contactLink: 'Go to the contact form',
  },
  services: {
    title: 'Services',
    lede: 'Net One builds websites, apps, and online work for businesses. The detail of each job is set in the meeting with that business.',
    more: 'Continue on the services page',
    items: {
      website: {
        title: 'Websites',
        summary: 'A clear site for the business, its services, and how to get in touch, readable on a phone.',
        points: [
          'An introduction page and a service list',
          'A layout that works on a phone',
          'Contact details and a form',
          'Text that can be changed in the meeting',
        ],
      },
      app: {
        title: 'Mobile apps',
        summary: 'A simple app for an introduction, a booking, or an order, under the same name as the site.',
        points: [
          'A short path for the customer',
          'The main services on screen',
          'Matched to the business name',
          'A sample you can look at before the final build',
        ],
      },
      setup: {
        title: 'Web installation',
        summary: 'Taking the site from a design onto the internet: domain, hosting, and handover.',
        points: [
          'Connecting a domain',
          'Hosting and a security lock',
          'Putting up a version people can visit',
          'A short explanation for day-to-day use',
        ],
      },
      online: {
        title: 'Online services',
        summary: 'The online pieces a business needs, from a menu or catalog to staying in touch with customers.',
        points: [
          'A simple menu or catalog',
          'A request form',
          'Links to social networks',
          'Fitted to that business',
        ],
      },
    },
  },
  portfolio: {
    title: 'Portfolio',
    lede: 'Three fictional samples so you can see a restaurant site, a barbershop site, and a repair shop site. None of them is a real client.',
    fictionalPrices: 'Prices inside the frame are fictional and are not Net One prices.',
    openPage: 'See this sample',
    items: {
      restaurant: {
        title: 'Restaurant sample',
        summary: 'An introduction, a few dishes, and contact details, meant to be looked at across a meeting table.',
        disclaimer: 'Fictional sample, not a real client',
        shopName: 'Sample Table',
        shopLine: 'Daily food and salad, only to show the layout.',
        rows: [
          { name: 'Rice and kebab', detail: 'With rice' },
          { name: 'Soup', detail: 'Bowl' },
          { name: 'Doogh', detail: 'Bottle' },
        ],
      },
      barbershop: {
        title: 'Barbershop sample',
        summary: 'A list of haircut services, for a neighborhood barbershop.',
        disclaimer: 'Fictional sample, not a real client',
        shopName: 'Sample Barber',
        shopLine: 'Hair and beard, only to show the layout.',
        rows: [
          { name: 'Haircut', detail: 'Simple cut' },
          { name: 'Beard trim', detail: 'Short' },
          { name: 'Child haircut', detail: 'Under ten' },
        ],
      },
      repair: {
        title: 'Repair shop sample',
        summary: 'A list of device checks, for a neighborhood repair shop.',
        disclaimer: 'Fictional sample, not a real client',
        shopName: 'Sample Repair',
        shopLine: 'Phone and laptop checks, only to show the layout.',
        rows: [
          { name: 'Phone check', detail: 'First look' },
          { name: 'Laptop check', detail: 'Will not turn on' },
          { name: 'Small appliance', detail: 'Sample intake' },
        ],
      },
    },
  },
  pricing: {
    title: 'Pricing',
    lede: 'These numbers are for talking in the meeting. They are not a final price.',
    note: 'These numbers are placeholders for the sample, not a final price. They can change in the meeting to match the real work.',
    caption: 'Sample Net One prices, in toman',
    columns: {
      plan: 'Plan',
      price: 'Sample price',
      includes: 'What this sample plan includes',
    },
    plans: {
      website: {
        name: 'Website',
        items: ['Introduction page', 'Phone layout', 'Contact form'],
      },
      app: {
        name: 'Mobile app',
        items: ['Introduction app', 'Service list', 'A sample you can show'],
      },
      setup: {
        name: 'Web installation',
        items: ['Domain', 'Hosting', 'Handover on the internet'],
      },
      online: {
        name: 'Online package',
        items: ['Catalog or menu', 'Request form', 'Social links'],
      },
    },
  },
  contact: {
    title: 'Contact',
    lede: 'If you want to talk after seeing the plan and the price, fill in this form.',
    area: 'The in-person visit is for small businesses in Sadeghiyeh and Marzdaran, Tehran.',
    localOnly: 'This form is checked only on this page. Nothing is sent anywhere.',
    fix: 'Correct these fields.',
    fields: {
      name: 'Name',
      phone: 'Mobile phone',
      business: 'Business name',
      topic: 'Topic',
      message: 'Message',
    },
    required: 'Required',
    placeholders: {
      name: 'Your name',
      phone: '09123456789',
      business: 'Shop or business name',
      message: 'Write briefly what you need',
    },
    topicEmpty: 'Choose one',
    topics: {
      website: 'Website',
      app: 'Mobile app',
      setup: 'Web installation',
      online: 'Online services',
    },
    submit: 'Check the form',
    success: 'Checked. This form stays on this page, and no message was sent.',
    errors: {
      required: 'Fill in this field.',
      nameShort: 'Write the name a little more fully.',
      nameLong: 'The name is too long.',
      phoneInvalid: 'Enter a mobile number like 09123456789.',
      businessShort: 'Write the business name a little more fully.',
      businessLong: 'The business name is too long.',
      topicInvalid: 'Choose one of the topics.',
      messageShort: 'Write a slightly longer message, at least ten characters.',
      messageLong: 'Make the message shorter.',
    },
  },
  meta: {
    homeTitle: 'Net One',
    homeDescription: homeLine.en,
    servicesTitle: 'Services | Net One',
    servicesDescription: 'Net One services: websites, mobile apps, web installation, and online services.',
    portfolioTitle: 'Portfolio | Net One',
    portfolioDescription: 'Fictional restaurant, barbershop, and repair shop samples. Not real clients.',
    pricingTitle: 'Pricing | Net One',
    pricingDescription: 'Sample Net One prices in toman. The numbers are not a final price.',
    contactTitle: 'Contact | Net One',
    contactDescription: 'Sample Net One contact form. No message is sent.',
    errorTitle: 'Page not found | Net One',
  },
  error: {
    title: 'This page was not found',
    lede: 'Check the address, or go back to the home page.',
    home: 'Back to home',
  },
}

export const messages: Record<Locale, Mirror<typeof fa>> = { fa, en }

export type Messages = Mirror<typeof fa>
