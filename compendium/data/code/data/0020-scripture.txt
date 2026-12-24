/* One Bible passage a day, Douay-Rheims and World English Bible */
/* One passage a day, in turn. Each has the Douay-Rheims and the World English Bible
   (the Psalms are numbered differently in the two Bibles). */

const SCRIPTURE = [
  {
    theme: 'Guard my words',
    dr: { ref: 'Psalm 140:3', text: 'Set a watch, O Lord, before my mouth: and a door round about my lips.' },
    web: { ref: 'Psalm 141:3', text: 'Set a watch, Yahweh, before my mouth. Keep the door of my lips.' },
  },
  {
    theme: 'Love as Christ loves',
    dr: {
      ref: 'Ephesians 5:25, 28',
      text: 'Husbands, love your wives, as Christ also loved the church, and delivered himself up for it: … So also ought men to love their wives as their own bodies. He that loveth his wife, loveth himself.',
    },
    web: {
      ref: 'Ephesians 5:25, 28',
      text: 'Husbands, love your wives, even as Christ also loved the assembly, and gave himself up for it; … Even so husbands also ought to love their own wives as their own bodies. He who loves his own wife loves himself.',
    },
  },
  {
    theme: 'Words that build up',
    dr: {
      ref: 'Ephesians 4:29',
      text: 'Let no evil speech proceed from your mouth; but that which is good, to the edification of faith, that it may administer grace to the hearers.',
    },
    web: {
      ref: 'Ephesians 4:29',
      text: 'Let no corrupt speech proceed out of your mouth, but only what is good for building others up as the need may be, that it may give grace to those who hear.',
    },
  },
  {
    theme: 'Love is patient',
    dr: {
      ref: '1 Corinthians 13:4-7',
      text: 'Charity is patient, is kind: charity envieth not, dealeth not perversely; is not puffed up; Is not ambitious, seeketh not her own, is not provoked to anger, thinketh no evil; Rejoiceth not in iniquity, but rejoiceth with the truth; Beareth all things, believeth all things, hopeth all things, endureth all things.',
    },
    web: {
      ref: '1 Corinthians 13:4-7',
      text: 'Love is patient and is kind; love doesn’t envy. Love doesn’t brag, is not proud, doesn’t behave itself inappropriately, doesn’t seek its own way, is not provoked, takes no account of evil; doesn’t rejoice in unrighteousness, but rejoices with the truth; bears all things, believes all things, hopes all things, endures all things.',
    },
  },
  {
    theme: 'Quick to listen',
    dr: {
      ref: 'James 1:19-20',
      text: 'You know, my dearest brethren. And let every man be swift to hear, but slow to speak, and slow to anger. For the anger of man worketh not the justice of God.',
    },
    web: {
      ref: 'James 1:19-20',
      text: 'So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger; for the anger of man doesn’t produce the righteousness of God.',
    },
  },
  {
    theme: 'Bearing with one another',
    dr: {
      ref: 'Ephesians 4:2-3',
      text: 'With all humility and mildness, with patience, supporting one another in charity. Careful to keep the unity of the Spirit in the bond of peace.',
    },
    web: {
      ref: 'Ephesians 4:2-3',
      text: 'with all lowliness and humility, with patience, bearing with one another in love; being eager to keep the unity of the Spirit in the bond of peace.',
    },
  },
  {
    theme: 'Honor her',
    dr: {
      ref: '1 Peter 3:7',
      text: 'Ye husbands, likewise dwelling with them according to knowledge, giving honour to the female as to the weaker vessel, and as to the co-heirs of the grace of life: that your prayers be not hindered.',
    },
    web: {
      ref: '1 Peter 3:7',
      text: 'You husbands, in the same way, live with your wives according to knowledge, giving honor to the woman, as to the weaker vessel, as being also joint heirs of the grace of life; that your prayers may not be hindered.',
    },
  },
  {
    theme: 'A gentle answer',
    dr: { ref: 'Proverbs 15:1', text: 'A mild answer breaketh wrath: but a harsh word stirreth up fury.' },
    web: { ref: 'Proverbs 15:1', text: 'A gentle answer turns away wrath, but a harsh word stirs up anger.' },
  },
  {
    theme: 'Two in one flesh',
    dr: {
      ref: 'Genesis 2:18, 24',
      text: 'And the Lord God said: It is not good for man to be alone: let us make him a help like unto himself. … Wherefore a man shall leave father and mother, and shall cleave to his wife: and they shall be two in one flesh.',
    },
    web: {
      ref: 'Genesis 2:18, 24',
      text: 'Yahweh God said, “It is not good for the man to be alone. I will make him a helper comparable to him.” … Therefore a man will leave his father and his mother, and will join with his wife, and they will be one flesh.',
    },
  },
  {
    theme: 'Put on kindness',
    dr: {
      ref: 'Colossians 3:12-14',
      text: 'Put ye on therefore, as the elect of God, holy, and beloved, the bowels of mercy, benignity, humility, modesty, patience: Bearing with one another, and forgiving one another, if any have a complaint against another: even as the Lord hath forgiven you, so do you also. But above all these things have charity, which is the bond of perfection:',
    },
    web: {
      ref: 'Colossians 3:12-14',
      text: 'Put on therefore, as God’s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance; bearing with one another, and forgiving each other, if any man has a complaint against any; even as Christ forgave you, so you also do. Above all these things, walk in love, which is the bond of perfection.',
    },
  },
  {
    theme: 'Mercy in the morning',
    dr: {
      ref: 'Psalm 142:8',
      text: 'Cause me to hear thy mercy in the morning; for in thee have I hoped. Make the way known to me, wherein I should walk: for I have lifted up my soul to thee.',
    },
    web: {
      ref: 'Psalm 143:8',
      text: 'Cause me to hear your loving kindness in the morning, for I trust in you. Cause me to know the way in which I should walk, for I lift up my soul to you.',
    },
  },
  {
    theme: 'Forgiving one another',
    dr: {
      ref: 'Ephesians 4:31-32',
      text: 'Let all bitterness, and anger, and indignation, and clamour, and blasphemy, be put away from you, with all malice. And be ye kind one to another; merciful, forgiving one another, even as God hath forgiven you in Christ.',
    },
    web: {
      ref: 'Ephesians 4:31-32',
      text: 'Let all bitterness, wrath, anger, outcry, and slander, be put away from you, with all malice. And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.',
    },
  },
  {
    theme: 'Not bitter',
    dr: { ref: 'Colossians 3:19', text: 'Husbands, love your wives, and be not bitter towards them.' },
    web: { ref: 'Colossians 3:19', text: 'Husbands, love your wives, and don’t be bitter against them.' },
  },
  {
    theme: 'What God has joined',
    dr: {
      ref: 'Matthew 19:6',
      text: 'Therefore now they are not two, but one flesh. What therefore God hath joined together, let no man put asunder.',
    },
    web: {
      ref: 'Matthew 19:6',
      text: 'So that they are no more two, but one flesh. What therefore God has joined together, don’t let man tear apart.',
    },
  },
  {
    theme: 'Speech seasoned with grace',
    dr: {
      ref: 'Colossians 4:6',
      text: 'Let your speech be always in grace seasoned with salt: that you may know how you ought to answer every man.',
    },
    web: {
      ref: 'Colossians 4:6',
      text: 'Let your speech always be with grace, seasoned with salt, that you may know how you ought to answer each one.',
    },
  },
  {
    theme: 'Love covers much',
    dr: {
      ref: '1 Peter 4:8',
      text: 'But before all things have a constant mutual charity among yourselves: for charity covereth a multitude of sins.',
    },
    web: {
      ref: '1 Peter 4:8',
      text: 'And above all things be earnest in your love among yourselves, for love covers a multitude of sins.',
    },
  },
  {
    theme: 'The words of my mouth',
    dr: {
      ref: 'Psalm 18:15',
      text: 'And the words of my mouth shall be such as may please: and the meditation of my heart always in thy sight. O Lord, my helper, and my redeemer.',
    },
    web: {
      ref: 'Psalm 19:14',
      text: 'Let the words of my mouth and the meditation of my heart be acceptable in your sight, Yahweh, my rock, and my redeemer.',
    },
  },
  {
    theme: 'Others before myself',
    dr: {
      ref: 'Philippians 2:3-4',
      text: 'Let nothing be done through contention, neither by vain glory: but in humility, let each esteem others better than themselves: Each one not considering the things that are his own, but those that are other men’s.',
    },
    web: {
      ref: 'Philippians 2:3-4',
      text: 'doing nothing through rivalry or through conceit, but in humility, each counting others better than himself; each of you not just looking to his own things, but each of you also to the things of others.',
    },
  },
  {
    theme: 'Before the sun goes down',
    dr: {
      ref: 'Ephesians 4:26-27',
      text: 'Be angry, and sin not. Let not the sun go down upon your anger. Give not place to the devil.',
    },
    web: {
      ref: 'Ephesians 4:26-27',
      text: '“Be angry, and don’t sin.” Don’t let the sun go down on your wrath, and don’t give place to the devil.',
    },
  },
  {
    theme: 'A threefold cord',
    dr: {
      ref: 'Ecclesiastes 4:9-10, 12',
      text: 'It is better therefore that two should be together, than one: for they have the advantage of their society: If one fall he shall be supported by the other: woe to him that is alone, for when he falleth, he hath none to lift him up. … And if a man prevail against one, two shall withstand him: a threefold cord is not easily broken.',
    },
    web: {
      ref: 'Ecclesiastes 4:9-10, 12',
      text: 'Two are better than one, because they have a good reward for their labor. For if they fall, the one will lift up his fellow; but woe to him who is alone when he falls, and doesn’t have another to lift him up. … If a man prevails against one who is alone, two shall withstand him; and a threefold cord is not quickly broken.',
    },
  },
  {
    theme: 'Pleasant words',
    dr: {
      ref: 'Proverbs 16:24',
      text: 'Well ordered words are as a honeycomb: sweet to the soul, and health to the bones.',
    },
    web: { ref: 'Proverbs 16:24', text: 'Pleasant words are a honeycomb, sweet to the soul, and health to the bones.' },
  },
  {
    theme: 'Blessing, not insult',
    dr: {
      ref: '1 Peter 3:8-9',
      text: 'And in fine, be ye all of one mind, having compassion one of another, being lovers of the brotherhood, merciful, modest, humble: Not rendering evil for evil, nor railing for railing, but contrariwise, blessing: for unto this are you called, that you may inherit a blessing.',
    },
    web: {
      ref: '1 Peter 3:8-9',
      text: 'Finally, be all like-minded, compassionate, loving as brothers, tender hearted, courteous, not rendering evil for evil, or insult for insult; but instead blessing; knowing that to this were you called, that you may inherit a blessing.',
    },
  },
  {
    theme: 'The fruit of the Spirit',
    dr: {
      ref: 'Galatians 5:22-23',
      text: 'But the fruit of the Spirit is, charity, joy, peace, patience, benignity, goodness, longanimity, Mildness, faith, modesty, continency, chastity. Against such there is no law.',
    },
    web: {
      ref: 'Galatians 5:22-23',
      text: 'But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law.',
    },
  },
  {
    theme: 'In word and in work',
    dr: {
      ref: 'Colossians 3:17',
      text: 'All whatsoever you do in word or in work, do all in the name of the Lord Jesus Christ, giving thanks to God and the Father by him.',
    },
    web: {
      ref: 'Colossians 3:17',
      text: 'Whatever you do, in word or in deed, do all in the name of the Lord Jesus, giving thanks to God the Father, through him.',
    },
  },
  {
    theme: 'Love as I have loved you',
    dr: {
      ref: 'John 15:12-13',
      text: 'This is my commandment, that you love one another, as I have loved you. Greater love than this no man hath, that a man lay down his life for his friends.',
    },
    web: {
      ref: 'John 15:12-13',
      text: 'This is my commandment, that you love one another, even as I have loved you. Greater love has no one than this, that someone lay down his life for his friends.',
    },
  },
  {
    theme: 'Honor one another',
    dr: {
      ref: 'Romans 12:10-12',
      text: 'Loving one another with the charity of brotherhood, with honour preventing one another. In carefulness not slothful. In spirit fervent. Serving the Lord. Rejoicing in hope. Patient in tribulation. Instant in prayer.',
    },
    web: {
      ref: 'Romans 12:10-12',
      text: 'In love of the brothers be tenderly affectionate to one another; in honor preferring one another; not lagging in diligence; fervent in spirit; serving the Lord; rejoicing in hope; enduring in troubles; continuing steadfastly in prayer;',
    },
  },
  {
    theme: 'Wisdom from above',
    dr: {
      ref: 'James 3:17-18',
      text: 'But the wisdom, that is from above, first indeed is chaste, then peaceable, modest, easy to be persuaded, consenting to the good, full of mercy and good fruits, without judging, without dissimulation. And the fruit of justice is sown in peace, to them that make peace.',
    },
    web: {
      ref: 'James 3:17-18',
      text: 'But the wisdom that is from above is first pure, then peaceful, gentle, reasonable, full of mercy and good fruits, without partiality, and without hypocrisy. Now the fruit of righteousness is sown in peace by those who make peace.',
    },
  },
];
