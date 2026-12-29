// Судалгааны өгүүллийн монгол тойм. Тоо баримтыг эх өгүүлэл, хураангуйгаас авсан. Эх бичвэрийг хуулбарлахгүй.
export const paperTopics = ["Монголын судалгаа", "Оюутны сэтгэл зүй", "Стресс ба түгшүүр", "Сурах арга", "Нойр ба хөдөлгөөн", "Сошиал медиа ба харилцаа", "Судалгааны чанар"] as const;
export type Paper = {
  title: string; original: string; authors: string; journal: string; year: number; topic: (typeof paperTopics)[number];
  design: string; sample: string; finding: string; meaning: string; caution: string; url: string; open: boolean;
};

export const papers: readonly Paper[] = [
  {
    title: "Монголын хүн амын түгшүүр, гутрал, тархины хэт ачаалал", original: "Anxiety, depression, and brain overwork in the general population of Mongolia",
    authors: "Лхагвасүрэн Б. нар", journal: "Scientific Reports", year: 2024, topic: "Монголын судалгаа", design: "Нэг агшны судалгаа", sample: "613 хүн, 18–65 нас, 2020 он",
    finding: "Түгшүүр 9.9%, гутрал 4.9%, тархины хэт ачаалал 18.3% байв. Хэт ачаалал залуу нас, ажилгүй байдал, бага орлого, архины хэрэглээтэй холбоотой гарсан.",
    meaning: "Монголын хүн амын талаарх цөөн суурь тоо баримтын нэг. Дипломын ажлын оршилд ашиглахад тохиромжтой.",
    caution: "Оролцогчид өөрсдөө асуулга бөглөсөн, нэг удаа хэмжсэн тул шалтгааныг харуулахгүй.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10828419", open: true,
  },
  {
    title: "Монгол оюутны гутралын эрсдэл ба хамгаалах хүчин зүйл", original: "Risk and Resilience Factors for Depression and Suicidal Ideation in Mongolian College Students",
    authors: "Даваасамбуу С. нар", journal: "Mental Health & Prevention", year: 2017, topic: "Монголын судалгаа", design: "Нэг агшны судалгаа", sample: "Улаанбаатарын нэг сургуулийн 117 оюутан",
    finding: "Оюутнуудын 14.5% нь гутралын шинжийн өндөр оноотой байв. Найзуудын дэмжлэг, ирээдүйдээ итгэлтэй байх нь бага эрсдэлтэй холбоотой гарсан.",
    meaning: "Найзын дэмжлэг хамгаалалт болж болохыг Монгол оюутнуудын жишээгээр харуулсан.",
    caution: "Нэг сургууль, урьсан хүмүүсийн 29% нь л хариулсан. Бүх оюутныг төлөөлөхгүй. Онош тавиагүй, зөвхөн асуулга.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5613944", open: true,
  },
  {
    title: "Монгол бага ангийн хүүхдийн сэтгэл зүй, амьдралын хэв маяг", original: "Socioeconomic and lifestyle factors associated with mental health problems among Mongolian elementary school children",
    authors: "Аоки А., Тогообаатар Г. нар", journal: "Social Psychiatry and Psychiatric Epidemiology", year: 2021, topic: "Монголын судалгаа", design: "Нэг агшны судалгаа", sample: "Улаанбаатарын нэг дүүргийн 1,694 дөрөвдүгээр ангийн хүүхэд",
    finding: "Богино нойр, хөдөлгөөний дутагдал, дэлгэцийн урт хугацаа, эхийн боловсрол бага байх нь сэтгэл зүйн бэрхшээлийн өндөр оноотой холбоотой байв.",
    meaning: "Нойр, хөдөлгөөн, дэлгэцийн цаг хүүхдийн сэтгэл зүйтэй хамт авч үзэх сэдэв болохыг харуулна.",
    caution: "Асран хамгаалагчийн хариулт дээр суурилсан. Хөдөөгийн хүүхдийг хамруулаагүй. Шалтгааныг батлахгүй.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8483169", open: true,
  },
  {
    title: "Найман орны нэгдүгээр курсийнхны сэтгэцийн эрүүл мэнд", original: "WHO World Mental Health Surveys International College Student Project: Prevalence and Distribution of Mental Disorders",
    authors: "Ауэрбах Р. нар", journal: "Journal of Abnormal Psychology", year: 2018, topic: "Оюутны сэтгэл зүй", design: "Олон улсын асуулга", sample: "8 орны 19 сургуулийн 13,984 оюутан",
    finding: "Гурван оюутны нэг орчимд (амьдралынхаа туршид 35.3%, сүүлийн 12 сард 31.4%) шалгасан эмгэгүүдийн дор хаяж нэгийн шинж илэрсэн. Гутрал хамгийн түгээмэл байв.",
    meaning: "Хэцүү байгаа оюутан ганцаараа биш. Сургуулийн сэтгэл зүйн үйлчилгээ яагаад хэрэгтэйг тоогоор харуулсан.",
    caution: "Скрининг асуулга, эмчийн онош биш. Хариулалт 45.5%, сургуулиудыг санамсаргүй сонгоогүй.", url: "https://pmc.ncbi.nlm.nih.gov/articles/6193834", open: true,
  },
  {
    title: "Хойшлуулах зуршлыг сэтгэл зүйн аргаар бууруулж болох уу?", original: "Targeting Procrastination Using Psychological Treatments: A Systematic Review and Meta-Analysis",
    authors: "Розентал А. нар", journal: "Frontiers in Psychology", year: 2018, topic: "Оюутны сэтгэл зүй", design: "Мета-шинжилгээ", sample: "12 туршилт, 718 хүн",
    finding: "Нийт нөлөө бага зэрэг эерэг байв (g = 0.34). Танин мэдэхүй, зан үйлийн арга илүү ирээдүйтэй харагдсан (g = 0.55).",
    meaning: "Хойшлуулах нь өөрчлөгдөхгүй зан чанар биш. Арга сурснаар багасгаж болно.",
    caution: "Танин мэдэхүй, зан үйлийн аргын дүн гуравхан судалгаанд суурилсан. Судалгаануудын үр дүн хоорондоо ихээхэн ялгаатай.", url: "https://www.frontiersin.org/articles/10.3389/fpsyg.2018.01588/text", open: true,
  },
  {
    title: "Шалгалтын түгшүүрт ямар тусламж үр дүнтэй вэ?", original: "The efficacy of interventions for test-anxious university students: A meta-analysis of randomized controlled trials",
    authors: "Хантли К. нар", journal: "Journal of Anxiety Disorders", year: 2019, topic: "Стресс ба түгшүүр", design: "Мета-шинжилгээ", sample: "44 санамсаргүй туршилт, 2,209 оюутан",
    finding: "Тусламж авсан оюутнуудын түгшүүр мэдэгдэхүйц буурч (g = −0.76), сурлага нь дээшилсэн (g = 0.37).",
    meaning: "Шалгалтын түгшүүрийг тэвчих биш, сурч зохицуулж болно.",
    caution: "Эерэг дүнтэй судалгаа илүү хэвлэгдсэн шинж илэрсэн тул жинхэнэ нөлөө үүнээс бага байж болно. Урт хугацааны нотолгоо дутмаг.", url: "https://livrepository.liverpool.ac.uk/id/eprint/3032501", open: true,
  },
  {
    title: "Шалгалтын түгшүүр ба сурлагын 30 жилийн судалгаа", original: "Test anxiety effects, predictors, and correlates: A 30-year meta-analytic review",
    authors: "фон дер Эмбсе Н. нар", journal: "Journal of Affective Disorders", year: 2018, topic: "Стресс ба түгшүүр", design: "Мета-шинжилгээ", sample: "238 судалгаа",
    finding: "Түгшүүр өндөр байх нь стандарт шалгалт, элсэлтийн шалгалт, голч дүн доогуур байхтай холбоотой гарсан. Шалгалтыг хэцүү, чухал гэж үзэх тусам түгшүүр их байв.",
    meaning: "Шалгалтын тухай ойлголтоо өөрчлөх нь түгшүүртэй ажиллах нэг зам байж болно.",
    caution: "Холбоог харуулсан, шалтгааныг биш. Муу дүн ч түгшүүрийг нэмж болно.", url: "https://pubmed.ncbi.nlm.nih.gov/29156362/", open: false,
  },
  {
    title: "Анхаарал төвлөрүүлэх бясалгал шалгалтын түгшүүрт", original: "Effects of mindfulness on test anxiety: a meta-analysis",
    authors: "Йылмазер Э., Хамамжы З., Тюрк Ф.", journal: "Frontiers in Psychology", year: 2024, topic: "Стресс ба түгшүүр", design: "Мета-шинжилгээ", sample: "1,275 оролцогч",
    finding: "Анхаарал төвлөрүүлэх дасгал шалгалтын түгшүүрийг бууруулах дундаас их нөлөө үзүүлсэн (−0.716).",
    meaning: "Шалгалтын бэлтгэлд нэмэлт арга болгон туршиж болно.",
    caution: "Итгэх завсар маш өргөн (−1.38-аас −0.05), өөрөөр хэлбэл жинхэнэ нөлөө их ч, бараг байхгүй ч байж болно.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11238660/", open: true,
  },
  {
    title: "Амьсгалын дасгал стрессийг бууруулдаг уу?", original: "Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials",
    authors: "Финчам Г. нар", journal: "Scientific Reports", year: 2023, topic: "Стресс ба түгшүүр", design: "Мета-шинжилгээ", sample: "12 туршилт, 785 хүн (стрессийн дүн)",
    finding: "Амьсгалын дасгал хийсэн хүмүүсийн стресс хяналтын бүлгээс бага байв (g = −0.35). Түгшүүр, гутралын шинжид ч ойролцоо нөлөө гарсан.",
    meaning: "Үнэгүй, хаана ч хийж болох нэмэлт арга.",
    caution: "Нөлөө нь бага-дунд. Ихэнх судалгаа дунд зэргийн алдааны эрсдэлтэй.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/", open: true,
  },
  {
    title: "Стрессийн тухай итгэл биеийн хариуг өөрчилдөг үү?", original: "Rethinking stress: the role of mindsets in determining the stress response",
    authors: "Крам А., Саловей П., Ачор Ш.", journal: "Journal of Personality and Social Psychology", year: 2013, topic: "Стресс ба түгшүүр", design: "Гурван судалгаа", sample: "Хэмжүүр боловсруулах, видео туршилт, биеийн хариу",
    finding: "Стрессийг «хөгжүүлдэг» гэж үзэх итгэлийг богино видеогоор өөрчилж болсон. Ийм итгэл дунд зэргийн кортизолын хариу, эргэх холбоо авах хүсэлтэй холбоотой байв.",
    meaning: "Сандралаа «бие намайг бэлдэж байна» гэж тайлбарлаж үзэх үндэслэл өгнө.",
    caution: "Удаан, хүнд стресс хоргүй гэсэн үг биш.", url: "https://pubmed.ncbi.nlm.nih.gov/23437923/", open: false,
  },
  {
    title: "Аль сурах арга үнэхээр ажилладаг вэ?", original: "Improving Students’ Learning With Effective Learning Techniques",
    authors: "Данлоски Ж. нар", journal: "Psychological Science in the Public Interest", year: 2013, topic: "Сурах арга", design: "Тойм судалгаа", sample: "Сурах 10 аргын нотолгоо",
    finding: "Өөрийгөө шалгах, давтлагаа хугацаанд хуваах хоёр хамгийн өндөр үнэлгээ авсан. Дахин унших, тодруулах, хураангуйлах нь доогуур үнэлэгдсэн.",
    meaning: "Дахин уншихын оронд номоо хаагаад санаснаа бичээрэй.",
    caution: "Доогуур үнэлгээ нь огт хэрэггүй гэсэн үг биш, нотолгоо хангалтгүй эсвэл нөлөө нь тогтворгүй гэсэн үг.", url: "https://scholars.duke.edu/publication/954654", open: false,
  },
  {
    title: "Өсөлтийн сэтгэлгээ хаана үр дүнтэй вэ?", original: "A national experiment reveals where a growth mindset improves achievement",
    authors: "Йегер Д. нар", journal: "Nature", year: 2019, topic: "Сурах арга", design: "Улсын хэмжээний туршилт", sample: "АНУ-ын ахлах ангийн төлөөлөх түүвэр",
    finding: "Нэг цаг хүрэхгүй онлайн сургалт сурлага доогуур сурагчдын дүнг бага зэрэг дээшлүүлсэн. Үе тэнгийн орчин дэмжсэн сургуульд үр дүн тогтвортой байв.",
    meaning: "Сэтгэлгээ чухал ч орчин дэмжихгүй бол хангалтгүй.",
    caution: "Нөлөө бага, гол төлөв сурлага доогуур сурагчдад илэрсэн.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6786290", open: true,
  },
  {
    title: "Нойроо засвал сэтгэл санаа сайжрах уу?", original: "Improving sleep quality leads to better mental health: A meta-analysis of randomised controlled trials",
    authors: "Скотт А. нар", journal: "Sleep Medicine Reviews", year: 2021, topic: "Нойр ба хөдөлгөөн", design: "Мета-шинжилгээ", sample: "65 туршилт, 8,608 хүн",
    finding: "Нойрыг сайжруулахад гутрал (g = −0.63), түгшүүр (g = −0.51), эргэцүүлэн бодох нь буурсан. Нойр илүү сайжрах тусам сэтгэл зүй ч илүү сайжирсан.",
    meaning: "Нойр бол сэтгэл санааны үр дагавар төдий биш, өөрөө нөлөөлдөг. Эхлээд засаж үзэх сайн цэг.",
    caution: "Нойр засах нь сэтгэл зүйн тусламжийг орлохгүй. Удаан үргэлжилсэн нойргүйдэлд эмчид хандаарай.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8651630", open: true,
  },
  {
    title: "Дасгал хөдөлгөөн гутралд хэр тустай вэ?", original: "Effect of exercise for depression: systematic review and network meta-analysis of randomised controlled trials",
    authors: "Ноэтел М. нар", journal: "BMJ", year: 2024, topic: "Нойр ба хөдөлгөөн", design: "Сүлжээ мета-шинжилгээ", sample: "218 судалгаа, 14,170 хүн",
    finding: "Алхах, гүйх (g = −0.62), йог (−0.55), хүчний дасгал (−0.49) гутралын шинжийг дунд зэрэг бууруулсан.",
    meaning: "Алхах зэрэг энгийн хөдөлгөөн эмчилгээтэй хамт хэрэглэх боломжтой арга.",
    caution: "Нотолгооны итгэл бага, судалгаануудын ихэнх нь алдааны өндөр эрсдэлтэй. Эм, эмчилгээгээ дур мэдэн бүү зогсоо.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/", open: true,
  },
  {
    title: "Сошиал медиагаа хязгаарлавал сайхан болох уу?", original: "The effects of social media restriction: Meta-analytic evidence from randomized controlled trials",
    authors: "Бернелл К. нар", journal: "SSM – Mental Health", year: 2025, topic: "Сошиал медиа ба харилцаа", design: "Мета-шинжилгээ", sample: "32 санамсаргүй туршилт",
    finding: "Хязгаарласан хүмүүсийн сайн сайхан байдал ач холбогдолтой боловч бага хэмжээгээр сайжирсан (g = 0.17).",
    meaning: "Сошиал медиагаа багасгах нь зарим хүнд бага зэрэг тусална. Гайхамшиг бүү хүлээ.",
    caution: "Хүн бүрд ижил нөлөөлөхгүй. Оролцогчид хязгаарлаж байгаагаа мэддэг тул хүлээлт нөлөөлж болно.", url: "https://www.rti.org/publication/the-effects-of-social-media-restriction-meta-analytic-evidence-fr", open: false,
  },
  {
    title: "Сошиал медиа багасгах ба гутралын шинж", original: "Reducing Social Media Use Decreases Depression Symptoms: A Meta-Analysis of Randomised Controlled Trials",
    authors: "Мэй У., Малоуфф Ж., Мейнадье Ж.", journal: "European Journal of Investigation in Health, Psychology and Education", year: 2025, topic: "Сошиал медиа ба харилцаа", design: "Мета-шинжилгээ", sample: "10 туршилт, 1,491 хүн",
    finding: "Сошиал медиагаа багасгах эсвэл түр зогсоох нь гутралын шинжийг бууруулахад тустай гэж дүгнэсэн.",
    meaning: "Дээрх судалгаатай харьцуулж уншвал үр дүн, хэмжээг хэрхэн өөрөөр тайлбарладгийг харна.",
    caution: "Цөөн судалгаа. Зохиогчид илүү чанартай судалгаа хэрэгтэй гэж бичсэн.", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12651081/", open: true,
  },
  {
    title: "Залуусын ганцаардлыг бууруулж болох уу?", original: "Alleviating loneliness in young people – a meta-analysis of interventions",
    authors: "Экклс А., Куолтер П.", journal: "Child and Adolescent Mental Health", year: 2021, topic: "Сошиал медиа ба харилцаа", design: "Мета-шинжилгээ", sample: "25 хүртэлх насны залуус, 1980–2019 оны судалгаа",
    finding: "Нийгмийн ур чадвар, харилцаа, сэтгэл хөдлөлийн чиглэлийн хөтөлбөрүүд залуусын ганцаардлыг бууруулсан.",
    meaning: "Ганцаардал өөрчлөгдөж болно. Бүлэг, хамтын үйл ажиллагаанд оролцох нь нэг эхлэл.",
    caution: "Хөтөлбөрүүдийн ихэнх нь эрсдэлтэй бүлэгт зориулагдсан, ганцаардлыг тусгайлан зорьсон нь цөөн.", url: "https://knowledge.lancashire.ac.uk/id/eprint/32607/", open: true,
  },
  {
    title: "Сэтгэл судлалын судалгаанууд давтагддаг уу?", original: "Estimating the reproducibility of psychological science",
    authors: "Open Science Collaboration", journal: "Science", year: 2015, topic: "Судалгааны чанар", design: "Давтан судалгаа", sample: "Гурван сэтгүүлийн 100 судалгаа",
    finding: "Анхны судалгааны 97% нь ач холбогдолтой байсан бол давтахад 36% нь л ач холбогдолтой гарсан. Нөлөөний хэмжээ дунджаар хоёр дахин бага байв.",
    meaning: "Нэг судалгаагаар дүгнэлт бүү хий. Давтагдсан, нэгтгэсэн нотолгоог хай.",
    caution: "Давтагдаагүй нь анхны судалгаа заавал буруу гэсэн үг биш. Нөхцөл, түүвэр ялгаатай байж болно.", url: "https://pubmed.ncbi.nlm.nih.gov/26315443/", open: false,
  },
];
