export const CTA_READING_DURATION_MS = 7000
export const CTA_WORD_FADE_MS = 240

const phrases = [
  'SUA MARCA APARECE.',
  'MAS FAZ O CLIENTE ESCOLHER VOCÊ?',
  'Audiovisual, posicionamento e tráfego para transformar atenção em interesse pelo seu negócio.',
  'Sua marca pode ser a próxima.',
  'Faça parte da Medrix.',
]

const words = phrases.map(phrase => phrase.split(' '))
const pause = 200
const count = words.reduce((total, group) => total + group.length, 0)
const step = (CTA_READING_DURATION_MS - CTA_WORD_FADE_MS - pause * (words.length - 1)) / (count - 1)
let index = 0

/** A shared schedule keeps desktop/mobile arcs and body copy on one seven-second clock. */
export const CTA_READING_GROUPS = words.map((group, groupIndex) => group.map(text => ({
  text,
  delay: Math.round(index++ * step + groupIndex * pause),
  highlight: ['ESCOLHER', 'atenção', 'interesse'].includes(text),
})))
