export const ALPHABET = [
  ' ',
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '0',
  'Ā',
  '!',
  '"',
  '#',
  '$',
  '&',
  "'",
  '(',
  ')',
  '+',
  ',',
  '-',
  '.',
  ':',
  '?',
] as const

export type Character = (typeof ALPHABET)[number]

const characterMap = new Map<string, Character>(ALPHABET.map((c) => [c, c]))

export const toCharacter = (character: string): Character => {
  const c = character.toUpperCase().charAt(0)
  return characterMap.get(c) ?? ' '
}

export const nextCharacter = (character: Character): Character => {
  const index = ALPHABET.indexOf(character)
  return ALPHABET[(index + 1) % ALPHABET.length] ?? ' '
}
