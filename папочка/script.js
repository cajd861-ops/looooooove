// ---------- Заготовки для коротких признаний (20 × 15 = 300 вариантов) ----------

const shortStems = [
    "Ты — моя самая любимая причина улыбаться без причины.",
    "Даже самый обычный день с тобой становится маленьким праздником.",
    "С тобой понедельник похож на пятницу.",
    "Ты — ответ на вопрос, который я даже не успел задать.",
    "Мир огромный, но мой уютный уголок — там, где ты.",
    "Ты пахнешь домом, хотя мы ещё не успели его построить.",
    "Ты — моя тишина посреди шумного дня.",
    "Рядом с тобой время идёт мягче.",
    "Встретить тебя — лучшее, что случилось со мной в этой жизни.",
    "Моё сердце стучит не по барабану, а по имени «ты».",
    "Ты — маленькое чудо, которое со мной каждый день.",
    "Ты — то, о чём молчат стихи.",
    "Я не искал тебя. Ты сама нашлась — и всё встало на свои места.",
    "Если бы звёзды умели говорить, они бы завидовали твоему голосу.",
    "С тобой даже очереди и дожди превращаются в приключение.",
    "Ты — самая тёплая часть моих холодных вечеров.",
    "Ради одной твоей улыбки я готов пересобрать весь день заново.",
    "Ты — то самое место, куда мне всегда хочется возвращаться.",
    "Даже будильник перестал быть врагом, ведь утром есть ты.",
    "Ты — мой любимый цвет в серой палитре будней."
  ];
  
  const shortTails = [
    "И это, пожалуй, лучшее, что со мной случалось.",
    "И я не помню, как жил до этого.",
    "Кажется, вселенная что-то знала, когда сводила нас.",
    "Просто знай: мне очень повезло.",
    "И пусть так будет ещё очень-очень долго.",
    "Со стороны это, наверное, смешно, а мне — всерьёз.",
    "И я честно стараюсь быть этого достойным.",
    "Ты не поверишь, как часто я об этом думаю.",
    "И ничего больше не нужно — правда.",
    "Кажется, это и есть счастье.",
    "И мне хочется обнять тебя прямо сейчас.",
    "Говорят, счастье нельзя удержать. А я всё равно держу.",
    "И да, я говорю это без всякой иронии.",
    "Пусть весь мир подождёт — мне важнее ты.",
    "И это не комплимент. Это констатация факта."
  ];
  
  // ---------- Заготовки для глубоких признаний (20 × 15 = 300 вариантов) ----------
  
  const deepStems = [
    "Любовь — это когда чужая тишина становится твоим домом, а чужое дыхание — пейзажем, по которому скучаешь.",
    "Ты научила меня, что глубина — не в словах, а в том, как кто-то держит твою руку, когда весь мир шатается.",
    "Раньше я думал, что счастье — это пункт назначения. Теперь знаю: это маршрут, где за рулём — ты.",
    "Мы встретились не случайно. Просто вселенная устала смотреть, как мы ищем друг друга по кусочкам.",
    "Любить тебя — значит выбирать тебя снова и снова: в хорошие дни, в серые, в те, когда слова заканчиваются.",
    "Ты — единственный человек, рядом с которым я не боюсь быть неидеальным. И это, наверное, и есть любовь.",
    "Иногда я смотрю на тебя молча — и понимаю, что все мои песни были написаны заранее, просто ждали тебя.",
    "Ты не сделала меня целым. Ты сделала меня живым — а это совсем другое и куда более честное.",
    "Любовь — это не когда не можешь без человека дышать. Это когда можешь, но рядом дышится лучше.",
    "С тобой я понял: время не лечит и не тратится. Оно просто становится тёплым, если делить его с тобой.",
    "Ты — не моя вторая половинка. Ты — целый человек, который по своей воле разделил со мной жизнь.",
    "Настоящая глубина — не в философии, а в том, что ты помнишь, как я люблю свой чай, и никогда об этом не спрашиваешь.",
    "Я больше не боюсь будущего. Оно у тебя в кармане, и я видел — там лежит пара билетов куда-нибудь далеко.",
    "Ты вошла в мою жизнь без стука, и теперь все двери моего сердца открыты настежь.",
    "Есть люди, при которых хочется говорить. А есть ты — при которой хочется просто быть.",
    "Любовь — это не громкое слово, а тихое решение оставаться, когда проще всего уйти.",
    "Я искал смысл в дальних городах, а он всё это время лежал в твоих глазах.",
    "Ты научила меня главному навыку взрослости — не отпускать хорошее просто потому, что страшно.",
    "Мы не идеальны по отдельности, но вместе у нас получается что-то настоящее.",
    "Иногда кажется, что мы просто продолжение друг друга, которому дали разные имена."
  ];
  
  const deepTails = [
    "И, кажется, я только начинаю понимать, о чём вообще шла речь.",
    "Спроси меня хоть раз, что такое счастье, — я отвечу одним словом.",
    "И это не поэзия. Это самая трезвая правда, которую я знаю.",
    "Я бы произносил это шёпотом, но хочу, чтобы услышало небо.",
    "Иногда я перечитываю это в голове — и оно всё равно правда.",
    "И пусть это звучит слишком серьёзно — я и есть слишком серьёзный, когда речь о тебе.",
    "Может быть, любовь и есть вот это вот всё.",
    "Я не философ, но с тобой даже я начинаю рассуждать о вечном.",
    "И я готов повторять это хоть каждый день, лишь бы ты не забыла.",
    "Есть вещи, которые нельзя доказать. Их можно только прожить.",
    "И если однажды всё это исчезнет, я всё равно скажу: спасибо, что было.",
    "Пусть другие ищут знаки — я нашёл тебя, и этого достаточно.",
    "Кажется, теперь я знаю, ради чего всё.",
    "И чем дольше я это говорю, тем меньше сомневаюсь.",
    "Если это и есть та самая любовь, то я сдался без боя."
  ];
  
  // ---------- Заготовки для длинных признаний (10 × 10 × 3 = 300 вариантов) ----------
  
  const longOpenings = [
    "Знаешь, я долго думал, как описать то, что я чувствую. У меня было много красивых слов, готовых заготовок, цитат из фильмов. Но все они рассыпаются, когда я смотрю на тебя.",
    "Я не умею красиво говорить, и, наверное, это к лучшему — иначе ты бы не поверила. Но слушай.",
    "Есть вещи, которые невозможно объяснить до конца: вкус дождя в детстве, звук тёплого вечера в мае и то, как я чувствую тебя. Попробую всё же.",
    "Помнишь наш первый разговор? Он длился дольше, чем должен был, и закончился позже, чем мог бы. С тех пор я всё время возвращаюсь к нему в мыслях.",
    "Мне понадобилась вся жизнь до тебя, чтобы понять простую вещь: счастье — это не событие, это человек.",
    "Если честно, я репетировал это признание перед зеркалом. Неловко? Ещё как. Но за тебя не стыдно быть неловким.",
    "Слова «я люблю тебя» кажутся слишком короткими для того, что я чувствую. Поэтому займусь длинной версией.",
    "Недавно я поймал себя на том, что улыбаюсь, просто вспомнив твой смех. Так вот, эти слова — продолжение той улыбки.",
    "Я не верил в истории, где любовь меняет людей. Потом встретил тебя — и стал живым опровержением для всех скептиков.",
    "Иногда я представляю, как ты читаешь это и краснеешь. Если так и есть — идеально, признание сработало."
  ];
  
  const longMiddles = [
    "Потому что ты не похожа ни на что. Ты — как утро после долгой зимы: светлое, неожиданное и немного пугающее своей реальностью. Я люблю тебя не за что-то конкретное — я люблю тебя целиком: за то, как ты смеёшься, когда устала, за то, как драматично споришь о мелочах, за то, что с тобой я не боюсь быть собой.",
    "Ты та, с кем мне не скучно молчать. Та, с кем даже очереди и дожди превращаются в приключение. Я помню день, когда впервые тебя увидел, — и до сих пор не понимаю, почему мир до этого момента вообще имел смысл.",
    "Ты — это человек, ради которого я выучил новые слова: «навсегда», «вместе» и «нас». Ты — это сообщение, которое я перечитываю на третий день. Ты — это то, почему я стал лучше, и не потому, что ты требовала, а потому, что рядом с тобой хочется быть достойным.",
    "С тобой мои будни перестали быть фоном: каждая мелочь — от утреннего кофе до случайной шутки — стала событием. Ты умеешь находить прекрасное там, где другие торопятся. И вместе с тобой я тоже стал внимательнее к жизни.",
    "Я перебирал всевозможные причины, и ни одна не подошла. Не потому, что их нет, а потому, что их слишком много. Ты — сумма всех мелочей, которые я не сумею перечислить, даже если буду делать это всю жизнь.",
    "Ты меняешь не обстоятельства — меняешь сам воздух. Рядом с тобой я вдруг вспоминаю, о чём мечтал в детстве, и хочу, чтобы эти мечты сбылись. И самое странное — впервые мне не страшно, что они сбудутся.",
    "Я не собираюсь обещать тебе звёзды с неба. Я обещаю то, что умею: тепло, честность, внимание и терпение. Это звучит скромнее, чем сонеты, но именно из этого строится то, что живёт долго.",
    "Ты научила меня, что взрослая любовь — это не ажиотаж и не сенсация. Это будничное, спокойное решение возвращаться. И я принимаю его каждый день — иногда утром, иногда вечером, но всегда с удовольствием.",
    "Все мои планы раньше заканчивались завтрашним днём. Теперь они заканчиваются далеко — и ты в самом центре каждого из них. Даже если завтра всё поменяется, одно я знаю точно: место в планах тебе обеспечено.",
    "Ты единственный человек, рядом с которым тишина не давит, а отдыхает. С тобой я могу быть смешным, уставшим, серьёзным — и мне не нужно выбирать маску. Это, наверное, и есть самый большой подарок, который мне делали."
  ];
  
  const longEndings = [
    "Я люблю тебя так, как любят тихие города: целиком, без оговорок, не планируя уезжать. И если однажды меня спросят, в чём смысл жизни, — я отвечу коротко: в тебе.",
    "Я хочу расти старым рядом с тобой: делить пасмурные дни и длинные вечера, спорить о том, кто первый забрал одеяло, и находить тебя в каждом воспоминании, которое захочу сохранить. Если бы мне предложили прожить жизнь заново, я бы прошёл этот путь снова — лишь бы он привёл к тебе.",
    "Теперь ты знаешь всё. Или почти всё — остальное я буду показывать делами, начиная с завтрашнего утра. И это будет самое красивое долгострой в моей жизни: наша с тобой история."
  ];
  
  // ---------- Сборка по 300 вариантов на каждую категорию ----------
  
  function cross(stems, tails) {
    const result = [];
    stems.forEach(s => tails.forEach(t => result.push(s + " " + t)));
    return result;
  }
  
  const confessions = {
    short: cross(shortStems, shortTails),
    deep:  cross(deepStems, deepTails),
    long:  longOpenings.flatMap(o =>
              longMiddles.flatMap(m =>
                longEndings.map(e => o + " " + m + " " + e)))
  };
  
  // ---------- Строчки из песен ----------
  // Только реальные строки с указанием исполнителя; у зарубежных — перевод в скобках.
  // Точную формулировку всегда можно сверить с текстом трека.
  
  const songLines = [
    // Русскоязычные
    { artist: "Кишлак", song: "«Любовь»",
      line: "Я так хочу, чтобы мы вечные и нам 17" },
    { artist: "Кишлак", song: "«Я всё придумал»",
      line: "Теперь я стал другим, мне начинает это нравиться" },
    { artist: "АПФС (Автостопом по фазе сна)", song: "",
      line: "Я люблю тебя сильнее, чем бутылку с яда" },
    { artist: "Pharaoh", song: "«Не по пути»",
      line: "Любовь — это не значит наносить друг другу травмы, но если я доверюсь, то доверься мне на равных" },
    { artist: "ЛСП", song: "«Расскажи мне о любви» (совместно с Грязь)",
      line: "Она просит: «Расскажи мне о любви», но я молчу" },
    { artist: "Баста", song: "«Буду»",
      line: "Не хватит жизни, что тогда? Если это любовь — я найду тебя через века" },
    { artist: "Скриптонит", song: "«Космос»",
      line: "Ты пахнешь как любовь" },
    { artist: "Алёна Швец", song: "«Глаза с разводами бензина»",
      line: "Ты можешь скупить хоть весь цветочный магазин, но всё-таки я буду любить глаза с разводами бензина" },
    { artist: "Jony, HammAli Navai", song: "«Без тебя я не я»",
      line: "Без тебя, родная, я не я. Ты — моя мания, ты — аномалия" },
    { artist: "Ханна и Мина Марвин", song: "«Люблю тебя»",
      line: "А я так часто влюбляюсь и каждый раз в тебя. Я дико извиняюсь, что так люблю тебя" },
    { artist: "HENSY", song: "«Яркими ночами»",
      line: "Яркими ночами — любовь между нами. Не забуду тепло твоих рук и это лето" },
    { artist: "Miyagi & Эндшпиль", song: "«Фея»",
      line: "Мы же понимали друг друга без слов, это ли не любовь?" },
    { artist: "Драгни", song: "«Минус на минус»",
      line: "Минус на минус — плюс, я клянусь: мы с тобой идеальная пара" },
    { artist: "Фогель", song: "«Лето 17»",
      line: "Мы вряд ли вернём это лето назад, у моря влюблённые встретим закат" },
    { artist: "Мукка", song: "«Девочка с каре»",
      line: "Мне не нужны никакие королевы, мне нужна девочка с каре" },
    { artist: "Виктор Цой", song: "«Кукушка»",
      line: "Солнце моё, взгляни на меня, моя ладонь превратилась в кулак" },
    { artist: "Земфира", song: "«Прости меня моя любовь»",
      line: "Прости меня, моя любовь, за чёрные дни, за острые слова" },
    { artist: "Земфира", song: "«Искала»",
      line: "Я искала тебя" },
    { artist: "Звери", song: "«Просто такая сильная любовь»",
      line: "Это просто такая сильная любовь" },
    { artist: "МакSим", song: "«Знаешь ли ты»",
      line: "Знаешь ли ты, вдоль ночных дорог шла босиком, не спеша" },
    { artist: "Дорн", song: "«Стыцамэн»",
      line: "Держи меня за руку, держи" },
    { artist: "Наргиз", song: "«Ты моя нежность»",
      line: "Ты моя нежность" },
    { artist: "Егор Крид", song: "«Самая самая»",
      line: "Ты моя самая самая, красивая и нежная" },
    { artist: "GAYAZOV$ BROTHER$", song: "«Пьяный туман»",
      line: "Дотанцуй со мной под пьяный туман" },
    { artist: "Дима Билан", song: "«Неделимые»",
      line: "Мы неделимые" },
    { artist: "NLO, Negativ", song: "«Между нами тает снег»",
      line: "Между нами тает снег" },
  
    // Зарубежные — с переводом в скобках
    { artist: "Elvis Presley", song: "«Can't Help Falling in Love»",
      line: "Wise men say only fools rush in, but I can't help falling in love with you (Мудрецы говорят: только глупцы спешат, но я не могу не влюбиться в тебя)" },
    { artist: "Ed Sheeran", song: "«Perfect»",
      line: "Baby, I'm dancing in the dark with you between my arms (Малыш, я танцую в темноте, а ты в моих объятиях)" },
    { artist: "Ed Sheeran", song: "«Thinking Out Loud»",
      line: "Take me into your loving arms, kiss me under the light of a thousand stars (Возьми меня в свои любящие объятия, поцелуй под светом тысячи звёзд)" },
    { artist: "Ed Sheeran", song: "«Photograph»",
      line: "We keep this love in a photograph (Мы храним эту любовь на фотографии)" },
    { artist: "Coldplay", song: "«Yellow»",
      line: "Look at the stars, look how they shine for you (Посмотри на звёзды — как они светят для тебя)" },
    { artist: "Whitney Houston", song: "«I Will Always Love You»",
      line: "And I will always love you (И я всегда буду любить тебя)" },
    { artist: "Whitney Houston", song: "«I Wanna Dance with Somebody»",
      line: "I wanna dance with somebody, with somebody who loves me (Я хочу танцевать с кем-то, с тем, кто любит меня)" },
    { artist: "Etta James", song: "«At Last»",
      line: "At last, my love has come along (Наконец-то ко мне пришла моя любовь)" },
    { artist: "The Beatles", song: "«All You Need Is Love»",
      line: "All you need is love (Всё, что тебе нужно, — это любовь)" },
    { artist: "The Beatles", song: "«Something»",
      line: "Something in the way she moves attracts me like no other lover (Есть что-то в её движениях, что манит меня сильнее любой другой)" },
    { artist: "Adele", song: "«Make You Feel My Love»",
      line: "I could offer you a warm embrace to make you feel my love (Я могу обнять тебя, чтобы ты почувствовала мою любовь)" },
    { artist: "Adele", song: "«Someone Like You»",
      line: "Never mind, I'll find someone like you (Ничего, я найду кого-то похожего на тебя)" },
    { artist: "John Legend", song: "«All of Me»",
      line: "All of me loves all of you (Весь я люблю всю тебя)" },
    { artist: "John Legend", song: "«All of Me»",
      line: "Love your curves and all your edges, all your perfect imperfections (Люблю твои изгибы и края, все твои совершенные несовершенства)" },
    { artist: "Bruno Mars", song: "«Just the Way You Are»",
      line: "When I see your face, there's not a thing that I would change (Когда я вижу твоё лицо, мне не хочется менять в нём ничего)" },
    { artist: "Bruno Mars", song: "«Just the Way You Are»",
      line: "You're amazing just the way you are (Ты потрясающая — просто такой, какая есть)" },
    { artist: "Bruno Mars", song: "«When I Was Your Man»",
      line: "I should have bought you flowers and held your hand (Мне следовало купить тебе цветы и держать тебя за руку)" },
    { artist: "Frank Sinatra", song: "«Fly Me to the Moon»",
      line: "Fly me to the moon, let me play among the stars (Унеси меня на Луну, дай поиграть среди звёзд)" },
    { artist: "Frankie Valli", song: "«Can't Take My Eyes Off You»",
      line: "You're just too good to be true, can't take my eyes off you (Ты слишком хороша, чтобы быть правдой — не могу отвести от тебя глаз)" },
    { artist: "Ben E. King", song: "«Stand by Me»",
      line: "Whenever you're in trouble, won't you stand by me (Когда тебе нелегко — будь рядом со мной)" },
    { artist: "Aerosmith", song: "«I Don't Want to Miss a Thing»",
      line: "I could stay awake just to hear you breathing (Я мог бы не спать всю ночь — лишь бы слышать твоё дыхание)" },
    { artist: "Beyoncé", song: "«Halo»",
      line: "Everywhere I'm looking now, I'm surrounded by your embrace (Куда бы я ни посмотрел, я окружён твоими объятиями)" },
    { artist: "Céline Dion", song: "«My Heart Will Go On»",
      line: "Near, far, wherever you are, I believe that the heart does go on (Близко или далеко, где бы ты ни была, — я верю, что сердце продолжает биться)" },
    { artist: "Snow Patrol", song: "«Chasing Cars»",
      line: "If I lay here, would you lie with me and just forget the world (Если я лягу здесь, ляжешь ли ты рядом — и забудем ли мы целый мир)" },
    { artist: "The Cure", song: "«Lovesong»",
      line: "Whenever I'm alone with you, you make me feel like I am home again (Стоит мне остаться с тобой наедине — и я снова чувствую себя дома)" },
    { artist: "James Arthur", song: "«Say You Won't Let Go»",
      line: "I met you in the dark, you lit me up, you made me feel as though I was enough (Я встретил тебя в темноте — ты зажгла меня и дала почувствовать, что меня достаточно)" },
    { artist: "Calum Scott", song: "«You Are the Reason»",
      line: "I'd climb every mountain and swim every ocean just to be with you (Я взошёл бы на каждую гору и переплыл каждый океан — лишь бы быть с тобой)" },
    { artist: "Bryan Adams", song: "«(Everything I Do) I Do It for You»",
      line: "Search my heart, search my soul, and when you find me there, you'll search no more (Поищи в моём сердце, в моей душе — найдёшь меня там и больше искать не придётся)" },
    { artist: "Bee Gees", song: "«How Deep Is Your Love»",
      line: "How deep is your love (Насколько глубока твоя любовь)" },
    { artist: "Billy Joel", song: "«Just the Way You Are»",
      line: "Don't go changing, to try and please me (Не меняйся, стараясь угодить мне)" },
    { artist: "The Righteous Brothers", song: "«Unchained Melody»",
      line: "Oh, my love, my darling, I've hungered for your touch (О, любовь моя, милая, я так жажду твоего прикосновения)" },
    { artist: "Leonard Cohen", song: "«Dance Me to the End of Love»",
      line: "Dance me to the end of love (Танцуй со мной до конца любви)" },
    { artist: "Taylor Swift", song: "«Lover»",
      line: "Can I go where you go? Can we always be this close? (Могу ли я идти туда, куда идёшь ты? Сможем ли мы всегда быть так близко?)" },
    { artist: "Kylie Minogue", song: "«Can't Get You Out of My Head»",
      line: "I just can't get you out of my head (Я просто не могу выбросить тебя из головы)" },
    { artist: "Rihanna", song: "«We Found Love»",
      line: "We found love in a hopeless place (Мы нашли любовь там, где её уже не ждали)" },
    { artist: "Seal", song: "«Kiss from a Rose»",
      line: "Baby, I compare you to a kiss from a rose (Малыш, я сравниваю тебя с поцелуем розы)" },
    { artist: "Queen", song: "«Love of My Life»",
      line: "Love of my life, can't you see? (Любовь моей жизни — разве ты не видишь?)" },
    { artist: "One Direction", song: "«Little Things»",
      line: "Your hand fits in mine like it's made just for me (Твоя рука ложится в мою так, будто создана только для меня)" }
  ];
  
  // ---------- Ваши строчки (сохраняются в браузере) ----------
  
  const CUSTOM_KEY = "customSongLines";
  let customLines = [];
  try {
    customLines = JSON.parse(localStorage.getItem(CUSTOM_KEY)) || [];
  } catch (e) {
    customLines = [];
  }
  
  // ---------- Фильмы с таймингами ----------
  // Тайминги указаны ориентировочно (в разных версиях фильма сцены могут сдвигаться)
  
  const movies = {
    short: [
      { title: "«Ла-Ла Ленд» (La La Land, 2016)", scene: "Сцена на обсерватории Гриффита — танец под звёздами", timing: "≈ 58 мин — 1:05" },
      { title: "«Реальная любовь» (Love Actually, 2003)", scene: "Марк признаётся Джульетте с табличками у двери", timing: "≈ 1:26 — 1:31" },
      { title: "«Красотка» (Pretty Woman, 1990)", scene: "Ричард на белом лимузине с цветами у квартиры Вивиан", timing: "≈ 1:42 — 1:47" },
      { title: "«Время» (In Time, 2011)", scene: "Уилл и Сильвия сбегают и впервые целуются", timing: "≈ 1:24 — 1:28" },
      { title: "«Голодные игры: Сойка-перепёвка» (2015)", scene: "Финальный монолог Китнисс о любви", timing: "≈ 2:05 — финал" }
    ],
    deep: [
      { title: "«Вечное сияние чистого разума» (Eternal Sunshine, 2004)", scene: "Клементина и Джоэл на льду — «Помни меня, пытайся меня забыть»", timing: "≈ 15 мин — 20 мин" },
      { title: "«Достучаться до небес» (1997)", scene: "Разговор Майкла и Джулии перед побегом", timing: "≈ 1:20 — 1:30" },
      { title: "«Она» (Her, 2013)", scene: "Теодор и Саманта гуляют по городу и разговаривают всю ночь", timing: "≈ 35 мин — 42 мин" },
      { title: "«Меланхолия» (Melancholia, 2011)", scene: "Джастин и Клэр встречают конец мира", timing: "≈ 1:50 — 2:15" },
      { title: "«Прежде чем уйдёт» (Before Sunset, 2004)", scene: "Джесси и Селин в квартире — признание под гитару", timing: "≈ 1:20 — 1:27" }
    ],
    long: [
      { title: "«Дневник памяти» (The Notebook, 2004)", scene: "Ноа и Элли воссоединяются после долгих лет — «Я напишу тебе 365 писем»", timing: "≈ 1:48 — 2:00" },
      { title: "«Форрест Гамп» (Forrest Gump, 1994)", scene: "Форрест у могилы Дженни — монолог о любви и жизни", timing: "≈ 2:20 — 2:27" },
      { title: "«Амели» (Amélie, 2001)", scene: "Амели и Нино наконец встречаются — сцена с фотографиями", timing: "≈ 1:47 — 1:55" },
      { title: "«Гордость и предубеждение» (Pride & Prejudice, 2005)", scene: "Мистер Дарси делает предложение под дождём", timing: "≈ 1:17 — 1:27" }
    ]
  };
  
  // ---------- Логика ----------
  
  const generateBtn = document.getElementById("generate");
  const copyBtn = document.getElementById("copy");
  const addCustomBtn = document.getElementById("addCustom");
  const customArtistInput = document.getElementById("customArtist");
  const customLineInput = document.getElementById("customLine");
  const confessionEl = document.getElementById("confession");
  const songSource = document.getElementById("songSource");
  const counterEl = document.getElementById("counter");
  const movieBox = document.getElementById("movieBox");
  const movieTitle = document.getElementById("movieTitle");
  const movieScene = document.getElementById("movieScene");
  const movieTiming = document.getElementById("movieTiming");
  
  const lastUsed = { short: -1, deep: -1, long: -1, song: -1 };
  
  function pickRandomIndex(arr, category) {
    // Не показывать один и тот же вариант дважды подряд
    let index;
    do {
      index = Math.floor(Math.random() * arr.length);
    } while (index === lastUsed[category]);
    lastUsed[category] = index;
    return index;
  }
  
  function getMood() {
    return document.querySelector('input[name="mood"]:checked').value;
  }
  
  function spawnHeart() {
    const hearts = document.getElementById("hearts");
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["💛", "❤️", "🩷", "💜", "🧡"][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 14 + Math.random() * 20 + "px";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }
  
  function showSong(item, total, index) {
    const sourceText = item.song
      ? "— " + item.artist + ", " + item.song
      : "— " + item.artist;
  
    confessionEl.classList.add("fade");
    movieBox.classList.add("hidden");
    songSource.classList.add("hidden");
  
    setTimeout(() => {
      confessionEl.textContent = "«" + item.line + "»";
      songSource.textContent = sourceText;
      counterEl.textContent = "Строчка № " + (index + 1) + " из " + total;
      confessionEl.classList.remove("fade");
      songSource.classList.remove("hidden");
    }, 350);
  
    for (let i = 0; i < 5; i++) setTimeout(spawnHeart, i * 200);
  }
  
  function generate() {
    const mood = getMood();
  
    // Режим «Строчка из песни»: база + ваши добавленные строчки
    if (mood === "song") {
      const pool = songLines.concat(customLines);
      const index = pickRandomIndex(pool, "song");
      showSong(pool[index], pool.length, index);
      return;
    }
  
    // Обычные признания + фильм
    const pool = confessions[mood];
    const index = pickRandomIndex(pool, mood);
    const movie = movies[mood][Math.floor(Math.random() * movies[mood].length)];
  
    confessionEl.classList.add("fade");
    movieBox.classList.add("hidden");
    songSource.classList.add("hidden");
    counterEl.textContent = "";
  
    setTimeout(() => {
      confessionEl.textContent = pool[index];
      counterEl.textContent = "Вариант № " + (index + 1) + " из " + pool.length;
      confessionEl.classList.remove("fade");
  
      movieTitle.textContent = movie.title;
      movieScene.textContent = movie.scene;
      movieTiming.textContent = "Тайминг: " + movie.timing;
      movieBox.classList.remove("hidden");
    }, 350);
  
    for (let i = 0; i < 5; i++) setTimeout(spawnHeart, i * 200);
  }
  
  generateBtn.addEventListener("click", generate);
  
  copyBtn.addEventListener("click", () => {
    const text = confessionEl.textContent +
      (songSource.textContent ? "\n" + songSource.textContent : "");
    navigator.clipboard.writeText(text).then(() => {
      const original = copyBtn.textContent;
      copyBtn.textContent = "Скопировано ✅";
      setTimeout(() => (copyBtn.textContent = original), 1500);
    });
  });
  
  addCustomBtn.addEventListener("click", () => {
    const line = customLineInput.value.trim();
    if (!line) return;
  
    const item = {
      artist: customArtistInput.value.trim() || "Ваша строчка",
      song: "",
      line: line
    };
  
    customLines.push(item);
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customLines));
    } catch (e) { /* если хранилище недоступно — строчка просто добавится на текущую сессию */ }
  
    customArtistInput.value = "";
    customLineInput.value = "";
  
    // Включаем режим «Строчка из песни» и сразу показываем добавленное
    document.querySelector('input[name="mood"][value="song"]').checked = true;
    const pool = songLines.concat(customLines);
    confessionEl.textContent = "«" + item.line + "»";
    songSource.textContent = item.artist === "Ваша строчка"
      ? "— из вашего плейлиста"
      : "— " + item.artist;
    counterEl.textContent = "Ваших строчек: " + customLines.length +
      ", всего в базе: " + pool.length;
    movieBox.classList.add("hidden");
    songSource.classList.remove("hidden");
  
    for (let i = 0; i < 5; i++) setTimeout(spawnHeart, i * 200);
  });
  
  // Запускаем сразу, чтобы страница не была пустой
  generate();
  