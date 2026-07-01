export type ArticleCategory =
  | "all"
  | "articles"
  | "oxford"
  | "tips"
  | "culture";

export type CatalogArticle = {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<ArticleCategory, "all">;
  categoryLabel: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  oxford?: boolean;
  tag?: string;
  color: string;
};

export const catalogCategories: { key: ArticleCategory; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "articles", label: "مقالات" },
  { key: "oxford", label: "اخبار Oxford" },
  { key: "tips", label: "نکات آموزشی" },
  { key: "culture", label: "فرهنگ و لغت" },
];

export const featuredArticle: CatalogArticle = {
  id: "feat-1",
  title: "چطور با خواندن اخبار انگلیسی، همزمان IELTS هم بالا ببریم؟",
  excerpt:
    "روزنامه‌خوانی روزانه یکی از سریع‌ترین راه‌ها برای تقویت واژگان آکادمیک و درک مطلب است. در این راهنما ۵ منبع خبری مناسب سطح B1 تا B2 معرفی می‌کنیم.",
  category: "articles",
  categoryLabel: "مقاله ویژه",
  author: "تیم Se On",
  date: "۱۲ خرداد ۱۴۰۵",
  readTime: "۶ دقیقه",
  featured: true,
  tag: "IELTS",
  color: "#1a3a6e",
};

export const oxfordNews: CatalogArticle[] = [
  {
    id: "ox-1",
    title: "واژه سال ۲۰۲۵ Oxford: «Brain rot»",
    excerpt:
      "دانشگاه آکسفورد «brain rot» را به‌عنوان واژه سال انتخاب کرد — اصطلاحی برای زوال ذهنی ناشی از محتوای بی‌کیفیت آنلاین.",
    category: "oxford",
    categoryLabel: "Oxford",
    author: "Oxford University Press",
    date: "۳ روز پیش",
    readTime: "۳ دقیقه",
    oxford: true,
    tag: "Word of the Year",
    color: "#002147",
  },
  {
    id: "ox-2",
    title: "به‌روزرسانی OED: ۵۰۰ واژه جدید مرتبط با AI",
    excerpt:
      "فرهنگ لغت انگلیسی آکسفورد واژگان جدیدی مثل prompt engineering و hallucination را به نسخه آنلاین اضافه کرد.",
    category: "oxford",
    categoryLabel: "Oxford",
    author: "OED Online",
    date: "۱ هفته پیش",
    readTime: "۴ دقیقه",
    oxford: true,
    tag: "OED Update",
    color: "#002147",
  },
  {
    id: "ox-3",
    title: "راهنمای تلفظ جدید Oxford برای زبان‌آموزان",
    excerpt:
      "نسخه جدید اپ Oxford Learner's Dictionary با تمرین تلفظ تعاملی و مقایسه لهجه بریتانیایی و آمریکایی منتشر شد.",
    category: "oxford",
    categoryLabel: "Oxford",
    author: "Oxford Learners",
    date: "۲ هفته پیش",
    readTime: "۵ دقیقه",
    oxford: true,
    tag: "Pronunciation",
    color: "#002147",
  },
];

export const catalogArticles: CatalogArticle[] = [
  {
    id: "a-1",
    title: "۱۰ اشتباه رایج فارسی‌زبان‌ها در Speaking",
    excerpt:
      "از overuse کردن «very» تا ترجمه تحت‌اللفظی — این اشتباهات را بشناسید و جایگزین‌های طبیعی‌تری یاد بگیرید.",
    category: "tips",
    categoryLabel: "نکته آموزشی",
    author: "Ms. Sarah Johnson",
    date: "۸ خرداد",
    readTime: "۵ دقیقه",
    tag: "Speaking",
    color: "#006d5b",
  },
  {
    id: "a-2",
    title: "تفاوت British vs American English در مکالمه روزمره",
    excerpt:
      "lift یا elevator؟ biscuit یا cookie؟ راهنمای سریع تفاوت‌های کاربردی که در کلاس و سفر به دردتان می‌خورد.",
    category: "culture",
    categoryLabel: "فرهنگ زبانی",
    author: "Mr. James Wilson",
    date: "۵ خرداد",
    readTime: "۷ دقیقه",
    tag: "Culture",
    color: "#769382",
  },
  {
    id: "a-3",
    title: "چطور یک Paragraph آکادمیک بنویسیم؟",
    excerpt:
      "ساختار PEEL، استفاده از linking words و نمونه پاراگراف نمره ۷+ برای Writing Task 2.",
    category: "articles",
    categoryLabel: "مقاله",
    author: "Mr. David Chen",
    date: "۱ خرداد",
    readTime: "۸ دقیقه",
    tag: "Writing",
    color: "#1a3a6e",
  },
  {
    id: "a-4",
    title: "۵ پادکست انگلیسی برای سطح B1",
    excerpt:
      "از BBC Learning English تا All Ears English — منابع رایgan برای تقویت Listening در مسیر رفت‌وآمد.",
    category: "tips",
    categoryLabel: "نکته آموزشی",
    author: "تیم Se On",
    date: "۲۸ اردیبهشت",
    readTime: "۴ دقیقه",
    tag: "Listening",
    color: "#e9c46a",
  },
  {
    id: "a-5",
    title: "واژگان ضروری برای مصاحبه شغلی به انگلیسی",
    excerpt:
      "از stakeholder و deliverable تا proactive — ۳۰ عبارت کلیدی Business English که باید بلد باشید.",
    category: "culture",
    categoryLabel: "فرهنگ زبانی",
    author: "Mr. James Wilson",
    date: "۲۵ اردیبهشت",
    readTime: "۶ دقیقه",
    tag: "Business",
    color: "#3B82F6",
  },
];

export const wordOfTheDay = {
  word: "resilient",
  phonetic: "/rɪˈzɪliənt/",
  meaning: "تاب‌آور",
  example: "She is resilient in the face of challenges.",
};
