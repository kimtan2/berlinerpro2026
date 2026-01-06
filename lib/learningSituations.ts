// Learning situations for Status 1 exercises
export interface Situation {
  uzbek: string;
  russian: string;
}

export const learningSituations: { [key: string]: Situation } = {
  // Animals
  'der Hund': {
    uzbek: "Ko'chada ketayotib, yoningizdan juda yoqimli it o'tib qoladi. Siz do'stingizga bu hayvon haqida nemis tilida gapirmoqchisiz. 'It' so'zini nemis tilida qanday aytardingiz?",
    russian: "Вы идёте по улице, мимо вас пробегает очень милая собака. Вы хотите рассказать о ней другу по-немецки. Как бы вы сказали по-немецки «собака»?"
  },
  'die Katze': {
    uzbek: "Uyda yumshoq, miyovlaydigan jonzot yoningizga kelib, tizzangizga chiqadi. Siz uni erkalab, nemis tilida tilga olmoqchisiz. 'Mushuk' so'zini nemis tilida qanday aytardingiz?",
    russian: "Дома к вам подходит мягкое животное, оно мяукает и запрыгивает к вам на колени. Вы гладите его и хотите назвать его по-немецки. Как бы вы сказали по-немецки «кошка»?"
  },
  // Adding placeholder for generic situations to avoid empty lookup issues in demo
  'default': {
    uzbek: "Bu so'zni nemis tilida qanday aytardingiz?",
    russian: "Как бы вы сказали это слово по-немецки?"
  }
};