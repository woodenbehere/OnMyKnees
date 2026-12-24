/* The prayers and the “Today I will…” suggestions */
/* =====================================================================
   ✎  EDIT PRAYERS HERE
   The Sign of the Cross, Our Father, Hail Mary and Glory Be are the
   traditional texts. Scripture is verbatim from the Douay-Rheims (1899
   American Edition) and the World English Bible, both public domain.
   The Morning Prayer for My Marriage is written for this app: change
   any line you like.
   Each prayer is a list of lines: [who, text]
     "all" = a line you pray      "rub" = small gray note
   ===================================================================== */
const PRAYERS = {
  signOfCross: [
    ['rub', 'Kneel, and make the Sign of the Cross.'],
    ['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ],
  marriage: [
    ['all', 'Heavenly Father, I kneel before You at the start of this day and I give it to You.'],
    ['all', 'Thank You for my wife, and for the marriage You have given us. Bless our marriage today.'],
    [
      'all',
      'Guard my tongue, Lord, so that I say the right things: words that are kind, patient and true, words that build her up and never tear her down.',
    ],
    [
      'all',
      'Guide my hands and my heart, so that I do the right things: help me to serve her, to listen to her, to be gentle with her, and to love her as Christ loves the Church.',
    ],
    [
      'all',
      'Where I have failed her, give me the humility to ask forgiveness. Where I have been hurt, give me the grace to forgive.',
    ],
    ['all', 'Holy Spirit, fill our home with Your peace. Make me the husband You created me to be.'],
    ['all', 'I ask this through Christ our Lord. Amen.'],
  ],
  resolveRubric: 'Ask God for the grace to do one small thing for her today.',
  ourFather: [
    [
      'all',
      'Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.',
    ],
    [
      'all',
      'Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
    ],
  ],
  hailMary: [
    [
      'all',
      'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.',
    ],
    ['all', 'Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.'],
  ],
  gloryBe: [
    ['all', 'Glory be to the Father, and to the Son, and to the Holy Spirit.'],
    ['all', 'As it was in the beginning, is now, and ever shall be, world without end. Amen.'],
  ],
  closing: [
    ['all', 'Holy Family of Nazareth, pray for us.'],
    ['rub', 'Make the Sign of the Cross.'],
    ['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ],
};
/* Suggestions for "Today I will…" (you can always write your own) */
const RESOLUTIONS = [
  'Listen to her fully before I answer.',
  'Speak gently, even when I’m tired.',
  'Thank her for something specific.',
  'Lighten her load without being asked.',
  'Be the first to say “I’m sorry” when I’m wrong.',
  'Pray for her by name at midday.',
  'Put my phone away when she talks to me.',
  'Tell her one thing I love about her.',
];
