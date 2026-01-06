import { LevelData, LernPaket } from '../types';

const a1LernPakete: LernPaket[] = [
  {
    "id": "a1-intro-1",
    "title": "Sich vorstellen",
    "description": "Begrüßung, Namen und Herkunft",
    "lektionAngabe": "Lektion 1, Teil 1",
    "level": "A1",
    "progress": 0,
    "words": [
      {
        "id": "word-1",
        "german": "sich vorstellen",
        "russian": "представиться",
        "uzbek": "o'zini tanishtirmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich möchte mich kurz vorstellen.",
            "russian": "Я хотел бы коротко представиться.",
            "uzbek": "Men o'zimni qisqacha tanishtirmoqchiman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "прощаться",
            "спрашивать",
            "отвечать",
            "благодарить",
            "извиняться",
            "понимать",
            "учить"
          ],
          "uzbek": [
            "xayrlashmoq",
            "so'ramoq",
            "javob bermoq",
            "minnatdorchilik bildirmoq",
            "kechirim so'ramoq",
            "tushunmoq",
            "o'rganmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-2",
        "german": "der Name",
        "russian": "имя",
        "uzbek": "ism",
        "category": "Nomen",
        "examples": [
          {
            "german": "Mein Name ist Lisa.",
            "russian": "Меня зовут Лиза.",
            "uzbek": "Mening ismim Liza."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "фамилия",
            "город",
            "адрес",
            "страна",
            "улица",
            "язык",
            "номер"
          ],
          "uzbek": [
            "familiya",
            "shahar",
            "manzil",
            "mamlakat",
            "ko'cha",
            "til",
            "raqam"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-3",
        "german": "mein",
        "russian": "мой",
        "uzbek": "mening",
        "category": "Possessivpronomen",
        "examples": [
          {
            "german": "Das ist mein Buch.",
            "russian": "Это моя книга.",
            "uzbek": "Bu mening kitobim."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "твой",
            "ваш",
            "его",
            "её",
            "их",
            "наш",
            "этот"
          ],
          "uzbek": [
            "seni",
            "sizning",
            "uning",
            "uning (ayol)",
            "ularning",
            "bizning",
            "bu"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-4",
        "german": "dein",
        "russian": "твой",
        "uzbek": "sening",
        "category": "Possessivpronomen",
        "examples": [
          {
            "german": "Ist das dein Stift?",
            "russian": "Это твоя ручка?",
            "uzbek": "Bu sening ruchkangmi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "мой",
            "наш",
            "их",
            "его",
            "её",
            "ваш",
            "тот"
          ],
          "uzbek": [
            "mening",
            "bizning",
            "ularning",
            "uning",
            "uning (ayol)",
            "sizning",
            "o'sha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-5",
        "german": "Ihr",
        "russian": "Ваш (вежливо)",
        "uzbek": "Sizning (hurmat)",
        "category": "Possessivpronomen",
        "examples": [
          {
            "german": "Wie ist Ihr Name?",
            "russian": "Как Ваше имя?",
            "uzbek": "Ismingiz nima?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "твой",
            "мой",
            "её",
            "его",
            "наш",
            "их",
            "свой"
          ],
          "uzbek": [
            "sening",
            "mening",
            "uning",
            "uning (erkak)",
            "bizning",
            "ularning",
            "o'z"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-6",
        "german": "der Vorname",
        "russian": "имя (личное)",
        "uzbek": "ism (shaxsiy)",
        "category": "Nomen",
        "examples": [
          {
            "german": "Mein Vorname ist Thomas.",
            "russian": "Мое имя - Томас.",
            "uzbek": "Mening ismim Tomas."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "фамилия",
            "отчество",
            "прозвище",
            "название",
            "подпись",
            "буква",
            "слово"
          ],
          "uzbek": [
            "familiya",
            "otasining ismi",
            "laqab",
            "nom",
            "imzo",
            "harf",
            "so'z"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-7",
        "german": "der Nachname",
        "russian": "фамилия",
        "uzbek": "familiya",
        "category": "Nomen",
        "examples": [
          {
            "german": "Wie ist Ihr Nachname?",
            "russian": "Какая у Вас фамилия?",
            "uzbek": "Familiyangiz nima?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "имя",
            "адрес",
            "город",
            "отчество",
            "профессия",
            "страна",
            "улица"
          ],
          "uzbek": [
            "ism",
            "manzil",
            "shahar",
            "otasining ismi",
            "kasb",
            "mamlakat",
            "ko'cha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-8",
        "german": "buchstabieren",
        "russian": "произносить по буквам",
        "uzbek": "harflab aytmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Können Sie das bitte buchstabieren?",
            "russian": "Вы можете произнести это по буквам?",
            "uzbek": "Buni harflab aytib bera olasizmi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "читать",
            "писать",
            "говорить",
            "считать",
            "спрашивать",
            "рисовать",
            "повторять"
          ],
          "uzbek": [
            "o'qimoq",
            "yozmoq",
            "gapirmoq",
            "sanamoq",
            "so'ramoq",
            "chizmoq",
            "takrorlamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-9",
        "german": "heißen",
        "russian": "называться / зваться",
        "uzbek": "atalmoq / ismi bo'lmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich heiße Sarah.",
            "russian": "Меня зовут Сара.",
            "uzbek": "Mening ismim Sara."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "жить",
            "работать",
            "идти",
            "знать",
            "уметь",
            "любить",
            "видеть"
          ],
          "uzbek": [
            "yashamoq",
            "ishlamoq",
            "bormoq",
            "bilmoq",
            "qila olmoq",
            "sevmoq",
            "ko'rmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-10",
        "german": "sein (er ist)",
        "russian": "быть (он есть)",
        "uzbek": "bo'lmoq (u ...dir)",
        "category": "Verben",
        "examples": [
          {
            "german": "Er ist Lehrer.",
            "russian": "Он учитель.",
            "uzbek": "U o'qituvchi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "иметь",
            "делать",
            "говорить",
            "идти",
            "становиться",
            "оставаться",
            "получать"
          ],
          "uzbek": [
            "bor bo'lmoq",
            "qilmoq",
            "gapirmoq",
            "yurmoq",
            "bo'lmoq (o'zgarmoq)",
            "qolmoq",
            "olmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-11",
        "german": "wohnen",
        "russian": "жить / проживать",
        "uzbek": "yashamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich wohne in Berlin.",
            "russian": "Я живу в Берлине.",
            "uzbek": "Men Berlinda yashayman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "работать",
            "учиться",
            "путешествовать",
            "спать",
            "есть",
            "играть",
            "гулять"
          ],
          "uzbek": [
            "ishlamoq",
            "o'qimoq",
            "sayohat qilmoq",
            "uxlamoq",
            "yemoq",
            "o'ynamoq",
            "sayr qilmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-12",
        "german": "in",
        "russian": "в",
        "uzbek": "...da (ichida)",
        "category": "Präpositionen",
        "examples": [
          {
            "german": "Er wohnt in München.",
            "russian": "Он живет в Мюнхене.",
            "uzbek": "U Myunxenda yashaydi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "на",
            "из",
            "под",
            "над",
            "у",
            "с",
            "для"
          ],
          "uzbek": [
            "ustida",
            "...dan",
            "tagida",
            "tepasida",
            "yonida",
            "bilan",
            "uchun"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-13",
        "german": "die Stadt",
        "russian": "город",
        "uzbek": "shahar",
        "category": "Nomen",
        "examples": [
          {
            "german": "Die Stadt ist groß.",
            "russian": "Город большой.",
            "uzbek": "Shahar katta."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "деревня",
            "страна",
            "улица",
            "дом",
            "площадь",
            "парк",
            "магазин"
          ],
          "uzbek": [
            "qishloq",
            "mamlakat",
            "ko'cha",
            "uy",
            "maydon",
            "bog'",
            "do'kon"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-14",
        "german": "wie",
        "russian": "как",
        "uzbek": "qanday / qanaqa",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Wie heißt du?",
            "russian": "Как тебя зовут?",
            "uzbek": "Isming nima?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "где",
            "кто",
            "что",
            "когда",
            "почему",
            "сколько",
            "куда"
          ],
          "uzbek": [
            "qayerda",
            "kim",
            "nima",
            "qachon",
            "nima uchun",
            "qancha",
            "qayerga"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-15",
        "german": "wer",
        "russian": "кто",
        "uzbek": "kim",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Wer bist du?",
            "russian": "Кто ты?",
            "uzbek": "Sen kimsan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "как",
            "где",
            "когда",
            "что",
            "почему",
            "чей",
            "какой"
          ],
          "uzbek": [
            "qanday",
            "qayerda",
            "qachon",
            "nima",
            "nima uchun",
            "kimning",
            "qanaqa"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-16",
        "german": "wo",
        "russian": "где",
        "uzbek": "qayerda",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Wo wohnst du?",
            "russian": "Где ты живешь?",
            "uzbek": "Sen qayerda yashaysan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "кто",
            "откуда",
            "почему",
            "когда",
            "как",
            "куда",
            "что"
          ],
          "uzbek": [
            "kim",
            "qayerdan",
            "nima uchun",
            "qachon",
            "qanday",
            "qayerga",
            "nima"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-17",
        "german": "woher",
        "russian": "откуда",
        "uzbek": "qayerdan",
        "category": "Fragewörter",
        "examples": [
          {
            "german": "Woher kommst du?",
            "russian": "Откуда ты родом?",
            "uzbek": "Sen qayerdansan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "куда",
            "где",
            "когда",
            "как",
            "кто",
            "почему",
            "зачем"
          ],
          "uzbek": [
            "qayerga",
            "qayerda",
            "qachon",
            "qanday",
            "kim",
            "nima uchun",
            "nimaga"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-18",
        "german": "Das ist Herr/Frau ...",
        "russian": "Это господин/госпожа ...",
        "uzbek": "Bu janob/xonim ...",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Das ist Frau Müller.",
            "russian": "Это госпожа Мюллер.",
            "uzbek": "Bu xonim Myuller."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Я господин...",
            "Ты госпожа...",
            "Мы...",
            "Привет, ...",
            "До свидания, ...",
            "Как дела, ...",
            "Спасибо, ..."
          ],
          "uzbek": [
            "Men janob...",
            "Sen xonim...",
            "Biz...",
            "Salom, ...",
            "Xayr, ...",
            "Ishlar qalay, ...",
            "Rahmat, ..."
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-19",
        "german": "die E-Mail-Adresse",
        "russian": "адрес электронной почты",
        "uzbek": "elektron pochta manzili",
        "category": "Nomen",
        "examples": [
          {
            "german": "Hast du eine E-Mail-Adresse?",
            "russian": "У тебя есть адрес электронной почты?",
            "uzbek": "Send elektron pochta manzili bormi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "номер телефона",
            "улица",
            "дом",
            "почтовый индекс",
            "веб-сайт",
            "пароль",
            "логин"
          ],
          "uzbek": [
            "telefon raqami",
            "ko'cha",
            "uy",
            "pochta indeksi",
            "veb-sayt",
            "parol",
            "login"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-20",
        "german": "die Handynummer",
        "russian": "номер мобильного телефона",
        "uzbek": "uyali telefon raqami",
        "category": "Nomen",
        "examples": [
          {
            "german": "Meine Handynummer ist neu.",
            "russian": "Мой номер мобильного телефона новый.",
            "uzbek": "Mening uyali telefon raqamim yangi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "почта",
            "адрес",
            "город",
            "домашний телефон",
            "код страны",
            "имя",
            "фамилия"
          ],
          "uzbek": [
            "pochta",
            "manzil",
            "shahar",
            "uy telefoni",
            "mamlakat kodi",
            "ism",
            "familiya"
          ]
        },
        "level": "A1"
      },
      {
        "id": "word-21",
        "german": "die Telefonnummer",
        "russian": "номер телефона",
        "uzbek": "telefon raqami",
        "category": "Nomen",
        "examples": [
          {
            "german": "Wie ist deine Telefonnummer?",
            "russian": "Какой у тебя номер телефона?",
            "uzbek": "Telefon raqaming qanaqa?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "фамилия",
            "имя",
            "страна",
            "адрес",
            "email",
            "день рождения",
            "возраст"
          ],
          "uzbek": [
            "familiya",
            "ism",
            "mamlakat",
            "manzil",
            "email",
            "tug'ilgan kun",
            "yosh"
          ]
        },
        "level": "A1"
      }
    ]
  },
  {
    "id": "a1-intro-2",
    "title": "Länder & Sprachen",
    "description": "Herkunft, Sprachen und Begrüßungen",
    "lektionAngabe": "Lektion 1, Teil 2",
    "level": "A1",
    "progress": 0,
    "words": [
      {
        "id": "p2-1",
        "german": "Deutschland",
        "russian": "Германия",
        "uzbek": "Germaniya",
        "category": "Länder",
        "examples": [
          {
            "german": "Ich wohne in Deutschland.",
            "russian": "Я живу в Германии.",
            "uzbek": "Men Germaniyada yashayman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Австрия",
            "Швейцария",
            "Франция",
            "Испания",
            "Италия",
            "Россия",
            "США"
          ],
          "uzbek": [
            "Avstriya",
            "Shveytsariya",
            "Fransiya",
            "Ispaniya",
            "Italiya",
            "Rossiya",
            "AQSH"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-2",
        "german": "Österreich",
        "russian": "Австрия",
        "uzbek": "Avstriya",
        "category": "Länder",
        "examples": [
          {
            "german": "Wien ist in Österreich.",
            "russian": "Вена находится в Австрии.",
            "uzbek": "Vena Avstriyada."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Германия",
            "Швейцария",
            "Польша",
            "Венгрия",
            "Чехия",
            "Словакия",
            "Бельгия"
          ],
          "uzbek": [
            "Germaniya",
            "Shveytsariya",
            "Polsha",
            "Vengriya",
            "Chexiya",
            "Slovakiya",
            "Belgiya"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-3",
        "german": "die Schweiz",
        "russian": "Швейцария",
        "uzbek": "Shveytsariya",
        "category": "Länder",
        "examples": [
          {
            "german": "Bern ist die Hauptstadt der Schweiz.",
            "russian": "Берн — столица Швейцарии.",
            "uzbek": "Bern — Shveytsariya poytaxti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Швеция",
            "Германия",
            "Нидерланды",
            "Дания",
            "Норвегия",
            "Финляндия",
            "Австрия"
          ],
          "uzbek": [
            "Shvetsiya",
            "Germaniya",
            "Niderlandiya",
            "Daniya",
            "Norvegiya",
            "Finlyandiya",
            "Avstriya"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-4",
        "german": "das Land",
        "russian": "страна",
        "uzbek": "mamlakat",
        "category": "Nomen",
        "examples": [
          {
            "german": "Welches Land ist das?",
            "russian": "Какая это страна?",
            "uzbek": "Bu qaysi mamlakat?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "город",
            "деревня",
            "континент",
            "остров",
            "регион",
            "область",
            "район"
          ],
          "uzbek": [
            "shahar",
            "qishloq",
            "qit'a",
            "orol",
            "mintaqa",
            "viloyat",
            "tuman"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-5",
        "german": "kommen",
        "russian": "приходить / приезжать (быть родом)",
        "uzbek": "kelmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Woher kommen Sie?",
            "russian": "Откуда Вы родом?",
            "uzbek": "Siz qayerdan kelgansiz?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "уходить",
            "идти",
            "бежать",
            "лететь",
            "жить",
            "работать",
            "спать"
          ],
          "uzbek": [
            "ketmoq",
            "yurmoq",
            "yugurmoq",
            "uchmoq",
            "yashamoq",
            "ishlamoq",
            "uxlamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-6",
        "german": "aus",
        "russian": "из",
        "uzbek": "...dan",
        "category": "Präpositionen",
        "examples": [
          {
            "german": "Er kommt aus Spanien.",
            "russian": "Он из Испании.",
            "uzbek": "U Ispaniyadan."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "в",
            "на",
            "под",
            "над",
            "к",
            "с",
            "для"
          ],
          "uzbek": [
            "...da",
            "ustida",
            "tagida",
            "tepasida",
            "yonida",
            "bilan",
            "uchun"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-7",
        "german": "die Sprache",
        "russian": "язык (речь)",
        "uzbek": "til",
        "category": "Nomen",
        "examples": [
          {
            "german": "Die deutsche Sprache ist schwer.",
            "russian": "Немецкий язык трудный.",
            "uzbek": "Nemis tili qiyin."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "слово",
            "буква",
            "предложение",
            "книга",
            "текст",
            "голос",
            "звук"
          ],
          "uzbek": [
            "so'z",
            "harf",
            "gap",
            "kitob",
            "matn",
            "ovoz",
            "tovush"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-8",
        "german": "lernen",
        "russian": "учить / изучать",
        "uzbek": "o'rganmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich lerne Deutsch.",
            "russian": "Я учу немецкий.",
            "uzbek": "Men nemis tilini o'rganayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "преподавать",
            "забывать",
            "знать",
            "читать",
            "писать",
            "говорить",
            "слышать"
          ],
          "uzbek": [
            "o'qitmoq",
            "unutmoq",
            "bilmoq",
            "o'qimoq",
            "yozmoq",
            "gapirmoq",
            "eshitmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-9",
        "german": "sprechen (er spricht)",
        "russian": "говорить (он говорит)",
        "uzbek": "gapirmoq (u gapiradi)",
        "category": "Verben",
        "examples": [
          {
            "german": "Er spricht gut Englisch.",
            "russian": "Он хорошо говорит по-английски.",
            "uzbek": "U ingliz tilida yaxshi gapiradi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "молчать",
            "слушать",
            "слышать",
            "кричать",
            "шептать",
            "петь",
            "думать"
          ],
          "uzbek": [
            "jim turmoq",
            "tinglamoq",
            "eshitmoq",
            "baqirmoq",
            "pichirlamoq",
            "kuylamoq",
            "o'ylamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-10",
        "german": "Welche Sprachen sprechen Sie?",
        "russian": "На каких языках Вы говорите?",
        "uzbek": "Siz qaysi tillarda gaplashasiz?",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Ich spreche Deutsch und Englisch.",
            "russian": "Я говорю по-немецки и по-английски.",
            "uzbek": "Men nemis va ingliz tillarida gaplashaman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Как вас зовут?",
            "Где вы живете?",
            "Откуда вы?",
            "Сколько вам лет?",
            "Кем вы работаете?",
            "Что вы делаете?",
            "Как дела?"
          ],
          "uzbek": [
            "Ismingiz nima?",
            "Qayerda yashaysiz?",
            "Qayerdansiz?",
            "Yoshingiz nechada?",
            "Kim bo'lib ishlaysiz?",
            "Nima qilyapsiz?",
            "Ishlar qalay?"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-11",
        "german": "Deutsch",
        "russian": "немецкий язык",
        "uzbek": "nemis tili",
        "category": "Sprachen",
        "examples": [
          {
            "german": "Deutsch ist interessant.",
            "russian": "Немецкий язык интересный.",
            "uzbek": "Nemis tili qiziqarli."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Английский",
            "Французский",
            "Испанский",
            "Итальянский",
            "Русский",
            "Китайский",
            "Арабский"
          ],
          "uzbek": [
            "Ingliz tili",
            "Fransuz tili",
            "Ispan tili",
            "Italyan tili",
            "Rus tili",
            "Xitoy tili",
            "Arab tili"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-12",
        "german": "Hallo!",
        "russian": "Привет!",
        "uzbek": "Salom!",
        "category": "Grüße",
        "examples": [
          {
            "german": "Hallo, wie geht's?",
            "russian": "Привет, как дела?",
            "uzbek": "Salom, ishlar qalay?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Пока",
            "До свидания",
            "Спокойной ночи",
            "Спасибо",
            "Пожалуйста",
            "Извините",
            "Нет"
          ],
          "uzbek": [
            "Xayr",
            "Ko'rishguncha",
            "Xayrli tun",
            "Rahmat",
            "Arzimaydi",
            "Kechirasiz",
            "Yo'q"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-13",
        "german": "Guten Morgen.",
        "russian": "Доброе утро.",
        "uzbek": "Xayrli tong.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Guten Morgen, Herr Müller!",
            "russian": "Доброе утро, господин Мюллер!",
            "uzbek": "Xayrli tong, janob Myuller!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Добрый вечер",
            "Спокойной ночи",
            "До свидания",
            "Привет",
            "Как дела",
            "Спасибо",
            "Пожалуйста"
          ],
          "uzbek": [
            "Xayrli kech",
            "Xayrli tun",
            "Xayr",
            "Salom",
            "Ishlar qalay",
            "Rahmat",
            "Arzimaydi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-14",
        "german": "Guten Tag.",
        "russian": "Добрый день.",
        "uzbek": "Xayrli kun.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Guten Tag, wie kann ich helfen?",
            "russian": "Добрый день, чем могу помочь?",
            "uzbek": "Xayrli kun, qanday yordam bera olaman?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Доброе утро",
            "Спокойной ночи",
            "Пока",
            "Привет",
            "Извините",
            "Спасибо",
            "Да"
          ],
          "uzbek": [
            "Xayrli tong",
            "Xayrli tun",
            "Xayr",
            "Salom",
            "Kechirasiz",
            "Rahmat",
            "Ha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-15",
        "german": "Guten Abend.",
        "russian": "Добрый вечер.",
        "uzbek": "Xayrli kech.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Guten Abend, meine Damen und Herren.",
            "russian": "Добрый вечер, дамы и господа.",
            "uzbek": "Xayrli kech, xonimlar va janoblar."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Доброе утро",
            "Добрый день",
            "Спокойной ночи",
            "До свидания",
            "Привет",
            "Как дела",
            "Спасибо"
          ],
          "uzbek": [
            "Xayrli tong",
            "Xayrli kun",
            "Xayrli tun",
            "Xayr",
            "Salom",
            "Ishlar qalay",
            "Rahmat"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-16",
        "german": "Gute Nacht.",
        "russian": "Спокойной ночи.",
        "uzbek": "Xayrli tun.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Schlaf gut, gute Nacht!",
            "russian": "Спи хорошо, спокойной ночи!",
            "uzbek": "Yaxshi uxla, xayrli tun!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Доброе утро",
            "Добрый день",
            "Добрый вечер",
            "Привет",
            "Здравствуй",
            "Спасибо",
            "Пожалуйста"
          ],
          "uzbek": [
            "Xayrli tong",
            "Xayrli kun",
            "Xayrli kech",
            "Salom",
            "Assalomu alaykum",
            "Rahmat",
            "Arzimaydi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-17",
        "german": "Tschüs.",
        "russian": "Пока.",
        "uzbek": "Xayr.",
        "category": "Grüße",
        "examples": [
          {
            "german": "Tschüs, bis morgen!",
            "russian": "Пока, до завтра!",
            "uzbek": "Xayr, ertagacha!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Привет",
            "Здравствуй",
            "Доброе утро",
            "Добрый день",
            "Спасибо",
            "Пожалуйста",
            "Да"
          ],
          "uzbek": [
            "Salom",
            "Assalomu alaykum",
            "Xayrli tong",
            "Xayrli kun",
            "Rahmat",
            "Arzimaydi",
            "Ha"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-18",
        "german": "Ciao.",
        "russian": "Чао (Пока).",
        "uzbek": "Chao (Xayr).",
        "category": "Grüße",
        "examples": [
          {
            "german": "Ciao, mach's gut!",
            "russian": "Чао, всего хорошего!",
            "uzbek": "Chao, yaxshi qol!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Привет",
            "Доброе утро",
            "Как дела",
            "Спасибо",
            "Пожалуйста",
            "Извините",
            "Хорошо"
          ],
          "uzbek": [
            "Salom",
            "Xayrli tong",
            "Ishlar qalay",
            "Rahmat",
            "Arzimaydi",
            "Kechirasiz",
            "Yaxshi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-19",
        "german": "Bis bald!",
        "russian": "До скорого!",
        "uzbek": "Tez orada ko'rishguncha!",
        "category": "Grüße",
        "examples": [
          {
            "german": "Wir sehen uns. Bis bald!",
            "russian": "Увидимся. До скорого!",
            "uzbek": "Ko'rishamiz. Tez orada ko'rishguncha!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Прощай",
            "Никогда",
            "Вчера",
            "Сегодня",
            "Привет",
            "Доброе утро",
            "Спасибо"
          ],
          "uzbek": [
            "Alvido",
            "Hech qachon",
            "Kecha",
            "Bugun",
            "Salom",
            "Xayrli tong",
            "Rahmat"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-20",
        "german": "Auf Wiedersehen.",
        "russian": "До свидания.",
        "uzbek": "Ko'rishguncha (Rasmiy xayrlashuv).",
        "category": "Grüße",
        "examples": [
          {
            "german": "Auf Wiedersehen, Herr Schmidt.",
            "russian": "До свидания, господин Шмидт.",
            "uzbek": "Ko'rishguncha, janob Shmidt."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Привет",
            "Здравствуй",
            "Доброе утро",
            "Добрый день",
            "Добрый вечер",
            "Спасибо",
            "Пожалуйста"
          ],
          "uzbek": [
            "Salom",
            "Assalomu alaykum",
            "Xayrli tong",
            "Xayrli kun",
            "Xayrli kech",
            "Rahmat",
            "Arzimaydi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-21",
        "german": "Wie geht's?",
        "russian": "Как дела?",
        "uzbek": "Ishlar qalay?",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Hallo Anna, wie geht's?",
            "russian": "Привет, Анна, как дела?",
            "uzbek": "Salom Anna, ishlar qalay?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Кто это?",
            "Где ты?",
            "Что это?",
            "Который час?",
            "Сколько стоит?",
            "Почему?",
            "Куда идешь?"
          ],
          "uzbek": [
            "Bu kim?",
            "Qayerdasan?",
            "Bu nima?",
            "Soat necha?",
            "Necha pul turadi?",
            "Nima uchun?",
            "Qayerga ketyapsan?"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-22",
        "german": "Sehr gut.",
        "russian": "Очень хорошо.",
        "uzbek": "Juda yaxshi.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Mir geht es sehr gut.",
            "russian": "У меня всё очень хорошо.",
            "uzbek": "Menda hammasi juda yaxshi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Плохо",
            "Ужасно",
            "Так себе",
            "Не очень",
            "Нормально",
            "Грустно",
            "Скучно"
          ],
          "uzbek": [
            "Yomon",
            "Dahshatli",
            "O'rtacha",
            "Unchalik emas",
            "Normal",
            "Xafa",
            "Zerikarli"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-23",
        "german": "Danke, gut.",
        "russian": "Спасибо, хорошо.",
        "uzbek": "Rahmat, yaxshi.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Und dir? - Danke, gut.",
            "russian": "А у тебя? - Спасибо, хорошо.",
            "uzbek": "Sendachi? - Rahmat, yaxshi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Пожалуйста, нет",
            "Извините, плохо",
            "До свидания",
            "Привет",
            "Доброе утро",
            "Не знаю",
            "Может быть"
          ],
          "uzbek": [
            "Arzimaydi, yo'q",
            "Kechirasiz, yomon",
            "Xayr",
            "Salom",
            "Xayrli tong",
            "Bilmayman",
            "Balki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p2-24",
        "german": "Ganz gut.",
        "russian": "Вполне хорошо / Неплохо.",
        "uzbek": "Yomon emas / Tuzuk.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Wie geht es Ihnen? - Ganz gut.",
            "russian": "Как Ваши дела? - Неплохо.",
            "uzbek": "Ishlaringiz qalay? - Yomon emas."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Очень плохо",
            "Ужасно",
            "Болен",
            "Устал",
            "Голоден",
            "Злой",
            "Сонный"
          ],
          "uzbek": [
            "Juda yomon",
            "Dahshatli",
            "Kasal",
            "Charchagan",
            "Och",
            "Jahldor",
            "Uyqusiragan"
          ]
        },
        "level": "A1"
      }
    ]
  },
  {
    "id": "a1-intro-3",
    "title": "Zahlen & Kommunikation",
    "description": "Zahlen 0-20 und Kursraumsprache",
    "lektionAngabe": "Lektion 1, Teil 3",
    "level": "A1",
    "progress": 0,
    "words": [
      {
        "id": "p3-1",
        "german": "die Zahl",
        "russian": "число",
        "uzbek": "son",
        "category": "Nomen",
        "examples": [
          {
            "german": "Nennen Sie eine Zahl.",
            "russian": "Назовите число.",
            "uzbek": "Son ayting."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "буква",
            "слово",
            "фраза",
            "текст",
            "книга",
            "страница",
            "ручка"
          ],
          "uzbek": [
            "harf",
            "so'z",
            "ibor",
            "matn",
            "kitob",
            "sahifa",
            "ruchka"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-2",
        "german": "null",
        "russian": "ноль",
        "uzbek": "nol",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Null Fehler.",
            "russian": "Ноль ошибок.",
            "uzbek": "Nol xato."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "один",
            "два",
            "три",
            "десять",
            "сто",
            "тысяча",
            "миллион"
          ],
          "uzbek": [
            "bir",
            "ikki",
            "uch",
            "o'n",
            "yuz",
            "ming",
            "million"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-3",
        "german": "eins",
        "russian": "один",
        "uzbek": "bir",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Nummer eins.",
            "russian": "Номер один.",
            "uzbek": "Birinchi raqam."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "два",
            "три",
            "четыре",
            "пять",
            "ноль",
            "десять",
            "двадцать"
          ],
          "uzbek": [
            "ikki",
            "uch",
            "to'rt",
            "besh",
            "nol",
            "o'n",
            "yigirma"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-4",
        "german": "zwei",
        "russian": "два",
        "uzbek": "ikki",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Zwei Euro, bitte.",
            "russian": "Два евро, пожалуйста.",
            "uzbek": "Ikki yevro, iltimos."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "один",
            "три",
            "четыре",
            "шесть",
            "восемь",
            "десять",
            "двенадцать"
          ],
          "uzbek": [
            "bir",
            "uch",
            "to'rt",
            "olti",
            "sakkiz",
            "o'n",
            "o'n ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-5",
        "german": "drei",
        "russian": "три",
        "uzbek": "uch",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Aller guten Dinge sind drei.",
            "russian": "Бог троицу любит (посл.).",
            "uzbek": "Uch marta sinab ko'rish kerak (maqol)."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "один",
            "два",
            "четыре",
            "пять",
            "семь",
            "девять",
            "одиннадцать"
          ],
          "uzbek": [
            "bir",
            "ikki",
            "to'rt",
            "besh",
            "yetti",
            "to'qqiz",
            "o'n bir"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-6",
        "german": "vier",
        "russian": "четыре",
        "uzbek": "to'rt",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Das Auto hat vier Räder.",
            "russian": "У машины четыре колеса.",
            "uzbek": "Mashinaning to'rtta g'ildiragi bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "два",
            "три",
            "пять",
            "шесть",
            "восемь",
            "десять",
            "сорок"
          ],
          "uzbek": [
            "ikki",
            "uch",
            "besh",
            "olti",
            "sakkiz",
            "o'n",
            "qirq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-7",
        "german": "fünf",
        "russian": "пять",
        "uzbek": "besh",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Gib mir fünf!",
            "russian": "Дай пять!",
            "uzbek": "Besh tashla!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "три",
            "четыре",
            "шесть",
            "семь",
            "пятнадцать",
            "пятьдесят",
            "сто"
          ],
          "uzbek": [
            "uch",
            "to'rt",
            "olti",
            "yetti",
            "o'n besh",
            "ellik",
            "yuz"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-8",
        "german": "sechs",
        "russian": "шесть",
        "uzbek": "olti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Ich habe sechs Äpfel.",
            "russian": "У меня шесть яблок.",
            "uzbek": "Menda oltita olma bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "четыре",
            "пять",
            "семь",
            "восемь",
            "шестнадцать",
            "шестьдесят",
            "ноль"
          ],
          "uzbek": [
            "to'rt",
            "besh",
            "yetti",
            "sakkiz",
            "o'n olti",
            "oltmish",
            "nol"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-9",
        "german": "sieben",
        "russian": "семь",
        "uzbek": "yetti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Die Woche hat sieben Tage.",
            "russian": "В неделе семь дней.",
            "uzbek": "Haftada yetti kun bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "пять",
            "шесть",
            "восемь",
            "девять",
            "семнадцать",
            "семьдесят",
            "сто"
          ],
          "uzbek": [
            "besh",
            "olti",
            "sakkiz",
            "to'qqiz",
            "o'n yetti",
            "yetmish",
            "yuz"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-10",
        "german": "acht",
        "russian": "восемь",
        "uzbek": "sakkiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Wir treffen uns um acht.",
            "russian": "Мы встречаемся в восемь.",
            "uzbek": "Biz soat sakkizda uchrashamiz."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "шесть",
            "семь",
            "девять",
            "десять",
            "восемнадцать",
            "восемьдесят",
            "два"
          ],
          "uzbek": [
            "olti",
            "yetti",
            "to'qqiz",
            "o'n",
            "o'n sakkiz",
            "sakson",
            "ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-11",
        "german": "neun",
        "russian": "девять",
        "uzbek": "to'qqiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Ich bin neun Jahre alt.",
            "russian": "Мне девять лет.",
            "uzbek": "Men to'qqiz yoshdaman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "семь",
            "восемь",
            "десять",
            "одиннадцать",
            "девятнадцать",
            "девяносто",
            "три"
          ],
          "uzbek": [
            "yetti",
            "sakkiz",
            "o'n",
            "o'n bir",
            "o'n to'qqiz",
            "to'qson",
            "uch"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-12",
        "german": "zehn",
        "russian": "десять",
        "uzbek": "o'n",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Zählen Sie bis zehn.",
            "russian": "Посчитайте до десяти.",
            "uzbek": "O'ngacha sanang."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "восемь",
            "девять",
            "одиннадцать",
            "двенадцать",
            "двадцать",
            "сто",
            "ноль"
          ],
          "uzbek": [
            "sakkiz",
            "to'qqiz",
            "o'n bir",
            "o'n ikki",
            "yigirma",
            "yuz",
            "nol"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-13",
        "german": "elf",
        "russian": "одиннадцать",
        "uzbek": "o'n bir",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Es ist elf Uhr.",
            "russian": "Сейчас одиннадцать часов.",
            "uzbek": "Soat o'n bir."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "десять",
            "двенадцать",
            "тринадцать",
            "двадцать",
            "один",
            "два",
            "три"
          ],
          "uzbek": [
            "o'n",
            "o'n ikki",
            "o'n uch",
            "yigirma",
            "bir",
            "ikki",
            "uch"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-14",
        "german": "zwölf",
        "russian": "двенадцать",
        "uzbek": "o'n ikki",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Ein Jahr hat zwölf Monate.",
            "russian": "В году двенадцать месяцев.",
            "uzbek": "Bir yilda o'n ikki oy bor."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "одиннадцать",
            "тринадцать",
            "четырнадцать",
            "двадцать",
            "два",
            "десять",
            "шесть"
          ],
          "uzbek": [
            "o'n bir",
            "o'n uch",
            "o'n to'rt",
            "yigirma",
            "ikki",
            "o'n",
            "olti"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-15",
        "german": "dreizehn",
        "russian": "тринадцать",
        "uzbek": "o'n uch",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Dreizehn ist meine Glückszahl.",
            "russian": "Тринадцать - мое счастливое число.",
            "uzbek": "O'n uch - mening baxtli raqamim."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "двенадцать",
            "четырнадцать",
            "пятнадцать",
            "тридцать",
            "три",
            "десять",
            "один"
          ],
          "uzbek": [
            "o'n ikki",
            "o'n to'rt",
            "o'n besh",
            "o'ttiz",
            "uch",
            "o'n",
            "bir"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-16",
        "german": "vierzehn",
        "russian": "четырнадцать",
        "uzbek": "o'n to'rt",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Er ist vierzehn Jahre alt.",
            "russian": "Ему четырнадцать лет.",
            "uzbek": "U o'n to'rt yoshda."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "тринадцать",
            "пятнадцать",
            "шестнадцать",
            "сорок",
            "четыре",
            "десять",
            "два"
          ],
          "uzbek": [
            "o'n uch",
            "o'n besh",
            "o'n olti",
            "qirq",
            "to'rt",
            "o'n",
            "ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-17",
        "german": "fünfzehn",
        "russian": "пятнадцать",
        "uzbek": "o'n besh",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Das dauert fünfzehn Minuten.",
            "russian": "Это займет пятнадцать минут.",
            "uzbek": "Bu o'n besh daqiqa davom etadi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "четырнадцать",
            "шестнадцать",
            "семнадцать",
            "пятьдесят",
            "пять",
            "десять",
            "три"
          ],
          "uzbek": [
            "o'n to'rt",
            "o'n olti",
            "o'n yetti",
            "ellik",
            "besh",
            "o'n",
            "uch"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-18",
        "german": "sechzehn",
        "russian": "шестнадцать",
        "uzbek": "o'n olti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Sie ist sechzehn.",
            "russian": "Ей шестнадцать.",
            "uzbek": "U o'n oltida."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "пятнадцать",
            "семнадцать",
            "восемнадцать",
            "шестьдесят",
            "шесть",
            "десять",
            "четыре"
          ],
          "uzbek": [
            "o'n besh",
            "o'n yetti",
            "o'n sakkiz",
            "oltmish",
            "olti",
            "o'n",
            "to'rt"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-19",
        "german": "siebzehn",
        "russian": "семнадцать",
        "uzbek": "o'n yetti",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Nummer siebzehn, bitte.",
            "russian": "Номер семнадцать, пожалуйста.",
            "uzbek": "O'n yettinchi raqam, iltimos."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "шестнадцать",
            "восемнадцать",
            "девятнадцать",
            "семьдесят",
            "семь",
            "десять",
            "пять"
          ],
          "uzbek": [
            "o'n olti",
            "o'n sakkiz",
            "o'n to'qqiz",
            "yetmish",
            "yetti",
            "o'n",
            "besh"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-20",
        "german": "achtzehn",
        "russian": "восемнадцать",
        "uzbek": "o'n sakkiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Mit achtzehn ist man erwachsen.",
            "russian": "В восемнадцать лет человек становится взрослым.",
            "uzbek": "O'n sakkiz yoshda inson voyaga yetadi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "семнадцать",
            "девятнадцать",
            "двадцать",
            "восемьдесят",
            "восемь",
            "десять",
            "шесть"
          ],
          "uzbek": [
            "o'n yetti",
            "o'n to'qqiz",
            "yigirma",
            "sakson",
            "sakkiz",
            "o'n",
            "olti"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-21",
        "german": "neunzehn",
        "russian": "девятнадцать",
        "uzbek": "o'n to'qqiz",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Es kostet neunzehn Euro.",
            "russian": "Это стоит девятнадцать евро.",
            "uzbek": "Bu o'n to'qqiz yevro turadi."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "восемнадцать",
            "двадцать",
            "девяносто",
            "девять",
            "десять",
            "семнадцать",
            "один"
          ],
          "uzbek": [
            "o'n sakkiz",
            "yigirma",
            "to'qson",
            "to'qqiz",
            "o'n",
            "o'n yetti",
            "bir"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-22",
        "german": "zwanzig",
        "russian": "двадцать",
        "uzbek": "yigirma",
        "category": "Zahlen",
        "examples": [
          {
            "german": "Zwanzig Minuten später.",
            "russian": "Двадцать минут спустя.",
            "uzbek": "Yigirma daqiqadan so'ng."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "девятнадцать",
            "десять",
            "два",
            "тридцать",
            "сорок",
            "сто",
            "двенадцать"
          ],
          "uzbek": [
            "o'n to'qqiz",
            "o'n",
            "ikki",
            "o'ttiz",
            "qirq",
            "yuz",
            "o'n ikki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-23",
        "german": "fragen",
        "russian": "спрашивать",
        "uzbek": "so'ramoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Darf ich etwas fragen?",
            "russian": "Можно мне кое-что спросить?",
            "uzbek": "Biror narsa so'rasam maylimi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "отвечать",
            "говорить",
            "молчать",
            "слушать",
            "читать",
            "писать",
            "понимать"
          ],
          "uzbek": [
            "javob bermoq",
            "gapirmoq",
            "jim turmoq",
            "tinglamoq",
            "o'qimoq",
            "yozmoq",
            "tushunmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-24",
        "german": "die Antwort",
        "russian": "ответ",
        "uzbek": "javob",
        "category": "Nomen",
        "examples": [
          {
            "german": "Die Antwort ist richtig.",
            "russian": "Ответ правильный.",
            "uzbek": "Javob to'g'ri."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "вопрос",
            "проблема",
            "задача",
            "текст",
            "слово",
            "буква",
            "ошибка"
          ],
          "uzbek": [
            "savol",
            "muammo",
            "vazifa",
            "matn",
            "so'z",
            "harf",
            "xato"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-25",
        "german": "hören",
        "russian": "слышать / слушать",
        "uzbek": "eshitmoq / tinglamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Ich höre Musik.",
            "russian": "Я слушаю музыку.",
            "uzbek": "Men musiqa tinglayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "видеть",
            "смотреть",
            "говорить",
            "петь",
            "танцевать",
            "играть",
            "спать"
          ],
          "uzbek": [
            "ko'rmoq",
            "qaramoq",
            "gapirmoq",
            "kuylamoq",
            "raqsga tushmoq",
            "o'ynamoq",
            "uxlamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-26",
        "german": "lesen (er liest)",
        "russian": "читать (он читает)",
        "uzbek": "o'qimoq (u o'qiydi)",
        "category": "Verben",
        "examples": [
          {
            "german": "Er liest ein Buch.",
            "russian": "Он читает книгу.",
            "uzbek": "U kitob o'qiyapti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "писать",
            "рисовать",
            "говорить",
            "слушать",
            "есть",
            "пить",
            "бежать"
          ],
          "uzbek": [
            "yozmoq",
            "chizmoq",
            "gapirmoq",
            "tinglamoq",
            "yemoq",
            "ichmoq",
            "yugurmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-27",
        "german": "machen",
        "russian": "делать",
        "uzbek": "qilmoq / bajarmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Was machst du?",
            "russian": "Что ты делаешь?",
            "uzbek": "Nima qilyapsan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "ничего не делать",
            "спать",
            "лежать",
            "сидеть",
            "стоять",
            "идти",
            "смотреть"
          ],
          "uzbek": [
            "hech narsa qilmaslik",
            "uxlamoq",
            "yotmoq",
            "o'tirmoq",
            "turmoq",
            "yurmoq",
            "qaramoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-28",
        "german": "notieren",
        "russian": "записывать / отмечать",
        "uzbek": "yozib olmoq / qayd qilmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Bitte notieren Sie die Nummer.",
            "russian": "Пожалуйста, запишите номер.",
            "uzbek": "Iltimos, raqamni yozib oling."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "стирать",
            "забывать",
            "говорить",
            "читать",
            "думать",
            "считать",
            "спрашивать"
          ],
          "uzbek": [
            "o'chirmoq",
            "unutmoq",
            "gapirmoq",
            "o'qimoq",
            "o'ylamoq",
            "sanamoq",
            "so'ramoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-29",
        "german": "raten (er rät)",
        "russian": "гадать / советовать (он гадает)",
        "uzbek": "topishmoq / maslahat bermoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Raten Sie mal!",
            "russian": "Угадайте-ка!",
            "uzbek": "Qani topingchi!"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "знать",
            "учить",
            "понимать",
            "видеть",
            "слышать",
            "делать",
            "идти"
          ],
          "uzbek": [
            "bilmoq",
            "o'rganmoq",
            "tushunmoq",
            "ko'rmoq",
            "eshitmoq",
            "qilmoq",
            "bormoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-30",
        "german": "sagen",
        "russian": "говорить / сказать",
        "uzbek": "aytmoq / demoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Was sagst du?",
            "russian": "Что ты говоришь?",
            "uzbek": "Nima deyapsan?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "молчать",
            "слушать",
            "кричать",
            "петь",
            "писать",
            "читать",
            "думать"
          ],
          "uzbek": [
            "jim turmoq",
            "tinglamoq",
            "baqirmoq",
            "kuylamoq",
            "yozmoq",
            "o'qimoq",
            "o'ylamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-31",
        "german": "sammeln",
        "russian": "собирать / коллекционировать",
        "uzbek": "yig'moq / to'plamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Wir sammeln Ideen.",
            "russian": "Мы собираем идеи.",
            "uzbek": "Biz g'oyalarni yig'yapmiz."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "разбрасывать",
            "терять",
            "искать",
            "находить",
            "покупать",
            "продавать",
            "дарить"
          ],
          "uzbek": [
            "sochmoq",
            "yo'qotmoq",
            "qidirmoq",
            "topmoq",
            "sotib olmoq",
            "sotmoq",
            "sovg'a qilmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-32",
        "german": "schreiben",
        "russian": "писать",
        "uzbek": "yozmoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Er schreibt eine E-Mail.",
            "russian": "Он пишет электронное письмо.",
            "uzbek": "U elektron xat yozmoqda."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "читать",
            "стирать",
            "говорить",
            "слушать",
            "смотреть",
            "рисовать",
            "играть"
          ],
          "uzbek": [
            "o'qimoq",
            "o'chirmoq",
            "gapirmoq",
            "tinglamoq",
            "qaramoq",
            "chizmoq",
            "o'ynamoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-33",
        "german": "spielen",
        "russian": "играть",
        "uzbek": "o'ynamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Kinder spielen im Garten.",
            "russian": "Дети играют в саду.",
            "uzbek": "Bolalar bog'da o'ynashyapti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "работать",
            "учиться",
            "спать",
            "есть",
            "плакать",
            "сидеть",
            "стоять"
          ],
          "uzbek": [
            "ishlamoq",
            "o'qimoq",
            "uxlamoq",
            "yemoq",
            "yig'lamoq",
            "o'tirmoq",
            "turmoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-34",
        "german": "zuordnen",
        "russian": "соотносить / назначать",
        "uzbek": "moslashtirmoq / belgilamoq",
        "category": "Verben",
        "examples": [
          {
            "german": "Bitte ordnen Sie die Bilder zu.",
            "russian": "Пожалуйста, соотнесите картинки.",
            "uzbek": "Iltimos, rasmlarni moslashtiring."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "путать",
            "мешать",
            "ломать",
            "строить",
            "рисовать",
            "писать",
            "читать"
          ],
          "uzbek": [
            "adashmoq",
            "aralashtirmoq",
            "sindirmoq",
            "qurmoq",
            "chizmoq",
            "yozmoq",
            "o'qimoq"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-35",
        "german": "der Partner",
        "russian": "партнер",
        "uzbek": "sherik / hamkor",
        "category": "Nomen",
        "examples": [
          {
            "german": "Arbeiten Sie mit einem Partner.",
            "russian": "Работайте с партнером.",
            "uzbek": "Sherik bilan ishlang."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "враг",
            "учитель",
            "ученик",
            "директор",
            "сосед",
            "друг",
            "гость"
          ],
          "uzbek": [
            "dushman",
            "o'qituvchi",
            "o'quvchi",
            "direktor",
            "qo'shni",
            "do'st",
            "mehmon"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-36",
        "german": "die Partnerin",
        "russian": "партнерша",
        "uzbek": "sherik (ayol)",
        "category": "Nomen",
        "examples": [
          {
            "german": "Suchen Sie eine Partnerin.",
            "russian": "Найдите партнершу.",
            "uzbek": "Sherik toping."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "враг",
            "учительница",
            "ученица",
            "подруга",
            "соседка",
            "мать",
            "сестра"
          ],
          "uzbek": [
            "dushman",
            "o'qituvchi",
            "o'quvchi",
            "dugona",
            "qo'shni",
            "ona",
            "opa-singil"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-37",
        "german": "die Person",
        "russian": "человек / персона",
        "uzbek": "shaxs / kishi",
        "category": "Nomen",
        "examples": [
          {
            "german": "Eine Person fehlt.",
            "russian": "Одного человека не хватает.",
            "uzbek": "Bir kishi yetishmayapti."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "животное",
            "вещь",
            "предмет",
            "место",
            "время",
            "день",
            "ночь"
          ],
          "uzbek": [
            "hayvon",
            "narsa",
            "buyum",
            "joy",
            "vaqt",
            "kun",
            "tun"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-38",
        "german": "der Text",
        "russian": "текст",
        "uzbek": "matn",
        "category": "Nomen",
        "examples": [
          {
            "german": "Lesen Sie den Text.",
            "russian": "Прочитайте текст.",
            "uzbek": "Matnni o'qing."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "картинка",
            "видео",
            "аудио",
            "слово",
            "буква",
            "число",
            "цвет"
          ],
          "uzbek": [
            "rasm",
            "video",
            "audio",
            "so'z",
            "harf",
            "son",
            "rang"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-39",
        "german": "das Wort",
        "russian": "слово",
        "uzbek": "so'z",
        "category": "Nomen",
        "examples": [
          {
            "german": "Ich verstehe das Wort nicht.",
            "russian": "Я не понимаю это слово.",
            "uzbek": "Men bu so'zni tushunmayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "предложение",
            "буква",
            "текст",
            "книга",
            "язык",
            "речь",
            "звук"
          ],
          "uzbek": [
            "gap",
            "harf",
            "matn",
            "kitob",
            "til",
            "nutq",
            "tovush"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-40",
        "german": "Entschuldigung, noch einmal, bitte.",
        "russian": "Извините, еще раз, пожалуйста.",
        "uzbek": "Kechirasiz, yana bir marta, iltimos.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Ich habe das nicht gehört. Entschuldigung, noch einmal, bitte.",
            "russian": "Я не расслышал. Извините, еще раз, пожалуйста.",
            "uzbek": "Men eshitmadim. Kechirasiz, yana bir marta, iltimos."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Спасибо, все понятно",
            "До свидания",
            "Привет",
            "Как дела",
            "Мне все равно",
            "Я знаю",
            "Хорошо"
          ],
          "uzbek": [
            "Rahmat, hammasi tushunarli",
            "Xayr",
            "Salom",
            "Ishlar qalay",
            "Baribir menga",
            "Men bilaman",
            "Yaxshi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-41",
        "german": "Wie bitte?",
        "russian": "Простите? / Что вы сказали?",
        "uzbek": "Nima dedingiz? / Kechirasiz?",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Wie bitte? Können Sie das wiederholen?",
            "russian": "Простите? Вы можете повторить?",
            "uzbek": "Nima dedingiz? Qaytarib yubora olasizmi?"
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Да",
            "Нет",
            "Спасибо",
            "Пожалуйста",
            "Привет",
            "Пока",
            "Хорошо"
          ],
          "uzbek": [
            "Ha",
            "Yo'q",
            "Rahmat",
            "Arzimaydi",
            "Salom",
            "Xayr",
            "Yaxshi"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-42",
        "german": "Das verstehe ich nicht.",
        "russian": "Я это не понимаю.",
        "uzbek": "Men buni tushunmayapman.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Das Wort ist neu. Das verstehe ich nicht.",
            "russian": "Это слово новое. Я это не понимаю.",
            "uzbek": "Bu so'z yangi. Men buni tushunmayapman."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Я все понимаю",
            "Это легко",
            "Я знаю",
            "Конечно",
            "Да",
            "Нет",
            "Возможно"
          ],
          "uzbek": [
            "Men hammasini tushunyapman",
            "Bu oson",
            "Men bilaman",
            "Albatta",
            "Ha",
            "Yo'q",
            "Balki"
          ]
        },
        "level": "A1"
      },
      {
        "id": "p3-43",
        "german": "Bitte ein bisschen langsamer.",
        "russian": "Пожалуйста, немного помедленнее.",
        "uzbek": "Iltimos, sal sekinroq.",
        "category": "Redewendungen",
        "examples": [
          {
            "german": "Sie sprechen sehr schnell. Bitte ein bisschen langsamer.",
            "russian": "Вы говорите очень быстро. Пожалуйста, немного помедленнее.",
            "uzbek": "Siz juda tez gapiryapsiz. Iltimos, sal sekinroq."
          }
        ],
        "multipleChoiceOptions": {
          "russian": [
            "Быстрее, пожалуйста",
            "Громче, пожалуйста",
            "Тише, пожалуйста",
            "Стоп",
            "Давай",
            "Хорошо",
            "Спасибо"
          ],
          "uzbek": [
            "Tezroq, iltimos",
            "Balandroq, iltimos",
            "Pastrog, iltimos",
            "To'xta",
            "Qani",
            "Yaxshi",
            "Rahmat"
          ]
        },
        "level": "A1"
      }
    ]
  }
];

export const levelsData: LevelData[] = [
  {
    level: 'A1',
    title: 'Anfänger',
    description: 'Grundlegende Wörter des täglichen Lebens',
    color: 'bg-green-500',
    topicStations: [
      {
        id: 'a1-intro-station',
        title: 'Einführung',
        description: 'Die ersten Schritte in Deutsch',
        icon: '👋',
        lernPakete: a1LernPakete
      }
    ],
    lernPakete: a1LernPakete
  },
  {
    level: 'A2',
    title: 'Grundkenntnisse', 
    description: 'Erweiterte Alltagssprache',
    color: 'bg-blue-500',
    topicStations: [],
    lernPakete: []
  },
  {
    level: 'B1',
    title: 'Mittelstufe',
    description: 'Komplexere Themen und Meinungsäußerung', 
    color: 'bg-yellow-500',
    topicStations: [],
    lernPakete: []
  },
  {
    level: 'B2',
    title: 'Selbstständig',
    description: 'Abstrakte Themen und Fachsprache',
    color: 'bg-orange-500',
    topicStations: [],
    lernPakete: []
  },
  {
    level: 'C1',
    title: 'Fortgeschritten',
    description: 'Komplexe Texte und Fachterminologie',
    color: 'bg-red-500', 
    topicStations: [],
    lernPakete: []
  }
];