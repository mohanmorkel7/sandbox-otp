function detectCardType(cardNumber) {


 
    const cleaned = cardNumber.replace(/\s+/g, '');
    const len = cleaned.length;
   
    if (len === 0 || !/^\d+$/.test(cleaned)) return '';
   
    const firstOne = parseInt(cleaned.slice(0, 1));
    const firstTwo = parseInt(cleaned.slice(0, 2));
    const firstFour = parseInt(cleaned.slice(0, 4));
    const firstSix = parseInt(cleaned.slice(0, 6));
   
    // Visa: starts with 4
    if (firstOne === 4) return 'Visa';
   
    // MasterCard: 51–55 or 2221–2720
    if ((firstTwo >= 51 && firstTwo <= 55) || (firstFour >= 2221 && firstFour <= 2720)) {
      return 'MasterCard';
    }
   
    // RuPay: needs at least 6 digits to match known BIN ranges
    const rupayRanges = [
      [508500, 508999],
      [606985, 607384],
      [607385, 607999],
      [608001, 608500],
      [652150, 653149],
      [353000, 356999]
    ];
   
    if (len >= 6) {
      for (const [start, end] of rupayRanges) {
        if (firstSix >= start && firstSix <= end) {
          return 'RuPay';
        }
      }
    }
   
    return 'Unknown';
  }
module.exports={detectCardType}