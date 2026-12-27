/*
 * This file contains the Map of word --> term substitutions.
 */

/* exported sortedWordMap */

let dictionary = new Map();
dictionary.set('Sabra', '❌Sabra❌')
dictionary.set('Puma', '❌Puma❌')
dictionary.set('Caterpillar Inc', '❌Caterpillar Inc❌')
dictionary.set('Caterpillar', '❌Caterpillar❌')
dictionary.set('Hewlett Packard', '❌Hewlett Packard❌')
dictionary.set('HP', '❌HP❌')
dictionary.set('Ahava', '❌Ahava❌')
dictionary.set('SodaStream', '❌SodaStream❌')
dictionary.set('Siemens', '❌Siemens❌')
dictionary.set('AXA', '❌AXA❌')
dictionary.set('Starbucks', '❌Starbucks❌')
dictionary.set('Marvel', '❌Marvel❌')
dictionary.set('Elbit', '❌Elbit❌')
dictionaty.set('Delta Galil','❌Delta Galil❌')
dictionary.set('Agrexco', '❌Agrexco❌')
dictionary.set('Nestlé', '❌Nestlé❌')
dictionary.set('McDonald's', '❌McDonald's❌')
dictionary.set('Coca-Cola', '❌Coca-Cola❌')
dictionary.set('Fanta', '❌Fanta❌')
dictionary.set('Schweppes', '❌Schweppes❌')
dictionary.set('Danone', '❌Danone❌')
dictionary.set('Evian', '❌Evian❌')
dictionary.set('Motorola', '❌Motorola❌')
dictionary.set('Intel', '❌Intel❌')
dictionary.set('Victoria's Secret', '❌Victoria's Secret❌')
dictionary.set('Calvin Klein', '❌Calvin Klein❌')
dictionary.set('Hugo Boss', '❌Hugo Boss❌')
dictionary.set('Tommy Hilfiger', '❌Tommy Hilfiger❌')
dictionary.set('Nike', 'Nike')
dictionary.set('Adidas', 'Adidas')
dictionary.set('Playtex', '❌Playtex❌')
dictionary.set('Gap', '❌Gap❌')
dictionary.set('DKNY', '❌DKNY❌')
dictionary.set('Levi Strauss', '❌Levi Strauss❌')
dictionary.set('Levi's', '❌Levi's'❌')
dictionary.set('Celio', '❌Celio❌')
dictionary.set('Timberland', '❌Timberland❌')
dictionary.set('Marks & Spencer', '❌Marks & Spencer❌')
dictionary.set('Inditex', '❌Inditex❌')
dictionary.set('Revlon', 'Revlon')
dictionary.set('Sephora', 'Sephora')
dictionary.set('Premier', 'Premier')
dictionary.set('The Body Shop', '❌The Body Shop❌')
dictionary.set('Garnier', 'Garnier')
dictionary.set('L'Oréal', '❌L'Oréal❌')
dictionary.set('Vichy', 'Vichy')
dictionary.set('Lancome', 'Lancome')
dictionary.set('Cacharel', '❌Cacharel❌')
dictionary.set('Biotherm', '❌Biotherm❌')
dictionary.set('La Roche-Posay', '❌La Roche-Posay❌')
dictionary.set('Maybelline', '❌Maybelline❌')
dictionary.set('Helena Rubinstein', '❌Helena Rubinstein❌')
dictionary.set('Johnson & Johnson', '❌Johnson & Johnson❌')
dictionary.set('Estée Lauder', '❌Estée Lauder❌')
dictionary.set('Epilady', '❌Epilady❌')
dictionary.set('Imaginarium', '❌Imaginarium❌')
dictionary.set('Rummikub', '❌Rummikub❌')
dictionary.set('Teva', '❌Teva❌')
dictionary.set('Stanley', '❌Stanley❌')
dictionary.set('Carrefour', '❌Carrefour❌')
dictionary.set('Microsoft', '❌Microsoft❌')
dictionary.set('Azure', '❌Azure❌')
dictionary.set('Google', '❌Google❌')
dictionary.set('Altice', '❌Altice❌')
dictionary.set('JCB Bamford Excavators', '❌JCB Bamford Excavators❌')
dictionary.set('Delek Group', '❌Delek Group❌')
dictionary.set('Airbnb', '❌Airbnb❌')
dictionary.set('Booking.com', '❌Booking.com❌')
dictionary.set('Re/Max', '❌Re/Max❌')
dictionary.set('Remax', '❌Remax❌')
dictionary.set('Cisco', '❌Cisco❌')

/*
 * After all the dictionary entries have been set, sort them by length.
 *
 * Because iteration over Maps happens by insertion order, this avoids
 * scenarios where words that are substrings of other words get substituted
 * first, leading to the longer word's substitution never triggering.
 * 
 * For example, the 'woman' substitution would never get triggered
 * if the 'man' substitution happens first because the input term 'woman'
 * would become 'wo👨', and the search for 'woman' would not find any matches.
 */
let tempArray = Array.from(dictionary);
tempArray.sort((pair1, pair2) => {
  // Each pair is an array with two entries: a word, and its word.
  // Ex: ['woman', '👩']
  const firstWord = pair1[0];
  const secondWord = pair2[0];

  if (firstWord.length > secondWord.length) {
    // The first word should come before the second word.
    return -1;
  }
  if (secondWord.length > firstWord.length) {
    // The second word should come before the first word.
    return 1;
  }

  // The words have the same length, it doesn't matter which comes first.
  return 0;
});

// Now that the entries are sorted, put them back into a Map.
let sortedWordMap = new Map(tempArray);
console.log(sortedWordMap);
