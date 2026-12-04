// filename: questions.js
/**
 * ИНСТРУКЦИЯ ПО РЕДАКТИРОВАНИЮ:
 * 1. Чтобы добавить категорию, добавьте объект в массив `categories` (id, name, icon).
 * 2. В объекте `items` создайте ключ с этим же id и массив объектов вопросов.
 * 3. Структура вопроса:
 *    - id: уникальный идентификатор.
 *    - text: текст вопроса.
 *    - imageUrl: (опционально) ссылка на картинку вида "https://tse2.mm.bing.net/th?q=...&w=640&h=420&c=7".
 *    - options: массив из ровно 4 вариантов ответа.
 *    - correctIndex: число от 0 до 3 (индекс правильного ответа в options).
 * При выдаче вопросов через getQuestions() варианты ответов дополнительно перемешиваются случайным образом!
 */

window.QuestionBank = {
  categories: [
    { id: "games_main", name: "Популярные игры", icon: "🎮" },
    { id: "bloggers", name: "Блогеры и стримеры", icon: "📹" },
    { id: "anime", name: "Аниме и манга", icon: "⚡" },
    { id: "memes_trends", name: "Мемы и тренды", icon: "🔥" },
    { id: "music_idols", name: "Музыка и кумиры", icon: "🎧" },
    { id: "cinema_series", name: "Сериалы и кинохиты", icon: "🍿" },
    { id: "tech_gadgets", name: "Гаджеты и IT", icon: "📱" },
    { id: "creepy_horror", name: "Крипипаста и хорроры", icon: "👻" },
    { id: "school_life", name: "Школьный движ", icon: "🎒" },
    { id: "cybersport", name: "Киберспорт и стриминг", icon: "🏆" },
    { id: "space_universe", name: "Наука и Космос", icon: "🚀" },
    { id: "weird_facts", name: "Невероятные факты", icon: "🧠" }
  ],

  items: {
    games_main: [
      {
        id: "gm1",
        text: "Какой самый редкий и прочный материал для крафта брони и инструментов был добавлен в Minecraft после алмазов?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Minecraft+netherite+armor+ingot&w=640&h=420&c=7",
        options: ["Обсидиан", "Незерит", "Кварц Края", "Платина"],
        correctIndex: 1
      },
      {
        id: "gm2",
        text: "Какая внутриигровая валюта используется для покупки скинов и анимаций на платформе Roblox?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Roblox+Robux+currency+logo&w=640&h=420&c=7",
        options: ["V-Bucks", "Minecoins", "Робуксы (Robux)", "Stars"],
        correctIndex: 2
      },
      {
        id: "gm3",
        text: "Какой легендарный боец в Brawl Stars способен становиться полностью невидимым для противников с помощью своей Супер-способности?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Brawl+Stars+Leon+legendary+brawler&w=640&h=420&c=7",
        options: ["Леон", "Кроу (Ворон)", "Спайк", "Сэнди"],
        correctIndex: 0
      },
      {
        id: "gm4",
        text: "Какой регион, вдохновленный культурой Японии и управляемый Электро Архонтом Райдэн, представлен в Genshin Impact?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Genshin+Impact+Inazuma+city&w=640&h=420&c=7",
        options: ["Мондштадт", "Сумеру", "Ли Юэ", "Инадзума"],
        correctIndex: 3
      },
      {
        id: "gm5",
        text: "Какой популярный снайперский нож в Counter-Strike 2 и Standoff 2 славится изогнутым лезвием в форме когтя хищной птицы?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Karambit+knife+CS2+Standoff+2&w=640&h=420&c=7",
        options: ["Керамбит", "Бабочка", "Кунай", "Скелетный нож"],
        correctIndex: 0
      },
      {
        id: "gm6",
        text: "В какой популярной «королевской битве» (Battle Royale) игроки десантируются из летящего боевого автобуса и могут возводить стены и рампы прямо в бою?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Fortnite+battle+bus+island&w=640&h=420&c=7",
        options: ["PUBG Mobile", "Apex Legends", "Fortnite", "Free Fire"],
        correctIndex: 2
      },
      {
        id: "gm7",
        text: "Какой элемент питания в Minecraft используется в виде пыли для создания логических схем, ловушек и автоматических ферм?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Minecraft+redstone+wire+dust&w=640&h=420&c=7",
        options: ["Светокамень", "Редстоун (Красная пыль)", "Лазурит", "Медная проволока"],
        correctIndex: 1
      },
      {
        id: "gm8",
        text: "Как в игре Brawl Stars называется режим 3 на 3, где команды соревнуются за удержание кристального колодца и должны собрать 10 кристаллов?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Brawl+Stars+Gem+Grab+mode&w=640&h=420&c=7",
        options: ["Ограбление", "Броулбол", "Захват кристаллов", "Нокаут"],
        correctIndex: 2
      }
    ],

    bloggers: [
      {
        id: "bl1",
        text: "Кто стал первым индивидуальным создателем контента на YouTube, преодолевшим рубеж в 300+ миллионов подписчиков благодаря масштабным челленджам?",
        imageUrl: "https://tse2.mm.bing.net/th?q=MrBeast+Jimmy+Donaldson+youtube&w=640&h=420&c=7",
        options: ["PewDiePie", "MrBeast (Джимми)", "IShowSpeed", "Markiplier"],
        correctIndex: 1
      },
      {
        id: "bl2",
        text: "Какой блогер выпускает масштабные развлекательные ролики со своей командой (Глент, Марк, Риви) и открыл сеть пиццерий «А4 Пицца»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Vlad+A4+Bumaga+youtube&w=640&h=420&c=7",
        options: ["Влад Бумага (А4)", "Эдисон Перец", "ЕвгенБро", "TheBrianMaps"],
        correctIndex: 0
      },
      {
        id: "bl3",
        text: "Какой российский стример и блогер известен совместными стримами, автоколлекцией, брендингом «Buster» и созданием киберспортивной команды GUN5?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Buster+Slava+streamer+twitch&w=640&h=420&c=7",
        options: ["Зубарев", "Бустер (Слава)", "Evelone", "Nix"],
        correctIndex: 1
      },
      {
        id: "bl4",
        text: "Один из старейших и самых позитивных летсплейщиков рунета, чей фирменный лозунг начинается со слов «Привет друзья, с вами...»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Kuplinov+Play+youtube+gamer&w=640&h=420&c=7",
        options: ["Мармок", "Куплинов (Kuplinov ► Play)", "Винди31", "Поззи"],
        correctIndex: 1
      },
      {
        id: "bl5",
        text: "Какой зарубежный стример прославился своими экспрессивными реакциями, лаем, фанатской преданностью Криштиану Роналду и поездками по миру?",
        imageUrl: "https://tse2.mm.bing.net/th?q=IShowSpeed+streamer+cristiano+ronaldo&w=640&h=420&c=7",
        options: ["Kai Cenat", "xQc", "IShowSpeed (Даррен)", "Adin Ross"],
        correctIndex: 2
      },
      {
        id: "bl6",
        text: "Какой ютубер снял популярнейший веб-фильм «Последняя кнопка» и много лет создавал скетчи с персонажами Оливией и Ботаном?",
        imageUrl: "https://tse2.mm.bing.net/th?q=TheBrianMaps+Maxim+Tarasenko&w=640&h=420&c=7",
        options: ["TheBrianMaps (Брайн Мапс)", "Ивангай", "ЯнГо", "Данкар"],
        correctIndex: 0
      },
      {
        id: "bl7",
        text: "Какой популярный Minecraft-ютубер возглавляет клан «Наркоманов Петровичей» и известен по сюжетным летсплеям с Катей и Херейдом?",
        imageUrl: "https://tse2.mm.bing.net/th?q=EdisonPts+Eduard+Perets+minecraft&w=640&h=420&c=7",
        options: ["FixEye", "Компот", "EdisonPts (Эдисон)", "Аид"],
        correctIndex: 2
      },
      {
        id: "bl8",
        text: "Какой стример из Китая стал интернет-сенсацией благодаря обзорам фильмов, стримам кулинарии и выражению «пельмени сами себя не съедят»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Zubarefff+Alexander+streamer&w=640&h=420&c=7",
        options: ["Папич", "Зубарев (Zubarefff)", "Хесус", "Пчелкин"],
        correctIndex: 1
      }
    ],

    anime: [
      {
        id: "an1",
        text: "Какое «дыхание» и стиль меча изначально освоил Тандзиро Камадо под руководством Сакондзи Урокодаки в «Клинке, рассекающем демонов»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Demon+Slayer+Tanjiro+water+breathing&w=640&h=420&c=7",
        options: ["Дыхание Пламени", "Дыхание Грома", "Дыхание Воды", "Дыхание Солнца"],
        correctIndex: 2
      },
      {
        id: "an2",
        text: "Как зовут сильнейшего мага в аниме «Магическая битва» (Jujutsu Kaisen), который носит черную повязку на глазах и владеет техникой «Бесконечность»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Satoru+Gojo+Jujutsu+Kaisen+eyes&w=640&h=420&c=7",
        options: ["Сукуна", "Сатору Годжо", "Мегуми Фушигуро", "Юдзи Итадори"],
        correctIndex: 1
      },
      {
        id: "an3",
        text: "Какую мечту с самого детства повторял Наруто Узумаки, стремясь заслужить признание всех жителей Деревни Скрытого Листа?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Naruto+Uzumaki+Hokage+dream&w=640&h=420&c=7",
        options: ["Стать Хокаге", "Найти сокровище Ван-Пис", "Победить Орочимару", "Вступить в Анбу"],
        correctIndex: 0
      },
      {
        id: "an4",
        text: "Какими свойствами обладает тело Манки Д. Луффи из «Ван-Пис» после того, как он съел Дьявольский фрукт Гому Гому но Ми?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Luffy+One+Piece+stretching+rubber&w=640&h=420&c=7",
        options: ["Свойствами стали", "Свойствами резины", "Свойствами огня", "Свойствами льда"],
        correctIndex: 1
      },
      {
        id: "an5",
        text: "Как зовут главного героя «Атаки титанов», который поклялся уничтожить всех титанов после падения Стены Мария?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Attack+on+Titan+Eren+Yeager&w=640&h=420&c=7",
        options: ["Леви Аккерман", "Армин Арлерт", "Эрвин Смит", "Эрен Йегер"],
        correctIndex: 3
      },
      {
        id: "an6",
        text: "Какой предмет нашел школьник Лайт Ягами, позволяющий уничтожать любого человека, зная его лицо и имя?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Death+Note+Ryuk+Light+Yagami&w=640&h=420&c=7",
        options: ["Тетрадь смерти", "Зеркало духов", "Клинок душ", "Амулет синигами"],
        correctIndex: 0
      },
      {
        id: "an7",
        text: "Какое прозвище носит охотник на демонов Денджи из популярного аниме, чьи конечности и голова превращаются в пилы?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Chainsaw+Man+Denji+chainsaw&w=640&h=420&c=7",
        options: ["Человек-Топор", "Человек-Бензопила", "Стальной Охотник", "Макима-бот"],
        correctIndex: 1
      },
      {
        id: "an8",
        text: "Какой супергерой побеждает любых монстров и злодеев ровно одним ударом кулака, страдая от скуки?",
        imageUrl: "https://tse2.mm.bing.net/th?q=One+Punch+Man+Saitama+punch&w=640&h=420&c=7",
        options: ["Генос", "Гароу", "Сайтама", "Бласт"],
        correctIndex: 2
      }
    ],

    memes_trends: [
      {
        id: "mt1",
        text: "Кто является главным антагонистом в вирусном веб-сериале режиссера DaFuq!?Boom! про головы в сантехнике?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Skibidi+Toilet+G-Man+toilet&w=640&h=420&c=7",
        options: ["Астро-Туалет", "Камерамен-Титан", "G-Man Скибиди-Туалет", "Спикермен"],
        correctIndex: 2
      },
      {
        id: "mt2",
        text: "Какой персонаж в шутовском красно-синем костюме попал в ловушку виртуального мира в мультсериале «Удивительный цифровой цирк»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=The+Amazing+Digital+Circus+Pomni&w=640&h=420&c=7",
        options: ["Джекс", "Рагата", "Кейн", "Помни"],
        correctIndex: 3
      },
      {
        id: "mt3",
        text: "Какое южноамериканское полуводное травоядное животное стало главным символом спокойствия и мемов с треком «Капибара, капибара»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Capybara+animal+meme+cute&w=640&h=420&c=7",
        options: ["Капибара", "Выдра", "Вомбат", "Бобер"],
        correctIndex: 0
      },
      {
        id: "mt4",
        text: "Какое мемное сленговое выражение используется зумерами для обозначения обаяния и способности легко флиртовать или привлекать людей?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Rizz+meme+slang+internet&w=640&h=420&c=7",
        options: ["Флекс", "Ризз (Rizz)", "Кринж", "Вайб"],
        correctIndex: 1
      },
      {
        id: "mt5",
        text: "Как в мем-культуре называют независимого, уверенного в себе одиночку, который не ищет одобрения толпы (в противовес альфе)?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Sigma+male+Patrick+Bateman+meme&w=640&h=420&c=7",
        options: ["Бета", "Омега", "Сигма", "Скуф"],
        correctIndex: 2
      },
      {
        id: "mt6",
        text: "Какое действие в танцах и мемах заключается в том, чтобы спрятать лицо в сгиб локтя и вытянуть вторую руку по диагонали?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Dab+dance+move+meme&w=640&h=420&c=7",
        options: ["Флосс", "Дэб (Dab)", "Гридди", "Шаффл"],
        correctIndex: 1
      },
      {
        id: "mt7",
        text: "Какой популярный танец с покачиванием руками и переступанием с пяток на носки завирусился в NFL, Fortnite и TikTok благодаря Джастину Джефферсону?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Griddy+dance+celebration+Fortnite&w=640&h=420&c=7",
        options: ["Орандж Джастис", "Хайп", "Гридди (Griddy)", "Тверк"],
        correctIndex: 2
      },
      {
        id: "mt8",
        text: "Какое мемное слово обозначает нелепый, неловкий или вызывающий чувство стыда поступок?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Cringe+meme+face+reaction&w=640&h=420&c=7",
        options: ["Кринж", "Рофл", "Краш", "База"],
        correctIndex: 0
      }
    ],

    music_idols: [
      {
        id: "mi1",
        text: "Какой российский хип-хоп исполнитель записал совместный альбом «Bandana I» с Kizaru?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Big+Baby+Tape+Kizaru+Bandana&w=640&h=420&c=7",
        options: ["OG Buda", "Scally Milano", "Big Baby Tape", "Markul"],
        correctIndex: 2
      },
      {
        id: "mi2",
        text: "Какой южнокорейский бой-бэнд под лейблом JYP Entertainment известен треками «God's Menu», «Maniac» и «LALALALA»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Stray+Kids+kpop+group+members&w=640&h=420&c=7",
        options: ["BTS", "Stray Kids", "TXT", "ENHYPEN"],
        correctIndex: 1
      },
      {
        id: "mi3",
        text: "Какой знаменитый футболист за свою карьеру забил свыше 900 голов, выиграл 5 Лиг чемпионов и прославился празднованием «Siuuu!»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Cristiano+Ronaldo+Siuuu+celebration&w=640&h=420&c=7",
        options: ["Лионель Месси", "Криштиану Роналду", "Килиан Мбаппе", "Неймар"],
        correctIndex: 1
      },
      {
        id: "mi4",
        text: "Какой аргентинский футболист в 2022 году привел свою сборную к золоту чемпионата мира в Катаре и получил 8 «Золотых мячей»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Lionel+Messi+World+Cup+trophy+Qatar&w=640&h=420&c=7",
        options: ["Эрлинг Холанд", "Анхель Ди Мария", "Лионель Месси", "Лука Модрич"],
        correctIndex: 2
      },
      {
        id: "mi5",
        text: "Какая американская певица написала саундтреки «Bad Guy» и оскароносную песню «What Was I Made For?» к фильму «Барби»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Billie+Eilish+singer+Barbie+song&w=640&h=420&c=7",
        options: ["Оливия Родриго", "Билли Айлиш", "Тейлор Свифт", "Ариана Гранде"],
        correctIndex: 1
      },
      {
        id: "mi6",
        text: "Какой трек исполнительницы INSTASAMKA стал суперхитом в социальных сетях со строчками «Эту сумку мне муж купил»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Instasamka+Za+dengi+da+pop&w=640&h=420&c=7",
        options: ["За деньги да", "Juicy", "POPSTAR", "Как Mommy"],
        correctIndex: 0
      },
      {
        id: "mi7",
        text: "Какой рэпер известен атмосферными треками про автомобили и городские улицы, такими как «Asphalt 8» и «Юг»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Macan+rapper+hip+hop+concert&w=640&h=420&c=7",
        options: ["Баста", "Miyagi", "Macan", "Navai"],
        correctIndex: 2
      },
      {
        id: "mi8",
        text: "Как официально называется армия преданных фанатов всемирно известной корейской группы BTS?",
        imageUrl: "https://tse2.mm.bing.net/th?q=BTS+ARMY+lightstick+concert&w=640&h=420&c=7",
        options: ["Blink", "Stay", "Once", "A.R.M.Y"],
        correctIndex: 3
      }
    ],

    cinema_series: [
      {
        id: "cs1",
        text: "Под какую песню героиня Дженны Ортеги в сериале «Уэнсдэй» исполнила свой культовый танец на Вороньем балу?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Wednesday+Addams+dance+Rave'N&w=640&h=420&c=7",
        options: ["Bloody Mary (Lady Gaga)", "Goo Goo Muck (The Cramps)", "Chamber of Reflection", "Enemy (Imagine Dragons)"],
        correctIndex: 1
      },
      {
        id: "cs2",
        text: "Как зовут девочку со сверхспособностями телекинеза, сбежавшую из лаборатории в сериале «Очень странные дела»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Stranger+Things+Eleven+Millie+Bobby+Brown&w=640&h=420&c=7",
        options: ["Макс", "Одиннадцать (Эл)", "Нэнси", "Робин"],
        correctIndex: 1
      },
      {
        id: "cs3",
        text: "Как зовут подростка из Бруклина, который стал новым Человеком-пауком в оскароносном анимационном фильме «Через вселенные»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Miles+Morales+Spider+Man+Into+the+Spider+Verse&w=640&h=420&c=7",
        options: ["Питер Паркер", "Мигель О’Хара", "Майлз Моралес", "Гвен Стейси"],
        correctIndex: 2
      },
      {
        id: "cs4",
        text: "В какой экранизации культовой хоррор-игры охранник Майк Шмидт устраивается на ночную смену в заброшенную пиццерию с аниматрониками?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Five+Nights+at+Freddy's+movie+poster&w=640&h=420&c=7",
        options: ["Поппи Плейтайм", "Пять ночей с Фредди (FNAF)", "Бенди и темное возрождение", "Слендермен"],
        correctIndex: 1
      },
      {
        id: "cs5",
        text: "Какой суперзлодей в киновселенной Marvel собрал шесть Камней Бесконечности в свою золотую перчатку, чтобы стереть половину Вселенной?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Thanos+Infinity+Gauntlet+Marvel&w=640&h=420&c=7",
        options: ["Локи", "Альтрон", "Танос", "Канг Завоеватель"],
        correctIndex: 2
      },
      {
        id: "cs6",
        text: "Какое имя носит живая правая рука без тела, которая служит верным помощником семьи Аддамс и Уэнсдэй?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Thing+hand+Wednesday+Addams&w=640&h=420&c=7",
        options: ["Вещь (Thing)", "Палец", "Хэнд", "Коготь"],
        correctIndex: 0
      },
      {
        id: "cs7",
        text: "Как звали злобного волшебника в мире Гарри Поттера, чье имя боялись произносить вслух, называя его «Тот-Кого-Нельзя-Называть»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Lord+Voldemort+Harry+Potter&w=640&h=420&c=7",
        options: ["Геллерт Грин-де-Вальд", "Северус Снегг", "Люциус Малфой", "Лорд Волан-де-Морт"],
        correctIndex: 3
      },
      {
        id: "cs8",
        text: "Какое измерение тьмы и ужаса угрожает городу Хоукинс в сериале «Очень странные дела»?",
        imageUrl: "https://tse2.mm.bing.net/th?q=The+Upside+Down+Stranger+Things&w=640&h=420&c=7",
        options: ["Изнанка (The Upside Down)", "Пустота", "Закулисье", "Нижний мир"],
        correctIndex: 0
      }
    ],

    tech_gadgets: [
      {
        id: "tg1",
        text: "Какая компания производит популярную портативную игровую консоль с гибридным режимом (подключение к ТВ и портатив) — модель Switch?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Nintendo+Switch+console+OLED&w=640&h=420&c=7",
        options: ["Sony", "Nintendo", "Microsoft", "Valve"],
        correctIndex: 1
      },
      {
        id: "tg2",
        text: "Какая нейросеть компании OpenAI стала прорывом благодаря способности вести осмысленные диалоги, писать код и сочинять истории?",
        imageUrl: "https://tse2.mm.bing.net/th?q=ChatGPT+OpenAI+artificial+intelligence&w=640&h=420&c=7",
        options: ["Midjourney", "DALL-E", "ChatGPT", "Sora"],
        correctIndex: 2
      },
      {
        id: "tg3",
        text: "Какое приложение для голосового и текстового общения является главным стандартом среди геймеров для создания серверов и каналов?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Discord+app+logo+gamer&w=640&h=420&c=7",
        options: ["Telegram", "Discord", "Skype", "TeamSpeak"],
        correctIndex: 1
      },
      {
        id: "tg4",
        text: "Как называется мощный портативный игровой ПК от компании Valve, позволяющий запускать игры из библиотеки Steam?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Steam+Deck+OLED+Valve+portable&w=640&h=420&c=7",
        options: ["ASUS ROG Ally", "PS Portal", "Steam Deck", "Lenovo Legion Go"],
        correctIndex: 2
      },
      {
        id: "tg5",
        text: "Какой тип разъема стал обязательным стандартом для зарядки современных смартфонов и планшетов в большинстве стран мира?",
        imageUrl: "https://tse2.mm.bing.net/th?q=USB+Type+C+cable+port&w=640&h=420&c=7",
        options: ["Micro-USB", "USB Type-C", "Lightning", "Mini-USB"],
        correctIndex: 1
      },
      {
        id: "tg6",
        text: "Как называется беспроводной геймпад для игровой консоли PlayStation 5 с адаптивными триггерами и тактильной отдачей?",
        imageUrl: "https://tse2.mm.bing.net/th?q=DualSense+controller+PS5+white&w=640&h=420&c=7",
        options: ["DualShock 4", "DualSense", "Xbox Elite", "Joy-Con"],
        correctIndex: 1
      },
      {
        id: "tg7",
        text: "Какой популярный формат видеокарты от NVIDIA поколения 40xx часто выбирают геймеры для киберспорта в разрешении Full HD?",
        imageUrl: "https://tse2.mm.bing.net/th?q=GeForce+RTX+4060+graphics+card&w=640&h=420&c=7",
        options: ["GeForce RTX 4060", "Radeon RX 580", "GTX 1050 Ti", "Intel Arc A380"],
        correctIndex: 0
      },
      {
        id: "tg8",
        text: "Какая технология очков и шлемов погружает пользователя в полностью компьютерный 3D-мир (например, Meta Quest)?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Virtual+Reality+headset+gaming&w=640&h=420&c=7",
        options: ["VR (Виртуальная реальность)", "AR (Дополненная)", "NFC", "Bluetooth"],
        correctIndex: 0
      }
    ],

    creepy_horror: [
      {
        id: "ch1",
        text: "Какое имя носит синий длиннорукий зубастый монстр-игрушка с фабрики Playtime Co. из хоррор-игры Poppy Playtime?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Huggy+Wuggy+Poppy+Playtime+blue&w=640&h=420&c=7",
        options: ["Кисси Мисси", "Бокси Бу", "Хагги Вагги", "КэтНэп"],
        correctIndex: 2
      },
      {
        id: "ch2",
        text: "Как называется популярная интернет-вселенная о бесконечном лабиринте пустых желтых комнат со старыми коврами и гудящими лампами?",
        imageUrl: "https://tse2.mm.bing.net/th?q=The+Backrooms+yellow+liminal+space&w=640&h=420&c=7",
        options: ["SCP Foundation", "Закулисье (Backrooms)", "Liminal Hotel", "Слендер-Лес"],
        correctIndex: 1
      },
      {
        id: "ch3",
        text: "Как зовут главного фиолетового злодея вселенной FNAF (Уильям Афтон), застрявшего внутри кролика Спрингтрапа?",
        imageUrl: "https://tse2.mm.bing.net/th?q=William+Afton+Springtrap+FNAF&w=640&h=420&c=7",
        options: ["Генри Эмили", "Уильям Афтон (Purple Guy)", "Майкл Афтон", "Телефонный парень"],
        correctIndex: 1
      },
      {
        id: "ch4",
        text: "Какое существо из фонда SCP выглядит как скульптура из бетона, которая сворачивает шею, если моргнуть или отвести от нее взгляд?",
        imageUrl: "https://tse2.mm.bing.net/th?q=SCP-173+The+Sculpture+concrete&w=640&h=420&c=7",
        options: ["SCP-096 (Скромник)", "SCP-173 (Скульптура)", "SCP-049 (Чумной Доктор)", "SCP-682"],
        correctIndex: 1
      },
      {
        id: "ch5",
        text: "Какой высокий безликий персонаж в черном строгом костюме с щупальцами за спиной бродит по ночным лесам в крипипастах?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Slender+Man+tall+suit+forest&w=640&h=420&c=7",
        options: ["Слендермен", "Рейк", "Джефф Убийца", "Сейренхэд"],
        correctIndex: 0
      },
      {
        id: "ch6",
        text: "Какой монстр, придуманный художником Тревором Хендерсоном, имеет вместо головы ржавый столб с двумя громкоговорителями?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Siren+Head+Trevor+Henderson+monster&w=640&h=420&c=7",
        options: ["Мультяшный Кот", "Мостовой Червь", "Сиреноголовый (Siren Head)", "Длинноногий"],
        correctIndex: 2
      },
      {
        id: "ch7",
        text: "В какой популярной игре в Roblox нужно открывать 100 дверей отеля, прячась в шкафах от сущностей Раш, Амбуш и Фигура?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Roblox+Doors+hotel+horror+game&w=640&h=420&c=7",
        options: ["Rainbow Friends", "Piggy", "DOORS", "Evade"],
        correctIndex: 2
      },
      {
        id: "ch8",
        text: "Какой аниматроник-медведь в шляпе-цилиндре с микрофоном в лапе является лицом франшизы Скотта Коутона?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Freddy+Fazbear+FNAF+microphone&w=640&h=420&c=7",
        options: ["Бонни", "Фокси", "Фредди Фазбер", "Голден Фредди"],
        correctIndex: 2
      }
    ],

    school_life: [
      {
        id: "sl1",
        text: "Какой перекус чаще всего покупают школьники в буфете на большой перемене вместе с чаем или соком?",
        imageUrl: "https://tse2.mm.bing.net/th?q=School+cafeteria+sausage+in+dough&w=640&h=420&c=7",
        options: ["Пицца-лодочка", "Сосиска в тесте", "Ватрушка", "Круассан с шоколадом"],
        correctIndex: 1
      },
      {
        id: "sl2",
        text: "Какой канцелярский предмет выручает, если нужно незаметно исправить ошибку ручкой в классной тетради?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Correction+tape+pen+whiteout&w=640&h=420&c=7",
        options: ["Штрих-корректор (замазка)", "Ластик для карандаша", "Точилка", "Текстовыделитель"],
        correctIndex: 0
      },
      {
        id: "sl3",
        text: "Как на школьном сленге называется человек, который усердно зубрит все уроки и всегда готов к любой контрольной?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Smart+student+books+glasses+nerd&w=640&h=420&c=7",
        options: ["Душнила", "Краш", "Ботан / Зубрила", "НПС"],
        correctIndex: 2
      },
      {
        id: "sl4",
        text: "Что забывают ученики чаще всего, из-за чего дежурные на входе в школу не пускают на первый урок?",
        imageUrl: "https://tse2.mm.bing.net/th?q=School+second+shoes+bag&w=640&h=420&c=7",
        options: ["Сменную обувь (сменку)", "Дневник", "Калькулятор", "Пенал"],
        correctIndex: 0
      },
      {
        id: "sl5",
        text: "Какой предмет черчения и геометрии с иголочкой на одной ножке и грифелем на другой используют для идеальных окружностей?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Compass+geometry+stationery&w=640&h=420&c=7",
        options: ["Транспортир", "Линейка", "Циркуль", "Рейсшина"],
        correctIndex: 2
      },
      {
        id: "sl6",
        text: "Какой стандартный спортивный норматив на выносливость сдают все школьники на уроках физкультуры в начале осени?",
        imageUrl: "https://tse2.mm.bing.net/th?q=School+physical+education+running+stadium&w=640&h=420&c=7",
        options: ["Бег 1000 метров (1 км)", "Прыжки через козла", "Метание гранаты", "Стрельба из лука"],
        correctIndex: 0
      },
      {
        id: "sl7",
        text: "Как называется электронная система, в которой родители и ученики проверяют оценки и домашние задания?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Electronic+school+diary+screen&w=640&h=420&c=7",
        options: ["Электронный дневник (ЭЖД / МЭШ / Сферум)", "Дневник.Ру", "Госуслуги Дети", "Классрум"],
        correctIndex: 0
      },
      {
        id: "sl8",
        text: "Какой главный экзамен в 9 классе предстоит сдавать всем выпускникам средней школы в России?",
        imageUrl: "https://tse2.mm.bing.net/th?q=OGE+exam+papers+students&w=640&h=420&c=7",
        options: ["ЕГЭ", "ОГЭ", "ВПР", "ГТО"],
        correctIndex: 1
      }
    ],

    cybersport: [
      {
        id: "cy1",
        text: "Какая российская киберспортивная организация дважды выигрывала чемпионат мира The International по Dota 2 (в 2021 и 2023 годах)?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Team+Spirit+Dota+2+champions&w=640&h=420&c=7",
        options: ["Virtus.pro", "Natus Vincere (NaVi)", "Team Spirit", "BetBoom Team"],
        correctIndex: 2
      },
      {
        id: "cy2",
        text: "Какой легендарный снайпер по CS:GO / CS2 из Украины носит ник s1mple и признавался лучшим игроком десятилетия?",
        imageUrl: "https://tse2.mm.bing.net/th?q=S1mple+Aleksandr+Kostyliev+CSGO&w=640&h=420&c=7",
        options: ["Александр Костылев (s1mple)", "Илья Осипов (m0NESY)", "ZywOo", "shox"],
        correctIndex: 0
      },
      {
        id: "cy3",
        text: "Какая платформа является главным мировым сайтом для проведения прямых эфиров киберспортивных турниров и стримов игр?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Twitch+purple+logo+streaming&w=640&h=420&c=7",
        options: ["Twitch", "Trovo", "Kick", "VK Видео"],
        correctIndex: 0
      },
      {
        id: "cy4",
        text: "Какой трофей и предмет вручается победителям главного ежегодного турнира по Dota 2 — The International?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Aegis+of+Champions+Dota+2+trophy&w=640&h=420&c=7",
        options: ["Золотой кубок", "Эгида Чемпионов (Aegis)", "Кубок Гагарина", "Кольцо победителя"],
        correctIndex: 1
      },
      {
        id: "cy5",
        text: "Как в киберспорте и соревновательных шутерах называют меткий выстрел прямо в голову противника?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Headshot+crosshair+fps+game&w=640&h=420&c=7",
        options: ["Ваншот", "Хедшот (Headshot)", "Флик", "Ноускоп"],
        correctIndex: 1
      },
      {
        id: "cy6",
        text: "Какой молодой российский снайпер с никнеймом m0NESY выступает за европейский гранд G2 Esports в Counter-Strike?",
        imageUrl: "https://tse2.mm.bing.net/th?q=m0NESY+Ilya+Osipov+G2+Esports&w=640&h=420&c=7",
        options: ["Илья Осипов", "Данил Крышковец", "Кирилл Михайлов", "Денис Костин"],
        correctIndex: 0
      },
      {
        id: "cy7",
        text: "Какая тактическая соревновательная игра 5 на 5 со способностями персонажей является главным конкурентом Counter-Strike от Riot Games?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Valorant+Riot+Games+agents&w=640&h=420&c=7",
        options: ["Overwatch 2", "Valorant", "Rainbow Six Siege", "Paladins"],
        correctIndex: 1
      },
      {
        id: "cy8",
        text: "Что в киберспортивном сленге означает аббревиатура «GG WP», которую пишут игроки в чат в конце хорошего матча?",
        imageUrl: "https://tse2.mm.bing.net/th?q=GG+WP+good+game+well+played&w=640&h=420&c=7",
        options: ["Good Game, Well Played", "Go Game, Win Please", "Great Goal, Without Penalty", "Get Good, Winner Player"],
        correctIndex: 0
      }
    ],

    space_universe: [
      {
        id: "su1",
        text: "Какая планета Солнечной системы является самой большой по массе и объему, а также имеет Большое Красное Пятно?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Jupiter+planet+Great+Red+Spot&w=640&h=420&c=7",
        options: ["Сатурн", "Юпитер", "Нептун", "Уран"],
        correctIndex: 1
      },
      {
        id: "su2",
        text: "Какая космическая компания Илона Маска разработала гигантскую ракетную систему Starship для полетов на Марс и Луну?",
        imageUrl: "https://tse2.mm.bing.net/th?q=SpaceX+Starship+launch+rocket&w=640&h=420&c=7",
        options: ["Blue Origin", "NASA", "SpaceX", "Virgin Galactic"],
        correctIndex: 2
      },
      {
        id: "su3",
        text: "Какая планета ближе всего расположена к Солнцу и совершает полный оборот вокруг него всего за 88 земных дней?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Mercury+planet+space+craters&w=640&h=420&c=7",
        options: ["Меркурий", "Венера", "Марс", "Земля"],
        correctIndex: 0
      },
      {
        id: "su4",
        text: "Как называется область космоса с настолько колоссальной гравитацией, что ее не могут покинуть даже кванты света?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Black+hole+event+horizon+space&w=640&h=420&c=7",
        options: ["Нейтронная звезда", "Белый карлик", "Черная дыра", "Квазар"],
        correctIndex: 2
      },
      {
        id: "su5",
        text: "Как называется наша галактика, в которой расположена Солнечная система и миллиарды других звезд?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Milky+Way+galaxy+night+sky&w=640&h=420&c=7",
        options: ["Туманность Андромеды", "Млечный Путь", "Колесо Телеги", "Галактика Треугольника"],
        correctIndex: 1
      },
      {
        id: "su6",
        text: "Какой космический телескоп, запущенный в конце 2021 года, пришел на смену «Хабблу» и передает невероятные инфракрасные снимки далеких галактик?",
        imageUrl: "https://tse2.mm.bing.net/th?q=James+Webb+Space+Telescope+gold+mirrors&w=640&h=420&c=7",
        options: ["Джеймс Уэбб (JWST)", "Кеплер", "Спитцер", "Чандра"],
        correctIndex: 0
      },
      {
        id: "su7",
        text: "Сколько планет официально насчитывается в Солнечной системе после того, как Плутон перевели в статус карликовых планет?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Solar+system+eight+planets+order&w=640&h=420&c=7",
        options: ["7", "8", "9", "10"],
        correctIndex: 1
      },
      {
        id: "su8",
        text: "Как называется естественный спутник планеты Земля, на поверхности которого человек впервые высадился в 1969 году?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Moon+surface+Apollo+footprint&w=640&h=420&c=7",
        options: ["Фобос", "Луна", "Европа", "Титан"],
        correctIndex: 1
      }
    ],

    weird_facts: [
      {
        id: "wf1",
        text: "Сколько сердец перекачивают кровь в теле обычного осьминога?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Octopus+underwater+tentacles&w=640&h=420&c=7",
        options: ["Одно", "Два", "Три сердца", "Четыре"],
        correctIndex: 2
      },
      {
        id: "wf2",
        text: "Какой единственный натуральный продукт питания, найденный археологами в древнеегипетских гробницах, никогда не портится со временем?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Natural+honey+jar+honeycomb&w=640&h=420&c=7",
        options: ["Оливковое масло", "Натуральный мед", "Пшеница", "Вяленое мясо"],
        correctIndex: 1
      },
      {
        id: "wf3",
        text: "Какое животное производит экскременты идеальной кубической формы, чтобы они не скатывались с камней и бревен?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Wombat+cube+poop+australia&w=640&h=420&c=7",
        options: ["Вомбат", "Коала", "Утконос", "Кенгуру"],
        correctIndex: 0
      },
      {
        id: "wf4",
        text: "Какая птица является единственной в мире, способной летать задом наперед и зависать в воздухе, делая до 80 взмахов крыльями в секунду?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Hummingbird+flying+flower+nectar&w=640&h=420&c=7",
        options: ["Стриж", "Колибри", "Зимородок", "Ласточка"],
        correctIndex: 1
      },
      {
        id: "wf5",
        text: "Какое морское млекопитающее спит с одним открытым глазом и бодрствующей половиной мозга, чтобы не утонуть и следить за опасностью?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Dolphin+swimming+ocean+eye&w=640&h=420&c=7",
        options: ["Дельфин", "Тюлень", "Морж", "Морской лев"],
        correctIndex: 0
      },
      {
        id: "wf6",
        text: "Какой цвет на самом деле имеет кожа белого полярного медведя под его густой белой шерстью?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Polar+bear+snow+arctic&w=640&h=420&c=7",
        options: ["Розовый", "Черный", "Белый", "Серый"],
        correctIndex: 1
      },
      {
        id: "wf7",
        text: "Какой орган хамелеона может вытягиваться на расстояние, превышающее длину всего его туловища, менее чем за долю секунды?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Chameleon+tongue+catching+insect&w=640&h=420&c=7",
        options: ["Хвост", "Язык", "Передняя лапа", "Гребень"],
        correctIndex: 1
      },
      {
        id: "wf8",
        text: "Сколько зубов может смениться в пасти большой белой акулы в течение всей ее жизни?",
        imageUrl: "https://tse2.mm.bing.net/th?q=Great+white+shark+teeth+jaw&w=640&h=420&c=7",
        options: ["Около 100", "Около 500", "Более 20 000 – 30 000", "Зубы никогда не меняются"],
        correctIndex: 2
      }
    ]
  },

  getCategories: function(count) {
    count = (count !== undefined && count !== null) ? count : 6;
    var shuffled = this.categories.slice().sort(function() {
      return 0.5 - Math.random();
    });
    return shuffled.slice(0, count);
  },

  getQuestions: function(categoryId, count, excludeIds) {
    count = (count !== undefined && count !== null) ? count : 4;
    excludeIds = Array.isArray(excludeIds) ? excludeIds : [];
    var list = this.items[categoryId] || this.items['games_main'] || [];
    var available = list.filter(function(q) {
      return excludeIds.indexOf(q.id) === -1;
    });
    if (available.length < count) {
      available = list; // сброс пула, если вопросы категории исчерпаны
    }

    var shuffled = available.slice().sort(function() {
      return 0.5 - Math.random();
    });

    var selected = shuffled.slice(0, count);

    // Алгоритмическое перемешивание вариантов (Fisher-Yates) и пересчет correctIndex
    return selected.map(function(q) {
      var originalCorrectText = q.options[q.correctIndex !== undefined ? q.correctIndex : 0];
      var shuffledOptions = q.options.slice();
      for (var i = shuffledOptions.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = shuffledOptions[i];
        shuffledOptions[i] = shuffledOptions[j];
        shuffledOptions[j] = temp;
      }
      var newCorrectIndex = shuffledOptions.indexOf(originalCorrectText);
      return {
        id: q.id,
        text: q.text,
        imageUrl: q.imageUrl,
        options: shuffledOptions,
        correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0
      };
    });
  }
};