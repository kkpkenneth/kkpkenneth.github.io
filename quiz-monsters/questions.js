/********************************************************************
 * questions.js
 * Standardized 18-Type Curriculum Question Banks:
 *  1. NORMAL   -> Common Sense (kept as existing questions)
 *  2. FIRE     -> Languages (English, French, Chinese, etc.)
 *  3. ELECTRIC -> Mathematics
 *  4. GRASS    -> Biology
 *  5. POISON   -> Chemistry
 *  6. ROCK     -> Physics
 *  7. GROUND   -> Earth & Space Science
 *  8. GHOST    -> History
 *  9. WATER    -> Geography
 * 10. ICE      -> Civics & Law
 * 11. DARK     -> Economics & Business
 * 12. FIGHTING -> Physical & Health Education
 * 13. FAIRY    -> Visual Arts
 * 14. BUG      -> Music
 * 15. DRAGON   -> Drama & Dance
 * 16. STEEL    -> Computer Science & Coding
 * 17. FLYING   -> Applied Design & Trades
 * 18. PSYCHIC  -> Career & Life Education
 ********************************************************************/

const OG_REGION_QUESTIONS = [
  // --- NORMAL (1. Common Sense) ---
  { type: 'NORMAL', difficulty: 1, q: 'How many legs does a pet dog have?', options: ['4', '2', '6', '8'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What sound does a house cat make?', options: ['Meow', 'Woof', 'Moo', 'Quack'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'How many days are in one week?', options: ['7', '5', '10', '12'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the standard biological classification term for modern human beings?', options: ['Homo sapiens', 'Pan troglodytes', 'Canis lupus', 'Felis catus'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'In linguistics, what term describes a word that reads the same backward as forward?', options: ['Palindrome', 'Anagram', 'Homophone', 'Portmanteau'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of the following is a traditional primary color in paint and pigment mixing?', options: ['Red', 'Orange', 'Green', 'Purple'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'How many permanent teeth does an average healthy adult human have, including wisdom teeth?', options: ['32', '28', '30', '34'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'How many letters are in the modern English alphabet?', options: ['26', '24', '28', '25'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What literary term describes a word blending the sounds and meanings of two other words (e.g., "brunch")?', options: ['Portmanteau', 'Acronym', 'Euphemism', 'Idiom'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of these animals is commonly known as man\'s best friend?', options: ['Dog', 'Cat', 'Hamster', 'Parrot'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What figure of speech combines contradictory terms, such as "deafening silence"?', options: ['Oxymoron', 'Hyperbole', 'Metaphor', 'Onomatopoeia'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after January?', options: ['March', 'February', 'December', 'April'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after February?', options: ['April', 'January', 'March', 'May'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after March?', options: ['April', 'May', 'June', 'February'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after April?', options: ['June', 'March', 'July', 'May'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after May?', options: ['July', 'June', 'April', 'August'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after June?', options: ['May', 'August', 'July', 'September'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after July?', options: ['August', 'June', 'September', 'October'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after August?', options: ['October', 'November', 'July', 'September'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after September?', options: ['August', 'November', 'October', 'December'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after October?', options: ['December', 'November', 'September', 'January'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after November?', options: ['October', 'January', 'February', 'December'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after December?', options: ['January', 'February', 'November', 'March'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Monday?', options: ['Wednesday', 'Tuesday', 'Sunday', 'Thursday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Tuesday?', options: ['Thursday', 'Monday', 'Wednesday', 'Friday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Wednesday?', options: ['Tuesday', 'Friday', 'Saturday', 'Thursday'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Thursday?', options: ['Friday', 'Wednesday', 'Saturday', 'Monday'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Friday?', options: ['Sunday', 'Saturday', 'Thursday', 'Monday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Saturday?', options: ['Friday', 'Monday', 'Sunday', 'Tuesday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Sunday?', options: ['Tuesday', 'Saturday', 'Wednesday', 'Monday'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Spring?', options: ['Summer', 'Autumn', 'Winter', 'Fall'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Summer?', options: ['Winter', 'Spring', 'Autumn', 'Dry'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Autumn?', options: ['Spring', 'Summer', 'Monsoon', 'Winter'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Winter?', options: ['Summer', 'Spring', 'Autumn', 'Fall'], answer: 1 },
  // --- FIRE (2. Languages) ---
  { type: 'FIRE', difficulty: 1, q: 'In English, which part of speech names a person, place, thing, or idea?', options: ['Noun', 'Verb', 'Adjective', 'Preposition'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, which word is a synonym for "happy"?', options: ['Joyful', 'Angry', 'Tired', 'Afraid'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, which word is the antonym (opposite) of "hot"?', options: ['Cold', 'Warm', 'Bright', 'Fast'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, which punctuation mark usually ends a direct question?', options: ['Question mark (?)', 'Comma (,)', 'Semicolon (;)', 'Colon (:)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, what is the plural form of "child"?', options: ['Children', 'Childs', 'Childrens', 'Childes'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, which word is a verb (an action word)?', options: ['Run', 'Blue', 'Table', 'Quickly'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, which word is an adjective (describing a noun)?', options: ['Tall', 'Jump', 'Slowly', 'Under'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, what is the past tense of "go"?', options: ['Went', 'Goed', 'Gone', 'Going'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In English, which pair of words are homophones (sound the same, different meaning)?', options: ['Sea and see', 'Cat and dog', 'Big and large', 'Fast and slow'], answer: 0 },
  // --- ELECTRIC (3. Mathematics) ---
  { type: 'ELECTRIC', difficulty: 2, q: 'What is 5 + 5?', options: ['10', '8', '12', '55'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 14 × 6?', options: ['84', '78', '92', '74'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 144 ÷ 12?', options: ['12', '11', '14', '16'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 3/4 as a decimal?', options: ['0.75', '0.34', '0.65', '0.85'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 25% of 80?', options: ['20', '15', '25', '16'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the perimeter of a square with side length 9 cm?', options: ['36 cm', '81 cm', '18 cm', '27 cm'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the area of a rectangle with length 8 and width 5?', options: ['40', '26', '13', '35'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'Solve for x: x + 17 = 42', options: ['25', '23', '27', '59'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'Solve for x: 5x = 65', options: ['13', '12', '15', '11'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 2⁵ (2 to the power of 5)?', options: ['32', '16', '64', '10'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the square root of 169?', options: ['13', '12', '14', '11'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'How many degrees are in a right angle?', options: ['90°', '180°', '45°', '360°'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the sum of the interior angles of any triangle?', options: ['180°', '360°', '90°', '270°'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the greatest common factor (GCF) of 24 and 36?', options: ['12', '6', '8', '18'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the least common multiple (LCM) of 6 and 8?', options: ['24', '48', '12', '16'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'Which of the following is a prime number?', options: ['29', '27', '33', '39'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 0.4 × 0.5?', options: ['0.2', '0.02', '2.0', '0.9'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 7/10 − 2/5?', options: ['3/10', '5/5', '1/2', '1/5'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is (−8) + 15?', options: ['7', '−7', '23', '−23'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is (−6) × (−7)?', options: ['42', '−42', '−13', '13'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'How many sides does a hexagon have?', options: ['6', '5', '7', '8'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the median of the set {3, 7, 9, 14, 21}?', options: ['9', '10.8', '7', '14'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is the mean (average) of 10, 20, 30, and 40?', options: ['25', '20', '30', '22.5'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'A fair 6-sided die is rolled. What is the probability of rolling an even number?', options: ['1/2', '1/3', '1/6', '2/3'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'Convert 3.5 hours into minutes.', options: ['210 minutes', '185 minutes', '200 minutes', '240 minutes'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What is 15% of 200?', options: ['30', '15', '25', '35'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'Solve for x: 3x − 7 = 2x + 11', options: ['18', '4', '9', '14'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the area of a triangle with base 14 cm and height 9 cm?', options: ['63 cm²', '126 cm²', '23 cm²', '56 cm²'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'A right triangle has legs of length 6 and 8. What is the length of the hypotenuse?', options: ['10', '12', '14', '9'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the circumference of a circle with radius 5? (in terms of π)', options: ['10π', '25π', '5π', '20π'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the area of a circle with radius 6? (in terms of π)', options: ['36π', '12π', '18π', '6π'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the slope of the line passing through (2, 3) and (6, 11)?', options: ['2', '4', '1/2', '3'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'Factor completely: x² − 16', options: ['(x − 4)(x + 4)', '(x − 8)(x + 2)', '(x − 4)²', '(x + 4)²'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the value of 3² + 4³?', options: ['73', '25', '55', '81'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'Simplify: (2x³)(5x⁴)', options: ['10x⁷', '7x¹²', '10x¹²', '7x⁷'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'A shirt costs $40 and is discounted by 30%. What is the sale price?', options: ['$28', '$12', '$30', '$26'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'If 3/x = 9/24, what is the value of x?', options: ['8', '6', '9', '12'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the volume of a cube with edge length 4 cm?', options: ['64 cm³', '16 cm³', '48 cm³', '32 cm³'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the sum of the interior angles of a pentagon?', options: ['540°', '360°', '720°', '450°'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'If f(x) = 2x² − 3x + 1, what is f(3)?', options: ['10', '16', '12', '7'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'How many distinct ways can 4 different books be arranged on a shelf?', options: ['24', '16', '12', '8'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'Two fair coins are flipped. What is the probability of getting at least one head?', options: ['3/4', '1/2', '1/4', '2/3'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is log₁₀(1000)?', options: ['3', '2', '10', '100'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'In a 30°-60°-90° triangle, if the shortest side is 5, what is the hypotenuse?', options: ['10', '5√3', '5√2', '15'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the value of sin(30°)?', options: ['1/2', '√3/2', '√2/2', '1'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'Solve the system: x + y = 10 and x − y = 4. What is x?', options: ['7', '6', '3', '8'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the next term in the geometric sequence: 2, 6, 18, 54, ...?', options: ['162', '108', '144', '216'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is 5! (5 factorial)?', options: ['120', '60', '25', '720'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'If a car travels 195 km in 3 hours, what is its average speed?', options: ['65 km/h', '60 km/h', '70 km/h', '55 km/h'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the surface area of a cube with side length 3 cm?', options: ['54 cm²', '27 cm²', '36 cm²', '18 cm²'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the value of |−12| − |−5|?', options: ['7', '−7', '17', '−17'], answer: 0 },
  // --- GRASS (4. Biology) ---
  { type: 'GRASS', difficulty: 1, q: 'What color is healthy grass on a lawn?', options: ['Green', 'Blue', 'Purple', 'Red'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What do plants need from the sky to grow?', options: ['Sunlight and rain', 'Toys', 'Shoes', 'rocks'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which part of a tree grows underground?', options: ['Roots', 'Leaves', 'Branches', 'Apples'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What colorful insect does a caterpillar turn into?', options: ['Butterfly', 'Beetle', 'Ant', 'Grasshopper'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What machine made of metal parts can be programmed to help people?', options: ['Robot', 'Pillow', 'Tree', 'Cloud'], answer: 0 },
  // --- POISON (5. Chemistry) ---
  { type: 'POISON', difficulty: 1, q: 'Is fire hot or cold?', options: ['Hot', 'Cold', 'Frozen', 'Wet'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What do you use to put out a campfire?', options: ['Water', 'Paper', 'Dry leaves', 'Wood'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What happens to water when it gets very, very cold?', options: ['It freezes into ice', 'It boils', 'It turns into fire', 'It disappears'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What cold sweet treat do people eat on a cone in summer?', options: ['Ice cream', 'Hot soup', 'Toast', 'Oatmeal'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Should you ever eat wild mushrooms you find on the ground?', options: ['No, they can be poisonous', 'Yes, always', 'Only purple ones', 'Only at night'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Why should you wash your hands with soap before eating?', options: ['To wash away germs', 'To make your hands cold', 'To waste water', 'To paint your hands'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which slithering animal can sometimes have venomous fangs?', options: ['Snake', 'Rabbit', 'Pigeon', 'Goldfish'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What happens when dirt mixes with rain water?', options: ['It turns into mud', 'It turns into gold', 'It floats into space', 'It catches fire'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'In storybooks, what does a mythical dragon breathe from its mouth?', options: ['Fire', 'Bubbles', 'Confetti', 'Feathers'], answer: 0 },
  // --- ROCK (6. Physics) ---
  // --- GROUND (7. Earth & Space Science) ---
  { type: 'GROUND', difficulty: 1, q: 'What bright object in the sky gives us warmth during the day?', options: ['The Sun', 'The Moon', 'A Cloud', 'A Rainbow'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What falls from clouds when it is raining?', options: ['Water', 'Sand', 'Rocks', 'Leaves'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What do we drink when we feel thirsty?', options: ['Water', 'Rocks', 'Sand', 'Paper'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What bright flash appears in the sky during a thunderstorm?', options: ['Lightning', 'Snow', 'Fog', 'Rainbow'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What cold white flakes fall from the sky in winter?', options: ['Snow', 'Sand', 'Leaves', 'Confetti'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is a sandy beach covered with?', options: ['Sand', 'Carpet', 'Snow', 'Bricks'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What do you dig into when planting a garden?', options: ['Soil / Dirt', 'Clouds', 'Glass', 'Plastic'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What do we experience in our minds while sleeping at night?', options: ['Dreams', 'Homework', 'Running', 'Cooking'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Is a rock hard or soft?', options: ['Hard', 'Soft like a pillow', 'Fluffy', 'Liquid'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What are small, smooth rocks found by a river called?', options: ['Pebbles', 'Boulders', 'Clouds', 'Leaves'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What giant landforms are made of towering rock?', options: ['Mountains', 'Puddles', 'Meadows', 'Ponds'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'When does the sky become dark?', options: ['At night', 'At noon', 'In the morning', 'At lunchtime'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What shines in the night sky along with the stars?', options: ['The Moon', 'A Rainbow', 'The Sun', 'A Cloud'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which bird stays awake at night and says "Hoot"?', options: ['Owl', 'Robin', 'Duck', 'Penguin'], answer: 0 },
  // --- GHOST (8. History) ---
  { type: 'GHOST', difficulty: 1, q: 'What holiday features carved pumpkins and spooky costumes?', options: ['Halloween', 'Valentine\'s Day', 'New Year\'s Day', 'Earth Day'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What dark shape follows you on the ground when the sun shines?', options: ['Your shadow', 'A puddle', 'A cloud', 'A rainbow'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What traditional sound does a cartoon ghost make?', options: ['Boo!', 'ribbit!', 'Cock-a-doodle-doo!', 'Chirp!'], answer: 0 },
  // --- WATER (9. Geography) ---
  { type: 'WATER', difficulty: 1, q: 'What animal lives and swims in the water?', options: ['Fish', 'Squirrel', 'Chicken', 'Camel'], answer: 0 },
  // --- ICE (10. Civics & Law) ---
  // --- DARK (11. Economics & Business) ---
  // --- FIGHTING (12. Physical & Health Education) ---
  { type: 'FIGHTING', difficulty: 1, q: 'What part of your body do you use to kick a soccer ball?', options: ['Foot', 'Ear', 'Nose', 'Elbow'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Why do people exercise and play sports?', options: ['To stay strong and healthy', 'To fall asleep in class', 'To break their shoes', 'To get hungry'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What padded gear do boxers wear on their hands?', options: ['Boxing gloves', 'Mittens', 'Socks', 'Boots'], answer: 0 },
  // --- FAIRY (13. Visual Arts) ---
  { type: 'FAIRY', difficulty: 1, q: 'How many colors are in a classic rainbow?', options: ['7', '2', '15', '1'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What magical stick does a fairy godmother wave in stories?', options: ['Magic wand', 'Broomstick', 'Umbrella', 'Spoon'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'How do many fairy tale storybooks end?', options: ['Happily ever after', 'To be continued tomorrow', 'Time for lunch', 'The alarm rang'], answer: 0 },
  // --- BUG (14. Music) ---
  { type: 'BUG', difficulty: 1, q: 'Which buzzing insect makes sweet honey?', options: ['Bee', 'Mosquito', 'Fly', 'Cricket'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'Which small red bug has black spots on its back?', options: ['Ladybug', 'Dragonfly', 'Moth', 'Wasp'], answer: 0 },
  // --- DRAGON (15. Drama & Dance) ---
  { type: 'DRAGON', difficulty: 1, q: 'What giant reptiles lived on Earth millions of years ago?', options: ['Dinosaurs', 'Puppies', 'Kittens', 'Hamsters'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'Does a mythical flying dragon have wings?', options: ['Yes', 'No, it has wheels', 'No, it has fins only', 'No'], answer: 0 },
  // --- STEEL (16. Computer Science & Coding) ---
  { type: 'STEEL', difficulty: 1, q: 'What do you put inside a flashlight or TV remote to power it?', options: ['Batteries', 'Coins', 'Marbles', 'Cookies'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What do you flip on the wall to turn on a room light?', options: ['Light switch', 'Door handle', 'Window lock', 'Faucet'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What material are spoons, forks, and keys usually made of?', options: ['Metal', 'Paper', 'Cloth', 'Bread'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What sticks to a refrigerator door?', options: ['A magnet', 'A leaf', 'A деревянный block', 'A feather'], answer: 0 },
  // --- FLYING (17. Applied Design & Trades) ---
  { type: 'FLYING', difficulty: 1, q: 'What body parts do birds use to fly in the sky?', options: ['Wings', 'Fins', 'Horns', 'Shells'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'Which machine flies passengers high above the clouds?', options: ['Airplane', 'Submarine', 'Train', 'Bicycle'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What covers a bird\'s body to help it fly and stay warm?', options: ['Feathers', 'Scales', 'Fur', 'Shell'], answer: 0 },
  // --- PSYCHIC (18. Career & Life Education) ---
  { type: 'PSYCHIC', difficulty: 1, q: 'Which organ inside your head do you use to think and learn?', options: ['Brain', 'Stomach', 'Knee', 'Toe'], answer: 0 },

];

const EAST_ASIA_QUESTIONS = [
  // --- NORMAL (1. Common Sense) ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the Chinese character for "person / human"?', options: ['人 (rén)', '木 (mù)', '水 (shuǐ)', '火 (huǒ)'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the Chinese character for "big / large"?', options: ['大 (dà)', '小 (xiǎo)', '山 (shān)', '田 (tián)'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What is the Chinese character for "mouth"?', options: ['口 (kǒu)', '日 (rì)', '月 (yuè)', '手 (shǒu)'], answer: 0 },
  // --- FIRE (2. Languages) ---
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "fire"?', options: ['火 (huǒ)', '水 (shuǐ)', '木 (mù)', '金 (jīn)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "hot"?', options: ['熱 / 热 (rè)', '冷 (lěng)', '水 (shuǐ)', '冰 (bīng)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "water"?', options: ['水 (shuǐ)', '火 (huǒ)', '山 (shān)', '土 (tǔ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "sea / ocean"?', options: ['海 (hǎi)', '山 (shān)', '林 (lín)', '日 (rì)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "tree / wood"?', options: ['木 (mù)', '火 (huǒ)', '水 (shuǐ)', '金 (jīn)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "grass"?', options: ['草 (cǎo)', '石 (shí)', '鳥 (niǎo)', '魚 (yú)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "flower"?', options: ['花 (huā)', '月 (yuè)', '風 (fēng)', '雪 (xuě)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "electricity / lightning"?', options: ['電 / 电 (diàn)', '水 (shuǐ)', '木 (mù)', '土 (tǔ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "thunder"?', options: ['雷 (léi)', '雲 (yún)', '雪 (xuě)', '山 (shān)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "ice"?', options: ['冰 (bīng)', '火 (huǒ)', '日 (rì)', '木 (mù)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "snow"?', options: ['雪 (xuě)', '雨 (yǔ)', '風 (fēng)', '花 (huā)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "hand"?', options: ['手 (shǒu)', '口 (kǒu)', '目 (mù)', '耳 (ěr)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "strength / power"?', options: ['力 (lì)', '刀 (dāo)', '人 (rén)', '心 (xīn)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "poison / toxin"?', options: ['毒 (dú)', '藥 (yào)', '茶 (chá)', '水 (shuǐ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "snake"?', options: ['蛇 (shé)', '馬 (mǎ)', '羊 (yáng)', '牛 (niú)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "earth / soil"?', options: ['土 (tǔ)', '水 (shuǐ)', '火 (huǒ)', '風 (fēng)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "field / farmland"?', options: ['田 (tián)', '日 (rì)', '月 (yuè)', '目 (mù)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "sky / heaven"?', options: ['天 (tiān)', '地 (dì)', '山 (shān)', '水 (shuǐ)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "wind"?', options: ['風 / 风 (fēng)', '雨 (yǔ)', '石 (shí)', '火 (huǒ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "bird"?', options: ['鳥 / 鸟 (niǎo)', '魚 (yú)', '馬 (mǎ)', '犬 (quǎn)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "heart / mind"?', options: ['心 (xīn)', '手 (shǒu)', '足 (zú)', '口 (kǒu)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "eye"?', options: ['目 (mù)', '耳 (ěr)', '口 (kǒu)', '日 (rì)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "insect / bug / worm"?', options: ['蟲 / 虫 (chóng)', '魚 (yú)', '鳥 (niǎo)', '木 (mù)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "silkworm"?', options: ['蠶 / 蚕 (cán)', '馬 (mǎ)', '牛 (niú)', '羊 (yáng)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "mountain"?', options: ['山 (shān)', '水 (shuǐ)', '川 (chuān)', '火 (huǒ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "stone / rock"?', options: ['石 (shí)', '木 (mù)', '田 (tián)', '金 (jīn)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "ghost / spirit"?', options: ['鬼 (guǐ)', '人 (rén)', '王 (wáng)', '天 (tiān)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "shadow"?', options: ['影 (yǐng)', '光 (guāng)', '日 (rì)', '火 (huǒ)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "dragon"?', options: ['龍 / 龙 (lóng)', '虎 (hǔ)', '馬 (mǎ)', '鳥 (niǎo)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "king / monarch"?', options: ['王 (wáng)', '玉 (yù)', '土 (tǔ)', '工 (gōng)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "moon"?', options: ['月 (yuè)', '日 (rì)', '火 (huǒ)', '山 (shān)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "black"?', options: ['黑 (hēi)', '白 (bái)', '紅 (hóng)', '青 (qīng)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "night"?', options: ['夜 (yè)', '早 (zǎo)', '日 (rì)', '春 (chūn)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "metal / gold"?', options: ['金 (jīn)', '木 (mù)', '水 (shuǐ)', '火 (huǒ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "iron"?', options: ['鐵 / 铁 (tiě)', '木 (mù)', '石 (shí)', '草 (cǎo)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What is the Chinese character for "immortal / fairy" (person + mountain)?', options: ['仙 (xiān)', '休 (xiū)', '林 (lín)', '明 (míng)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the Chinese character for "star"?', options: ['星 (xīng)', '雨 (yǔ)', '雲 (yún)', '土 (tǔ)'], answer: 0 },
  // --- ELECTRIC (3. Mathematics) ---
  // --- GRASS (4. Biology) ---
  // --- POISON (5. Chemistry) ---
  // --- ROCK (6. Physics) ---
  // --- GROUND (7. Earth & Space Science) ---
  // --- GHOST (8. History) ---
  // --- WATER (9. Geography) ---
  // --- ICE (10. Civics & Law) ---
  // --- DARK (11. Economics & Business) ---
  // --- FIGHTING (12. Physical & Health Education) ---
  // --- FAIRY (13. Visual Arts) ---
  // --- BUG (14. Music) ---
  // --- DRAGON (15. Drama & Dance) ---
  // --- STEEL (16. Computer Science & Coding) ---
  // --- FLYING (17. Applied Design & Trades) ---
  // --- PSYCHIC (18. Career & Life Education) ---
];

const WEST_EUROPE_QUESTIONS = [
  // --- NORMAL (1. Common Sense) ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the capital city of France?', options: ['Paris', 'Lyon', 'Marseille', 'Nice'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the capital city of the United Kingdom?', options: ['London', 'Manchester', 'Edinburgh', 'Dublin'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which shared currency is used by most countries in the European Union?', options: ['Euro', 'Pound', 'Franc', 'Mark'], answer: 0 },
  // --- FIRE (2. Languages) ---
  { type: 'FIRE', difficulty: 1, q: 'In French, what does "Bonjour" mean in English?', options: ['Hello / Good day', 'Goodnight', 'Goodbye', 'Thank you'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Spanish, what does "Gracias" mean in English?', options: ['Thank you', 'Please', 'Sorry', 'Welcome'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In French, which word means "water"?', options: ['Eau', 'Feu', 'Terre', 'Air'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Spanish, which word means "book"?', options: ['Libro', 'Mesa', 'Silla', 'Puerta'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'In French, what does "Je m\'appelle..." mean?', options: ['My name is...', 'I am hungry', 'Where is the station?', 'I don\'t understand'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'In Spanish, what does "¿Dónde está la estación?" ask?', options: ['Where is the station?', 'How much does it cost?', 'What time is it?', 'Do you speak English?'], answer: 0 },
  // --- ELECTRIC (3. Mathematics) ---
  // --- GRASS (4. Biology) ---
  { type: 'GRASS', difficulty: 2, q: 'What three-leafed plant is a national symbol of Ireland?', options: ['Shamrock', 'Rose', 'Thistle', 'Lavender'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which famous holiday has its ancient roots in the Celtic festival of Samhain in Ireland?', options: ['Halloween', 'Easter', 'May Day', 'Bastille Day'], answer: 0 },
  // --- POISON (5. Chemistry) ---
  { type: 'POISON', difficulty: 1, q: 'Which famous Italian volcano buried the ancient city of Pompeii?', options: ['Mount Vesuvius', 'Mount Etna', 'Mount Olympus', 'Mont Blanc'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which French brothers built and flew the first successful hot air balloon in 1783?', options: ['Montgolfier brothers', 'Wright brothers', 'Grimm brothers', 'Lumière brothers'], answer: 0 },
  // --- ROCK (6. Physics) ---
  // --- GROUND (7. Earth & Space Science) ---
  { type: 'GROUND', difficulty: 1, q: 'Which Italian city is famous for its canals and gondolas?', options: ['Venice', 'Rome', 'Milan', 'Naples'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which Italian scientist invented the first electric battery (voltaic pile)?', options: ['Alessandro Volta', 'Galileo Galilei', 'Leonardo da Vinci', 'Marco Polo'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which tall, snowy mountain range stretches across France, Switzerland, Italy, and Austria?', options: ['The Alps', 'The Andes', 'The Rockies', 'The Himalayas'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What is the highest mountain peak in the Alps?', options: ['Mont Blanc', 'Matterhorn', 'Mount Etna', 'Ben Nevis'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What famous ancient arena in Rome hosted gladiator contests?', options: ['The Colosseum', 'The Parthenon', 'Stonehenge', 'The Louvre'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which famous prehistoric stone circle stands on Salisbury Plain in England?', options: ['Stonehenge', 'Acropolis', 'Pompeii', 'Alhambra'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which famous white cliffs overlook the English Channel in southern England?', options: ['White Cliffs of Dover', 'Cliffs of Moher', 'Rock of Gibraltar', 'Matterhorn'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which famous ancient marble temple overlooks Athens, Greece?', options: ['The Parthenon', 'The Colosseum', 'Notre-Dame', 'Sagrada Família'], answer: 0 },
  // --- GHOST (8. History) ---
  { type: 'GHOST', difficulty: 1, q: 'Which medieval pandemic spread across Europe in the 14th century?', options: ['The Black Death', 'Scurvy', 'Smallpox', 'Polio'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which Scottish scientist discovered penicillin, the world\'s first antibiotic?', options: ['Alexander Fleming', 'Isaac Newton', 'Charles Darwin', 'James Watt'], answer: 0 },
  // --- WATER (9. Geography) ---
  { type: 'WATER', difficulty: 2, q: 'Which European country is famous for spicy chorizo and paella?', options: ['Spain', 'Ireland', 'Netherlands', 'Belgium'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which narrow body of water separates England from France?', options: ['English Channel', 'Mediterranean Sea', 'Baltic Sea', 'North Sea'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which European river flows directly through London?', options: ['River Thames', 'River Seine', 'Rhine River', 'Danube River'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which European country is known as the "Emerald Isle" for its green landscapes?', options: ['Ireland', 'Spain', 'Portugal', 'Belgium'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which country is world-famous for its colorful tulip fields and windmills?', options: ['Netherlands', 'Germany', 'Switzerland', 'Austria'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'In which ancient European city did the Olympic Games begin?', options: ['Olympia (Greece)', 'Rome (Italy)', 'Paris (France)', 'Madrid (Spain)'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which famous Spanish-speaking country shares the Iberian Peninsula with Portugal?', options: ['Spain', 'Italy', 'France', 'Greece'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which river flows through the heart of Paris past the Eiffel Tower?', options: ['River Seine', 'River Thames', 'Rhine River', 'Tagus River'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which European country is famous for producing Swiss cheese and chocolate?', options: ['Switzerland', 'Spain', 'Ireland', 'Portugal'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which European city is the capital of Belgium and headquarters of the EU?', options: ['Brussels', 'Amsterdam', 'Berlin', 'Lisbon'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which country in the United Kingdom has a red dragon on its flag?', options: ['Wales', 'Scotland', 'England', 'Northern Ireland'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which European country is famous for the historic city of Lisbon and pastel de nata?', options: ['Portugal', 'Germany', 'Belgium', 'Austria'], answer: 0 },
  // --- ICE (10. Civics & Law) ---
  // --- DARK (11. Economics & Business) ---
  { type: 'DARK', difficulty: 2, q: 'Which famous English playwright wrote "Hamlet", "Macbeth", and "Romeo and Juliet"?', options: ['William Shakespeare', 'Charles Dickens', 'Jane Austen', 'J.R.R. Tolkien'], answer: 0 },
  // --- FIGHTING (12. Physical & Health Education) ---
  // --- FAIRY (13. Visual Arts) ---
  { type: 'FAIRY', difficulty: 1, q: 'Which world-famous museum in Paris is home to the Mona Lisa?', options: ['The Louvre', 'British Museum', 'Prado Museum', 'Rijksmuseum'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Who painted the Mona Lisa during the Italian Renaissance?', options: ['Leonardo da Vinci', 'Pablo Picasso', 'Vincent van Gogh', 'Claude Monet'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'Which German brothers collected classic fairy tales like Cinderella and Hansel and Gretel?', options: ['Brothers Grimm', 'Montgolfier Brothers', 'Wright Brothers', 'Lumière Brothers'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Which fairy-tale castle in Bavaria, Germany inspired Disney\'s Sleeping Beauty Castle?', options: ['Neuschwanstein Castle', 'Windsor Castle', 'Edinburgh Castle', 'Versailles'], answer: 0 },
  // --- BUG (14. Music) ---
  // --- DRAGON (15. Drama & Dance) ---
  { type: 'DRAGON', difficulty: 1, q: 'Which famous clock tower stands at the Palace of Westminster in London?', options: ['Big Ben', 'Eiffel Tower', 'Leaning Tower', 'Brandenburg Gate'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'Which historic cathedral in Paris is famous for its gothic gargoyles and bell towers?', options: ['Notre-Dame', 'Westminster Abbey', 'St. Peter\'s Basilica', 'Cologne Cathedral'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What is the capital city of Germany?', options: ['Berlin', 'Munich', 'Frankfurt', 'Hamburg'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'Which towering iron landmark in Paris was built for the 1889 World\'s Fair?', options: ['Eiffel Tower', 'Big Ben', 'Atomium', 'Brandenburg Gate'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'Which German city is home to the historic Brandenburg Gate?', options: ['Berlin', 'Hamburg', 'Cologne', 'Stuttgart'], answer: 0 },
  // --- STEEL (16. Computer Science & Coding) ---
  // --- FLYING (17. Applied Design & Trades) ---
  // --- PSYCHIC (18. Career & Life Education) ---
];

const NORTH_AMERICA_QUESTIONS = [
  // --- NORMAL (1. Common Sense) ---
  { type: 'NORMAL', difficulty: 1, q: 'Which two languages are the official federal languages of Canada?', options: ['English and French', 'English and Spanish', 'French and Inuktitut', 'English and German'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which country shares the island of Hispaniola with the Dominican Republic and speaks Haitian Creole?', options: ['Haiti', 'Jamaica', 'Cuba', 'Bahamas'], answer: 0 },
  // --- FIRE (2. Languages) ---
  { type: 'FIRE', difficulty: 1, q: 'What does \'Konnichiwa (こんにちは)\' mean in English?', options: ['Hello / Good afternoon', 'Goodnight', 'Goodbye', 'Please'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Arigatō (ありがとう)\' mean in English?', options: ['Thank you', 'Sorry', 'Excuse me', 'Welcome'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Sayōnara (さようなら)\' mean in English?', options: ['Goodbye', 'Good morning', 'Good evening', 'See you later'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Hai (はい)\' mean in English?', options: ['Yes', 'No', 'Maybe', 'Never'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Īe (いいえ)\' mean in English?', options: ['No', 'Yes', 'Always', 'Please'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Ohayō (おはよう)\' mean in English?', options: ['Good morning', 'Good night', 'Good afternoon', 'Thank you'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Konbanwa (こんばんは)\' mean in English?', options: ['Good evening', 'Good morning', 'Goodbye', 'Excuse me'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Oyasumi (おやすみ)\' mean in English?', options: ['Good night', 'Hello', 'Please', 'Welcome'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Sumimasen (すみません)\' commonly mean in English?', options: ['Excuse me / Sorry', 'Thank you very much', 'Good luck', 'You are welcome'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Gomen nasai (ごめんなさい)\' mean in English?', options: ['I am sorry', 'Please help', 'See you soon', 'Good evening'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does \'Onegaishimasu (お願いします)\' mean in English?', options: ['Please (requesting)', 'Goodbye', 'I do not know', 'Good morning'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'cat\'?', options: ['Neko (ねこ)', 'Inu (いぬ)', 'Tori (とり)', 'Sakana (さかな)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'dog\'?', options: ['Inu (いぬ)', 'Neko (ねこ)', 'Uma (うま)', 'Usagi (うさぎ)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'water\'?', options: ['Mizu (みず)', 'Hi (ひ)', 'Ki (き)', 'Ishi (いし)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'book\'?', options: ['Hon (ほん)', 'Kutsu (くつ)', 'Kasa (かさ)', 'Kagi (かぎ)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'mountain\'?', options: ['Yama (やま)', 'Kawa (かわ)', 'Umi (うみ)', 'Sora (そら)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'river\'?', options: ['Kawa (かわ)', 'Yama (やま)', 'Hana (はな)', 'Tsuki (つき)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'flower\'?', options: ['Hana (はな)', 'Mizu (みず)', 'Kaze (かぜ)', 'Yuki (ゆき)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Japanese word means \'friend\'?', options: ['Tomodachi (ともだち)', 'Sensei (せんせい)', 'Kazoku (かぞく)', 'Gakusei (がくせい)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is \'Aka (あか)\' in English?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is \'Ao (あお)\' in English?', options: ['Blue', 'Black', 'White', 'Pink'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is \'Kuro (くろ)\' in English?', options: ['Black', 'White', 'Red', 'Orange'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is \'Shiro (しろ)\' in English?', options: ['White', 'Black', 'Blue', 'Green'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What number is \'Ichi (いち)\' in Japanese?', options: ['One (1)', 'Two (2)', 'Three (3)', 'Four (4)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What number is \'Go (ご)\' in Japanese?', options: ['Five (5)', 'Six (6)', 'Seven (7)', 'Eight (8)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Genki desu ka ? (元気ですか？)\' mean in English?', options: ['How are you / Are you well?', 'Where do you live?', 'What time is it?', 'How much is this?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Watashi wa ... desu (私は〜です)\' mean in English?', options: ['I am...', 'I want...', 'I see...', 'I have...'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Wakarimasen (わかりません)\' mean in English?', options: ['I do not understand', 'I am hungry', 'I am leaving', 'I agree'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Shiranai (知らない)\' mean in English?', options: ['I do not know', 'I remember', 'I forgot', 'I like it'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Ikura desu ka ? (いくらですか？)\' ask in English?', options: ['How much does it cost?', 'Where is the exit?', 'Who is that?', 'When does it start?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Doko desu ka ? (どこですか？)\' ask in English?', options: ['Where is it?', 'Why is it here?', 'How many are there?', 'What is your name?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Mata ashita (また明日)\' mean in English?', options: ['See you tomorrow', 'See you last week', 'Good morning', 'Thank you very much'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Itadakimasu (いただきます)\' mean before eating a meal?', options: ['A phrase of gratitude before eating', 'Goodbye for the night', 'Where is the bill?', 'Please wake me up'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Gochisōsama deshita (ごちそうさまでした)\' mean after eating?', options: ['Thank you for the meal', 'I am very thirsty', 'Excuse me, please pass', 'What a sunny day'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Dō itashimashite (どういたしまして)\' mean in English?', options: ['You are welcome', 'I am sorry', 'Good afternoon', 'Let us go'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'today\'?', options: ['Kyō (きょう)', 'Ashita (あした)', 'Kinō (きのう)', 'Ima (いま)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'tomorrow\'?', options: ['Ashita (あした)', 'Kyō (きょう)', 'Kinō (きのう)', 'Mainichi (まいにち)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'yesterday\'?', options: ['Kinō (きのう)', 'Ashita (あした)', 'Kyō (きょう)', 'Raishū (らいしゅう)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is \'Getsuyōbi (月曜日)\'?', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is \'Suiyōbi (水曜日)\'?', options: ['Wednesday', 'Thursday', 'Friday', 'Saturday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is \'Kinyōbi (金曜日)\'?', options: ['Friday', 'Saturday', 'Sunday', 'Monday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is \'Nichiyōbi (日曜日)\'?', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'train station\'?', options: ['Eki (えき)', 'Kūkō (くうこう)', 'Ginkō (ぎんこう)', 'Byōin (びょういん)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'airport\'?', options: ['Kūkō (くうこう)', 'Eki (えき)', 'Gakkō (がっこう)', 'Kōen (こうえん)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'left\' (direction)?', options: ['Hidari (ひだり)', 'Migi (みぎ)', 'Mae (まえ)', 'Ushiro (うしろ)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'right\' (direction)?', options: ['Migi (みぎ)', 'Hidari (ひだり)', 'Ue (うえ)', 'Shita (した)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'delicious\'?', options: ['Oishii (おいしい)', 'Samui (さむい)', 'Atsui (あつい)', 'Takai (たかい)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Japanese word means \'cold\' (weather/temperature)?', options: ['Samui (さむい)', 'Oishii (おいしい)', 'Yasashii (やさしい)', 'Omoshiroi (おもしろい)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Eigo ga hanasemasu ka ? (英語が話せますか？)\' ask?', options: ['Can you speak English?', 'Where is the bus stop?', 'Do you have a map?', 'What is your favorite food?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does \'Yoroshiku onegaishimasu (よろしくお願いします)\' express when meeting someone?', options: ['Pleased to meet you / Please treat me kindly', 'Good morning, I am awake', 'How much does this cost?', 'Where is the train?'], answer: 0 },
  // --- ELECTRIC (3. Mathematics) ---
  // --- GRASS (4. Biology) ---
  { type: 'GRASS', difficulty: 1, q: 'Which tree leaf is featured at the center of the national flag of Canada?', options: ['Maple leaf', 'Oak leaf', 'Birch leaf', 'Pine needle'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which succulent plant native to Mexico is harvested to produce agave nectar and tequila?', options: ['Blue Agave', 'Saguaro Cactus', 'Aloe Vera', 'Yucca Palm'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which tiny insect migrates thousands of kilometers from Canada to overwinter in Mexican oyamel fir forests?', options: ['Monarch Butterfly', 'Atlas Moth', 'Cicada', 'Dragonfly'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which Caribbean nation\'s national fruit, Ackee, must be fully sun-ripened before eating to avoid toxins?', options: ['Jamaica', 'Cuba', 'Bahamas', 'Dominican Republic'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What is the name of the famous street festival and museum tradition in Nassau, Bahamas?', options: ['Junkanoo', 'Mardi Gras', 'Crop Over', 'Caribana'], answer: 0 },
  // --- POISON (5. Chemistry) ---
  { type: 'POISON', difficulty: 1, q: 'Which Mexican atmospheric chemist won the Nobel Prize for showing how CFCs deplete the ozone layer?', options: ['Mario Molina', 'Richard Feynman', 'Frederick Banting', 'Carlos Finlay'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What spicy compound gives Scotch bonnet peppers in Jamaican Jerk seasoning their intense heat?', options: ['Capsaicin', 'Caffeine', 'Piperine', 'Menthol'], answer: 0 },
  // --- ROCK (6. Physics) ---
  // --- GROUND (7. Earth & Space Science) ---
  { type: 'GROUND', difficulty: 2, q: 'What are the natural limestone sinkholes filled with clear groundwater on Mexico\'s Yucatán Peninsula called?', options: ['Cenotes', 'Fjords', 'Atolls', 'Estuaries'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which American physicist created visual diagrams to represent subatomic particle interactions?', options: ['Richard Feynman', 'Isaac Newton', 'Max Planck', 'Niels Bohr'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'In Jamaican dub music, which audio device removes high frequencies to isolate deep sub-bass waves?', options: ['Low-pass filter', 'High-pass filter', 'Capacitor bank', 'Oscilloscope'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is the northernmost region of Canada where ground remains frozen year-round?', options: ['Arctic Tundra', 'Sonoran Desert', 'Great Plains', 'Boreal Swamp'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which icy polar vortex phenomenon frequently brings sub-zero air masses south across Canada and the US?', options: ['Jet Stream dip', 'Trade Wind reversal', 'El Niño plume', 'Monsoon trough'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which massive steep-sided canyon in Arizona was carved by the Colorado River?', options: ['Grand Canyon', 'Bryce Canyon', 'Copper Canyon', 'Colca Canyon'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Where in Mexico did the Chicxulub asteroid strike 66 million years ago, ending the age of non-avian dinosaurs?', options: ['Yucatán Peninsula', 'Baja California', 'Sierra Madre', 'Chihuahuan Desert'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which large bird of prey is the national bird and symbol of the United States?', options: ['Bald Eagle', 'Andean Condor', 'Peregrine Falcon', 'Snowy Owl'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which famous stepped stone pyramid stands at the ancient Maya city of Chichén Itzá in Mexico?', options: ['El Castillo', 'Great Pyramid of Giza', 'Machu Picchu', 'Ziggurat of Ur'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which rare blue volcanic gemstone is found exclusively in the Dominican Republic?', options: ['Larimar', 'Lapis Lazuli', 'Turquoise', 'Tanzanite'], answer: 0 },
  // --- GHOST (8. History) ---
  { type: 'GHOST', difficulty: 1, q: 'Which Cuban doctor proved that Yellow Fever is transmitted by Aedes aegypti mosquitoes?', options: ['Carlos Finlay', 'Louis Pasteur', 'Alexander Fleming', 'Edward Jenner'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which hormone discovered by Frederick Banting in Toronto regulates blood glucose levels?', options: ['Insulin', 'Adrenaline', 'Melatonin', 'Cortisol'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'Which vibrant Mexican holiday honors departed loved ones with marigolds and altars?', options: ['Día de los Muertos', 'Carnival', 'Junkanoo', 'Inti Raymi'], answer: 0 },
  // --- WATER (9. Geography) ---
  { type: 'WATER', difficulty: 1, q: 'Which chain of five massive freshwater lakes sits along the Canada–United States border?', options: ['The Great Lakes', 'The Finger Lakes', 'The Rift Lakes', 'The Glacial Lakes'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which Caribbean nation is famous for producing record-breaking Olympic sprinters like Usain Bolt?', options: ['Jamaica', 'Bahamas', 'Cuba', 'Haiti'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which massive mountaintop stone fortress in northern Haiti was built to defend independence in the early 1800s?', options: ['Citadelle Laferrière', 'El Morro', 'Fortress of Louisbourg', 'Castillo de San Marcos'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which famous seawall promenade stretches along the coast of Havana, Cuba?', options: ['El Malecón', 'La Rambla', 'Copacabana', 'The Embarcadero'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which city is the federal capital of Canada?', options: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which Caribbean nation became the first independent Black republic in the world in 1804?', options: ['Haiti', 'Jamaica', 'Cuba', 'Dominican Republic'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which music genre featuring offbeat rhythms originated in Jamaica in the late 1960s?', options: ['Reggae', 'Samba', 'Tango', 'Flamenco'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which citrus-cured seafood dish is a signature specialty of Nassau in the Bahamas?', options: ['Conch Salad', 'Poutine', 'Mole Poblano', 'Ropa Vieja'], answer: 0 },
  // --- ICE (10. Civics & Law) ---
  // --- DARK (11. Economics & Business) ---
  // --- FIGHTING (12. Physical & Health Education) ---
  { type: 'FIGHTING', difficulty: 2, q: 'Which masked Mexican professional wrestling tradition is known for high-flying acrobatics?', options: ['Lucha Libre', 'Capoeira', 'Sumo', 'Savate'], answer: 0 },
  // --- FAIRY (13. Visual Arts) ---
  // --- BUG (14. Music) ---
  { type: 'BUG', difficulty: 1, q: 'Dominican Amber is famous for preserving 20-million-year-old specimens of which organisms in 3D?', options: ['Ancient insects', 'Whale skeletons', 'Coral polyps', 'Trilobites'], answer: 0 },
  // --- DRAGON (15. Drama & Dance) ---
  { type: 'DRAGON', difficulty: 1, q: 'Which feathered serpent deity was worshipped across ancient Mesoamerican civilizations in Mexico?', options: ['Quetzalcoatl', 'Jörmungandr', 'Leviathan', 'Ryūjin'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'Which iconic suspension bridge spans the strait entering San Francisco Bay?', options: ['Golden Gate Bridge', 'Brooklyn Bridge', 'Tower Bridge', 'Sydney Harbour Bridge'], answer: 0 },
  // --- STEEL (16. Computer Science & Coding) ---
  // --- FLYING (17. Applied Design & Trades) ---
  // --- PSYCHIC (18. Career & Life Education) ---
];

const SOUTH_AMERICA_QUESTIONS = [
  // --- NORMAL (1. Common Sense) ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the most widely spoken official language across Brazil?', options: ['Portuguese', 'Spanish', 'French', 'Quechua'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which South American country is famous for the historic Inca citadel of Machu Picchu?', options: ['Peru', 'Chile', 'Colombia', 'Uruguay'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which South American country\'s name sits directly on the equator?', options: ['Ecuador', 'Bolivia', 'Paraguay', 'Guyana'], answer: 0 },
  // --- FIRE (2. Languages) ---
  { type: 'FIRE', difficulty: 1, q: 'What does "Hola" mean in Spanish?', options: ['Hello', 'Goodbye', 'Please', 'Thanks'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Adiós" mean in Spanish?', options: ['Goodbye', 'Good morning', 'Yes', 'No'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Gracias" mean in Spanish?', options: ['Thank you', 'Sorry', 'Excuse me', 'Welcome'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Por favor" mean in Spanish?', options: ['Please', 'Goodbye', 'I do not know', 'Good night'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Sí" mean in Spanish?', options: ['Yes', 'No', 'Maybe', 'Never'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "No" mean in Spanish?', options: ['No', 'Yes', 'Always', 'Please'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Buenos días" mean in Spanish?', options: ['Good morning', 'Good night', 'Goodbye', 'Thank you'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Buenas tardes" mean in Spanish?', options: ['Good afternoon', 'Good morning', 'Good night', 'See you later'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Buenas noches" mean in Spanish?', options: ['Good night / Good evening', 'Good morning', 'Hello', 'Please'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What does "Perdón" or "Lo siento" mean in Spanish?', options: ['Sorry', 'Thanks', 'Please', 'Welcome'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "water"?', options: ['Agua', 'Fuego', 'Tierra', 'Viento'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "house"?', options: ['Casa', 'Perro', 'Gato', 'Libro'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "dog"?', options: ['Perro', 'Gato', 'Pájaro', 'Pez'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "cat"?', options: ['Gato', 'Perro', 'Caballo', 'Conejo'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "book"?', options: ['Libro', 'Mesa', 'Silla', 'Puerta'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "sun"?', options: ['Sol', 'Luna', 'Estrella', 'Nube'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "moon"?', options: ['Luna', 'Sol', 'Mar', 'Río'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "mountain"?', options: ['Montaña', 'Río', 'Playa', 'Bosque'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "river"?', options: ['Río', 'Montaña', 'Ciudad', 'Calle'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which Spanish word means "friend" (masculine)?', options: ['Amigo', 'Familia', 'Hermano', 'Hermana'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is "Rojo" in Spanish?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is "Azul" in Spanish?', options: ['Blue', 'Black', 'White', 'Orange'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color is "Verde" in Spanish?', options: ['Green', 'Purple', 'Pink', 'Brown'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What number is "Uno" in Spanish?', options: ['One (1)', 'Two (2)', 'Three (3)', 'Four (4)'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What number is "Cinco" in Spanish?', options: ['Five (5)', 'Six (6)', 'Seven (7)', 'Eight (8)'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "¿Cómo estás?" mean in Spanish?', options: ['How are you?', 'Where do you live?', 'What is your name?', 'How old are you?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "Me llamo..." mean in Spanish?', options: ['My name is...', 'I am tired...', 'I am going to...', 'I like...'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "No entiendo" mean in Spanish?', options: ['I do not understand', 'I do not know', 'I cannot hear', 'I am not ready'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "No sé" mean in Spanish?', options: ['I do not know', 'I remember', 'I forgot', 'I agree'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "¿Cuánto cuesta?" ask in Spanish?', options: ['How much does it cost?', 'How far is it?', 'When do we leave?', 'Who is that?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "¿Dónde está el baño?" ask in Spanish?', options: ['Where is the bathroom?', 'What time does it open?', 'Where is the train?', 'How much is this?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "Hasta mañana" mean in Spanish?', options: ['See you tomorrow', 'See you later', 'Good morning', 'Thank you very much'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "De nada" commonly mean in Spanish?', options: ['You are welcome', 'I am sorry', 'Excuse me', 'Good evening'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish phrase means "I am hungry"?', options: ['Tengo hambre', 'Tengo sed', 'Tengo frío', 'Tengo calor'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish phrase means "I am thirsty"?', options: ['Tengo sed', 'Tengo hambre', 'Tengo miedo', 'Tengo razón'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "today"?', options: ['Hoy', 'Mañana', 'Ayer', 'Ahora'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "tomorrow"?', options: ['Mañana', 'Hoy', 'Ayer', 'Siempre'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "yesterday"?', options: ['Ayer', 'Mañana', 'Hoy', 'Pronto'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is "Lunes" in Spanish?', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is "Miércoles" in Spanish?', options: ['Wednesday', 'Thursday', 'Friday', 'Saturday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is "Viernes" in Spanish?', options: ['Friday', 'Saturday', 'Sunday', 'Monday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which day of the week is "Domingo" in Spanish?', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "train station"?', options: ['La estación', 'El aeropuerto', 'El banco', 'La farmacia'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "airport"?', options: ['El aeropuerto', 'La estación', 'El mercado', 'La playa'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "left" (direction)?', options: ['Izquierda', 'Derecha', 'Todo recto', 'Atrás'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "right" (direction)?', options: ['Derecha', 'Izquierda', 'Adelante', 'Debajo'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "food"?', options: ['Comida', 'Agua', 'Pan', 'Leche'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Spanish word means "city"?', options: ['Ciudad', 'País', 'Pueblo', 'Campo'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "¿Hablas inglés?" ask in Spanish?', options: ['Do you speak English?', 'Where are you from?', 'Do you have a pen?', 'Is it far?'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does "Mucho gusto" mean when meeting someone in Spanish?', options: ['Nice to meet you', 'See you soon', 'Good luck', 'Take care'], answer: 0 },
  // --- ELECTRIC (3. Mathematics) ---
  { type: 'ELECTRIC', difficulty: 1, q: 'If a train in Argentina travels 180 km in 3 hours at a constant speed, what is its speed in km/h?', options: ['60 km/h', '50 km/h', '70 km/h', '90 km/h'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the perimeter of a rectangular plaza in Montevideo that is 25 m long and 15 m wide?', options: ['80 m', '375 m', '40 m', '100 m'], answer: 0 },
  // --- GRASS (4. Biology) ---
  { type: 'GRASS', difficulty: 1, q: 'Which vast tropical rainforest basin spans much of northern South America and holds unmatched biodiversity?', options: ['Amazon Rainforest', 'Congo Basin', 'Taiga Forest', 'Sundarbans'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which large flightless bird native to South American grasslands is related to the ostrich?', options: ['Rhea', 'Emu', 'Cassowary', 'Kiwi'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which slow-moving arboreal mammal hangs upside down in South American rainforest canopies?', options: ['Three-toed sloth', 'Koala', 'Lemur', 'Pangolin'], answer: 0 },
  // --- POISON (5. Chemistry) ---
  { type: 'POISON', difficulty: 1, q: 'Which South American rainforest tree bark was historically used to extract quinine for treating malaria?', options: ['Cinchona tree', 'Baobab tree', 'Ginkgo tree', 'Redwood tree'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which brightly colored South American amphibians secrete alkaloids through their skin as a defense?', options: ['Poison dart frogs', 'Axolotls', 'Fire salamanders', 'Cane toads'], answer: 0 },
  // --- ROCK (6. Physics) ---
  { type: 'ROCK', difficulty: 1, q: 'What is the longest continental mountain range in the world, running along western South America?', options: ['The Andes', 'The Rockies', 'The Alps', 'The Pyrenees'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'In physics, why does water boil at a lower temperature high up in the Andes than at sea level?', options: ['Lower atmospheric pressure', 'Higher gravity', 'Stronger magnetic fields', 'Higher air density'], answer: 0 },
  // --- GROUND (7. Earth & Space Science) ---
  { type: 'GROUND', difficulty: 1, q: 'Which arid desert in northern Chile is widely recognized as one of the driest non-polar deserts on Earth?', options: ['Atacama Desert', 'Gobi Desert', 'Sahara Desert', 'Kalahari Desert'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What is the world\'s largest salt flat, located on the Bolivian Altiplano?', options: ['Salar de Uyuni', 'Bonneville Salt Flats', 'Rann of Kutch', 'Danakil Depression'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which high-altitude astronomical sites in Chile\'s Atacama Desert excel at observing the night sky?', options: ['Dry air and minimal light pollution', 'Thick cloud cover', 'High ocean humidity', 'Frequent thunderstorms'], answer: 0 },
  // --- GHOST (8. History) ---
  { type: 'GHOST', difficulty: 1, q: 'Which pre-Columbian Andean empire built an extensive road network (Qhapaq Ñan) across western South America?', options: ['Inca Empire', 'Maya Civilization', 'Aztec Empire', 'Olmec Civilization'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which South American independence leader is widely known as \'El Libertador\' across multiple countries?', options: ['Simón Bolívar', 'José de San Martín', 'Bernardo O\'Higgins', 'Dom Pedro I'], answer: 0 },
  // --- WATER (9. Geography) ---
  { type: 'WATER', difficulty: 1, q: 'Which South American river carries the largest volume of discharge of any river on Earth?', options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which famous waterfall system sits on the border between Argentina and Brazil?', options: ['Iguazu Falls', 'Niagara Falls', 'Victoria Falls', 'Angel Falls'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which high-altitude lake straddles the border of Peru and Bolivia?', options: ['Lake Titicaca', 'Lake Maracaibo', 'Lake Poopó', 'Lake Argentino'], answer: 0 },
  // --- ICE (10. Civics & Law) ---
  { type: 'ICE', difficulty: 1, q: 'Which South American regional trade bloc includes Argentina, Brazil, Paraguay, and Uruguay as founding members?', options: ['Mercosur', 'ASEAN', 'NAFTA', 'ECOWAS'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What does a citizen\'s vote in a democratic South American election primarily choose?', options: ['Public representatives and leaders', 'Weather forecasts', 'River tide schedules', 'Tax rates on individual receipts'], answer: 0 },
  // --- DARK (11. Economics & Business) ---
  { type: 'DARK', difficulty: 1, q: 'Which agricultural export has Brazil been the world\'s top producer of for over a century?', options: ['Coffee', 'Olives', 'Maple syrup', 'Dates'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'When a South American country exports copper and soy abroad, what does that bring into its economy?', options: ['Foreign export revenue', 'Zero trade balance impact', 'Automatic inflation elimination', 'Free domestic housing'], answer: 0 },
  // --- FIGHTING (12. Physical & Health Education) ---
  { type: 'FIGHTING', difficulty: 1, q: 'Which Afro-Brazilian martial art combines dance, acrobatics, music, and self-defense?', options: ['Capoeira', 'Judo', 'Taekwondo', 'Fencing'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which sport is overwhelmingly the most popular team sport across South America?', options: ['Football / Soccer', 'Ice hockey', 'Cricket', 'Lacrosse'], answer: 0 },
  // --- FAIRY (13. Visual Arts) ---
  { type: 'FAIRY', difficulty: 1, q: 'Which famous Argentine-born street dance and music style originated in Buenos Aires and Montevideo?', options: ['Tango', 'Flamenco', 'Salsa', 'Waltz'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Which Colombian author popularized \'magical realism\' in literature with \'One Hundred Years of Solitude\'?', options: ['Gabriel García Márquez', 'Jorge Luis Borges', 'Pablo Neruda', 'Isabel Allende'], answer: 0 },
  // --- BUG (14. Music) ---
  { type: 'BUG', difficulty: 1, q: 'Which upbeat Brazilian musical style and carnival dance is closely tied to Rio de Janeiro?', options: ['Samba', 'Bluegrass', 'Polka', 'Gregorian chant'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'Which traditional Andean wind instrument is a panpipe made of bamboo or reed tubes?', options: ['Zampoña / Siku', 'Bagpipes', 'Accordion', 'Harpsichord'], answer: 0 },
  // --- DRAGON (15. Drama & Dance) ---
  { type: 'DRAGON', difficulty: 1, q: 'Which annual celebration in Rio de Janeiro features elaborate parade floats, costumes, and samba schools?', options: ['Rio Carnival', 'Oktoberfest', 'Holi', 'Diwali'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'Which traditional folk dance from the pampas of Argentina and Uruguay uses rhythmic footwork and boleadoras?', options: ['Malambo', 'Bharatanatyam', 'Tarantella', 'Haka'], answer: 0 },
  // --- STEEL (16. Computer Science & Coding) ---
  { type: 'STEEL', difficulty: 1, q: 'In coding, what data structure stores items in order and lets you access them by index (0, 1, 2...)?', options: ['Array / List', 'Infinite loop', 'Syntax error', 'Power cable'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'If a travel app checks \'if (dexCount >= 100) unlockSouthAmerica();\', what programming construct is it using?', options: ['Conditional statement', 'Hardware resistor', 'CSS comment', 'Database deletion'], answer: 0 },
  // --- FLYING (17. Applied Design & Trades) ---
  { type: 'FLYING', difficulty: 1, q: 'Which engineering feat allows water to flow over a tall dam wall to generate hydroelectricity?', options: ['Hydroelectric turbine / dam', 'Windmill sail', 'Solar mirror', 'Steam locomotive'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'Why did Inca stone masons fit dry-stone blocks tightly together without mortar in earthquake zones?', options: ['Allows slight movement without collapsing', 'Makes the wall weigh nothing', 'Prevents all sunlight', 'Turns stone into liquid'], answer: 0 },
  // --- PSYCHIC (18. Career & Life Education) ---
  { type: 'PSYCHIC', difficulty: 1, q: 'When planning a multi-country trip across South America on a budget, what is a smart first step?', options: ['Set a clear budget and check entry rules', 'Book flights blindly without dates', 'Ignore currency exchange rates', 'Pack nothing for changing climates'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'When working on a team project or internship, what habit helps prevent misunderstandings?', options: ['Confirming deadlines and responsibilities clearly', 'Guessing teammates\' tasks silently', 'Ignoring feedback until the end', 'Skipping communication completely'], answer: 0 },
];



const SOUTHERN_AFRICA_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which language is widely spoken as a major lingua franca and official language in South Africa?', options: ['English', 'Mandarin', 'Portuguese', 'Japanese'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which Southern African country is famous for Victoria Falls, known locally as Mosi-oa-Tunya?', options: ['Zambia / Zimbabwe', 'Namibia', 'Botswana', 'Eswatini'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which Southern African nation is landlocked and famous for the Okavango Delta?', options: ['Botswana', 'Angola', 'Mozambique', 'Madagascar'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Zulu, what does \'Sawubona\' mean in English?', options: ['Hello / I see you', 'Goodbye', 'Thank you', 'Goodnight'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Afrikaans, what does \'Dankie\' mean in English?', options: ['Thank you', 'Please', 'Sorry', 'Water'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which Portuguese-speaking country lies on the southeastern coast of Southern Africa?', options: ['Mozambique', 'Lesotho', 'Eswatini', 'Malawi'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'A safari vehicle travels 150 km in 2.5 hours. What is its average speed?', options: ['60 km/h', '50 km/h', '65 km/h', '75 km/h'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'If a reserve fence surrounds a 12 km by 8 km sector, what is its perimeter?', options: ['40 km', '96 km', '20 km', '48 km'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which famous national park in South Africa is renowned for wildlife viewing including the Big Five?', options: ['Kruger National Park', 'Etosha Pan', 'Namib Desert', 'Table Mountain'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which iconic trees on Madagascar and parts of Southern Africa store water in thick trunks?', options: ['Baobab trees', 'Redwood trees', 'Maple trees', 'Bamboo groves'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Which venomous snake native to parts of Sub-Saharan and Southern Africa is among the longest venomous snakes?', options: ['Black mamba', 'Garter snake', 'Python', 'Boa constrictor'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which tropical insect-borne disease has historically been a major public health concern in parts of Southern Africa?', options: ['Malaria', 'Scurvy', 'Rickets', 'Beriberi'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'Which flat-topped sandstone landmark overlooks Cape Town, South Africa?', options: ['Table Mountain', 'Mount Fuji', 'Matterhorn', 'Grand Canyon'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'In physics, why does a heavy 4x4 vehicle exert less pressure on soft sand when tire pressure is lowered?', options: ['Larger contact area spreads force', 'Gravity decreases on sand', 'Mass disappears in sand', 'Friction becomes negative'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which ancient coastal desert in Namibia features towering red-orange sand dunes meeting the Atlantic?', options: ['Namib Desert', 'Atacama Desert', 'Gobi Desert', 'Mojave Desert'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which large semi-arid sandy basin spans much of Botswana, Namibia, and South Africa?', options: ['Kalahari Basin', 'Amazon Basin', 'Great Basin', 'Tarim Basin'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'Which monumental ancient stone ruins in Southern Africa gave Zimbabwe its name?', options: ['Great Zimbabwe', 'Machu Picchu', 'Chichen Itza', 'Stonehenge'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which historic island off Cape Town held political prisoners including Nelson Mandela during apartheid?', options: ['Robben Island', 'Easter Island', 'St. Helena', 'Zanzibar'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which major river forms part of the border between South Africa and Namibia?', options: ['Orange River', 'Danube River', 'Mekong River', 'Amazon River'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which Southern African country is completely surrounded by South Africa?', options: ['Lesotho', 'Namibia', 'Botswana', 'Angola'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What is the primary purpose of a constitution in a democratic country?', options: ['Define laws, rights, and government powers', 'Set daily weather rules', 'List sports scores', 'Fix restaurant prices'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What does \'rule of law\' mean in civics?', options: ['Laws apply equally to everyone', 'Leaders are above all laws', 'Rules change by coin flip', 'Courts only serve one group'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'Which precious mineral and gemstone is Southern Africa globally famous for mining and exporting?', options: ['Diamonds and gold', 'Maple syrup', 'Olive oil', 'Silk'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'When a country relies on a single export commodity, what economic risk does it face?', options: ['Price swings in global markets', 'Guaranteed zero inflation', 'Unlimited free imports', 'No need for trade'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which traditional stick-fighting martial art is practiced among Nguni communities in Southern Africa?', options: ['Ingwenya / Stick fighting', 'Sumo', 'Kendo', 'Muay Thai'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'Why is warm-up and hydration essential before running or playing outdoor sports?', options: ['Improves readiness and prevents overheating', 'Reduces muscle oxygen', 'Increases dehydration', 'Replaces all training'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'Which colorful beadwork and textile traditions are prominent across Southern African cultures?', options: ['Beaded crafts and woven fabrics', 'Oil-on-canvas Renaissance only', ' Porcelain tea sets', 'Ice sculptures'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'How does visual contrast help a poster or artwork stand out clearly?', options: ['Pairing light and dark or warm and cool tones', 'Using identical shades everywhere', 'Hiding the main subject', 'Removing all borders'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'Which musical style with infectious rhythms and vocal harmonies is closely associated with South Africa?', options: ['Maskandi / Kwaito / Amapiano', 'Bluegrass', 'Polka', ' Gregorian chant'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What is \'rhythm\' in music?', options: ['Pattern of beats and silences in time', 'Color of a canvas', 'Number of pages in a book', 'Speed of a car'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What role does storytelling play in traditional Southern African performance and drama?', options: ['Shares history, morals, and community values', 'Replaces spoken words with silence', 'Prevents audience participation', 'Only uses written scripts'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'Why do stage performers project their voices and use clear posture?', options: ['To be heard and understood by the audience', 'To whisper so no one hears', 'To stand behind scenery', 'To skip rehearsals'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'In programming, what does a \'loop\' do?', options: ['Repeats instructions while a condition holds', 'Deletes the operating system', 'Turns off the monitor', 'Compiles hardware into plastic'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'Why is testing edge cases (like an empty list) important when writing code?', options: ['Prevents crashes on unusual inputs', 'Makes code slower on purpose', 'Removes all variables', 'Skips error checking'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What is the main job of a bridge truss or arch design?', options: ['Transfer loads safely across a span', 'Block all wind permanently', 'Float without supports', 'Melt in sunlight'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'Why do builders check level and plumb during construction?', options: ['Ensures walls and floors are straight and stable', 'Makes lumber bend randomly', 'Replaces all measurements', 'Hides foundation cracks'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'When exploring different careers, what is a helpful first step?', options: ['Match your strengths and interests to roles', 'Pick a job with eyes closed', 'Avoid learning new skills', 'Ignore work-life balance'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What is a practical habit when setting a medium-term personal or study goal?', options: ['Break it into small milestones with checkpoints', 'Wait until the last hour', 'Change goals every minute', 'Never review progress'], answer: 0 },
];

const OCEANIA_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which continent/region includes Australia, New Zealand, and Pacific island nations?', options: ['Oceania', 'Europe', 'South America', 'Antarctica'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which unique egg-laying mammal is native to Australia?', options: ['Platypus', 'Kangaroo', 'Koala', 'Wombat'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which New Zealand bird is flightless and a well-known national symbol?', options: ['Kiwi', 'Albatross', 'Pelican', 'Flamingo'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Māori (New Zealand), what does \'Kia ora\' commonly mean?', options: ['Hello / Be well / Kia ora', 'Goodbye forever', 'Thank you for the bill', 'What time is it'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which language family includes Māori, Samoan, Tongan, and Hawaiian?', options: ['Austronesian / Polynesian languages', 'Sino-Tibetan', 'Slavic', 'Semitic'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'If a ferry between two islands travels 90 km at 30 km/h, how long does the trip take?', options: ['3 hours', '2 hours', '4 hours', '6 hours'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What is the area of a rectangular garden bed 6 m long and 4 m wide?', options: ['24 m²', '10 m²', '20 m²', '12 m²'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which famous coral reef system stretches along Australia\'s northeastern coast?', options: ['Great Barrier Reef', 'Coral Sea Trench', 'Nullarbor Plain', 'Murray-Darling Basin'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Why are island ecosystems like New Zealand and Galápagos/Pacific islands famous in biology?', options: ['High rates of unique (endemic) species', 'Zero plant diversity', 'No ocean currents', 'Identical weather everywhere'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Why do marine field guides warn swimmers to watch out for box jellyfish or stonefish in tropical waters?', options: ['They can deliver painful or dangerous venom', 'They are made of plastic', 'They only live in deserts', 'They glow in the dark like flashlights'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'In chemistry, what happens when acidic ocean water interacts with carbonate shells and coral skeletons?', options: ['It can slow shell/skeleton calcification', 'It turns water into solid iron', 'It creates pure gold', 'It stops evaporation'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'In physics, what keeps a surfer or boat floating on water?', options: ['Buoyant force balancing gravity', 'Magnetic levitation', 'Zero mass', 'Supersonic thrust'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'When a wave travels across open ocean water, what moves forward primarily?', options: ['Wave energy', 'Every single water molecule to shore', 'Solid rock plates', 'Sound waves only'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is a ring-shaped coral reef, island, or series of islets surrounding a lagoon called?', options: ['Atoll', 'Glacier', 'Fjord', 'Canyon'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What is a long, narrow, deep sea inlet between high cliffs, common in parts of New Zealand\'s South Island?', options: ['Fjord', 'Atoll', 'Mesa', 'Savanna'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What is the significance of a \'haka\' in Māori culture?', options: ['Ceremonial dance expressing pride, strength, and welcome', 'A type of fishing net', 'A currency coin', 'A winter sport'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Why is oral history especially important in Pacific island cultures?', options: ['Passes navigation, genealogy, and traditions across generations', 'Replaces all written maps', 'Stops language from changing', 'Prevents travel'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which ocean surrounds most of the islands of Oceania?', options: ['Pacific Ocean', 'Arctic Ocean', 'Indian Ocean only', 'Southern Ocean only'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What is a \'lagoon\' in coastal geography?', options: ['Shallow body of water separated from deeper sea by a reef or sandbar', 'Deepest trench on Earth', 'Frozen ice sheet', 'High mountain peak'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'Why do communities hold local town meetings or public consultations on coastal planning?', options: ['Let residents share views on shared spaces', 'Cancel all public services', 'Ban community input', 'Set sports scores'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What does \'sustainability\' mean in civic and environmental policy?', options: ['Meeting present needs without harming future generations', 'Using up all resources in one year', 'Ignoring future impacts', 'Building without rules'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'Why is maritime shipping vital to island nations in Oceania?', options: ['Connects islands for trade, food, and essential goods', 'Eliminates all travel costs', 'Replaces ocean tides', 'Prevents weather changes'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'When tourism increases in a small island town, what is a balanced economic approach?', options: ['Support local jobs while protecting reefs and culture', 'Overbuild without water limits', 'Ignore local residents', 'Close all markets'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which water sport uses a board to ride ocean waves?', options: ['Surfing', 'Curling', 'Ice hockey', 'Ski jumping'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'Why is wearing a life jacket/PFD important on boats and kayaks?', options: ['Keeps a person afloat if they fall into water', 'Makes boats move faster', 'Prevents rain from falling', 'Replaces swimming skills'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'Which traditional art form uses carved wood, bone, or stone in Māori and Pacific cultures?', options: ['Wood and bone carving', 'Neon glassblowing only', 'Sand castles only', ' Origami only'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'In visual design, what is \'balance\'?', options: ['How visual weight is arranged across a composition', 'Using only one pixel', 'Making text unreadable', 'Removing all colors'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What is \'pitch\' in music?', options: ['How high or low a musical note sounds', 'How loud a speaker is', 'How long a song lasts', 'The color of an instrument'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What does \'tempo\' measure in music?', options: ['Speed of the beat', 'Volume of the room', 'Number of singers', 'Instrument material'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'In drama, what is \'blocking\'?', options: ['Planning actors\' positions and movements on stage', 'Turning off stage lights', 'Closing the curtain early', 'Writing ticket prices'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'How does facial expression help a performer in drama or dance?', options: ['Communicates emotion and character clearly', 'Hides the performer completely', 'Replaces all movement', 'Stops the music'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'In coding, what is a \'boolean\' value?', options: ['True or false value', 'A 16-bit color image', 'A sound file', 'A network cable'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What does a \'function\' in code let you do?', options: ['Group reusable logic and call it with inputs', 'Erase your hard drive', 'Change screen brightness physically', 'Bypass all logic'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'Why do traditional Pacific voyaging canoes use an outrigger float?', options: ['Increases stability on ocean swells', 'Makes the canoe sink faster', 'Blocks all sunlight', 'Replaces paddles with sails only'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What is the purpose of a blueprint or sketch before building a prototype?', options: ['Plan dimensions, materials, and steps clearly', 'Waste materials', 'Skip testing', 'Guess measurements'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'When starting a new skill or hobby, what mindset helps you improve steadily?', options: ['Practice consistently and learn from mistakes', 'Quit after one hard try', 'Compare yourself unfairly every minute', 'Avoid asking for tips'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'Why is active listening valuable in teamwork and life?', options: ['Helps you understand others accurately before responding', 'Lets you interrupt constantly', 'Replaces asking questions', 'Ends conversations early'], answer: 0 },
];

const ANTARCTICA_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which continent is located around the South Pole and is mostly covered by ice?', options: ['Antarctica', 'Australia', 'Europe', 'Africa'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Does Antarctica have a permanent indigenous human population like other continents?', options: ['No, mainly rotating research station personnel', 'Yes, millions of permanent residents', 'Yes, large farming cities', 'Yes, tropical rainforest towns'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Why do scientists and expeditions use clear, concise radio/language protocols in Antarctica?', options: ['Safety and clarity in extreme conditions', 'To make messages longer', 'For entertainment only', 'To confuse nearby ships'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'In international scientific reports, why are precise technical terms preferred over vague slang?', options: ['Reduces ambiguity across global research teams', 'Makes notes harder to read', 'Hides experimental data', 'Replaces numbers'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'If a research camp\'s temperature rises from -18°C to -6°C, by how many degrees did it warm?', options: ['12°C', '24°C', '6°C', '18°C'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'A glacier retreats 45 meters in 3 years. What is the average retreat per year?', options: ['15 meters/year', '42 meters/year', '135 meters/year', '5 meters/year'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which hardy organisms—like mosses, lichens, and algae—can survive in ice-free Antarctic coastal spots?', options: ['Lichens and mosses', 'Tall oak forests', 'Banana trees', 'Palm jungles'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'How do Antarctic penguins and seals stay warm in freezing water and air?', options: ['Thick blubber and dense insulating feathers/fur', 'Sweating heavily', 'Living inside volcanoes', 'Thin glass shells'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Why is strict waste and fuel containment critical in Antarctica?', options: ['Prevents chemical pollution in fragile polar ecosystems', 'Makes snow melt into soda', 'Increases ice thickness', 'Creates new islands'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Why do researchers monitor ozone and atmospheric gases above polar regions?', options: ['Track chemical changes and UV radiation in the atmosphere', 'Measure ocean depth directly', 'Count penguin feathers', 'Map underground caves'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'In physics, what happens to most materials—including metal tools—when exposed to extreme cold?', options: ['Thermal contraction and altered brittleness/lubrication', 'They gain infinite energy', 'They become weightless', 'They turn into magnets'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'Why can wind chill make sub-zero air feel much colder on exposed skin?', options: ['Moving air carries heat away from the body faster', 'Wind heats up the air', 'Wind stops evaporation', 'Wind lowers gravity'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is a massive, thick layer of glacial ice covering a large land area like Antarctica called?', options: ['Ice sheet', 'Coral atoll', 'Sand dune', 'Volcanic crater'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What is an \'ice shelf\'?', options: ['Thick floating platform of ice attached to land/glacier', 'A bookshelf made of snow', 'An underground magma chamber', 'A tropical beach'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'Why is Antarctica protected by the Antarctic Treaty System for peaceful science?', options: ['Promotes international cooperation, science, and environmental protection', 'Allows military bases everywhere', 'Opens commercial mining freely', 'Divides it into theme parks'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What did early polar explorers rely on before modern GPS and satellites?', options: ['Celestial navigation, compasses, and dead reckoning', 'Smartphone map apps', 'Wi-Fi beacons', 'Self-driving drones'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which ocean surrounds Antarctica?', options: ['Southern Ocean', 'Arctic Ocean', 'Caribbean Sea', 'Red Sea'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What is a large piece of freshwater ice that has broken off a glacier or ice shelf and floats in water?', options: ['Iceberg', 'Basalt column', 'Sandbar', 'Geyser'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'Why do nations sign international agreements to protect Antarctica\'s environment?', options: ['Preserve shared global heritage and scientific research', 'Increase pollution', 'Limit all scientific study', 'Replace all laws'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'In civic decision-making, what is \'consensus\'?', options: ['Broad agreement reached through discussion and cooperation', 'Ignoring everyone else', 'Voting without reading', 'A single guess'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'Why is logistics (transport, fuel, supplies) one of the biggest costs in polar science?', options: ['Extreme distance, weather windows, and harsh transport conditions', 'Supplies are free to ship', 'Everything is next door', 'Zero fuel is needed'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'When resources at a remote station are limited, what is smart resource management?', options: ['Prioritize essentials, track inventory, and reduce waste', 'Leave equipment running unused', 'Ignore supply limits', 'Throw away spare parts'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Why do polar field teams wear layered clothing and eye protection against snow glare?', options: ['Prevent hypothermia, frostbite, and snow blindness', 'Look flashy on TV', 'Make walking harder', 'Trap sweat in freezing air'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What is a key safety rule when traveling across snow or ice in a team?', options: ['Stay roped/in communication and watch terrain hazards', 'Wander off alone in whiteouts', 'Ignore weather warnings', 'Skip safety checks'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'How do photographers and artists capture polar landscapes effectively?', options: ['Using light, framing, and contrast of ice, sky, and shadow', 'Using only one black pixel', 'Covering the lens', 'Ignoring lighting'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Why is color contrast helpful when marking equipment or shelters in snow?', options: ['Makes important gear easy to spot against white snow', 'Camouflages tools invisibly', 'Dims sunlight', 'Freezes paint'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'How can sound or rhythm help keep a steady pace on a long trek?', options: ['A steady cadence helps maintain rhythm and pacing', 'Loud shouting causes avalanches', 'Music replaces compasses', 'Silence stops movement'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What is \'dynamics\' in music?', options: ['Loudness and softness (volume) in music', 'Key signature only', 'Instrument weight', 'Sheet music paper'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'How do expedition journals and skits help share field experiences?', options: ['Turn raw observations into engaging stories for others', 'Replace all data tables', 'Hide what happened', 'Shorten every trip'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What is \'ensemble work\' in drama and dance?', options: ['Performers cooperating closely as a unified group', 'One person ignoring everyone else', 'Performing offstage only', 'Skipping cues'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'In programming, what is an \'array\' or \'list\'?', options: ['Ordered collection of items indexed by position', 'A type of battery', 'A keyboard shortcut', 'A broken link'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'Why do weather and climate sensors log timestamps with readings?', options: ['Lets scientists track changes accurately over time', 'Uses extra memory for fun', 'Deletes past readings', 'Stops data collection'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'Why do polar shelters and wind-exposed structures use aerodynamic or anchored designs?', options: ['Resist strong katabatic winds and snow loads', 'Fly away in light breezes', 'Melt in cold air', 'Block all doors'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What does \'insulation\' do in building design?', options: ['Slows heat transfer between inside and outside', 'Generates electricity from ice', 'Turns walls into glass', 'Increases heat loss'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What personal habit helps people stay calm when plans change due to bad weather?', options: ['Adaptability and having a backup plan', 'Panicking immediately', 'Refusing to adjust', 'Blaming everyone else'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'Why is reflecting on what went well and what to improve useful after a project?', options: ['Builds self-awareness and helps you grow next time', 'Wastes time completely', 'Erases past lessons', 'Prevents teamwork'], answer: 0 },
];



const DEFAULT_QUESTIONS = OG_REGION_QUESTIONS;

/* ====================================================================
 * COMMENTED OUT ORIGINAL SCIENTIFIC & TYPE QUESTIONS
 * ====================================================================
const ORIGINAL_SCIENTIFIC_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'What is the standard biological classification term for modern human beings?', options: ['Homo sapiens', 'Pan troglodytes', 'Canis lupus', 'Felis catus'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What chemical process rapidly combines oxygen with materials, releasing heat and light?', options: ['Combustion', 'Oxidation', 'Reduction', 'Pyrolysis'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Approximately what percentage of Earths surface is covered by oceans?', options: ['71%', '50%', '85%', '60%'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What primary green pigment do plants use to absorb light energy for photosynthesis?', options: ['Chlorophyll', 'Carotene', 'Xanthophyll', 'Anthocyanin'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What electrical unit measures the rate of flow of electric charge (current)?', options: ['Ampere', 'Volt', 'Ohm', 'Watt'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'At what temperature in Celsius does pure water freeze at standard atmospheric pressure?', options: ['0°C', '32°C', '-10°C', '4°C'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which human body system is primarily responsible for voluntary movement and posture?', options: ['Muscular system', 'Digestive system', 'Endocrine system', 'Lymphatic system'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks vitamin C?', options: ['Scurvy', 'Rickets', 'Beriberi', 'Anemia'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is the outermost solid shell or skin of a rocky planet called?', options: ['Crust', 'Mantle', 'Core', 'Magma'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What physical aerodynamic force counteracts gravity to allow an aircraft or bird to rise?', options: ['Lift', 'Drag', 'Thrust', 'Inertia'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'Which lobe of the human brain is primarily responsible for reasoning, motor control, and higher executive function?', options: ['Frontal lobe', 'Occipital lobe', 'Cerebellum', 'Brainstem'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What are the three main body segments of a typical adult insect?', options: ['Head, thorax, abdomen', 'Head, torso, tail', 'Cervix, chest, pelvis', 'Exoskeleton, wings, legs'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What category of rock is formed by the cooling and solidification of molten magma or lava?', options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Fossiliferous'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'In cosmology, what invisible form of matter accounts for approximately 85% of the universe\'s total mass?', options: ['Dark matter', 'Antimatter', 'Baryonic matter', 'Plasma'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What major group of extinct reptiles dominated terrestrial ecosystems during the Mesozoic era?', options: ['Dinosaurs', 'Mammoths', 'Amphibians', 'Trilobites'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'In astronomy, what region of spacetime exhibits gravitational attraction so strong that nothing can escape?', options: ['Black hole', 'Pulsar', 'Quasar', 'Supernova'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'Steel is an industrial alloy primarily composed of iron combined with which chemical element?', options: ['Carbon', 'Copper', 'Zinc', 'Aluminum'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'In European folklore and mythology, what legendary diminutive spirits are traditionally associated with nature and woodlands?', options: ['Fae / Pixies', 'Goblins', 'Trolls', 'Ogres'], answer: 0 },

  // --- NORMAL ---
  { type: 'NORMAL', difficulty: 1, q: 'What is the standard biological classification term for modern human beings?', options: ['Homo sapiens', 'Pan troglodytes', 'Canis lupus', 'Felis catus'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'In linguistics, what term describes a word that reads the same backward as forward?', options: ['Palindrome', 'Anagram', 'Homophone', 'Portmanteau'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of the following is a traditional primary color in paint and pigment mixing?', options: ['Red', 'Orange', 'Green', 'Purple'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'How many permanent teeth does an average healthy adult human have, including wisdom teeth?', options: ['32', '28', '30', '34'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'How many letters are in the modern English alphabet?', options: ['26', '24', '28', '25'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What literary term describes a word blending the sounds and meanings of two other words (e.g., "brunch")?', options: ['Portmanteau', 'Acronym', 'Euphemism', 'Idiom'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which of these animals is commonly known as man\'s best friend?', options: ['Dog', 'Cat', 'Hamster', 'Parrot'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What figure of speech combines contradictory terms, such as "deafening silence"?', options: ['Oxymoron', 'Hyperbole', 'Metaphor', 'Onomatopoeia'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after January?', options: ['March', 'February', 'December', 'April'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after February?', options: ['April', 'January', 'March', 'May'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after March?', options: ['April', 'May', 'June', 'February'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after April?', options: ['June', 'March', 'July', 'May'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after May?', options: ['July', 'June', 'April', 'August'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after June?', options: ['May', 'August', 'July', 'September'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after July?', options: ['August', 'June', 'September', 'October'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after August?', options: ['October', 'November', 'July', 'September'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after September?', options: ['August', 'November', 'October', 'December'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after October?', options: ['December', 'November', 'September', 'January'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after November?', options: ['October', 'January', 'February', 'December'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What calendar month comes immediately after December?', options: ['January', 'February', 'November', 'March'], answer: 0 },

  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Monday?', options: ['Wednesday', 'Tuesday', 'Sunday', 'Thursday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Tuesday?', options: ['Thursday', 'Monday', 'Wednesday', 'Friday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Wednesday?', options: ['Tuesday', 'Friday', 'Saturday', 'Thursday'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Thursday?', options: ['Friday', 'Wednesday', 'Saturday', 'Monday'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Friday?', options: ['Sunday', 'Saturday', 'Thursday', 'Monday'], answer: 1 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Saturday?', options: ['Friday', 'Monday', 'Sunday', 'Tuesday'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'What day of the week comes immediately after Sunday?', options: ['Tuesday', 'Saturday', 'Wednesday', 'Monday'], answer: 3 },

  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Spring?', options: ['Summer', 'Autumn', 'Winter', 'Fall'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Summer?', options: ['Winter', 'Spring', 'Autumn', 'Dry'], answer: 2 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Autumn?', options: ['Spring', 'Summer', 'Monsoon', 'Winter'], answer: 3 },
  { type: 'NORMAL', difficulty: 1, q: 'Which season comes immediately after Winter?', options: ['Summer', 'Spring', 'Autumn', 'Fall'], answer: 1 },
  { type: 'NORMAL', difficulty: 2, q: 'What is the term for a word that has the exact opposite meaning of another word?', options: ['Antonym', 'Synonym', 'Homonym', 'Acronym'], answer: 0 },

  // --- FIRE (10 Questions) ---
  { type: 'FIRE', difficulty: 1, q: 'What chemical process rapidly combines oxygen with materials, releasing heat and light?', options: ['Combustion', 'Oxidation', 'Reduction', 'Pyrolysis'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What is the most abundant gas found in Earths atmosphere?', options: ['Nitrogen', 'Oxygen', 'Argon', 'Carbon dioxide'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What scientific term describes a chemical reaction that absorbs heat from its surroundings?', options: ['Endothermic', 'Exothermic', 'Isothermal', 'Adiabatic'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What element is essential for sustaining a fire and acts as the primary oxidizer?', options: ['Oxygen', 'Hydrogen', 'Helium', 'Nitrogen'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What state of matter is created when a gas is superheated until its atoms become ionized?', options: ['Plasma', 'Bose-Einstein condensate', 'Supercritical fluid', 'Solid'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What color flame typically indicates the hottest part of a standard gas burner flame?', options: ['Blue', 'Red', 'Yellow', 'Orange'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What law states that the total energy of an isolated system is constant (cannot be created or destroyed)?', options: ['First Law of Thermodynamics', 'Second Law of Thermodynamics', 'Third Law', 'Boyle\'s Law'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'What common household safety device detects smoke and products of combustion?', options: ['Smoke detector', 'Thermometer', 'Barometer', 'Hygrometer'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What temperature scale has its zero point at absolute zero?', options: ['Kelvin', 'Celsius', 'Fahrenheit', 'Rankine'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'Which fossil fuel is a flammable gas primarily composed of methane?', options: ['Natural gas', 'Coal', 'Propane', 'Petroleum'], answer: 0 },

  // --- WATER (10 Questions) ---
  { type: 'WATER', difficulty: 1, q: 'Approximately what percentage of Earths surface is covered by oceans?', options: ['71%', '50%', '85%', '60%'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What is the standard chemical formula for pure water?', options: ['H2O', 'CO2', 'NaCl', 'O2'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What scientific term describes the movement of water molecules across a semipermeable membrane?', options: ['Osmosis', 'Diffusion', 'Active transport', 'Filtration'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'At standard atmospheric pressure, what is the boiling point of pure water in Celsius?', options: ['100°C', '0°C', '212°C', '50°C'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What global ocean circulation pattern is driven by differences in water temperature and salinity?', options: ['Thermohaline circulation', 'Coriolis drift', 'Upwelling', 'Tidal current'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What phase change occurs when liquid water turns into water vapor?', options: ['Evaporation', 'Condensation', 'Freezing', 'Sublimation'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What is the term for an underground layer of water-bearing permeable rock or sediment?', options: ['Aquifer', 'Reservoir', 'Estuary', 'Watershed'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What term describes precipitation in the form of lumps or balls of ice?', options: ['Hail', 'Sleet', 'Snow', 'Dew'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What coastal body of water has a free connection to the open sea, where fresh water meets salt water?', options: ['Estuary', 'Fjord', 'Lagoon', 'Atoll'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'What is the primary force responsible for ocean tides on Earth?', options: ['Moon\'s gravitational pull', 'Wind velocity', 'Earth\'s magnetic field', 'Solar radiation'], answer: 0 },

  // --- GRASS (10 Questions) ---
  { type: 'GRASS', difficulty: 1, q: 'What primary green pigment do plants use to absorb light energy for photosynthesis?', options: ['Chlorophyll', 'Carotene', 'Xanthophyll', 'Anthocyanin'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What gas do plants primarily take in from the atmosphere during photosynthesis?', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What vascular plant tissue is responsible for transporting water and dissolved minerals upward from roots?', options: ['Xylem', 'Phloem', 'Cortex', 'Cambium'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What plant organ is primarily responsible for anchoring the plant and absorbing water and nutrients?', options: ['Roots', 'Leaves', 'Stems', 'Flowers'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What term describes the stable final community stage in ecological succession?', options: ['Climax community', 'Pioneer community', 'Seral community', 'Biizing community'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What structural green cellular feature gives plant cells rigidity and protection?', options: ['Cell wall', 'Cell membrane', 'Nucleus', 'Ribosome'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What vascular tissue in plants distributes sugars and organic compounds produced by photosynthesis?', options: ['Phloem', 'Xylem', 'Pith', 'Epidermis'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What are the tiny pores on plant leaves that allow gas exchange called?', options: ['Stomata', 'Chloroplasts', 'Lenticels', 'Vili'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'What symbiotic relationship occurs between plant roots and specialized fungi that aid nutrient absorption?', options: ['Mycorrhiza', 'Lichens', 'Rhizome', 'Mycelium'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'What plant reproductive structure contains seeds enclosed within a fruit?', options: ['Angiosperm flower', 'Gymnosperm cone', 'Spore', 'Fern frond'], answer: 0 },

  // --- ELECTRIC (10 Questions) ---
  { type: 'ELECTRIC', difficulty: 1, q: 'What electrical unit measures the rate of flow of electric charge (current)?', options: ['Ampere', 'Volt', 'Ohm', 'Watt'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What passive electronic component is used to store electrical energy in an electric field?', options: ['Capacitor', 'Resistor', 'Transistor', 'Inductor'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'According to Ohm\'s law, voltage equals current multiplied by what?', options: ['Resistance', 'Capacitance', 'Inductance', 'Frequency'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What subatomic particle carries a negative electric charge?', options: ['Electron', 'Proton', 'Neutron', 'Positron'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What semiconductor device is primarily used to amplify or switch electrical signals and power?', options: ['Transistor', 'Diode', 'Transformer', 'Fuse'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What instrument is used to measure electrical potential difference (voltage)?', options: ['Voltmeter', 'Ammeter', 'Ohmmeter', 'Wattmeter'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What electrical law states that the total current entering a junction must equal the total current leaving it?', options: ['Kirchhoff\'s Current Law', 'Ohm\'s Law', 'Coulomb\'s Law', 'Faraday\'s Law'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What material allows electrical current to flow through it easily?', options: ['Conductor', 'Insulator', 'Semiconductor', 'Dielectric'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'What unit measures electrical power, representing one joule per second?', options: ['Watt', 'Joule', 'Volt', 'Ampere'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'What safety device contains a thin wire that melts when current exceeds a safe limit?', options: ['Fuse', 'Resistor', 'Capacitor', 'Transistor'], answer: 0 },

  // --- ICE (10 Questions) ---
  { type: 'ICE', difficulty: 1, q: 'At what temperature in Celsius does pure water freeze at standard atmospheric pressure?', options: ['0°C', '32°C', '-10°C', '4°C'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What scientific term describes the direct phase transition from a solid directly into a gas?', options: ['Sublimation', 'Condensation', 'Deposition', 'Melting'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What massive body of dense ice constantly moves under its own weight?', options: ['Glacier', 'Iceberg', 'Tundra', 'Permafrost'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What term describes ground that remains at or below 0°C for two or more consecutive years?', options: ['Permafrost', 'Glacial till', 'Sleet', 'Pack ice'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What is a large piece of freshwater ice that has broken off a glacier and floats in open water called?', options: ['Iceberg', 'Floe', 'Glacier', 'Shelf'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What crystal structure does ordinary water ice form at standard atmospheric pressure?', options: ['Hexagonal', 'Cubic', 'Tetragonal', 'Orthorhombic'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What winter sport involves sliding across ice using specialized footwear with metal blades?', options: ['Ice skating', 'Skiing', 'Snowshoeing', 'Curling'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What is the name of the geological epoch characterized by repeated glacial expansion (the Ice Age)?', options: ['Pleistocene', 'Holocene', 'Miocene', 'Cretaceous'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'Which polar region contains the vast majority of Earths glacial ice?', options: ['Antarctica', 'The Arctic', 'Greenland only', 'Siberia'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What term refers to the phase change where water vapor turns directly into ice without becoming liquid?', options: ['Deposition (Desublimation)', 'Sublimation', 'Condensation', 'Evaporation'], answer: 0 },

  // --- FIGHTING (10 Questions) ---
  { type: 'FIGHTING', difficulty: 1, q: 'Which human body system is primarily responsible for voluntary movement and posture?', options: ['Muscular system', 'Digestive system', 'Endocrine system', 'Lymphatic system'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What high-energy molecule stores and transports chemical energy within cellular structures?', options: ['ATP (Adenosine triphosphate)', 'DNA', 'RNA', 'Glucose'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'What tough fibrous connective tissue connects skeletal muscles to bones?', options: ['Tendon', 'Ligament', 'Cartilage', 'Joint'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What specialized protein filaments slide past each other during muscle contraction?', options: ['Actin and Myosin', 'Keratin and Collagen', 'Hemoglobin and Albumin', 'Insulin and Glucagon'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'What fibrous connective tissue connects bones to other bones at joints?', options: ['Ligament', 'Tendon', 'Fascia', 'Cartilage'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What mineral ion is critically required inside muscle cells to trigger contraction?', options: ['Calcium (Ca2+)', 'Sodium (Na+)', 'Potassium (K+)', 'Iron (Fe)'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'What type of muscle tissue forms the walls of the human heart?', options: ['Cardiac muscle', 'Skeletal muscle', 'Smooth muscle', 'Striated muscle'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What aerobic metabolic process generates ATP inside cellular mitochondria using oxygen?', options: ['Cellular respiration (Oxidative phosphorylation)', 'Glycolysis only', 'Fermentation', 'Lactic acid pathway'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which organ system provides structural support, protection, and blood cell production?', options: ['Skeletal system', 'Nervous system', 'Integumentary system', 'Respiratory system'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'What chemical byproduct builds up in skeletal muscle tissue during strenuous anaerobic exercise?', options: ['Lactic acid (Lactate)', 'Uric acid', 'Citric acid', 'Carbonic acid'], answer: 0 },

  // --- POISON (10 Deficiency Questions) ---
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks vitamin C?', options: ['Scurvy', 'Rickets', 'Beriberi', 'Anemia'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks vitamin D?', options: ['Rickets', 'Scurvy', 'Pellagra', 'Goiter'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks thiamine (vitamin B1)?', options: ['Beriberi', 'Scurvy', 'Night blindness', 'Kwashiorkor'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks niacin (vitamin B3)?', options: ['Pellagra', 'Scurvy', 'Rickets', 'Anemia'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks vitamin A?', options: ['Night blindness', 'Scurvy', 'Rickets', 'Goiter'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks iron?', options: ['Anemia', 'Scurvy', 'Goiter', 'Beriberi'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks iodine?', options: ['Goiter', 'Anemia', 'Scurvy', 'Rickets'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks dietary protein?', options: ['Kwashiorkor', 'Scurvy', 'Beriberi', 'Rickets'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'What disease/disorder will develop if the body lacks calcium?', options: ['Osteoporosis', 'Anemia', 'Scurvy', 'Beriberi'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'What disease/disorder will develop if the body lacks vitamin K?', options: ['Bleeding disorders (impaired clotting)', 'Scurvy', 'Rickets', 'Night blindness'], answer: 0 },

  // --- GROUND (10 Questions) ---
  { type: 'GROUND', difficulty: 1, q: 'What is the outermost solid shell or skin of a rocky planet called?', options: ['Crust', 'Mantle', 'Core', 'Magma'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What scientific theory describes the large-scale motion of Earths lithosphere plates?', options: ['Plate tectonics', 'Continental drift only', 'Seafloor spreading', 'Isostasy'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What dense, hot layer of Earth sits directly beneath the crust and above the core?', options: ['Mantle', 'Atmosphere', 'Lithosphere', 'Biosphere'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What scale is used to quantify the magnitude or energy released by an earthquake?', options: ['Moment magnitude scale (Richter scale)', 'Mercalli scale', 'Mohs scale', 'Fujita scale'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Molten or semi-molten rock located beneath the surface of a terrestrial planet is called what?', options: ['Magma', 'Lava', 'Ash', 'Basalt'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What boundary type occurs where tectonic plates move apart from one another?', options: ['Divergent boundary', 'Convergent boundary', 'Transform fault', 'Subduction zone'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is molten rock called once it erupts onto Earths surface?', options: ['Lava', 'Magma', 'Pumice', 'Tuff'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What term describes the geological process where one tectonic plate moves under another and sinks into the mantle?', options: ['Subduction', 'Accretion', 'Orogeny', 'Faulting'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What branch of science deals with the solid Earth, the rocks of which it is composed, and the processes by which they change?', options: ['Geology', 'Meteorology', 'Astronomy', 'Oceanography'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What geological term refers to the formation of mountain ranges, typically via tectonic plate compression?', options: ['Orogeny', 'Erosion', 'Sedimentation', 'Weathering'], answer: 0 },

  // --- FLYING (10 Questions) ---
  { type: 'FLYING', difficulty: 1, q: 'What physical aerodynamic force counteracts gravity to allow an aircraft or bird to rise?', options: ['Lift', 'Drag', 'Thrust', 'Inertia'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What lowest layer of Earths atmosphere is where weather phenomena occur?', options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What forward force propels an aircraft or bird through the air, overcoming aerodynamic drag?', options: ['Thrust', 'Lift', 'Gravity', 'Friction'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What atmospheric layer sits directly above the troposphere and contains the ozone layer?', options: ['Stratosphere', 'Troposphere', 'Thermosphere', 'Exosphere'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What aerodynamic resistance force slows down an object moving through a fluid or gas?', options: ['Drag (Air resistance)', 'Lift', 'Thrust', 'Gravity'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What apparent force deflects moving objects (like winds and ocean currents) due to Earths rotation?', options: ['Coriolis effect', 'Centrifugal force', 'Centripetal force', 'Gravitational pull'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What winged vertebrate class includes birds, which are uniquely adapted for flight?', options: ['Aves (Birds)', 'Mammalia', 'Reptilia', 'Amphibia'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What principle states that an increase in the speed of a fluid occurs simultaneously with a decrease in pressure?', options: ['Bernoulli\'s principle', 'Archimedes\' principle', 'Pascal\'s law', 'Newton\'s third law'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'What natural flying mammals belong to the order Chiroptera?', options: ['Bats', 'Flying squirrels', 'Gliding possums', 'Birds'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'What atmospheric phenomenon features powerful, narrow meandering air currents high in the atmosphere?', options: ['Jet stream', 'Trade winds', 'Monsoon', 'Doldrums'], answer: 0 },

  // --- PSYCHIC (10 Questions) ---
  { type: 'PSYCHIC', difficulty: 1, q: 'Which lobe of the human brain is primarily responsible for reasoning, motor control, and higher executive function?', options: ['Frontal lobe', 'Occipital lobe', 'Cerebellum', 'Brainstem'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What microscopic gap allows neurons to transmit chemical neurotransmitter signals to adjacent cells?', options: ['Synapse', 'Axon', 'Dendrite', 'Myelin sheath'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What central nervous system organ serves as the main control center for the human body?', options: ['Brain', 'Spinal cord', 'Heart', 'Liver'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What lobe of the brain is primarily responsible for processing visual information?', options: ['Occipital lobe', 'Temporal lobe', 'Parietal lobe', 'Frontal lobe'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What long, slender nerve fiber conducts electrical impulses away from a neuron\'s cell body?', options: ['Axon', 'Dendrite', 'Synapse', 'Neuron'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What insulating fatty substance surrounds nerve cell axons to speed up electrical impulse transmission?', options: ['Myelin', 'Plasma', 'Collagen', 'Keratin'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What branch-like structures of a neuron receive electrical signals from other neurons?', options: ['Dendrites', 'Axons', 'Synapses', 'Soma'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What part of the brain coordinates voluntary muscular movements, balance, and posture?', options: ['Cerebellum', 'Cerebrum', 'Thalamus', 'Hypothalamus'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What specialized chemical messengers transmit signals across a synapse between neurons?', options: ['Neurotransmitters', 'Hormones', 'Enzymes', 'Antibodies'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What limbic structure deeply embedded within the temporal lobe plays a major role in memory and emotion?', options: ['Hippocampus', 'Amygdala', 'Medulla', 'Pons'], answer: 0 },

  // --- BUG (10 Questions) ---
  { type: 'BUG', difficulty: 1, q: 'What are the three main body segments of a typical adult insect?', options: ['Head, thorax, abdomen', 'Head, torso, tail', 'Cervix, chest, pelvis', 'Exoskeleton, wings, legs'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What biological process transforms an insect through distinct developmental stages from larva to adult?', options: ['Metamorphosis', 'Mitosis', 'Meiosis', 'Osmosis'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'How many jointed legs do adult insects possess as a defining physical characteristic?', options: ['6', '8', '4', '10'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What tough, protective external skeleton composed of chitin do arthropods possess?', options: ['Exoskeleton', 'Endoskeleton', 'Shell', 'Carapace'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What class of invertebrate animals includes insects, spiders, and crustaceans?', options: ['Arthropods', 'Mollusks', 'Annelids', 'Echinoderms'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What specialized breathing organs do insects use to take in oxygen directly from the air?', options: ['Tracheae / Spiracles', 'Gills', 'Lungs', 'Book lungs'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What social insects live in large colonies and are famous for building complex nests and producing honey?', options: ['Honeybees', 'Wasps', 'Termites', 'Ants'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What is the immature, caterpillar-like feeding stage of complete metamorphosis in insects called?', options: ['Larva', 'Nymph', 'Pupa', 'Imago'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'What protective resting stage sits between the larval and adult forms in complete metamorphosis (e.g., a chrysalis)?', options: ['Pupa', 'Larva', 'Nymph', 'Egg'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What biological structural polysaccharide gives insect exoskeletons their tough, resilient properties?', options: ['Chitin', 'Cellulose', 'Glycogen', 'Keratin'], answer: 0 },

  // --- ROCK (10 Questions) ---
  { type: 'ROCK', difficulty: 1, q: 'What category of rock is formed by the cooling and solidification of molten magma or lava?', options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Fossiliferous'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What standard geological scale characterizes the scratch resistance of various minerals?', options: ['Mohs scale', 'Richter scale', 'Fujita scale', 'Kelvin scale'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What category of rock is formed from the accumulation and cementation of mineral or organic particles over time?', options: ['Sedimentary', 'Igneous', 'Metamorphic', 'Basaltic'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What geological process transforms existing rocks under intense heat and pressure into new rock types?', options: ['Metamorphism', 'Weathering', 'Erosion', 'Melting'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What is the most abundant mineral found in Earths continental crust, composed of silicon and oxygen?', options: ['Quartz', 'Feldspar', 'Calcite', 'Mica'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What common sedimentary rock is formed primarily from the accumulation of microscopic skeletal remains of marine organisms?', options: ['Limestone', 'Sandstone', 'Shale', 'Conglomerate'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What igneous rock is dark-colored, fine-grained, and forms the primary constituent of oceanic crust?', options: ['Basalt', 'Granite', 'Pumice', 'Obsidian'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What mineral is rated as a 10 (the hardest) on the Mohs hardness scale?', options: ['Diamond', 'Corundum', 'Topaz', 'Quartz'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'What coarse-grained intrusive igneous rock is widely used for monuments and countertops?', options: ['Granite', 'Basalt', 'Obsidian', 'Slate'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What cyclic geological model describes how rocks transition between igneous, sedimentary, and metamorphic states?', options: ['The Rock Cycle', 'Plate Tectonics', 'Hydrologic Cycle', 'Carbon Cycle'], answer: 0 },

  // --- GHOST (10 Questions) ---
  { type: 'GHOST', difficulty: 1, q: 'In cosmology, what invisible form of matter accounts for approximately 85% of the universe\'s total mass?', options: ['Dark matter', 'Antimatter', 'Baryonic matter', 'Plasma'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What theoretical massless particle is hypothesized in physics to mediate the force of gravity?', options: ['Graviton', 'Photon', 'Gluon', 'Boson'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What type of subatomic particle has an identical mass to an ordinary particle but opposite electric charge?', options: ['Antiparticle (Antimatter)', 'Neutron', 'Photon', 'Neutrino'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What ghostly, nearly massless subatomic particle interacts very weakly with normal matter?', options: ['Neutrino', 'Electron', 'Proton', 'Quark'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What phenomenon occurs when matter and antimatter collide, completely converting mass into energy?', options: ['Annihilation', 'Fission', 'Fusion', 'Ionization'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'In quantum mechanics, what phenomenon describes particles remaining interconnected regardless of distance?', options: ['Quantum entanglement', 'Superposition', 'Tunneling', 'Wave-particle duality'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What celestial remnant is an extremely dense collapsed core of a massive supergiant star?', options: ['Neutron star', 'Red giant', 'White dwarf', 'Protostar'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What quantum physics principle states that a system can exist in multiple states simultaneously until observed?', options: ['Quantum superposition', 'Heisenberg uncertainty', 'Pauli exclusion', 'Quantum tunneling'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'What type of high-energy electromagnetic radiation is produced by radioactive decay and cosmic events?', options: ['Gamma rays', 'X-rays', 'Ultraviolet', 'Infrared'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'What theoretical concept describes bridges through spacetime that could connect distant points in the universe?', options: ['Wormhole (Einstein-Rosen bridge)', 'Black hole', 'Event horizon', 'Singularity'], answer: 0 },

  // --- DRAGON (10 Questions) ---
  { type: 'DRAGON', difficulty: 1, q: 'What major group of extinct reptiles dominated terrestrial ecosystems during the Mesozoic era?', options: ['Dinosaurs', 'Mammoths', 'Amphibians', 'Trilobites'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What biological macromolecules carry hereditary genetic information essential for all cellular life?', options: ['Nucleic acids (DNA/RNA)', 'Proteins', 'Carbohydrates', 'Lipids'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What geological era is commonly known as the Age of Reptiles or Age of Dinosaurs?', options: ['Mesozoic era', 'Paleozoic era', 'Cenozoic era', 'Precambrian'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What scientific term describes animals (like reptiles and dinosaurs) whose body temperature depends on external sources?', options: ['Ectotherm (Cold-blooded)', 'Endotherm', 'Homeotherm', 'Marsupial'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What famous massive carnivorous dinosaur lived during the late Cretaceous period?', options: ['Tyrannosaurus rex', 'Stegosaurus', 'Triceratops', 'Brachiosaurus'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What evolutionary theory proposes that modern birds are direct descendants of a group of two-legged dinosaurs?', options: ['Theropod dinosaur ancestry', 'Mammalian convergence', 'Pterosaur evolution', 'Amphibian divergence'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What large marine reptiles lived alongside dinosaurs in Mesozoic oceans but were technically not dinosaurs?', options: ['Plesiosaurs / Ichthyosaurs', 'Whales', 'Sharks', 'Crocodiles'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What catastrophic global event at the end of the Cretaceous period caused the extinction of non-avian dinosaurs?', options: ['An asteroid impact (Chicxulub impact)', 'Massive global glaciation', 'Supervolcano eruption only', 'Solar flare'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'What living reptile group is considered the closest surviving evolutionary relative to crocodiles and birds?', options: ['Alligators / Crocodilians', 'Snakes', 'Lizards', 'Turtles'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What nitrogenous base pairs form the rungs of the DNA double helix structure?', options: ['Adenine, Thymine, Cytosine, Guanine', 'Carbon, Hydrogen, Oxygen, Nitrogen', 'Glucose, Fructose, Sucrose', 'Amino acids'], answer: 0 },

  // --- DARK (10 Questions) ---
  { type: 'DARK', difficulty: 1, q: 'In astronomy, what region of spacetime exhibits gravitational attraction so strong that nothing can escape?', options: ['Black hole', 'Pulsar', 'Quasar', 'Supernova'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What mysterious repulsive force is driving the current accelerated expansion of the universe?', options: ['Dark energy', 'Solar wind', 'Magnetic flux', 'Centrifugal force'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What boundary surrounding a black hole marks the point of no return for light and matter?', options: ['Event horizon', 'Singularity', 'Accretion disk', 'Photon sphere'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What theoretical radiation is predicted to be thermally emitted by black holes?', options: ['Hawking radiation', 'Cherenkov radiation', 'Synchrotron radiation', 'Cosmic microwave background'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What is the infinitely dense central point of a black hole called?', options: ['Gravitational singularity', 'Event horizon', 'Core', 'Pulsar'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What type of extremely dense rotating neutron star emits regular pulses of electromagnetic radiation?', options: ['Pulsar', 'Quasar', 'Magnetar', 'Supergiant'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What term describes the celestial phenomenon where a massive star explodes at the end of its life cycle?', options: ['Supernova', 'Nebula', 'Eclipse', 'Flares'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What extremely luminous active galactic nucleus is powered by a supermassive black hole?', options: ['Quasar', 'Pulsar', 'Magnetar', 'Binary star'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'What interstellar cloud of dust, hydrogen, helium, and ionized gases is often a birthplace of stars?', options: ['Nebula', 'Galaxy', 'Cluster', 'Asteroid belt'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'What theoretical dense star is composed entirely of closely packed neutrons resulting from gravitational collapse?', options: ['Neutron star', 'White dwarf', 'Brown dwarf', 'Black dwarf'], answer: 0 },

  // --- STEEL (10 Questions) ---
  { type: 'STEEL', difficulty: 1, q: 'Steel is an industrial alloy primarily composed of iron combined with which chemical element?', options: ['Carbon', 'Copper', 'Zinc', 'Aluminum'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What mechanical property describes a material\'s ability to deform under tensile stress without fracturing?', options: ['Ductility', 'Brittleness', 'Hardness', 'Density'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What metal is alloyed with iron and chromium to create corrosion-resistant stainless steel?', options: ['Chromium', 'Gold', 'Lead', 'Mercury'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What metallurgical heat treatment process involves heating steel and cooling it rapidly to increase hardness?', options: ['Quenching', 'Annealing', 'Tempering', 'Smelting'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What is the chemical symbol for the metal iron?', options: ['Fe', 'Ir', 'In', 'I'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What mechanical property measures a material\'s resistance to permanent indentation or scratching?', options: ['Hardness', 'Toughness', 'Elasticity', 'Mallability'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What term describes a mixture of two or more metallic elements to enhance desirable properties?', options: ['Alloy', 'Compound', 'Solution', 'Ore'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What industrial process extracts usable metal from raw mineral ore using heat and chemical reduction?', options: ['Smelting', 'Forging', 'Casting', 'Extrusion'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'What is the most widely used structural metal in human construction and manufacturing?', options: ['Iron / Steel', 'Aluminum', 'Copper', 'Titanium'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'What metallurgical process reheats quenched steel to a lower temperature to relieve internal stress and increase toughness?', options: ['Tempering', 'Quenching', 'Annealing', 'Galvanizing'], answer: 0 },

  // --- FAIRY (10 Questions) ---
  { type: 'FAIRY', difficulty: 1, q: 'In European folklore and mythology, what legendary diminutive spirits are traditionally associated with nature and woodlands?', options: ['Fae / Pixies', 'Goblins', 'Trolls', 'Ogres'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'In literature, what narrative technique uses symbolic fictional characters and events to express a deeper moral meaning?', options: ['Allegory', 'Metaphor', 'Hyperbole', 'Oxymoron'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What classic folklore genre features magical creatures, royalty, spells, and mythical transformations?', options: ['Fairy tale', 'Sci-fi thriller', 'Historical drama', 'Biographical essay'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What literary device assigns human emotions, traits, or intentions to non-human objects or nature?', options: ['Anthropomorphism (Personification)', 'Alliteration', 'Simile', 'Irony'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'In mythology, what winged magical humanoid creature is often depicted granting wishes or bestowing enchantments?', options: ['Fairy / Pixie', 'Vampire', 'Zombie', 'Cyclops'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What traditional folklore term describes a ring of mushrooms that supernatural beings were believed to dance inside?', options: ['Fairy ring', 'Stone circle', 'Witches\' sabbath', 'Labyrinth'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What famous Danish author wrote classic fairy tales such as "The Little Mermaid" and "The Ugly Duckling"?', options: ['Hans Christian Andersen', 'Brothers Grimm', 'Charles Perrault', 'J.R.R. Tolkien'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What folkloric term describes a malicious supernatural being or mischief-maker often living underground or in forests?', options: ['Goblin / Imp', 'Angel', 'Titan', 'Sphinx'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'What traditional German brothers compiled and published famous folklore collections including Cinderella and Snow White?', options: ['Brothers Grimm', 'Brothers Wright', 'Brothers Marx', 'Brothers Lumière'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'What term describes traditional stories passed down orally within a specific culture before being written down?', options: ['Folklore / Oral tradition', 'Primary sources', 'Academic thesis', 'Legal statute'], answer: 0 }
];
*/