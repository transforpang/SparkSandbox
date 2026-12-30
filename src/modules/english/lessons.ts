import type { TopicModule } from '../../types/sandbox';
import { createMeasureSimCanvas } from '../../engines/MeasureSimCanvas';
import { createNumberBlockCanvas } from '../../engines/NumberBlockCanvas';

/**
 * English versions of five SparkSandbox lessons, rewritten in short, plain US English.
 * The original Chinese lessons are still in ../elementary and ../junior.
 */
export const ENGLISH_MODULES: TopicModule[] = [
  // ==================== Grade 1 ====================
  {
    id: 'g1-clock-gear',
    gradeId: 'G1',
    subject: 'Math',
    grade: 'Grade 1',
    chapter: 'Telling time',
    title: 'Clock Lab: How the Two Hands Move Together',
    subtitle: 'Move the minute hand and watch the hour hand creep along. Is it 8:55 or 9:55?',
    params: [
      { key: 'hourBase', symbol: 'H', label: 'Hour', description: 'The hour that has already started', min: 1, max: 11, step: 1, defaultValue: 8, color: '#e11d48' },
      { key: 'minutes', symbol: 'M', label: 'Minutes', description: 'How many minutes after the hour', min: 0, max: 60, step: 5, defaultValue: 55, color: '#0284c7' },
    ],
    presets: [
      { id: 'clk-855', label: 'Tricky 8:55', emoji: '⏰', values: { hourBase: 8, minutes: 55 }, note: 'Look at the short red hand. It is almost at 9, but not there yet. So the time is still 8:55, not 9:55.' },
      { id: 'clk-630', label: 'Half past 6', emoji: '🕡', values: { hourBase: 6, minutes: 30 }, note: 'At 6:30 the red hour hand is not on the 6. It is halfway between 6 and 7.' },
    ],
    quests: [
      {
        id: 'g1-ck-q1',
        level: 1,
        title: 'Make 3:30',
        story: 'Soccer practice starts at 3:30. Make the clock show 3:30. Then look at the red hour hand. Where does it point?',
        goalHint: 'Make the clock show 3:30.',
        initialParams: { hourBase: 2, minutes: 0 },
        checkSuccess: ({ hourBase, minutes }) => hourBase === 3 && minutes === 30,
        liveProgressHint: () => 'Set the red Hour slider to 3. Set the blue Minutes slider to 30.',
        encouragement: 'The minute hand went halfway around, so the hour hand went halfway from 3 to 4.',
        plainExplanation: 'The two hands move together. The minute hand is fast. The hour hand is slow, but it never stops and waits on a number.',
      },
      {
        id: 'g1-ck-q2',
        level: 2,
        title: 'Go from 8:55 to 9:00',
        story: 'The clock says 8:55. In 5 more minutes it will be 9:00. Move the minute hand and watch the hour hand get there.',
        goalHint: 'Keep Hour at 8. Move Minutes from 55 to 60.',
        initialParams: { hourBase: 8, minutes: 55 },
        checkSuccess: ({ hourBase, minutes }) => hourBase === 8 && minutes === 60,
        liveProgressHint: () => 'Keep Hour at 8. Slide the blue Minutes slider all the way to 60.',
        encouragement: 'It is 9:00! The hour hand reached 9 just when the minute hand reached 12.',
        plainExplanation: 'When the hour hand is between two numbers, read the number it just passed. Between 8 and 9, the hour is still 8.',
      },
    ],
    pitfalls: [
      {
        id: 'g1-ck-pf1',
        tag: 'Tricky spot',
        title: 'Reading 8:55 as 9:55',
        wrongHabit: 'The hour hand is almost on 9 and the minute hand is on 11, so it looks like 9:55.',
        rightUnderstanding: 'At 9:55 the hour hand would be almost on 10. Here it is almost on 9, so 9:00 has not come yet. It is 8:55.',
        exampleCase: 'The minute hand is on 10 (50 minutes). The hour hand is between 4 and 5, close to 5. The time is 4:50, not 5:50.',
        demoParams: { hourBase: 4, minutes: 50 },
        demoNote: 'The hour hand is close to 5 but has not reached it. The time is 4:50.',
      },
      {
        id: 'g1-ck-pf2',
        tag: 'Easy to mix up',
        title: 'Reading the minute hand like the hour hand',
        wrongHabit: 'The minute hand points to 3, so the time is written as 7:03.',
        rightUnderstanding: 'Each big number is 5 more minutes. Count by fives to 3: 5, 10, 15. The time is 7:15.',
        exampleCase: 'At 7:05 the minute hand points to the 1, not to the 5.',
        demoParams: { hourBase: 7, minutes: 15 },
        demoNote: 'The minute hand points to 3. Count by fives: 5, 10, 15. The time is 7:15.',
      },
    ],
    traps: [
      {
        id: 'g1-ck-tr1',
        title: 'Is it 9:55?',
        question: 'The long minute hand points to 11. The short hour hand is between 8 and 9, very close to 9. What time is it?',
        demoParams: { hourBase: 8, minutes: 55 },
        options: [
          {
            id: 'A',
            label: '9:55',
            isCorrect: false,
            trapTag: 'the almost-there hour',
            diagnosis: 'Lots of people pick this one. The hour hand is close to 9, but it is not there yet. In 5 minutes it will be 9:00. What hour is it still in?',
          },
          {
            id: 'B',
            label: '8:55',
            isCorrect: true,
            diagnosis: 'Yes! The hour hand has passed 8 but has not reached 9. It is 5 minutes before 9:00, so it is 8:55.',
          },
          {
            id: 'C',
            label: '8:11',
            isCorrect: false,
            trapTag: 'the big-number mix-up',
            diagnosis: 'You got the hour right. For the minutes, each big number is 5 minutes. Count by fives 11 times. Where do you land?',
          },
        ],
        shieldTip: 'If the hour hand is almost at a number, that hour has not started yet.',
      },
    ],
    summaryPoints: [
      'The short hand shows the hour. The long hand shows the minutes.',
      'When the minute hand goes all the way around (60 minutes), the hour hand moves to the next number (1 hour).',
      'Near the end of an hour, such as 8:50 or 8:55, read the number the hour hand just passed.',
    ],
    CanvasComponent: createMeasureSimCanvas('clock-gear'),
  },
  {
    id: 'g1-place-value',
    gradeId: 'G1',
    subject: 'Math',
    grade: 'Grade 1',
    chapter: 'Adding and subtracting within 100',
    title: 'Block Bank: Trade Ones for a Ten',
    subtitle: 'Add and subtract with tens rods and ones blocks. See when you need to regroup.',
    params: [
      { key: 'numA', symbol: 'A', label: 'First number', description: 'The top number', min: 30, max: 64, step: 1, defaultValue: 38, color: '#0284c7' },
      { key: 'numB', symbol: 'B', label: 'Add or take away', description: 'Right of 0 adds. Left of 0 takes away.', min: -30, max: 35, step: 1, defaultValue: 15, color: '#d97706' },
    ],
    presets: [
      { id: 'pv-carry', label: '38 + 15: make a ten', emoji: '⬆️', values: { numA: 38, numB: 15 }, note: 'Ones: 8 + 5 = 13. Trade 10 ones for 1 ten. Tens: 3 + 1 + the new 1 = 5. The answer is 53.' },
      { id: 'pv-borrow', label: '64 − 28: open a ten', emoji: '⬇️', values: { numA: 64, numB: -28 }, note: '4 ones are not enough to take away 8. Open 1 ten to get 14 ones. 14 − 8 = 6 ones. 5 − 2 = 3 tens. The answer is 36.' },
    ],
    quests: [
      {
        id: 'g1-pv-q1',
        level: 1,
        title: 'Make a new ten',
        story: 'You have 36 blocks. You want 53 blocks. How many more do you need? Add blocks until you get there.',
        goalHint: 'Keep A at 36. Change B until the answer is 53.',
        initialParams: { numA: 36, numB: 10 },
        checkSuccess: ({ numA, numB }) => numA === 36 && numB === 17,
        liveProgressHint: ({ numA, numB }) => {
          const total = numA + numB;
          if (numA !== 36) return 'Set A back to 36 first.';
          return total < 53
            ? `You have ${total} now. You need ${53 - total} more to get to 53.`
            : `You have ${total} now. That is ${total - 53} too many.`;
        },
        encouragement: '6 + 7 = 13 ones. Ten of them make a new ten, so there are 5 tens, not 4.',
        plainExplanation: 'The small 1 on top is a real ten. It is the 10 ones you traded. Do not forget to add it.',
      },
      {
        id: 'g1-pv-q2',
        level: 2,
        title: 'Take 15 away from 42',
        story: 'You have 42 blocks and give away 15. But you only have 2 ones, and you need to give away 5 ones. What can you do?',
        goalHint: 'Set A to 42. Slide B left to −15. Watch the crossed-out number on top.',
        initialParams: { numA: 40, numB: -10 },
        checkSuccess: ({ numA, numB }) => numA === 42 && numB === -15,
        liveProgressHint: ({ numA, numB }) =>
          numA !== 42 ? 'First set A to 42.' : numB > -15 ? 'A is 42. Now slide B left to −15.' : 'A is 42. B is too far left. Bring it back to −15.',
        encouragement: 'Open 1 ten to get 12 ones. 12 − 5 = 7 ones. 3 − 1 = 2 tens. The answer is 27.',
        plainExplanation: 'When you open a ten, you have 1 fewer ten. Cross out the old number of tens so you remember.',
      },
    ],
    pitfalls: [
      {
        id: 'g1-pv-pf1',
        tag: 'Common mistake',
        title: 'Forgetting that you opened a ten',
        wrongHabit: 'For 53 − 28: 13 − 8 = 5 ones is right. But then 5 − 2 = 3 tens gives 35.',
        rightUnderstanding: 'You opened 1 ten, so only 4 tens are left. 4 − 2 = 2 tens. The answer is 25.',
        exampleCase: '40 − 16: open a ten to get 10 ones. 10 − 6 = 4 ones. 3 tens are left, and 3 − 1 = 2 tens. The answer is 24, not 34.',
        demoParams: { numA: 40, numB: -16 },
        demoNote: '40 − 16 leaves 2 tens and 4 ones. That is 24, not 34.',
      },
      {
        id: 'g1-pv-pf2',
        tag: 'Easy to mix up',
        title: 'Adding ones to tens',
        wrongHabit: 'For 35 + 4, writing the 4 under the 3 and getting 75.',
        rightUnderstanding: 'The 4 means 4 ones. Add it to the 5 ones. 35 + 4 = 39.',
        exampleCase: '35 + 4 = 39, but 35 + 40 = 75. Ones go with ones. Tens go with tens.',
        demoParams: { numA: 35, numB: 4 },
        demoNote: '35 + 4 has 3 tens and 9 ones. That is 39.',
      },
    ],
    traps: [
      {
        id: 'g1-pv-tr1',
        title: 'The missing ten',
        question: 'What is 50 − 18?',
        demoParams: { numA: 50, numB: -18 },
        options: [
          {
            id: 'A',
            label: '42',
            isCorrect: false,
            trapTag: 'the forgotten ten',
            diagnosis: 'Your ones are right: 10 − 8 = 2. But you opened 1 of the 5 tens. How many tens were left before you took 1 ten away?',
          },
          {
            id: 'B',
            label: '32',
            isCorrect: true,
            diagnosis: 'Yes! Open 1 ten: 10 − 8 = 2 ones. 4 tens are left, and 4 − 1 = 3 tens. That makes 32.',
          },
          {
            id: 'C',
            label: '48',
            isCorrect: false,
            trapTag: 'the upside-down subtraction',
            diagnosis: 'It looks like the 0 and the 8 got switched. We need to take 8 away from 0 ones, and that is not enough. Try opening a ten first.',
          },
        ],
        shieldTip: 'If you open a ten, count 1 fewer ten.',
      },
    ],
    summaryPoints: [
      'Put ones with ones and tens with tens.',
      'When you have 10 or more ones, trade 10 ones for 1 ten. Then add the new ten.',
      'When you do not have enough ones, open 1 ten to get 10 more ones. Then you have 1 fewer ten.',
    ],
    CanvasComponent: createNumberBlockCanvas('place-value'),
  },

  // ==================== Grade 4 ====================
  {
    id: 'g4-chicken-rabbit',
    gradeId: 'G4',
    subject: 'Math',
    grade: 'Grade 4',
    chapter: 'Logic puzzles',
    title: 'Chickens and Rabbits: The Whistle Trick',
    subtitle: 'You know how many heads and how many legs. Can you find how many rabbits?',
    params: [
      { key: 'heads', symbol: 'H', label: 'Heads', description: 'Chickens and rabbits together', min: 8, max: 12, step: 1, defaultValue: 8, color: '#0284c7' },
      { key: 'rabbits', symbol: 'R', label: 'Rabbits', description: 'Rabbits have 4 legs. The rest are chickens with 2 legs.', min: 1, max: 8, step: 1, defaultValue: 3, color: '#e11d48' },
      { key: 'liftLegs', symbol: 'L', label: 'Legs lifted', description: 'Blow the whistle. How many legs does each animal lift?', min: 0, max: 2, step: 1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'cr-8-22', label: '8 heads, 22 legs', emoji: '📣', values: { heads: 8, rabbits: 3, liftLegs: 2 }, note: '8 animals each lift 2 legs. That is 16 legs up. 22 − 16 = 6 legs are still down, and they all belong to rabbits. 6 ÷ 2 = 3 rabbits.' },
    ],
    quests: [
      {
        id: 'g4-cr-q1',
        level: 1,
        title: '10 heads and 28 legs',
        story: 'A pen holds chickens and rabbits. There are 10 heads and 28 legs. How many rabbits are there? When you find out, blow the whistle to check.',
        goalHint: 'Keep 10 heads. Find the number of rabbits that makes 28 legs. Then set Legs lifted to 2.',
        initialParams: { heads: 10, rabbits: 2, liftLegs: 0 },
        checkSuccess: ({ heads, rabbits, liftLegs }) => heads === 10 && rabbits === 4 && liftLegs === 2,
        liveProgressHint: ({ heads, rabbits, liftLegs }) => {
          const legs = (heads - rabbits) * 2 + rabbits * 4;
          if (heads !== 10) return 'Set Heads back to 10 first.';
          if (legs !== 28) return `10 heads and ${legs} legs in all. You want 28 legs. Do you need more rabbits or fewer?`;
          return liftLegs === 2 ? 'You have it!' : '28 legs! Now set Legs lifted to 2 and count the legs still down.';
        },
        encouragement: '4 rabbits and 6 chickens. Each time a rabbit takes the place of a chicken, you get 2 more legs.',
        plainExplanation: 'Pretend all 10 animals are chickens. That makes 20 legs. But there are 28, so 8 legs are extra. Each rabbit has 2 extra legs, so 8 ÷ 2 = 4 rabbits.',
      },
    ],
    pitfalls: [
      {
        id: 'g4-cr-pf1',
        tag: 'Tricky spot',
        title: 'Finding the right number but naming the wrong animal',
        wrongHabit: 'Pretend they are all chickens. (28 − 20) ÷ (4 − 2) = 4. So there are 4 chickens.',
        rightUnderstanding: 'The extra legs come from the rabbits. So the 4 is the number of rabbits. There are 10 − 4 = 6 chickens.',
        exampleCase: 'Check it: 4 rabbits have 16 legs. 6 chickens have 12 legs. 16 + 12 = 28 legs.',
        demoParams: { heads: 10, rabbits: 4, liftLegs: 2 },
        demoNote: 'Each animal lifted 2 legs. The 8 legs still down belong to 4 rabbits.',
      },
      {
        id: 'g4-cr-pf2',
        tag: 'Common mistake',
        title: 'Games where a wrong answer takes away points',
        wrongHabit: 'A quiz has 10 questions. A right answer earns 10 points. A wrong answer loses 5 points. The score is 70. Someone thinks each wrong answer costs 10 − 5 = 5 points.',
        rightUnderstanding: 'A wrong answer costs more than that. You miss the 10 points, and you also lose 5. That is 10 + 5 = 15 points. All right would be 100, so (100 − 70) ÷ 15 = 2 wrong answers.',
        exampleCase: 'Check it: 8 right answers earn 80 points. 2 wrong answers lose 10 points. 80 − 10 = 70 points.',
      },
    ],
    traps: [
      {
        id: 'g4-cr-tr1',
        title: 'Bicycles and tricycles',
        question: 'A shop has 10 bicycles and tricycles in all. A bicycle has 2 wheels and a tricycle has 3 wheels. There are 26 wheels. Sam writes (26 − 10 × 2) ÷ (3 − 2) = 6. What does the 6 tell us?',
        options: [
          {
            id: 'A',
            label: '6 bicycles, because Sam multiplied by 2',
            isCorrect: false,
            trapTag: 'the wrong name',
            diagnosis: '10 × 2 = 20 means Sam pretended they were all bicycles. That leaves 6 extra wheels. Which kind has an extra wheel?',
          },
          {
            id: 'B',
            label: '6 tricycles',
            isCorrect: true,
            diagnosis: 'Yes! Each extra wheel comes from a tricycle. Check: 6 tricycles have 18 wheels, and 4 bicycles have 8 wheels. 18 + 8 = 26.',
          },
        ],
        shieldTip: 'Pretend they are all one kind, and you find how many there are of the other kind.',
      },
      {
        id: 'g4-cr-tr2',
        title: 'The quiz that takes points away',
        question: 'A quiz has 10 questions. A right answer earns 10 points. A wrong answer loses 4 points. Mia answers all 10 questions and scores 72. How many did Mia get wrong?',
        options: [
          {
            id: 'A',
            label: '3 wrong, because 100 − 72 = 28 and 28 ÷ 10 is about 3',
            isCorrect: false,
            trapTag: 'the hidden cost',
            diagnosis: '28 points were lost. But a wrong answer costs more than 10 points. Mia misses the 10 points and also loses 4. How much is that in all?',
          },
          {
            id: 'B',
            label: '2 wrong, because (100 − 72) ÷ (10 + 4) = 2',
            isCorrect: true,
            diagnosis: 'Yes! Each wrong answer costs 14 points, and 28 ÷ 14 = 2. Check: 8 right answers earn 80, 2 wrong answers lose 8, and 80 − 8 = 72.',
          },
          {
            id: 'C',
            label: '7 wrong, because (100 − 72) ÷ 4 = 7',
            isCorrect: false,
            trapTag: 'the hidden cost',
            diagnosis: 'You counted the 4 points that were taken away. A wrong answer also misses the 10 points for a right answer. How much is that in all?',
          },
        ],
        shieldTip: 'If a wrong answer takes points away, add those points to the points you missed.',
      },
    ],
    summaryPoints: [
      'When every animal lifts 2 legs, only rabbit legs are left. Divide them by 2 to find the rabbits.',
      'Pretend they are all chickens. The extra legs tell you how many rabbits there are.',
      'Always check: put your answer back into the story and count the legs.',
    ],
    CanvasComponent: createMeasureSimCanvas('chicken-rabbit'),
  },
  {
    id: 'g4-distributive-law',
    gradeId: 'G4',
    subject: 'Math',
    grade: 'Grade 4',
    chapter: 'Multiplication: the distributive property',
    title: 'Two Gardens: Break Up a Multiplication',
    subtitle: 'Push two gardens together to see why 3 × (4 + 2) is the same as 3 × 4 + 3 × 2.',
    params: [
      { key: 'a', symbol: 'a', label: 'Width of both gardens', description: 'The number outside the parentheses', min: 2, max: 5, step: 1, defaultValue: 3, color: '#059669' },
      { key: 'b', symbol: 'b', label: 'Length of the blue garden', description: 'The first number inside', min: 2, max: 6, step: 1, defaultValue: 4, color: '#0284c7' },
      { key: 'c', symbol: 'c', label: 'Length of the yellow garden', description: 'The second number inside', min: 1, max: 5, step: 1, defaultValue: 2, color: '#d97706' },
      { key: 'join', symbol: 'P', label: 'Push together', description: '0 is apart. 1 is together.', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#7c3aed' },
    ],
    presets: [
      { id: 'dl-merge', label: 'Push together', emoji: '🧩', values: { a: 3, b: 4, c: 2, join: 1 }, note: 'Both gardens are 3 wide. Together they make one big rectangle that is 3 wide and 4 + 2 = 6 long.' },
    ],
    quests: [
      {
        id: 'g4-dl-q1',
        level: 1,
        title: 'Make one big garden',
        story: 'The blue garden is 4 wide and 5 long. The yellow garden is 4 wide and 2 long. Build both gardens and push them together. How many squares are there in all?',
        goalHint: 'Set a = 4, b = 5 and c = 2. Then slide Push together all the way to 1.',
        initialParams: { a: 3, b: 4, c: 2, join: 0 },
        checkSuccess: ({ a, b, c, join }) => a === 4 && b === 5 && c === 2 && join >= 0.95,
        liveProgressHint: ({ a, b, c }) =>
          a !== 4 ? 'Make both gardens 4 wide (a = 4).' : b !== 5 ? 'Make the blue garden 5 long (b = 5).' : c !== 2 ? 'Make the yellow garden 2 long (c = 2).' : 'Both gardens are ready. Slide Push together to 1.',
        encouragement: '4 × 5 + 4 × 2 = 4 × (5 + 2) = 28 squares.',
        plainExplanation: 'The 4 outside multiplies both numbers inside. If you multiply only the 5, you count only the blue garden and forget the yellow one.',
      },
    ],
    pitfalls: [
      {
        id: 'g4-dl-pf1',
        tag: 'Tricky spot',
        title: 'Multiplying only the first number',
        wrongHabit: '25 × (4 + 8) = 25 × 4 + 8 = 108.',
        rightUnderstanding: '25 multiplies the 4 and the 8. 25 × 4 + 25 × 8 = 100 + 200 = 300.',
        exampleCase: 'Check it another way: 4 + 8 = 12, and 25 × 12 = 300.',
      },
      {
        id: 'g4-dl-pf2',
        tag: 'Easy to mix up',
        title: 'Plus inside or times inside?',
        wrongHabit: '25 × (4 × 8) = (25 × 4) × (25 × 8). This uses 25 two times.',
        rightUnderstanding: 'Break it up only when there is a + or − inside. When there is only ×, just change what you multiply first: (25 × 4) × 8 = 800.',
        exampleCase: '125 × (8 + 4) = 1,000 + 500 = 1,500. But 125 × (8 × 4) = 1,000 × 4 = 4,000.',
      },
    ],
    traps: [
      {
        id: 'g4-dl-tr1',
        title: 'Plus or times?',
        question: 'You want to find 25 × 32 in your head. You write 32 as 4 × 8. Which one is right?',
        options: [
          {
            id: 'A',
            label: '25 × (4 × 8) = (25 × 4) × (25 × 8) = 20,000',
            isCorrect: false,
            trapTag: 'the extra 25',
            diagnosis: 'Look inside the parentheses. It says 4 times 8, not 4 plus 8. How many times did you use 25? The problem has it only once.',
          },
          {
            id: 'B',
            label: '25 × (4 × 8) = (25 × 4) × 8 = 800',
            isCorrect: true,
            diagnosis: 'Yes! 25 × 4 = 100, and 100 × 8 = 800. You can also break up 32 with a plus: 25 × 30 + 25 × 2 = 750 + 50 = 800.',
          },
        ],
        shieldTip: 'Plus or minus inside: multiply each part. Only times inside: use the outside number once.',
      },
      {
        id: 'g4-dl-tr2',
        title: 'The hidden 1',
        question: 'Which one is the same as 78 × 99 + 78?',
        options: [
          {
            id: 'A',
            label: '78 × (99 + 0) = 7,722',
            isCorrect: false,
            trapTag: 'the hidden 1',
            diagnosis: 'The 78 at the end is one more group of 78. How many groups of 78 are there in all?',
          },
          {
            id: 'B',
            label: '78 × (99 + 1) = 7,800',
            isCorrect: true,
            diagnosis: 'Yes! 99 groups of 78 and 1 more group make 100 groups. 78 × 100 = 7,800.',
          },
        ],
        shieldTip: 'A number by itself is 1 group: 78 = 78 × 1.',
      },
    ],
    summaryPoints: [
      'a × (b + c) = a × b + a × c. It works in both directions.',
      'The number outside multiplies every number that is added inside.',
      'Look at the sign inside first. a × (b × c) is not broken up this way.',
    ],
    CanvasComponent: createNumberBlockCanvas('distributive-area'),
  },

  // ==================== Grade 5 ====================
  {
    id: 'g5-lcm-fraction',
    gradeId: 'G5',
    subject: 'Math',
    grade: 'Grade 5',
    chapter: 'Adding fractions with different denominators',
    title: 'Fraction Windows: Make the Pieces Match',
    subtitle: 'Why is 1/2 + 1/3 not 2/5? Slide one window over the other and see the same-size pieces.',
    params: [
      { key: 'd1', symbol: 'A', label: 'Blue window: parts across', description: 'Shows the fraction 1/A', min: 2, max: 6, step: 1, defaultValue: 2, color: '#0284c7' },
      { key: 'd2', symbol: 'B', label: 'Yellow window: parts down', description: 'Shows the fraction 1/B', min: 2, max: 6, step: 1, defaultValue: 3, color: '#d97706' },
      { key: 'overlap', symbol: 'S', label: 'Slide together', description: '0 is apart. 1 puts one window on top of the other.', min: 0, max: 1, step: 0.1, defaultValue: 0, color: '#059669' },
    ],
    presets: [
      { id: 'lf-2-3', label: '1/2 + 1/3', emoji: '🪟', values: { d1: 2, d2: 3, overlap: 1 }, note: 'Together the lines make 6 same-size pieces. 1/2 is 3 pieces and 1/3 is 2 pieces. 3/6 + 2/6 = 5/6.' },
    ],
    quests: [
      {
        id: 'g5-lf-q1',
        level: 1,
        title: 'Add 1/3 + 1/4',
        story: 'A 1/3 piece and a 1/4 piece are different sizes, so we cannot just count them. Make a window with 3 parts and a window with 4 parts. Then slide them together to get pieces that match.',
        goalHint: 'Make one window 3 parts and the other 4 parts. Then set Slide together to 1.',
        initialParams: { d1: 2, d2: 3, overlap: 0 },
        checkSuccess: ({ d1, d2, overlap }) =>
          ((d1 === 3 && d2 === 4) || (d1 === 4 && d2 === 3)) && overlap >= 0.95,
        liveProgressHint: ({ d1, d2 }) =>
          (d1 === 3 && d2 === 4) || (d1 === 4 && d2 === 3)
            ? 'You have 3 parts and 4 parts. Now set Slide together to 1.'
            : `You have 1/${d1} and 1/${d2}. You need 1/3 and 1/4.`,
        encouragement: 'There are 3 × 4 = 12 same-size pieces. 4/12 + 3/12 = 7/12.',
        plainExplanation: 'A common denominator means cutting both fractions into pieces of the same size. Then you can count the pieces together.',
      },
    ],
    pitfalls: [
      {
        id: 'g5-lf-pf0',
        tag: 'Common mistake',
        title: 'Adding the tops and adding the bottoms',
        wrongHabit: '1/2 + 1/3 = 2/5.',
        rightUnderstanding: 'Halves and thirds are different sizes. Change both to sixths first: 3/6 + 2/6 = 5/6.',
        exampleCase: 'Use 1/2 to check: 2/5 is less than 1/2. But we started with 1/2 and added more, so 2/5 is too small.',
        demoParams: { d1: 2, d2: 3, overlap: 1 },
        demoNote: '1/2 covers 3 of the 6 pieces. 1/3 covers 2 of the 6 pieces. 3/6 + 2/6 = 5/6.',
      },
      {
        id: 'g5-lf-pf1',
        tag: 'Tricky spot',
        title: 'What part of it, or how long?',
        wrongHabit: 'A 3-foot ribbon is cut into 5 equal pieces. Someone says each piece is 3/5 of the ribbon and 1/5 foot long.',
        rightUnderstanding: 'It is the other way around. Each piece is 1 of 5 equal parts, so it is 1/5 of the ribbon. Its length is 3 ÷ 5 = 3/5 foot.',
        exampleCase: '"What fraction of the ribbon?" Use 1 ÷ the number of pieces. "How many feet?" Use the length ÷ the number of pieces.',
      },
    ],
    traps: [
      {
        id: 'g5-lf-tr1',
        title: 'The cut board',
        question: 'A board is 4 feet long. It is cut into 5 equal pieces. What fraction of the board is each piece? How long is each piece?',
        options: [
          {
            id: 'A',
            label: 'Each piece is 4/5 of the board and 1/5 foot long.',
            isCorrect: false,
            trapTag: 'the part and length mix-up',
            diagnosis: 'If each piece were 4/5 of the board, two pieces would already be more than the whole board. There are 5 equal pieces. What fraction is one of them?',
          },
          {
            id: 'B',
            label: 'Each piece is 1/5 of the board and 4/5 foot long.',
            isCorrect: true,
            diagnosis: 'Yes! One of 5 equal pieces is 1/5 of the board. The length is 4 feet ÷ 5 = 4/5 foot.',
          },
        ],
        shieldTip: 'For a part of the whole, use 1 ÷ pieces. For feet, use the length ÷ pieces.',
      },
    ],
    summaryPoints: [
      'To add fractions with different denominators, first change them to the same denominator. Then add the numerators and keep the denominator.',
      'Multiplying the two denominators always gives a common denominator. Sometimes there is a smaller one.',
      'Simplify your answer if you can. For example, 1/2 + 1/4 = 4/8 + 2/8 = 6/8 = 3/4.',
    ],
    CanvasComponent: createNumberBlockCanvas('lcm-fraction-grid'),
  },
];
