// prisma/seed.ts
import 'dotenv/config';
import { PrismaClient, QuestionType, Difficulty } from '@prisma/client';

const prisma = new PrismaClient();

const verbData = [
  {
    verb: 'Run',
    slug: 'run',
    description: 'To move swiftly on foot; used in many common phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'run away',
        definition: 'To escape from a place or situation by running',
        example: 'She ran away when she saw the angry dog approaching.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'run into',
        definition: 'To meet someone unexpectedly; to collide with something',
        example: 'I ran into an old friend at the supermarket yesterday.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'run out of',
        definition: 'To have no more of something left',
        example: 'We ran out of coffee this morning, so I had to buy more.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'run over',
        definition:
          'To hit someone or something with a vehicle; to review quickly',
        example: 'The cyclist almost ran over the pedestrian at the crossing.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'run up',
        definition:
          'To accumulate a large amount of something, usually debt or bills',
        example: 'He ran up a huge credit card debt during the holidays.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'run across',
        definition: 'To find or meet someone or something by chance',
        example: 'I ran across some old photos while cleaning the attic.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'run through',
        definition:
          'To rehearse or review something quickly; to use up money rapidly',
        example:
          "Let's run through the presentation one more time before the meeting.",
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Take',
    slug: 'take',
    description: 'To hold or carry; forms numerous essential phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'take off',
        definition:
          'To leave the ground (for aircraft); to remove clothing; to become successful',
        example: 'The plane took off an hour late due to bad weather.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'take on',
        definition: 'To accept responsibility or work; to employ someone',
        example:
          'She decided to take on the challenging project despite her busy schedule.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'take over',
        definition: 'To assume control or responsibility of something',
        example:
          'The new manager will take over the department from next Monday.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'take up',
        definition: 'To start a new hobby or activity; to occupy time or space',
        example: 'He took up painting after he retired from his corporate job.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'take back',
        definition: 'To return something; to retract a statement',
        example: 'She took back everything she said after learning the truth.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'take apart',
        definition: 'To disassemble something into its component parts',
        example: 'He took apart the old clock to see how it worked inside.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'take after',
        definition:
          'To resemble a parent or relative in appearance or behavior',
        example:
          'She takes after her mother — both are incredibly hardworking.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Get',
    slug: 'get',
    description:
      'To obtain or receive; one of the most versatile verbs in English',
    phrasalVerbs: [
      {
        phrase: 'get up',
        definition: 'To rise from bed; to stand up',
        example: 'I get up at 6 AM every morning to go for a run.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'get over',
        definition:
          'To recover from an illness or difficulty; to stop feeling upset',
        example: 'It took him weeks to get over the flu completely.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'get along',
        definition: 'To have a friendly relationship with someone',
        example: 'She gets along well with all of her colleagues at work.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'get away',
        definition: 'To escape; to go on a vacation',
        example:
          'We need to get away for a few days and relax somewhere quiet.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'get into',
        definition: 'To become interested in; to enter a vehicle or place',
        example: 'She really got into yoga after attending her first class.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'get out of',
        definition:
          'To avoid doing something; to exit from a place or situation',
        example:
          'He always tries to get out of washing the dishes after dinner.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'get through',
        definition:
          'To successfully deal with a difficult situation; to contact someone',
        example:
          'She finally got through to the customer service after holding for an hour.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Break',
    slug: 'break',
    description: 'To separate into pieces; used in many dynamic phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'break down',
        definition:
          'To stop functioning (vehicle/machine); to lose emotional control',
        example: 'Our car broke down on the highway in the middle of nowhere.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'break up',
        definition:
          'To end a romantic relationship; to divide into smaller parts',
        example: 'They broke up after five years of dating.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'break in',
        definition:
          'To enter illegally; to interrupt; to train a new employee or shoe',
        example:
          'Thieves broke in through the back window while no one was home.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'break out',
        definition:
          'To escape; to suddenly start (as in war or fire); to develop skin problems',
        example: 'A fire broke out in the kitchen due to an unattended stove.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'break through',
        definition:
          'To overcome an obstacle or barrier; to make a new discovery',
        example:
          'Scientists finally broke through in their research on the vaccine.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'break off',
        definition:
          'To end a relationship or negotiation; to detach a piece from something',
        example: 'She broke off the engagement when she discovered his lies.',
        difficulty: Difficulty.ADVANCED,
      },
      {
        phrase: 'break into',
        definition:
          'To enter forcibly; to suddenly start doing something (laugh, song)',
        example:
          'The crowd broke into applause when the performer took the stage.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Look',
    slug: 'look',
    description:
      'To direct attention or eyes; forms many essential phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'look up',
        definition:
          'To search for information; to improve (as in "things are looking up")',
        example: "If you don't know a word, look it up in a dictionary.",
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'look after',
        definition: 'To take care of someone or something',
        example: 'Can you look after my cat while I am on vacation this week?',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'look forward to',
        definition: 'To anticipate something with pleasure',
        example: 'I am really looking forward to the concert next Friday.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'look into',
        definition: 'To investigate or examine something closely',
        example:
          'The police are looking into the suspicious activity near the bank.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'look out',
        definition: 'To be careful or watch for danger',
        example: 'Look out! There is ice on the pavement ahead of you.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'look down on',
        definition:
          'To regard someone as inferior; to have a low opinion of someone',
        example:
          'She never looks down on people who are less fortunate than herself.',
        difficulty: Difficulty.ADVANCED,
      },
      {
        phrase: 'look back on',
        definition: 'To reflect on or think about past events',
        example:
          'Looking back on her childhood, she realized how happy she had been.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Give',
    slug: 'give',
    description:
      'To transfer or provide; appears in many important phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'give up',
        definition: 'To stop trying; to quit a habit',
        example:
          'Never give up on your dreams, no matter how difficult things get.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'give away',
        definition:
          'To donate or distribute free; to reveal a secret accidentally',
        example: 'She gave away all her old books to the school library.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'give back',
        definition: 'To return something to its owner',
        example: 'Please give back the pen when you are finished using it.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'give in',
        definition: 'To surrender; to yield to pressure',
        example: 'After hours of arguing, he finally gave in to their demands.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'give out',
        definition: 'To distribute; to stop working; to run out',
        example: 'Volunteers gave out food to the homeless people downtown.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'give off',
        definition: 'To emit or produce a smell, light, or radiation',
        example:
          'The flowers in the garden give off a beautiful sweet fragrance.',
        difficulty: Difficulty.ADVANCED,
      },
      {
        phrase: 'give rise to',
        definition: 'To cause something to happen or exist',
        example:
          'The discovery gave rise to an entirely new field of scientific research.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Put',
    slug: 'put',
    description: 'To place or position; generates many useful phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'put off',
        definition: 'To postpone; to discourage someone from doing something',
        example: "Don't put off until tomorrow what you can do today.",
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'put on',
        definition: 'To wear clothing; to gain weight; to perform a show',
        example: 'Put on your coat — it is freezing cold outside today.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'put up with',
        definition: 'To tolerate or endure something unpleasant',
        example: 'I cannot put up with his loud music late at night anymore.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'put away',
        definition: 'To store something in its proper place',
        example: 'Please put away your toys before dinner, kids.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'put forward',
        definition: 'To propose or suggest an idea or plan',
        example: 'She put forward an innovative solution at the board meeting.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'put down',
        definition:
          'To criticize or humiliate someone; to write something; to stop carrying',
        example:
          'It is wrong to put people down just to make yourself feel superior.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'put across',
        definition: 'To communicate an idea clearly and effectively',
        example:
          'He struggled to put across his point during the heated debate.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Turn',
    slug: 'turn',
    description:
      'To rotate or change direction; used in many common expressions',
    phrasalVerbs: [
      {
        phrase: 'turn up',
        definition: 'To arrive; to increase volume; to be found unexpectedly',
        example: 'He turned up two hours late to his own birthday party.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'turn down',
        definition: 'To refuse or reject; to decrease volume or temperature',
        example:
          'She turned down the job offer because the salary was too low.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'turn off',
        definition: 'To switch off a device; to disgust or repel someone',
        example: 'Please turn off the lights when you leave the room.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'turn on',
        definition:
          'To switch on a device; to suddenly attack or become hostile',
        example:
          'Turn on the heating — the temperature dropped below freezing.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'turn into',
        definition: 'To change or transform into something different',
        example:
          'The caterpillar turns into a beautiful butterfly after metamorphosis.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'turn out',
        definition: 'To result in a particular way; to attend an event',
        example:
          'Despite the problems, the event turned out to be a great success.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'turn over',
        definition:
          'To flip something; to hand over control; to generate revenue',
        example:
          'The company turns over millions of dollars in revenue each year.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Come',
    slug: 'come',
    description:
      'To move toward; forms many essential and expressive phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'come across',
        definition:
          'To find or encounter something by chance; to give an impression',
        example:
          'She came across an interesting article while browsing the internet.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'come up with',
        definition: 'To think of or produce an idea, solution, or plan',
        example: 'Can you come up with a creative name for our new product?',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'come back',
        definition: 'To return to a place; to become fashionable again',
        example: 'She promised to come back home before midnight on Saturday.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'come down with',
        definition: 'To become ill with a disease or illness',
        example: 'He came down with a bad cold right before the championship.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'come apart',
        definition: 'To fall to pieces; to lose emotional control',
        example: 'The old book came apart when she tried to open it carefully.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'come forward',
        definition: 'To volunteer information; to step forward to offer help',
        example:
          'No witnesses came forward with information about the incident.',
        difficulty: Difficulty.ADVANCED,
      },
      {
        phrase: 'come to terms with',
        definition: 'To accept a difficult or painful situation',
        example:
          'It took him years to come to terms with the loss of his brother.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
  {
    verb: 'Bring',
    slug: 'bring',
    description: 'To carry or cause to come; generates powerful phrasal verbs',
    phrasalVerbs: [
      {
        phrase: 'bring up',
        definition: 'To raise a child; to mention a topic in conversation',
        example: 'She was brought up in a small village in the countryside.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'bring about',
        definition: 'To cause something to happen or exist',
        example:
          'The new policy brought about significant changes in education.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'bring back',
        definition: 'To return something; to cause someone to remember',
        example:
          'The smell of fresh bread always brings back happy childhood memories.',
        difficulty: Difficulty.BEGINNER,
      },
      {
        phrase: 'bring down',
        definition: 'To reduce; to cause a government or organization to fall',
        example:
          'The scandal finally brought down the once-powerful politician.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'bring forward',
        definition:
          'To move a meeting to an earlier time; to put forward a proposal',
        example:
          'Can we bring the meeting forward to Tuesday instead of Thursday?',
        difficulty: Difficulty.ADVANCED,
      },
      {
        phrase: 'bring out',
        definition:
          'To release a new product; to highlight or reveal a quality',
        example: 'The artist will bring out her new album this coming spring.',
        difficulty: Difficulty.INTERMEDIATE,
      },
      {
        phrase: 'bring together',
        definition: 'To unite people or things; to cause people to meet',
        example:
          'Music has the power to bring together people from all backgrounds.',
        difficulty: Difficulty.ADVANCED,
      },
    ],
  },
];

function generateFillInBlankQuestion(pv: {
  phrase: string;
  example: string;
  definition: string;
}) {
  // Replace the phrasal verb in the example sentence with a blank
  const phraseVariants = [
    pv.phrase,
    pv.phrase.charAt(0).toUpperCase() + pv.phrase.slice(1),
  ];
  let questionText = pv.example;
  for (const variant of phraseVariants) {
    if (questionText.includes(variant)) {
      questionText = questionText.replace(variant, '______');
      break;
    }
  }
  // If not found, create a new question
  if (!questionText.includes('______')) {
    questionText = `Complete the sentence: ${pv.definition.charAt(0).toLowerCase() + pv.definition.slice(1)} — She decided to ______ immediately.`;
  }
  return questionText;
}

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();
  await prisma.phrasalVerb.deleteMany();
  await prisma.baseVerb.deleteMany();

  for (const verbInfo of verbData) {
    console.log(`Creating base verb: ${verbInfo.verb}`);

    const baseVerb = await prisma.baseVerb.create({
      data: {
        verb: verbInfo.verb,
        slug: verbInfo.slug,
        description: verbInfo.description,
      },
    });

    for (const pvInfo of verbInfo.phrasalVerbs) {
      const phrasalVerb = await prisma.phrasalVerb.create({
        data: {
          phrase: pvInfo.phrase,
          definition: pvInfo.definition,
          example: pvInfo.example,
          difficulty: pvInfo.difficulty,
          baseVerbId: baseVerb.id,
        },
      });

      // Create Fill in the Blank question
      const fillBlankText = generateFillInBlankQuestion(pvInfo);
      await prisma.question.create({
        data: {
          questionType: QuestionType.FILL_IN_BLANK,
          questionText: fillBlankText,
          correctAnswer: pvInfo.phrase,
          explanation: `"${pvInfo.phrase}" means: ${pvInfo.definition}`,
          difficulty: pvInfo.difficulty,
          phrasalVerbId: phrasalVerb.id,
        },
      });

      // Create Multiple Choice question - will be done when all PVs are created
    }

    // Now create multiple choice questions for each phrasal verb in this group
    const allPVs = await prisma.phrasalVerb.findMany({
      where: { baseVerbId: baseVerb.id },
    });

    for (const pv of allPVs) {
      // Get 3 wrong options from other phrasal verbs in same group
      const otherPVs = allPVs.filter((p) => p.id !== pv.id);
      const shuffled = otherPVs.sort(() => Math.random() - 0.5).slice(0, 3);

      // Create MC question using the example sentence
      const pvInfo = verbInfo.phrasalVerbs.find((p) => p.phrase === pv.phrase)!;
      const questionText = generateFillInBlankQuestion(pvInfo);

      const question = await prisma.question.create({
        data: {
          questionType: QuestionType.MULTIPLE_CHOICE,
          questionText: questionText,
          correctAnswer: pv.phrase,
          explanation: `"${pv.phrase}" means: ${pv.definition}`,
          difficulty: pv.difficulty,
          phrasalVerbId: pv.id,
          options: {
            create: [
              { text: pv.phrase }, // correct
              ...shuffled.map((s) => ({ text: s.phrase })),
            ],
          },
        },
      });

      console.log(`  ✅ Created questions for: ${pv.phrase}`);
    }
  }

  const totalPVs = await prisma.phrasalVerb.count();
  const totalQuestions = await prisma.question.count();
  console.log(`\n✨ Seed complete!`);
  console.log(`   📚 ${verbData.length} base verbs`);
  console.log(`   💬 ${totalPVs} phrasal verbs`);
  console.log(`   ❓ ${totalQuestions} questions`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
