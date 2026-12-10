/********************************************************************
 * aptitude-test.js
 * Ivory Institute (4x4 / 64x64 Hong Kong Monument) + 100-Level IQ
 * Aptitude Test with Caught Psychic-Type Pokemon Cheerleaders
 * Features:
 * - Registers MONUMENT_DEFS.ivory_institute (editable in Studio!)
 * - 100 official-style IQ test questions (Math Sequences, Letters,
 * Verbal Analogies, Quantitative Reasoning, Deductive Logic,
 * Visual Raven-style SVG Matrices, and Master Challenges)
 * - Every correct answer advances you up 1 Level (Level 1 -> 100)
 * - Select any caught Psychic-type Pokemon to cheer you on live!
 ********************************************************************/

// Ivory Institute monument graphics (MONUMENT_DEFS.ivory_institute) are now centralized in monument.js

const PSYCHIC_POKEMON_IDS = new Set([
 'abra', 'kadabra', 'alakazam', 'slowpoke', 'slowbro', 'drowzee', 'hypno',
 'exeggcute', 'exeggutor', 'starmie', 'mr_mime', 'jynx', 'mewtwo', 'mew',
 'natu', 'xatu', 'espeon', 'slowking', 'unown', 'wobbuffet', 'girafarig',
 'smoochum', 'lugia', 'celebi', 'ralts', 'kirlia', 'gardevoir', 'meditite',
 'medicham', 'spoink', 'grumpig', 'lunatone', 'solrock', 'baltoy', 'claydol',
 'chimecho', 'wynaut', 'beldum', 'metang', 'metagross', 'latias', 'latios',
 'jirachi', 'deoxys', 'chingling', 'bronzor', 'bronzong', 'mime_jr', 'gallade',
 'uxie', 'mesprit', 'azelf', 'cresselia', 'victini', 'munna', 'musharna',
 'woobat', 'swoobat', 'sigilyph', 'gothita', 'gothorita', 'gothitelle',
 'solosis', 'duosion', 'reuniclus', 'elgyem', 'beheeyem', 'meloetta',
 'delphox', 'espurr', 'meowstic', 'inkay', 'malamar', 'hoopa', 'oranguru',
 'bruxish', 'tapu_lele', 'cosmog', 'cosmoem', 'solgaleo', 'lunala', 'necrozma',
 'dottler', 'orbeetle', 'hatenna', 'hattrem', 'hatterene', 'mr_rime', 'indeedee',
 'calyrex', 'wyrdeer', 'armarouge', 'rabsca', 'flittle', 'espathra', 'veluza',
 'farigiraf', 'scream_tail', 'iron_leaves', 'munkidori', 'iron_crown'
]);

const APTITUDE_IQ_QUESTIONS = [
 {
 "category": "Number Sequence",
 "q": "Find the next number in the sequence: 2, 5, 8, 11, 14, ?",
 "options": [
 "16",
 "17",
 "18",
 "19"
 ],
 "answer": 1,
 "explain": "Add 3 each step: 14 + 3 = 17.",
 "level": 1,
 "hint": "Look at the difference between each pair of consecutive numbers—it's a constant step."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 3, 6, 12, 24, 48, ?",
 "options": [
 "72",
 "84",
 "96",
 "108"
 ],
 "answer": 2,
 "explain": "Multiply by 2 each step: 48 × 2 = 96.",
 "level": 2,
 "hint": "Each term is a constant multiple of the number right before it."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 1, 4, 9, 16, 25, 36, ?",
 "options": [
 "42",
 "48",
 "49",
 "56"
 ],
 "answer": 2,
 "explain": "Perfect squares (1², 2², 3², 4², 5², 6²): next is 7² = 49.",
 "level": 3,
 "hint": "Think about multiplying each counting number by itself (n × n)."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 2, 4, 7, 11, 16, 22, ?",
 "options": [
 "28",
 "29",
 "30",
 "31"
 ],
 "answer": 1,
 "explain": "Differences increase by 1 (+2, +3, +4, +5, +6, +7): 22 + 7 = 29.",
 "level": 4,
 "hint": "Check the gaps between terms: +2, +3, +4, +5, +6..."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 1, 1, 2, 3, 5, 8, 13, ?",
 "options": [
 "18",
 "20",
 "21",
 "23"
 ],
 "answer": 2,
 "explain": "Fibonacci sequence (sum of previous two): 8 + 13 = 21.",
 "level": 5,
 "hint": "Add the two previous numbers together to get the next one!"
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 100, 93, 86, 79, 72, ?",
 "options": [
 "63",
 "64",
 "65",
 "66"
 ],
 "answer": 2,
 "explain": "Subtract 7 each step: 72 − 7 = 65.",
 "level": 6,
 "hint": "Notice the numbers are stepping down by the exact same amount each time."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 2, 3, 5, 7, 11, 13, 17, ?",
 "options": [
 "19",
 "21",
 "23",
 "25"
 ],
 "answer": 0,
 "explain": "Consecutive prime numbers: the next prime after 17 is 19.",
 "level": 7,
 "hint": "These are numbers greater than 1 that have no positive divisors other than 1 and themselves."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 1, 8, 27, 64, 125, ?",
 "options": [
 "196",
 "216",
 "225",
 "256"
 ],
 "answer": 1,
 "explain": "Perfect cubes (1³, 2³, 3³, 4³, 5³): next is 6³ = 216.",
 "level": 8,
 "hint": "Think of 3D cubes: 1×1×1, 2×2×2, 3×3×3..."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 5, 10, 8, 16, 14, 28, ?",
 "options": [
 "24",
 "26",
 "30",
 "56"
 ],
 "answer": 1,
 "explain": "Alternating rule (×2, −2): 28 − 2 = 26.",
 "level": 9,
 "hint": "There are two alternating steps: first double the number, then subtract 2."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 3, 7, 15, 31, 63, ?",
 "options": [
 "125",
 "126",
 "127",
 "129"
 ],
 "answer": 2,
 "explain": "Multiply by 2 and add 1 (2n + 1): 63 × 2 + 1 = 127.",
 "level": 10,
 "hint": "Try doubling the previous number and adding 1 (or look at powers of 2 minus 1)."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 81, 27, 9, 3, 1, ?",
 "options": [
 "0",
 "1/2",
 "1/3",
 "1/9"
 ],
 "answer": 2,
 "explain": "Divide by 3 each step: 1 ÷ 3 = 1/3.",
 "level": 11,
 "hint": "Each number is one-third of the number before it."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 2, 6, 12, 20, 30, 42, ?",
 "options": [
 "52",
 "54",
 "56",
 "58"
 ],
 "answer": 2,
 "explain": "n × (n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7, next is 7×8 = 56.",
 "level": 12,
 "hint": "Factor each term as two consecutive integers: 1×2, 2×3, 3×4, 4×5..."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 4, 5, 9, 18, 34, ?",
 "options": [
 "50",
 "55",
 "59",
 "61"
 ],
 "answer": 2,
 "explain": "Add consecutive squares (+1², +2², +3², +4², +5²): 34 + 25 = 59.",
 "level": 13,
 "hint": "Look at the jumps between terms: +1, +4, +9, +16... those are perfect squares!"
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 1, 2, 6, 24, 120, ?",
 "options": [
 "480",
 "600",
 "720",
 "840"
 ],
 "answer": 2,
 "explain": "Factorials (1!, 2!, 3!, 4!, 5!): next is 6! = 720.",
 "level": 14,
 "hint": "Multiply by 2, then by 3, then by 4, then by 5... (factorials!)."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 10, 13, 11, 14, 12, 15, ?",
 "options": [
 "11",
 "13",
 "16",
 "18"
 ],
 "answer": 1,
 "explain": "Alternating (+3, −2): 15 − 2 = 13.",
 "level": 15,
 "hint": "Watch the alternating rhythm: +3 forward, then −2 back."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 2, 9, 28, 65, 126, ?",
 "options": [
 "215",
 "217",
 "225",
 "257"
 ],
 "answer": 1,
 "explain": "n³ + 1 (1³+1, 2³+1, 3³+1, 4³+1, 5³+1): next is 6³ + 1 = 217.",
 "level": 16,
 "hint": "Compare each term to the cube numbers (1, 8, 27, 64, 125)—each is just 1 more!"
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 1, 3, 6, 10, 15, 21, 28, ?",
 "options": [
 "34",
 "35",
 "36",
 "38"
 ],
 "answer": 2,
 "explain": "Triangular numbers (+2, +3, +4, +5, +6, +7, +8): 28 + 8 = 36.",
 "level": 17,
 "hint": "Count the dots in growing triangles: +2, +3, +4, +5, +6, +7..."
 },
 {
 "category": "Number Sequence",
 "q": "Find the missing number: 3, 9, 6, 18, 15, 45, ?",
 "options": [
 "39",
 "42",
 "48",
 "135"
 ],
 "answer": 1,
 "explain": "Alternating (×3, −3): 45 − 3 = 42.",
 "level": 18,
 "hint": "Two steps alternate: multiply by 3, then subtract 3."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 2, 5, 11, 23, 47, ?",
 "options": [
 "91",
 "93",
 "95",
 "97"
 ],
 "answer": 2,
 "explain": "Double and add 1 (2n + 1): 47 × 2 + 1 = 95.",
 "level": 19,
 "hint": "Double the previous number and add 1 each step."
 },
 {
 "category": "Number Sequence",
 "q": "Find the next number: 1, 4, 2, 8, 4, 16, 8, ?",
 "options": [
 "16",
 "24",
 "32",
 "64"
 ],
 "answer": 2,
 "explain": "Alternating (×4, ÷2): 8 × 4 = 32.",
 "level": 20,
 "hint": "Alternating pattern: multiply by 4, then divide by 2."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? A, C, E, G, I, ?",
 "options": [
 "J",
 "K",
 "L",
 "M"
 ],
 "answer": 1,
 "explain": "Skip one letter each time (+2): I + 2 = K.",
 "level": 21,
 "hint": "Skip every other letter in the alphabet (+2 positions each step)."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? Z, X, V, T, R, ?",
 "options": [
 "O",
 "P",
 "Q",
 "S"
 ],
 "answer": 1,
 "explain": "Move backward by 2 letters each step: R − 2 = P.",
 "level": 22,
 "hint": "Count backward through the alphabet 2 letters at a time."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? A, B, D, G, K, ?",
 "options": [
 "N",
 "O",
 "P",
 "Q"
 ],
 "answer": 2,
 "explain": "Gaps grow by 1 (+1, +2, +3, +4, +5): K(11) + 5 = P(16).",
 "level": 23,
 "hint": "Count the letter jumps: +1 (A→B), +2 (B→D), +3 (D→G), +4 (G→K)..."
 },
 {
 "category": "Letter Sequence",
 "q": "Which pair comes next? AZ, BY, CX, DW, ?",
 "options": [
 "EU",
 "EV",
 "FV",
 "EW"
 ],
 "answer": 1,
 "explain": "First letter advances (+1), second retreats (−1): E and V.",
 "level": 24,
 "hint": "Pair the 1st letter with the last, 2nd with 2nd-to-last, 3rd with 3rd-to-last..."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? O, T, T, F, F, S, S, ?",
 "options": [
 "E",
 "N",
 "T",
 "O"
 ],
 "answer": 0,
 "explain": "Initials of counting numbers: One, Two, Three, Four, Five, Six, Seven, Eight (E).",
 "level": 25,
 "hint": "Say the counting numbers out loud: One, Two, Three, Four, Five..."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? J, F, M, A, M, J, J, ?",
 "options": [
 "A",
 "S",
 "O",
 "N"
 ],
 "answer": 0,
 "explain": "Initials of the months (Jan–Jul): next is August (A).",
 "level": 26,
 "hint": "Think of the calendar: January, February, March, April, May..."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? M, T, W, T, F, S, ?",
 "options": [
 "M",
 "S",
 "T",
 "W"
 ],
 "answer": 1,
 "explain": "Initials of days of the week (Mon–Sat): next is Sunday (S).",
 "level": 27,
 "hint": "Think of the 7 days of the week in order!"
 },
 {
 "category": "Alphanumeric",
 "q": "What comes next? B2, D4, F6, H8, ?",
 "options": [
 "I9",
 "J10",
 "K10",
 "J12"
 ],
 "answer": 1,
 "explain": "Letters advance by +2 (J) and numbers advance by +2 (10): J10.",
 "level": 28,
 "hint": "Split the letter and number: letters jump by +2, and numbers add +2."
 },
 {
 "category": "Alphanumeric",
 "q": "What comes next? A1, C4, E9, G16, ?",
 "options": [
 "H25",
 "I25",
 "I36",
 "J25"
 ],
 "answer": 1,
 "explain": "Odd-position letters (A, C, E, G, I) paired with squares (1², 2², 3², 4², 5² = 25): I25.",
 "level": 29,
 "hint": "Odd-position letters (1st, 3rd, 5th, 7th...) paired with square numbers (1², 2², 3², 4²...)."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? B, E, H, K, N, ?",
 "options": [
 "P",
 "Q",
 "R",
 "S"
 ],
 "answer": 1,
 "explain": "Advance by +3 in the alphabet: N(14) + 3 = Q(17).",
 "level": 30,
 "hint": "Count forward by +3 letters in the alphabet each step."
 },
 {
 "category": "Letter Sequence",
 "q": "Which group comes next? ACE, BDF, CEG, DFH, ?",
 "options": [
 "EGI",
 "EFG",
 "EGH",
 "FHI"
 ],
 "answer": 0,
 "explain": "Each letter in the triplet shifts forward by +1: D→E, F→G, H→I (EGI).",
 "level": 31,
 "hint": "Shift every single letter in the 3-letter group forward by +1."
 },
 {
 "category": "Alphanumeric",
 "q": "What comes next? Z1, Y2, X4, W8, ?",
 "options": [
 "V12",
 "V16",
 "U16",
 "V10"
 ],
 "answer": 1,
 "explain": "Letter moves backward by 1 (V) while number doubles (8 × 2 = 16): V16.",
 "level": 32,
 "hint": "The letter steps backward by 1 while the number doubles each step."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? A, E, I, M, Q, ?",
 "options": [
 "T",
 "U",
 "V",
 "W"
 ],
 "answer": 1,
 "explain": "Advance by +4 each step: Q(17) + 4 = U(21).",
 "level": 33,
 "hint": "Jump forward by +4 letters in the alphabet each time (1, 5, 9, 13, 17...)."
 },
 {
 "category": "Letter Sequence",
 "q": "Which letter comes next? C, F, J, O, ?",
 "options": [
 "T",
 "U",
 "V",
 "W"
 ],
 "answer": 1,
 "explain": "Steps increase (+3, +4, +5, +6): O(15) + 6 = U(21).",
 "level": 34,
 "hint": "The alphabet jump grows by 1 each time: +3, +4, +5, then +6."
 },
 {
 "category": "Code Breaking",
 "q": "If CAT = 3-1-20 and DOG = 4-15-7, what is FOX?",
 "options": [
 "6-15-24",
 "6-14-24",
 "5-15-24",
 "6-15-23"
 ],
 "answer": 0,
 "explain": "Each letter maps to its alphabetical position: F=6, O=15, X=24.",
 "level": 35,
 "hint": "Convert each letter to its A=1, B=2, C=3 ... Z=26 alphabet number!"
 },
 {
 "category": "Verbal Analogy",
 "q": "Doctor is to Stethoscope as Astronomer is to:",
 "options": [
 "Microscope",
 "Telescope",
 "Compass",
 "Barometer"
 ],
 "answer": 1,
 "explain": "A doctor uses a stethoscope as a primary observation tool; an astronomer uses a telescope.",
 "level": 36,
 "hint": "Match the specialist with the optical instrument they look through."
 },
 {
 "category": "Verbal Analogy",
 "q": "Book is to Reading as Fork is to:",
 "options": [
 "Drawing",
 "Writing",
 "Eating",
 "Stirring"
 ],
 "answer": 2,
 "explain": "Object to its primary function: a book is for reading, a fork is for eating.",
 "level": 37,
 "hint": "Think about the primary action you perform with each object."
 },
 {
 "category": "Verbal Analogy",
 "q": "Finger is to Hand as Leaf is to:",
 "options": [
 "Soil",
 "Branch",
 "Bark",
 "Seed"
 ],
 "answer": 1,
 "explain": "Part-to-whole attachment: fingers extend from a hand as leaves extend from a branch.",
 "level": 38,
 "hint": "A finger grows from a hand just as a leaf grows from what part of a tree?"
 },
 {
 "category": "Verbal Analogy",
 "q": "Odometer is to Distance as Compass is to:",
 "options": [
 "Speed",
 "Hiking",
 "Direction",
 "Altitude"
 ],
 "answer": 2,
 "explain": "Measuring instrument to quantity: an odometer measures distance; a compass indicates direction.",
 "level": 39,
 "hint": "An odometer measures how far you travel; what does a compass tell you?"
 },
 {
 "category": "Verbal Analogy",
 "q": "Optimist is to Cheerful as Pessimist is to:",
 "options": [
 "Gloomy",
 "Brave",
 "Helpful",
 "Calm"
 ],
 "answer": 0,
 "explain": "Defining trait: an optimist is cheerful, while a pessimist is gloomy.",
 "level": 40,
 "hint": "Look for the opposite emotional outlook on life."
 },
 {
 "category": "Classification",
 "q": "Which word does NOT belong with the others?",
 "options": [
 "Triangle",
 "Circle",
 "Square",
 "Cube"
 ],
 "answer": 3,
 "explain": "Cube is a 3D solid; Triangle, Circle, and Square are 2D plane shapes.",
 "level": 41,
 "hint": "Three of these are flat 2D shapes, while one is a 3D solid."
 },
 {
 "category": "Classification",
 "q": "Which word does NOT belong with the others?",
 "options": [
 "Inch",
 "Ounce",
 "Centimeter",
 "Yard"
 ],
 "answer": 1,
 "explain": "Ounce measures weight/mass; Inch, Centimeter, and Yard measure length.",
 "level": 42,
 "hint": "Three of these measure length/distance; one measures weight."
 },
 {
 "category": "Classification",
 "q": "Which word does NOT belong with the others?",
 "options": [
 "Violin",
 "Cello",
 "Harp",
 "Flute"
 ],
 "answer": 3,
 "explain": "Flute is a woodwind instrument; Violin, Cello, and Harp are stringed instruments.",
 "level": 43,
 "hint": "Three of these instruments make sound with plucked or bowed strings."
 },
 {
 "category": "Verbal Analogy",
 "q": "Sculptor is to Statue as Composer is to:",
 "options": [
 "Orchestra",
 "Symphony",
 "Stage",
 "Baton"
 ],
 "answer": 1,
 "explain": "Creator to artistic work: a sculptor creates a statue; a composer creates a symphony.",
 "level": 44,
 "hint": "Match the artist to the major work they create."
 },
 {
 "category": "Verbal Analogy",
 "q": "Drought is to Rain as Famine is to:",
 "options": [
 "Harvest",
 "Food",
 "River",
 "Winter"
 ],
 "answer": 1,
 "explain": "Shortage relation: drought is a severe lack of rain; famine is a severe lack of food.",
 "level": 45,
 "hint": "A drought is a severe shortage of rain; a famine is a severe shortage of what?"
 },
 {
 "category": "Classification",
 "q": "Which word does NOT belong with the others?",
 "options": [
 "Mercury",
 "Venus",
 "Moon",
 "Mars"
 ],
 "answer": 2,
 "explain": "The Moon is a natural satellite; Mercury, Venus, and Mars are planets.",
 "level": 46,
 "hint": "Three of these orbit the Sun directly as planets; one orbits Earth."
 },
 {
 "category": "Verbal Analogy",
 "q": "Petal is to Flower as Page is to:",
 "options": [
 "Ink",
 "Book",
 "Library",
 "Author"
 ],
 "answer": 1,
 "explain": "Component-to-whole: petals make up a flower; pages make up a book.",
 "level": 47,
 "hint": "A petal is one piece of a flower; a page is one piece of what?"
 },
 {
 "category": "Verbal Analogy",
 "q": "Ephemeral is to Permanent as Abundant is to:",
 "options": [
 "Plentiful",
 "Scarce",
 "Generous",
 "Enormous"
 ],
 "answer": 1,
 "explain": "Antonyms: ephemeral is the opposite of permanent; abundant is the opposite of scarce.",
 "level": 48,
 "hint": "Ephemeral means short-lived (opposite of permanent). Find the opposite of abundant."
 },
 {
 "category": "Classification",
 "q": "Which word does NOT belong with the others?",
 "options": [
 "Whale",
 "Dolphin",
 "Shark",
 "Seal"
 ],
 "answer": 2,
 "explain": "Shark is a cartilaginous fish; Whale, Dolphin, and Seal are marine mammals.",
 "level": 49,
 "hint": "Three of these ocean animals breathe air and nurse their young as mammals."
 },
 {
 "category": "Verbal Analogy",
 "q": "Archipelago is to Island as Constellation is to:",
 "options": [
 "Galaxy",
 "Star",
 "Telescope",
 "Planet"
 ],
 "answer": 1,
 "explain": "Collective group: an archipelago is a group of islands; a constellation is a group of stars.",
 "level": 50,
 "hint": "An archipelago is a cluster of islands; a constellation is a cluster of what?"
 },
 {
 "category": "Quantitative IQ",
 "q": "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
 "options": [
 "$0.10",
 "$0.05",
 "$0.15",
 "$0.01"
 ],
 "answer": 1,
 "explain": "If ball = $0.05, bat = $1.05, total = $1.10. ($0.10 would give $1.20 total.)",
 "level": 51,
 "hint": "Careful! If the ball were $0.10, the bat ($1.10) would make the total $1.20. Try half that!"
 },
 {
 "category": "Quantitative IQ",
 "q": "If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?",
 "options": [
 "1 minute",
 "5 minutes",
 "20 minutes",
 "100 minutes"
 ],
 "answer": 1,
 "explain": "Each machine makes 1 widget in 5 minutes, so 100 machines working in parallel make 100 widgets in 5 minutes.",
 "level": 52,
 "hint": "Find how long ONE machine takes to make ONE widget—then run 100 machines at once!"
 },
 {
 "category": "Quantitative IQ",
 "q": "A patch of lily pads doubles in size every day. If it takes 48 days to cover the entire lake, on what day was the lake HALF covered?",
 "options": [
 "Day 24",
 "Day 46",
 "Day 47",
 "Day 12"
 ],
 "answer": 2,
 "explain": "Since it doubles every day, half of Day 48's coverage occurred the day right before: Day 47.",
 "level": 53,
 "hint": "Work backward 1 day from Day 48: if it doubles daily, yesterday was half as big."
 },
 {
 "category": "Quantitative IQ",
 "q": "In a race, you overtake the person in 2nd place. What place are you in now?",
 "options": [
 "1st place",
 "2nd place",
 "3rd place",
 "4th place"
 ],
 "answer": 1,
 "explain": "By passing the runner in 2nd place, you take over 2nd place (the 1st-place runner is still ahead).",
 "level": 54,
 "hint": "Picture the runners: you just passed #2, so #1 is still in front of you!"
 },
 {
 "category": "Quantitative IQ",
 "q": "A clock shows 3:15. What is the exact angle between the hour hand and the minute hand?",
 "options": [
 "0°",
 "7.5°",
 "15°",
 "22.5°"
 ],
 "answer": 1,
 "explain": "At 3:15, the minute hand is at 90°, while the hour hand has moved 1/4 of 30° past 3 (97.5°): 97.5° − 90° = 7.5°.",
 "level": 55,
 "hint": "The minute hand is on the 3 (90°), but the hour hand has moved a quarter of the way toward the 4!"
 },
 {
 "category": "Quantitative IQ",
 "q": "A snail climbs 3 meters up a 10-meter wall every day, then slips down 2 meters every night. On which day does it reach the top?",
 "options": [
 "Day 7",
 "Day 8",
 "Day 9",
 "Day 10"
 ],
 "answer": 1,
 "explain": "After 7 full days/nights it is at 7m. On Day 8 it climbs 3m to hit 10m and reaches the top!",
 "level": 56,
 "hint": "Track where the snail is at the end of Day 7 (7m)—on Day 8 it reaches the top before nightfall!"
 },
 {
 "category": "Quantitative IQ",
 "q": "If 6 people at a meeting each shake hands once with every other person, how many handshakes occur in total?",
 "options": [
 "12",
 "15",
 "18",
 "30"
 ],
 "answer": 1,
 "explain": "n(n − 1) / 2 = 6 × 5 / 2 = 15 handshakes.",
 "level": 57,
 "hint": "Each of the 6 people shakes hands with 5 others, and each handshake involves 2 people: (6×5)/2."
 },
 {
 "category": "Quantitative IQ",
 "q": "An item's price increases by 25%, then is later discounted by 20%. Compared to the original price, the final price is:",
 "options": [
 "5% higher",
 "Exact same (0% change)",
 "5% lower",
 "10% higher"
 ],
 "answer": 1,
 "explain": "100 × 1.25 = 125; then 125 × 0.80 = 100 — back to the exact original price.",
 "level": 58,
 "hint": "Test it with $100: +25% takes you to $125, then take 20% off $125."
 },
 {
 "category": "Quantitative IQ",
 "q": "Maya is 16 years old, which is 4 times as old as her brother Leo. How old will Maya be when she is twice as old as Leo?",
 "options": [
 "20",
 "24",
 "28",
 "32"
 ],
 "answer": 1,
 "explain": "Leo is 4, so the age gap is 12 years. Maya is twice Leo's age when Leo is 12 and Maya is 24.",
 "level": 59,
 "hint": "Find Leo's age now (16 ÷ 4 = 4) and notice their age difference never changes (12 years)."
 },
 {
 "category": "Quantitative IQ",
 "q": "A car drives 60 km at 60 km/h and returns the same 60 km at 30 km/h. What is its average speed for the whole round trip?",
 "options": [
 "40 km/h",
 "45 km/h",
 "48 km/h",
 "50 km/h"
 ],
 "answer": 0,
 "explain": "Total distance = 120 km; total time = 1 hr + 2 hr = 3 hr. Average speed = 120 / 3 = 40 km/h.",
 "level": 60,
 "hint": "Average speed = Total Distance (120 km) ÷ Total Time (1 hr + 2 hrs), not the average of 60 and 30!"
 },
 {
 "category": "Quantitative IQ",
 "q": "If it takes 12 minutes to cut a wooden log into 4 equal pieces, how long does it take to cut an identical log into 7 equal pieces?",
 "options": [
 "21 minutes",
 "24 minutes",
 "28 minutes",
 "18 minutes"
 ],
 "answer": 1,
 "explain": "4 pieces require 3 cuts (4 min per cut). 7 pieces require 6 cuts: 6 × 4 = 24 minutes.",
 "level": 61,
 "hint": "Cutting a log into 4 pieces only takes 3 cuts (4 minutes per cut). How many cuts for 7 pieces?"
 },
 {
 "category": "Quantitative IQ",
 "q": "How many times does the digit 9 appear when you write all integers from 1 to 100?",
 "options": [
 "10",
 "11",
 "19",
 "20"
 ],
 "answer": 3,
 "explain": "10 times in the ones place (9,19,...,99) + 10 times in the tens place (90–99) = 20.",
 "level": 62,
 "hint": "Count the 9s in the ones digit (9, 19...99) AND the 9s in the tens digit (90–99)—99 has two!"
 },
 {
 "category": "Quantitative IQ",
 "q": "If today is Tuesday, what day of the week will it be 100 days from now?",
 "options": [
 "Wednesday",
 "Thursday",
 "Friday",
 "Saturday"
 ],
 "answer": 1,
 "explain": "100 = 14 × 7 + 2 remainder. Two days after Tuesday is Thursday.",
 "level": 63,
 "hint": "Divide 100 by 7 to find the remainder (100 = 14 weeks + 2 days)."
 },
 {
 "category": "Quantitative IQ",
 "q": "A farmer has 17 sheep. All but 9 run away. How many sheep does the farmer have left?",
 "options": [
 "8",
 "9",
 "17",
 "0"
 ],
 "answer": 1,
 "explain": "'All but 9' means 9 remain with the farmer.",
 "level": 64,
 "hint": "Read the wording literally: 'All but 9 run away' tells you how many stayed!"
 },
 {
 "category": "Quantitative IQ",
 "q": "A drawer contains 10 black socks and 10 white socks mixed in the dark. What is the minimum number of socks you must pull to guarantee a matching pair?",
 "options": [
 "2",
 "3",
 "10",
 "11"
 ],
 "answer": 1,
 "explain": "By the Pigeonhole Principle, with 2 colors, pulling 3 socks guarantees at least 2 share a color.",
 "level": 65,
 "hint": "Worst-case scenario: your first 2 socks could be 1 black and 1 white. What happens on the 3rd?"
 },
 {
 "category": "Deductive Logic",
 "q": "All Bloops are Razzies. All Razzies are Lazzies. Therefore, which statement MUST be true?",
 "options": [
 "All Lazzies are Bloops",
 "All Bloops are Lazzies",
 "Some Bloops are not Lazzies",
 "No Lazzies are Bloops"
 ],
 "answer": 1,
 "explain": "By transitivity (Bloops ⊆ Razzies ⊆ Lazzies), every Bloop is definitely a Lazzie.",
 "level": 66,
 "hint": "Follow the chain: every Bloop is inside Razzies, and every Razzie is inside Lazzies."
 },
 {
 "category": "Deductive Logic",
 "q": "Alex is taller than Ben. Clara is shorter than Ben. David is taller than Alex. Who is the shortest?",
 "options": [
 "Alex",
 "Ben",
 "Clara",
 "David"
 ],
 "answer": 2,
 "explain": "Order from tallest to shortest: David > Alex > Ben > Clara.",
 "level": 67,
 "hint": "Line them up from tallest to shortest: David > Alex > Ben > Clara."
 },
 {
 "category": "Deductive Logic",
 "q": "If it rains, the ground gets wet. The ground is NOT wet. What can you logically conclude?",
 "options": [
 "It rained lightly",
 "It did not rain",
 "It will rain soon",
 "Nothing can be concluded"
 ],
 "answer": 1,
 "explain": "Modus tollens (contrapositive): if P → Q and ¬Q, then ¬P (it did not rain).",
 "level": 68,
 "hint": "If rain always makes the ground wet, a dry ground means rain could NOT have happened."
 },
 {
 "category": "Deductive Logic",
 "q": "Pointing to a photograph, Liam says: 'Brothers and sisters I have none, but that man's father is my father's son.' Who is in the photo?",
 "options": [
 "Liam himself",
 "Liam's father",
 "Liam's son",
 "Liam's uncle"
 ],
 "answer": 2,
 "explain": "'My father's son' (with no siblings) is Liam himself. So 'that man's father is Liam' → it's Liam's son.",
 "level": 69,
 "hint": "Since Liam has no brothers or sisters, 'my father's son' is Liam himself!"
 },
 {
 "category": "Deductive Logic",
 "q": "Some poets are dreamers. All dreamers love stars. Which statement MUST be true?",
 "options": [
 "All poets love stars",
 "Some poets love stars",
 "No poets love stars",
 "All star-lovers are poets"
 ],
 "answer": 1,
 "explain": "The poets who are dreamers must also love stars, so at least some poets love stars.",
 "level": 70,
 "hint": "The poets who are dreamers are inside the circle of star-lovers."
 },
 {
 "category": "Deductive Logic",
 "q": "Five houses stand in a row. Red is immediately left of Blue. Green is immediately right of Blue. Yellow is on the far left. White is on the far right. Which house is in the middle?",
 "options": [
 "Red",
 "Blue",
 "Green",
 "Yellow"
 ],
 "answer": 1,
 "explain": "From left to right: Yellow, Red, Blue, Green, White. Blue is in the 3rd (middle) position.",
 "level": 71,
 "hint": "Place Yellow on the far left and White on the far right, then put Red–Blue–Green between them."
 },
 {
 "category": "Deductive Logic",
 "q": "Every card has a letter on one side and a number on the other. Rule: 'If a card has a vowel, it has an even number.' You see: [A] [K] [4] [7]. Which TWO cards MUST you flip to test the rule?",
 "options": [
 "A and 4",
 "A and 7",
 "K and 4",
 "K and 7"
 ],
 "answer": 1,
 "explain": "Wason Selection Task: check A (must be even) and 7 (odd, so must NOT have a vowel).",
 "level": 72,
 "hint": "To test 'If Vowel → Even', check the Vowel card (A) and the Odd number card (7)."
 },
 {
 "category": "Deductive Logic",
 "q": "If the day after tomorrow is Saturday, what day was yesterday?",
 "options": [
 "Tuesday",
 "Wednesday",
 "Thursday",
 "Friday"
 ],
 "answer": 1,
 "explain": "Day after tomorrow = Saturday → Today = Thursday → Yesterday = Wednesday.",
 "level": 73,
 "hint": "Work backward from Saturday: tomorrow is Friday, so today is Thursday..."
 },
 {
 "category": "Deductive Logic",
 "q": "No reptiles have fur. All lizards are reptiles. Therefore:",
 "options": [
 "Some lizards have fur",
 "No lizards have fur",
 "All fur-less animals are lizards",
 "Some reptiles are not lizards"
 ],
 "answer": 1,
 "explain": "Since every lizard is a reptile and no reptiles have fur, no lizards have fur.",
 "level": 74,
 "hint": "All lizards are inside the reptile group, and zero reptiles have fur."
 },
 {
 "category": "Deductive Logic",
 "q": "In a group of 30 students, 18 study Math, 15 study Science, and 7 study BOTH. How many study NEITHER?",
 "options": [
 "3",
 "4",
 "5",
 "6"
 ],
 "answer": 1,
 "explain": "Inclusion-exclusion: 18 + 15 − 7 = 26 study at least one subject, leaving 30 − 26 = 4.",
 "level": 75,
 "hint": "Add Math + Science (18 + 15) and subtract the overlap (7) counted twice, then subtract from 30."
 },
 {
 "category": "Deductive Logic",
 "q": "Only one statement is true: (1) The treasure is in Box A. (2) The treasure is not in Box A. (3) The treasure is not in Box B. Where is the treasure?",
 "options": [
 "Box A",
 "Box B",
 "Box C",
 "Impossible to determine"
 ],
 "answer": 1,
 "explain": "(1) and (2) contradict each other, so one of them is the sole true statement, making (3) false → treasure is in Box B (which also makes (2) true and (1) false).",
 "level": 76,
 "hint": "Statements (1) and (2) are opposites, so one of them MUST be the single true statement—making (3) false!"
 },
 {
 "category": "Deductive Logic",
 "q": "A father is 3 times as old as his daughter. In 12 years, he will be twice as old as her. How old is the daughter now?",
 "options": [
 "10",
 "12",
 "14",
 "16"
 ],
 "answer": 1,
 "explain": "3d + 12 = 2(d + 12) → 3d + 12 = 2d + 24 → d = 12.",
 "level": 77,
 "hint": "Set up d for daughter: 3d + 12 = 2(d + 12)."
 },
 {
 "category": "Deductive Logic",
 "q": "You have 8 identical-looking coins, one of which is slightly heavier. Using a balance scale, what is the minimum number of weighings needed to GUARANTEE finding the heavy coin?",
 "options": [
 "1",
 "2",
 "3",
 "4"
 ],
 "answer": 1,
 "explain": "Weigh 3 vs 3 (2 aside). Either the heavier pan has it (weigh 1 vs 1 from those 3), or they balance (weigh the 2 aside): always 2 weighings!",
 "level": 78,
 "hint": "Split the 8 coins into groups of 3, 3, and 2 for your first weighing on the balance scale!"
 },
 {
 "category": "Deductive Logic",
 "q": "Four friends sit in a line. Eva is not next to Noah. Noah is at one end. Mia is immediately next to Noah. Owen sits between Mia and Eva. Who is at the other end?",
 "options": [
 "Eva",
 "Mia",
 "Owen",
 "Noah"
 ],
 "answer": 0,
 "explain": "Order: Noah – Mia – Owen – Eva (or reversed). Eva is at the opposite end from Noah.",
 "level": 79,
 "hint": "Start at one end with Noah, place Mia next to him, then Owen, then Eva at the far end."
 },
 {
 "category": "Deductive Logic",
 "q": "If ALL engineers are analytical and SOME artists are engineers, which conclusion is guaranteed?",
 "options": [
 "All artists are analytical",
 "Some artists are analytical",
 "No artists are analytical",
 "All analytical people are engineers"
 ],
 "answer": 1,
 "explain": "The artists who are engineers must share the trait of all engineers: being analytical.",
 "level": 80,
 "hint": "Focus on the artists who are also engineers—they must share all traits of engineers."
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Raven Matrix: Which symbol completes the bottom-right cell of this 3×3 Latin-square pattern?",
 "options": [
 "Blue Circle",
 "Gold Triangle",
 "Red Square",
 "Cyan Diamond"
 ],
 "answer": 0,
 "explain": "Every row and column contains exactly one Square, one Triangle, and one Circle. Row 3 has Triangle & Square, so it needs Blue Circle.",
 "visual": {
 "kind": "latin_shapes"
 },
 "level": 81,
 "hint": "Check Row 3: it already has a Gold Triangle and a Red Square, and needs the third shape/color!"
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Raven Matrix: Follow the dot-count rule across each row. How many dots belong in the missing cell?",
 "options": [
 "5 dots",
 "6 dots",
 "7 dots",
 "8 dots"
 ],
 "answer": 2,
 "explain": "In each row, Col 1 + Col 2 = Col 3 (1+2=3, 2+3=5, 3+4=7).",
 "visual": {
 "kind": "dot_addition"
 },
 "level": 82,
 "hint": "Count the dots in Columns 1 and 2 of each row—their sum equals Column 3."
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Spatial Rotation: Each arrow rotates 90° clockwise from left to right. Which direction does the missing bottom-right arrow point?",
 "options": [
 "Up (↑)",
 "Right (→)",
 "Down (↓)",
 "Left (←)"
 ],
 "answer": 0,
 "explain": "Row 3 starts pointing Down (↓), rotates 90° CW to Left (←), and rotates 90° CW again to Up (↑).",
 "visual": {
 "kind": "arrow_rotation"
 },
 "level": 83,
 "hint": "Trace the arrow's direction in Row 3: Down (↓), then 90° clockwise to Left (←), then 90° clockwise again!"
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Quadrant Sweep: The highlighted corner square moves clockwise across each row. Where should it appear in the missing cell?",
 "options": [
 "Top-Left",
 "Top-Right",
 "Bottom-Right",
 "Bottom-Left"
 ],
 "answer": 0,
 "explain": "Row 3 steps: Bottom-Right → Bottom-Left → Top-Left (clockwise sweep).",
 "visual": {
 "kind": "quadrant_sweep"
 },
 "level": 84,
 "hint": "Watch the blue square step clockwise around the 4 corners: Bottom-Right → Bottom-Left → ..."
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Line Progression: Count the parallel bars in each tile across the rows. How many bars belong in the missing cell?",
 "options": [
 "3 bars",
 "4 bars",
 "5 bars",
 "6 bars"
 ],
 "answer": 2,
 "explain": "Row 1: 1, 2, 3; Row 2: 2, 3, 4; Row 3: 3, 4, 5 bars.",
 "visual": {
 "kind": "bar_progression"
 },
 "level": 85,
 "hint": "Count the vertical bars across Row 3: 3 bars, 4 bars, then..."
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Visual Overlay (XOR): Combine the first two tiles in each row—overlapping lines cancel out. What shape remains in the missing cell?",
 "options": [
 "Vertical Line (|)",
 "Horizontal Line (—)",
 "Plus Cross (+)",
 "Empty Box"
 ],
 "answer": 1,
 "explain": "Row 3: Plus (+) combined with Vertical (|) cancels the vertical bar, leaving a Horizontal Line (—).",
 "visual": {
 "kind": "xor_lines"
 },
 "level": 86,
 "hint": "Overlay the first two tiles in Row 3 (+ and |): the shared vertical line cancels out!"
 },
 {
 "category": "Spatial Reasoning",
 "q": "A standard 6-sided die has opposite faces summing to 7. If 1 is on top and 2 faces you, what number is on the BOTTOM face?",
 "options": [
 "4",
 "5",
 "6",
 "3"
 ],
 "answer": 2,
 "explain": "Opposite faces sum to 7: 7 − 1 = 6 is on the bottom.",
 "level": 87,
 "hint": "Opposite faces on a standard die always add up to 7 (7 − 1 = ?)."
 },
 {
 "category": "Spatial Reasoning",
 "q": "A solid 3×3×3 cube is painted blue on all 6 outer faces, then sliced into 27 unit cubes. How many unit cubes have ZERO painted faces?",
 "options": [
 "0",
 "1",
 "6",
 "8"
 ],
 "answer": 1,
 "explain": "Only the single core cube in the exact center (1×1×1) has no painted faces.",
 "level": 88,
 "hint": "Think of the 3×3×3 cube like a Rubik's Cube—only the hidden inner core has no paint on the outside."
 },
 {
 "category": "Spatial Reasoning",
 "q": "In that same painted 3×3×3 cube (27 unit cubes), how many unit cubes have EXACTLY TWO blue faces?",
 "options": [
 "6",
 "8",
 "12",
 "16"
 ],
 "answer": 2,
 "explain": "The middle piece of each of the 12 edges of a cube has exactly 2 painted faces.",
 "level": 89,
 "hint": "Edge pieces (between two corners) have 2 painted faces—count how many edges a cube has!"
 },
 {
 "category": "Visual Matrix IQ",
 "q": "Dual-Attribute Matrix: Shapes cycle across columns (Circle, Square, Diamond) while color shifts down rows (Gold, Cyan, Rose). What fills the bottom-right cell?",
 "options": [
 "Rose Diamond",
 "Cyan Diamond",
 "Rose Square",
 "Gold Diamond"
 ],
 "answer": 0,
 "explain": "Column 3 is always Diamond and Row 3 is always Rose → Rose Diamond.",
 "visual": {
 "kind": "dual_attribute"
 },
 "level": 90,
 "hint": "Match Column 3's shape (Diamond) with Row 3's color (Rose)."
 },
 {
 "category": "Master Sequence",
 "q": "Find the next number: 2, 3, 5, 9, 17, 33, ?",
 "options": [
 "57",
 "63",
 "65",
 "67"
 ],
 "answer": 2,
 "explain": "Differences double (+1, +2, +4, +8, +16, +32): 33 + 32 = 65 (also 2ⁿ + 1).",
 "level": 91,
 "hint": "Look at the gaps between numbers: +1, +2, +4, +8, +16—each jump doubles!"
 },
 {
 "category": "Master Matrix",
 "q": "2D Number Matrix — Row 1: [4, 7, 11] | Row 2: [6, 9, 15] | Row 3: [8, ?, 21]. Find the missing number:",
 "options": [
 "11",
 "12",
 "13",
 "14"
 ],
 "answer": 2,
 "explain": "Each row sums Col 1 + Col 2 = Col 3: 8 + 13 = 21.",
 "level": 92,
 "hint": "Add the first two numbers in each row to get the third number (8 + ? = 21)."
 },
 {
 "category": "Master Matrix",
 "q": "2D Number Matrix — Row 1: [2, 6, 12] | Row 2: [3, 9, 27] | Row 3: [4, 12, ?]. Find the missing number:",
 "options": [
 "36",
 "40",
 "48",
 "64"
 ],
 "answer": 2,
 "explain": "Row 1: ×3, ×2 (2→6→12); Row 2: ×3, ×3 (3→9→27); Row 3: ×3, ×4 → 12 × 4 = 48 (also Col 1 × Col 2 = Col 3).",
 "level": 93,
 "hint": "Multiply Column 1 × Column 2 in each row to get Column 3 (4 × 12 = ?)."
 },
 {
 "category": "Master Sequence",
 "q": "Find the next number: 1, 2, 4, 7, 13, 24, 44, ?",
 "options": [
 "76",
 "81",
 "84",
 "88"
 ],
 "answer": 1,
 "explain": "Tribonacci sequence (sum of previous 3 terms): 13 + 24 + 44 = 81.",
 "level": 94,
 "hint": "Like Fibonacci, but add the previous THREE numbers together: 13 + 24 + 44."
 },
 {
 "category": "Cryptarithm",
 "q": "Each letter represents a unique digit (0–9): SEND + MORE = MONEY. What digit MUST 'M' be?",
 "options": [
 "0",
 "1",
 "2",
 "9"
 ],
 "answer": 1,
 "explain": "Two 4-digit numbers can sum to at most 19,998, so the leading carry digit M must equal 1.",
 "level": 95,
 "hint": "Even 9,999 + 9,999 is under 20,000, so the carry digit M can only be 1!"
 },
 {
 "category": "Combinatorics IQ",
 "q": "How many distinct ways can the letters of the word 'LEVEL' be arranged?",
 "options": [
 "20",
 "30",
 "60",
 "120"
 ],
 "answer": 1,
 "explain": "5! / (2! × 2!) = 120 / 4 = 30 distinct permutations (two L's, two E's).",
 "level": 96,
 "hint": "5 letters total, with L repeated twice and E repeated twice: 5! ÷ (2! × 2!)."
 },
 {
 "category": "Master Logic",
 "q": "Three boxes are ALL mislabeled: 'Apples', 'Oranges', and 'Both'. You may pick ONE fruit from ONE box to label all three correctly. Which box should you pick from?",
 "options": [
 "'Apples'",
 "'Oranges'",
 "'Both'",
 "Any box works"
 ],
 "answer": 2,
 "explain": "Pick from 'Both'—since it's mislabeled, it contains only one fruit type (say Apples), forcing 'Oranges' to be Both and 'Apples' to be Oranges.",
 "level": 97,
 "hint": "Since ALL labels are wrong, the box labeled 'Both' can only contain ONE type of fruit!"
 },
 {
 "category": "Master Sequence",
 "q": "Find the next number: 6, 11, 21, 36, 56, ?",
 "options": [
 "76",
 "81",
 "86",
 "91"
 ],
 "answer": 1,
 "explain": "Differences are multiples of 5 (+5, +10, +15, +20, +25): 56 + 25 = 81.",
 "level": 98,
 "hint": "Check the jumps between terms: +5, +10, +15, +20, next is +25."
 },
 {
 "category": "Master Quantitative",
 "q": "A digital 24-hour clock reads 12:21 (a palindrome). How many minutes until the NEXT palindromic time?",
 "options": [
 "60 minutes",
 "70 minutes",
 "110 minutes",
 "50 minutes"
 ],
 "answer": 1,
 "explain": "Next palindrome after 12:21 is 13:31, which is 1 hour 10 minutes = 70 minutes later.",
 "level": 99,
 "hint": "After 12:21, the next time that reads the same forward and backward starts with 13:..."
 },
 {
 "category": "Grandmaster IQ",
 "q": "LEVEL 100 FINAL: Look-and-Say sequence — 1, 11, 21, 1211, 111221, ? What is the next term?",
 "options": [
 "312211",
 "13112221",
 "311221",
 "212211"
 ],
 "answer": 0,
 "explain": "Read '111221' aloud: three 1s, two 2s, one 1 → 312211!",
 "level": 100,
 "hint": "Read '111221' out loud by counting consecutive digits: three 1s, two 2s, one 1!"
 }
];

/********************************************************************
 * 1. HONG KONG (IVORY METRO) OVERWORLD MONUMENT PLACEMENT & RENDERER
 ********************************************************************/
function isHongKongOverworldMap(mapId, mapObj) {
 const idStr = String(mapId || '').toUpperCase();
 const nameStr = String(mapObj?.name || '').toUpperCase();
 return idStr === 'HONG_KONG' || idStr.includes('HONG_KONG') || nameStr.includes('IVORY METRO');
}

function getIvoryInstituteOnMap(mapId) {
 if (typeof WORLD_MAPS === 'undefined' || !mapId) return null;
 const mapObj = WORLD_MAPS[mapId];
 if (!mapObj || !isHongKongOverworldMap(mapId, mapObj)) return null;

 const mon = (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS.ivory_institute)
 ? MONUMENT_DEFS.ivory_institute
 : IVORY_INSTITUTE_DEF;

 return {
 id: 'ivory_institute',
 x: mon.x,
 y: mon.y,
 w: mon.tilesW || 4,
 h: mon.tilesH || 4,
 doorX: mon.doorX,
 doorW: mon.doorW || 2,
 doorY: mon.doorY
 };
}

function getIvoryInstituteOnCurrentMap() {
 if (!window.state) return null;
 return getIvoryInstituteOnMap(window.state.currentMapId);
}

function isIvoryInstituteBlockedTile(col, row) {
 const inst = getIvoryInstituteOnCurrentMap();
 if (!inst) return false;
 return col >= inst.x && col < (inst.x + inst.w) && row >= inst.y && row < (inst.y + inst.h);
}

function isIvoryInstituteEntranceTile(col, row) {
 const inst = getIvoryInstituteOnCurrentMap();
 if (!inst) return false;
 const dw = inst.doorW || 2;
 return row === inst.doorY && col >= inst.doorX && col < (inst.doorX + dw);
}

function isFacingIvoryInstitute(tx, ty) {
 return isIvoryInstituteBlockedTile(tx, ty) || isIvoryInstituteEntranceTile(tx, ty);
}

function drawIvoryInstitutePixelGrid(ctx, monument, dx, dy, widthPx, heightPx) {
 if (typeof drawMonumentPixelGrid === 'function') {
 drawMonumentPixelGrid(ctx, monument, dx, dy, widthPx, heightPx);
 return;
 }
 if (!monument || !Array.isArray(monument.grid) || !monument.palette) return;
 const rows = monument.grid.length;
 const cols = rows > 0 ? monument.grid[0].length : 64;
 const scaleX = widthPx / cols;
 const scaleY = heightPx / rows;
 for (let r = 0; r < rows; r++) {
 const rowStr = monument.grid[r] || '';
 for (let c = 0; c < cols; c++) {
 const ch = rowStr.charAt(c);
 if (!ch || ch === '.' || ch === ' ') continue;
 const color = monument.palette[ch] || monument.palette[ch.toLowerCase()];
 if (!color) continue;
 ctx.fillStyle = color;
 ctx.fillRect(Math.floor(dx + c * scaleX), Math.floor(dy + r * scaleY), Math.ceil(scaleX), Math.ceil(scaleY));
 }
 }
}

function drawIvoryInstituteOnCanvas(ctx, animTick) {
 const inst = getIvoryInstituteOnCurrentMap();
 if (!inst) return;

 const mon = (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS.ivory_institute)
 ? MONUMENT_DEFS.ivory_institute
 : IVORY_INSTITUTE_DEF;

 const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
 const x = inst.x * ts;
 const y = inst.y * ts;
 const w = inst.w * ts; // 128px (4 tiles)
 const h = inst.h * ts; // 128px (4 tiles)
 const dx = inst.doorX * ts;
 const dy = inst.doorY * ts;
 const dw = (inst.doorW || 2) * ts;

 ctx.save();

 // Pulsing ivory-and-cyan academic entrance mat spanning cols 13..14 on row 6
 const pulse = Math.sin(performance.now() / 240) * 0.25 + 0.75;
 ctx.fillStyle = '#0f172a';
 ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
 ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(2)})`;
 ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
 ctx.fillStyle = '#f8fafc';
 ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
 ctx.fillStyle = '#facc15';
 ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

 // Subtle marble base drop shadow
 ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
 ctx.fillRect(x + 4, y + h - 4, w - 8, 8);

 // Render the 64x64 (4x4 tile) Ivory Institute monument (live-editable in Studio!)
 drawIvoryInstitutePixelGrid(ctx, mon, x, y, w, h);

 // Animated golden glow centered on HKU Clock Tower face & twin portico lamps
 const orbAlpha = (animTick % 2 === 0) ? 0.32 : 0.14;
 ctx.fillStyle = `rgba(250, 204, 21, ${orbAlpha})`;
 const orbs = [
 [x + Math.round(w / 2), y + Math.round(h * (18 / 64)), 9],
 [x + Math.round(w * (24.5 / 64)), y + Math.round(h * (46.5 / 64)), 5],
 [x + Math.round(w * (39.5 / 64)), y + Math.round(h * (46.5 / 64)), 5]
 ];
 orbs.forEach(([ox, oy, r]) => {
 ctx.beginPath();
 ctx.arc(ox, oy, r, 0, Math.PI * 2);
 ctx.fill();
 });

 ctx.restore();
}

/********************************************************************
 * 2. CAUGHT PSYCHIC-TYPE POKEMON CHEERLEADER ENGINE
 ********************************************************************/
function isPsychicTypePokemon(mon) {
 if (!mon) return false;
 const checkStr = (s) => String(s || '').toUpperCase().includes('PSYCHIC');
 if (checkStr(mon.type) || checkStr(mon.type2) || checkStr(mon.secondaryType)) return true;
 if (Array.isArray(mon.types) && mon.types.some(checkStr)) return true;

 const cleanId = String(mon.id || mon.speciesId || '').toLowerCase().replace(/^overworld_/, '');
 if (PSYCHIC_POKEMON_IDS.has(cleanId)) return true;

 if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
 const sp = MONSTER_SPECIES.find(m => m.id.toLowerCase() === cleanId);
 if (sp) {
 if (checkStr(sp.type) || checkStr(sp.type2) || checkStr(sp.secondaryType)) return true;
 if (Array.isArray(sp.types) && sp.types.some(checkStr)) return true;
 }
 }
 return false;
}

function getCaughtPsychicPokemon() {
 if (!window.state || !Array.isArray(window.state.dex)) return [];
 const seen = new Set();
 const psychics = [];
 window.state.dex.forEach(mon => {
 if (!mon || !mon.id) return;
 const key = mon.id.toLowerCase();
 if (seen.has(key)) return;
 if (isPsychicTypePokemon(mon)) {
 seen.add(key);
 psychics.push(mon);
 }
 });
 return psychics;
}

const CHEER_MESSAGES = {
 start: [
 "Click me anytime for a psychic hint on this level!",
 "Tap my psychic aura if you want a clue for this puzzle!",
 "I'm reading the puzzle waves — click me for a hint!"
 ],
 correct: [
 "BRILLIANT! Level up! Your mind is glowing!",
 "Spot on! My psychic aura is sparkling for you!",
 "Genius deduction! Keep climbing higher!",
 "Incredible logic! Onward to the next level!"
 ],
 wrong: [
 "Click me for a psychic hint, then retry this level!",
 "Take a deep breath! Tap me if you'd like a clue!",
 "Shake it off! Click my aura for a hint before retrying!"
 ],
 manual: [
 "Sending you a 100% psychic focus boost!",
 "You're sharper than a Spoon Bend! Keep going!",
 "Telepathic high-five! Trust your logic!"
 ],
 victory: [
 "LEVEL 100 COMPLETE! You are an Ivory Institute Grandmaster!"
 ]
};

function pickRandomLine(arr) {
 return arr[Math.floor(Math.random() * arr.length)] || '';
}

function getIqRankTitle(bestLevel) {
 if (bestLevel >= 100) return 'IVORY GRANDMASTER (IQ 155+)';
 if (bestLevel >= 85) return 'SAVANT SCHOLAR (IQ 140+)';
 if (bestLevel >= 65) return 'MENSA FELLOW (IQ 130+)';
 if (bestLevel >= 45) return 'ANALYTICAL ADEPT (IQ 120+)';
 if (bestLevel >= 25) return 'PATTERN SEEKER (IQ 110+)';
 if (bestLevel >= 10) return 'RISING THINKER (IQ 100+)';
 return 'INSTITUTE CANDIDATE';
}

/********************************************************************
 * 3. RAVEN-STYLE VISUAL MATRIX SVG GENERATOR (LEVELS 81-86, 90)
 ********************************************************************/
function buildRavenMatrixSVG(visualSpec) {
 if (!visualSpec || !visualSpec.kind) return '';
 const kind = visualSpec.kind;
 const W = 216, H = 216, cell = 68, pad = 6;

 const drawTileBox = (r, c, isMissing) => {
 const x = pad + c * cell;
 const y = pad + r * cell;
 const fill = isMissing ? '#1e1b4b' : '#f8fafc';
 const stroke = isMissing ? '#facc15' : '#334155';
 const dash = isMissing ? ' stroke-dasharray="4 3"' : '';
 let inner = `<rect x="${x + 2}" y="${y + 2}" width="${cell - 4}" height="${cell - 4}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash}/>`;
 if (isMissing) {
 inner += `<text x="${x + cell / 2}" y="${y + cell / 2 + 8}" text-anchor="middle" font-size="24" font-weight="bold" fill="#facc15" font-family="monospace">?</text>`;
 }
 return inner;
 };

 const shapeSvg = (cx, cy, shape, color) => {
 if (shape === 'circle') return `<circle cx="${cx}" cy="${cy}" r="16" fill="${color}" stroke="#0f172a" stroke-width="2.5"/>`;
 if (shape === 'square') return `<rect x="${cx - 15}" y="${cy - 15}" width="30" height="30" fill="${color}" stroke="#0f172a" stroke-width="2.5"/>`;
 if (shape === 'triangle') return `<polygon points="${cx},${cy - 17} ${cx + 17},${cy + 14} ${cx - 17},${cy + 14}" fill="${color}" stroke="#0f172a" stroke-width="2.5"/>`;
 if (shape === 'diamond') return `<polygon points="${cx},${cy - 17} ${cx + 16},${cy} ${cx},${cy + 17} ${cx - 16},${cy}" fill="${color}" stroke="#0f172a" stroke-width="2.5"/>`;
 return '';
 };

 const dotsSvg = (cx, cy, count) => {
 const layouts = {
 1: [[0,0]],
 2: [[-11,0],[11,0]],
 3: [[-13,8],[0,-11],[13,8]],
 4: [[-11,-11],[11,-11],[-11,11],[11,11]],
 5: [[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],
 6: [[-12,-12],[0,-12],[12,-12],[-12,12],[0,12],[12,12]]
 };
 const pts = layouts[count] || [];
 return pts.map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="5.5" fill="#0f172a"/>`).join('');
 };

 const arrowSvg = (cx, cy, deg) => {
 return `<g transform="translate(${cx},${cy}) rotate(${deg})"><line x1="0" y1="15" x2="0" y2="-13" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/><polygon points="0,-19 -10,-6 10,-6" fill="#1d4ed8"/></g>`;
 };

 let content = '';
 for (let r = 0; r < 3; r++) {
 for (let c = 0; c < 3; c++) {
 const isMissing = (r === 2 && c === 2);
 content += drawTileBox(r, c, isMissing);
 if (isMissing) continue;

 const cx = pad + c * cell + cell / 2;
 const cy = pad + r * cell + cell / 2;

 if (kind === 'latin_shapes') {
 const map = [
 [['square','#ef4444'], ['circle','#2563eb'], ['triangle','#eab308']],
 [['circle','#2563eb'], ['triangle','#eab308'], ['square','#ef4444']],
 [['triangle','#eab308'], ['square','#ef4444'], null]
 ];
 const [sh, col] = map[r][c];
 content += shapeSvg(cx, cy, sh, col);
 } else if (kind === 'dot_addition') {
 const counts = [[1, 2, 3], [2, 3, 5], [3, 4, 0]];
 content += dotsSvg(cx, cy, counts[r][c]);
 } else if (kind === 'arrow_rotation') {
 const degs = [[0, 90, 180], [90, 180, 270], [180, 270, 0]];
 content += arrowSvg(cx, cy, degs[r][c]);
 } else if (kind === 'quadrant_sweep') {
 const quads = [[0, 1, 2], [1, 2, 3], [2, 3, 0]];
 const qIdx = quads[r][c];
 const ox = (qIdx === 1 || qIdx === 2) ? 3 : -19;
 const oy = (qIdx === 2 || qIdx === 3) ? 3 : -19;
 content += `<rect x="${cx - 20}" y="${cy - 20}" width="40" height="40" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`;
 content += `<line x1="${cx}" y1="${cy - 20}" x2="${cx}" y2="${cy + 20}" stroke="#94a3b8" stroke-width="1.5"/>`;
 content += `<line x1="${cx - 20}" y1="${cy}" x2="${cx + 20}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`;
 content += `<rect x="${cx + ox}" y="${cy + oy}" width="16" height="16" fill="#0ea5e9" stroke="#0f172a" stroke-width="1.5"/>`;
 } else if (kind === 'bar_progression') {
 const bars = [[1, 2, 3], [2, 3, 4], [3, 4, 0]];
 const n = bars[r][c];
 const spacing = 8;
 const startX = cx - ((n - 1) * spacing) / 2;
 for (let i = 0; i < n; i++) {
 const bx = startX + i * spacing;
 content += `<line x1="${bx}" y1="${cy - 18}" x2="${bx}" y2="${cy + 18}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`;
 }
 } else if (kind === 'xor_lines') {
 // H = horizontal, V = vertical, P = plus (H+V), D = diagonal
 const tiles = [
 ['H', 'V', 'P'],
 ['P', 'H', 'V'],
 ['P', 'V', '']
 ];
 const code = tiles[r][c];
 if (code === 'H' || code === 'P') {
 content += `<line x1="${cx - 18}" y1="${cy}" x2="${cx + 18}" y2="${cy}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>`;
 }
 if (code === 'V' || code === 'P') {
 content += `<line x1="${cx}" y1="${cy - 18}" x2="${cx}" y2="${cy + 18}" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>`;
 }
 } else if (kind === 'dual_attribute') {
 const shapes = ['circle', 'square', 'diamond'];
 const colors = ['#eab308', '#06b6d4', '#f43f5e'];
 content += shapeSvg(cx, cy, shapes[c], colors[r]);
 }
 }
 }

 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-44 h-44 sm:w-48 sm:h-48 mx-auto bg-slate-800 rounded border-2 border-slate-600">${content}</svg>`;
}

/********************************************************************
 * 4. APTITUDE TEST RUNTIME STATE & UI CONTROLLER
 ********************************************************************/
const aptitudeState = {
 open: false,
 inTest: false,
 currentLevel: 1, // 1..100
 bestLevel: 0, // highest completed level (0..100)
 cheerleaderId: null,
 answeredCurrent: false,
 lastCorrect: false,
 sessionStreak: 0
};

function isAptitudeTestOpen() {
 return Boolean(aptitudeState.open);
}

function syncAptitudeBestFromGlobal() {
 if (window.state) {
 const savedBest = Number(window.state.aptitudeBestLevel) || 0;
 if (savedBest > aptitudeState.bestLevel) aptitudeState.bestLevel = savedBest;
 if (!aptitudeState.cheerleaderId && window.state.aptitudeCheerId) {
 aptitudeState.cheerleaderId = window.state.aptitudeCheerId;
 }
 }
}

function persistAptitudeProgress() {
 if (window.state) {
 window.state.aptitudeBestLevel = aptitudeState.bestLevel;
 window.state.aptitudeCheerId = aptitudeState.cheerleaderId || null;
 }
 if (typeof saveGameProgress === 'function') saveGameProgress(false);
}

function getActiveCheerleaderMon() {
 const psychics = getCaughtPsychicPokemon();
 if (psychics.length === 0) return null;
 const found = psychics.find(m => m.id === aptitudeState.cheerleaderId);
 if (found) return found;
 aptitudeState.cheerleaderId = psychics[0].id;
 return psychics[0];
}

function getCurrentAptitudeHint() {
 const qObj = APTITUDE_IQ_QUESTIONS[(aptitudeState.currentLevel || 1) - 1];
 return (qObj && qObj.hint) ? qObj.hint : "Look closely at how each element transforms from step to step!";
}

function triggerPsychicPartnerHint() {
 const mon = getActiveCheerleaderMon();
 if (typeof sfx !== 'undefined') {
 if (mon && typeof sfx.pokemonCry === 'function') sfx.pokemonCry(mon.name || mon.id);
 else sfx.blip();
 }
 const hintText = getCurrentAptitudeHint();
 updateCheerStage('hint', `PSYCHIC HINT: ${hintText}`);
}

function updateCheerStage(mood, customMsg) {
 const cheerSpriteEl = document.getElementById('aptCheerSprite');
 const cheerNameEl = document.getElementById('aptCheerName');
 const cheerBubbleEl = document.getElementById('aptCheerBubble');
 const cheerAuraEl = document.getElementById('aptCheerAura');
 const mon = getActiveCheerleaderMon();

 if (!mon) {
 if (cheerNameEl) cheerNameEl.textContent = 'SOLO EXAMINEE';
 if (cheerSpriteEl) cheerSpriteEl.innerHTML = `<div class="text-[9px] text-slate-400 text-center px-1">Catch a Psychic Pokemon to get hints!</div>`;
 if (cheerBubbleEl) cheerBubbleEl.textContent = customMsg || 'Catch Abra, Slowpoke, Drowzee, Ralts, Espurr, or Lugia to unlock Psychic hints!';
 return;
 }

 const displayName = (mon.name || mon.id).toUpperCase();
 const callText = (typeof getPokemonCallText === 'function') ? getPokemonCallText(displayName) : `${displayName}!`;
 if (cheerNameEl) cheerNameEl.textContent = `${displayName} (CLICK FOR HINT)`;
 if (cheerSpriteEl && typeof renderMonsterSVG === 'function') {
 cheerSpriteEl.innerHTML = renderMonsterSVG(mon, false);
 }

 const line = customMsg || pickRandomLine(CHEER_MESSAGES[mood] || CHEER_MESSAGES.start);
 if (cheerBubbleEl) {
 cheerBubbleEl.textContent = mood === 'hint' ? line : `"${callText}" — ${line}`;
 }

 if (cheerSpriteEl) {
 cheerSpriteEl.classList.remove('animate-bounce');
 void cheerSpriteEl.offsetWidth;
 if (mood === 'correct' || mood === 'manual' || mood === 'hint' || mood === 'victory') {
 cheerSpriteEl.classList.add('animate-bounce');
 setTimeout(() => cheerSpriteEl.classList.remove('animate-bounce'), 1200);
 }
 }
 if (cheerAuraEl) {
 cheerAuraEl.className = `w-20 h-20 rounded-full flex items-center justify-center border-2 cursor-pointer hover:scale-105 active:scale-95 transition-all ${
 mood === 'correct' || mood === 'victory'
 ? 'bg-fuchsia-950 border-amber-400 shadow-[0_0_20px_rgba(250,204,21,0.7)]'
 : mood === 'hint'
 ? 'bg-sky-950 border-cyan-300 shadow-[0_0_22px_rgba(56,189,248,0.85)]'
 : mood === 'wrong'
 ? 'bg-slate-900 border-sky-400'
 : 'bg-indigo-950 border-fuchsia-400 shadow-[0_0_14px_rgba(217,70,239,0.5)]'
 }`;
 }
}

function renderAptitudeLobbyUI() {
 syncAptitudeBestFromGlobal();
 const psychics = getCaughtPsychicPokemon();
 const best = aptitudeState.bestLevel || 0;

 const bestEl = document.getElementById('aptLobbyBestLevel');
 const rankEl = document.getElementById('aptLobbyRankTitle');
 const barEl = document.getElementById('aptLobbyProgressBar');
 const resumeBtn = document.getElementById('aptResumeBtn');
 const emptyNotice = document.getElementById('aptNoPsychicNotice');
 const rosterGrid = document.getElementById('aptPsychicRosterGrid');

 if (bestEl) bestEl.textContent = `LEVEL ${best} / 100`;
 if (rankEl) rankEl.textContent = getIqRankTitle(best);
 if (barEl) barEl.style.width = `${Math.min(100, best)}%`;

 if (resumeBtn) {
 const nextLvl = Math.min(100, best + 1);
 resumeBtn.textContent = best >= 100
 ? 'REPLAY LEVEL 100 FINAL'
 : (best > 0 ? `CONTINUE AT LEVEL ${nextLvl}` : 'BEGIN LEVEL 1');
 }

 const selectedMon = getActiveCheerleaderMon();
 const prevSpr = document.getElementById('aptSelectedCheerSprite');
 const prevName = document.getElementById('aptSelectedCheerName');

 if (psychics.length === 0) {
 if (emptyNotice) emptyNotice.classList.remove('hidden');
 if (rosterGrid) rosterGrid.innerHTML = '';
 if (prevSpr) prevSpr.innerHTML = `<span class="text-[8px] text-slate-400">NONE</span>`;
 if (prevName) prevName.textContent = 'SOLO MODE (NO PSYCHIC YET)';
 return;
 }

 if (emptyNotice) emptyNotice.classList.add('hidden');
 if (prevSpr && selectedMon && typeof renderMonsterSVG === 'function') {
 prevSpr.innerHTML = renderMonsterSVG(selectedMon);
 }
 if (prevName && selectedMon) {
 prevName.textContent = `${(selectedMon.name || selectedMon.id).toUpperCase()} (Lv${selectedMon.level || 5})`;
 }

 if (!rosterGrid) return;
 rosterGrid.innerHTML = '';
 const frag = document.createDocumentFragment();
 psychics.forEach(mon => {
 const isSel = selectedMon && mon.id === selectedMon.id;
 const btn = document.createElement('button');
 btn.type = 'button';
 btn.className = `rounded border-2 p-1.5 flex flex-col items-center gap-1 text-center cursor-pointer transition ${
 isSel
 ? 'border-fuchsia-500 bg-fuchsia-100 ring-2 ring-fuchsia-400'
 : 'border-slate-400 bg-slate-100 hover:border-indigo-500 hover:bg-indigo-50'
 }`;
 btn.innerHTML = `
 <div class="w-full flex justify-between items-center text-[6px] font-bold">
 <span class="text-slate-600">Lv${mon.level || 5}</span>
 ${isSel ? '<span class="px-1 rounded bg-fuchsia-700 text-white">CHEER</span>' : ''}
 </div>
 <div class="w-10 h-10 bg-slate-900 border border-slate-700 rounded p-0.5 flex items-center justify-center">
 ${typeof renderMonsterSVG === 'function' ? renderMonsterSVG(mon) : ''}
 </div>
 <div class="text-[7px] font-bold text-slate-900 truncate w-full">${(mon.name || mon.id).toUpperCase()}</div>
 `;
 btn.addEventListener('click', () => {
 aptitudeState.cheerleaderId = mon.id;
 persistAptitudeProgress();
 if (typeof sfx !== 'undefined') {
 if (typeof sfx.pokemonCry === 'function') sfx.pokemonCry(mon.name || mon.id);
 else sfx.blip();
 }
 renderAptitudeLobbyUI();
 });
 frag.appendChild(btn);
 });
 rosterGrid.appendChild(frag);
}

function renderAptitudeQuestionLevel(levelNum) {
 const lvl = Math.max(1, Math.min(100, Number(levelNum) || 1));
 aptitudeState.currentLevel = lvl;
 aptitudeState.answeredCurrent = false;
 aptitudeState.lastCorrect = false;

 const qObj = APTITUDE_IQ_QUESTIONS[lvl - 1];
 if (!qObj) return;

 const lvlBadge = document.getElementById('aptLevelBadge');
 const catBadge = document.getElementById('aptCategoryBadge');
 const bestBadge = document.getElementById('aptTestBestBadge');
 const progBar = document.getElementById('aptTestProgressBar');
 const qText = document.getElementById('aptQuestionText');
 const visualWrap = document.getElementById('aptVisualMatrixWrap');
 const optGrid = document.getElementById('aptOptionsGrid');
 const feedbackBox = document.getElementById('aptFeedbackBox');
 const nextBtn = document.getElementById('aptNextLevelBtn');
 const retryBtn = document.getElementById('aptRetryLevelBtn');

 if (lvlBadge) lvlBadge.textContent = `LEVEL ${lvl} / 100`;
 if (catBadge) catBadge.textContent = qObj.category.toUpperCase();
 if (bestBadge) bestBadge.textContent = `BEST: LV ${aptitudeState.bestLevel} • STREAK: ${aptitudeState.sessionStreak}`;
 if (progBar) progBar.style.width = `${lvl}%`;
 if (qText) qText.textContent = qObj.q;

 if (visualWrap) {
 if (qObj.visual) {
 visualWrap.innerHTML = buildRavenMatrixSVG(qObj.visual);
 visualWrap.classList.remove('hidden');
 } else {
 visualWrap.innerHTML = '';
 visualWrap.classList.add('hidden');
 }
 }

 if (feedbackBox) {
 feedbackBox.classList.add('hidden');
 feedbackBox.textContent = '';
 }
 if (nextBtn) nextBtn.classList.add('hidden');
 if (retryBtn) retryBtn.classList.add('hidden');

 if (!optGrid) return;
 optGrid.innerHTML = '';
 const letters = ['A', 'B', 'C', 'D'];
 qObj.options.forEach((optText, idx) => {
 const btn = document.createElement('button');
 btn.type = 'button';
 btn.dataset.optIdx = String(idx);
 btn.className = 'pixel-btn bg-white hover:bg-indigo-100 text-slate-900 border-2 border-slate-800 text-left px-3 py-2.5 text-[9px] sm:text-[10px] font-bold flex items-center gap-2 transition';
 btn.innerHTML = `
 <span class="inline-flex items-center justify-center w-5 h-5 rounded bg-indigo-700 text-white text-[8px] shrink-0">${letters[idx]}</span>
 <span class="leading-snug">${optText}</span>
 `;
 btn.addEventListener('click', () => handleAptitudeAnswerClick(idx));
 optGrid.appendChild(btn);
 });
}

function handleAptitudeAnswerClick(chosenIdx) {
 if (aptitudeState.answeredCurrent) return;
 aptitudeState.answeredCurrent = true;

 const qObj = APTITUDE_IQ_QUESTIONS[aptitudeState.currentLevel - 1];
 const isCorrect = chosenIdx === qObj.answer;
 aptitudeState.lastCorrect = isCorrect;

 const optGrid = document.getElementById('aptOptionsGrid');
 if (optGrid) {
 Array.from(optGrid.children).forEach(btn => {
 const idx = Number(btn.dataset.optIdx);
 btn.disabled = true;
 if (idx === qObj.answer) {
 btn.className = 'pixel-btn bg-emerald-500 text-slate-950 border-2 border-emerald-900 text-left px-3 py-2.5 text-[9px] sm:text-[10px] font-bold flex items-center gap-2';
 } else if (idx === chosenIdx && !isCorrect) {
 btn.className = 'pixel-btn bg-rose-600 text-white border-2 border-rose-950 text-left px-3 py-2.5 text-[9px] sm:text-[10px] font-bold flex items-center gap-2';
 } else {
 btn.classList.add('opacity-55');
 }
 });
 }

 const feedbackBox = document.getElementById('aptFeedbackBox');
 const nextBtn = document.getElementById('aptNextLevelBtn');
 const retryBtn = document.getElementById('aptRetryLevelBtn');

 if (isCorrect) {
 aptitudeState.sessionStreak++;
 if (aptitudeState.currentLevel > aptitudeState.bestLevel) {
 aptitudeState.bestLevel = aptitudeState.currentLevel;
 persistAptitudeProgress();
 }

 if (typeof sfx !== 'undefined') {
 if (aptitudeState.currentLevel === 100 && typeof sfx.captureFanfare === 'function') {
 sfx.captureFanfare();
 } else if (typeof sfx.heal === 'function') {
 sfx.heal();
 } else {
 sfx.blip();
 }
 }

 const isFinal = aptitudeState.currentLevel >= 100;
 if (feedbackBox) {
 feedbackBox.className = 'rounded border-2 border-emerald-600 bg-emerald-50 text-emerald-950 p-2.5 text-[9px] sm:text-[10px] leading-relaxed font-bold';
 feedbackBox.innerHTML = isFinal
 ? ` LEVEL 100 CLEARED! ${qObj.explain} — RANK: ${getIqRankTitle(100)}!`
 : ` CORRECT! MOVING UP TO LEVEL ${aptitudeState.currentLevel + 1}! <span class="font-normal text-slate-800 block mt-0.5">${qObj.explain}</span>`;
 feedbackBox.classList.remove('hidden');
 }

 if (nextBtn) {
 nextBtn.textContent = isFinal ? 'FINISH & CLAIM GRANDMASTER RANK' : `ADVANCE TO LEVEL ${aptitudeState.currentLevel + 1} ▶`;
 nextBtn.classList.remove('hidden');
 }

 const bestBadge = document.getElementById('aptTestBestBadge');
 if (bestBadge) bestBadge.textContent = `BEST: LV ${aptitudeState.bestLevel} • STREAK: ${aptitudeState.sessionStreak}`;
 updateCheerStage(isFinal ? 'victory' : 'correct');
 } else {
 aptitudeState.sessionStreak = 0;
 if (typeof sfx !== 'undefined') {
 if (typeof sfx.wrongBuzzer === 'function') sfx.wrongBuzzer();
 else sfx.blip();
 }
 if (feedbackBox) {
 feedbackBox.className = 'rounded border-2 border-rose-500 bg-rose-50 text-rose-950 p-2.5 text-[9px] sm:text-[10px] leading-relaxed font-bold';
 feedbackBox.innerHTML = ` NOT QUITE! <span class="font-normal text-slate-800 block mt-0.5">${qObj.explain}</span>`;
 feedbackBox.classList.remove('hidden');
 }
 if (retryBtn) retryBtn.classList.remove('hidden');
 const bestBadge = document.getElementById('aptTestBestBadge');
 if (bestBadge) bestBadge.textContent = `BEST: LV ${aptitudeState.bestLevel} • STREAK: 0`;
 updateCheerStage('wrong');
 }
}

function startAptitudeTestAtLevel(startLevel) {
 aptitudeState.inTest = true;
 aptitudeState.sessionStreak = 0;
 document.getElementById('aptLobbyView')?.classList.add('hidden');
 document.getElementById('aptTestView')?.classList.remove('hidden');
 renderAptitudeQuestionLevel(startLevel);
 updateCheerStage('start');
}

function showAptitudeLobby() {
 aptitudeState.inTest = false;
 document.getElementById('aptTestView')?.classList.add('hidden');
 document.getElementById('aptLobbyView')?.classList.remove('hidden');
 renderAptitudeLobbyUI();
}

let _aptitudeBgmAudio = null;
let _aptitudeBgmWasPlaying = false;

function startAptitudeAudio() {
 if (typeof sfx !== 'undefined' && !sfx.bgmMuted) {
 _aptitudeBgmWasPlaying = true;
 if (typeof sfx.stopBGM === 'function') sfx.stopBGM();
 } else {
 _aptitudeBgmWasPlaying = false;
 }

 try {
 if (!_aptitudeBgmAudio) {
 _aptitudeBgmAudio = new Audio('audios/aptitude.mp3');
 _aptitudeBgmAudio.loop = true;
 _aptitudeBgmAudio.volume = 0.65;
 }
 _aptitudeBgmAudio.currentTime = 0;
 const p = _aptitudeBgmAudio.play();
 if (p && typeof p.catch === 'function') p.catch(() => {});
 } catch (e) {}
}

function stopAptitudeAudio() {
 try {
 if (_aptitudeBgmAudio) {
 _aptitudeBgmAudio.pause();
 _aptitudeBgmAudio.currentTime = 0;
 }
 } catch (e) {}

 if (_aptitudeBgmWasPlaying && typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
 const resumeScreen = (window.state && window.state.screen === 'BATTLE')
 ? 'BATTLE'
 : (window.state && window.state.currentMapId ? window.state.currentMapId : 'OVERWORLD');
 sfx.startBGM(resumeScreen);
 }
 _aptitudeBgmWasPlaying = false;
}

function openIvoryInstituteModal() {
 const modal = document.getElementById('ivoryInstituteModal');
 if (!modal) return;
 startAptitudeAudio();

 aptitudeState.open = true;
 if (window.state) {
 window.state.busy = true;
 window.state.keysHeld = {};
 }

 showAptitudeLobby();
 modal.classList.remove('hidden');
 modal.classList.add('flex');
}

function closeIvoryInstituteModal() {
 stopAptitudeAudio();
 const modal = document.getElementById('ivoryInstituteModal');
 aptitudeState.open = false;
 aptitudeState.inTest = false;
 if (modal) {
 modal.classList.add('hidden');
 modal.classList.remove('flex');
 }
 if (window.state) {
 window.state.busy = false;
 window.state.keysHeld = {};
 }
 if (typeof sfx !== 'undefined') sfx.blip();
}

function initAptitudeTest() {
 const bind = (id, fn) => {
 const el = document.getElementById(id);
 if (el) el.addEventListener('click', fn);
 };

 bind('closeIvoryInstituteModalBtn', closeIvoryInstituteModal);
 bind('aptBackToLobbyBtn', () => {
 if (typeof sfx !== 'undefined') sfx.blip();
 showAptitudeLobby();
 });

 bind('aptResumeBtn', () => {
 if (typeof sfx !== 'undefined') sfx.blip();
 const nextLvl = Math.min(100, (aptitudeState.bestLevel || 0) + 1);
 startAptitudeTestAtLevel(nextLvl);
 });

 bind('aptStartLevel1Btn', () => {
 if (typeof sfx !== 'undefined') sfx.blip();
 startAptitudeTestAtLevel(1);
 });

 bind('aptNextLevelBtn', () => {
 if (typeof sfx !== 'undefined') sfx.blip();
 if (aptitudeState.currentLevel >= 100) {
 showAptitudeLobby();
 } else {
 renderAptitudeQuestionLevel(aptitudeState.currentLevel + 1);
 }
 });

 bind('aptRetryLevelBtn', () => {
 if (typeof sfx !== 'undefined') sfx.blip();
 renderAptitudeQuestionLevel(aptitudeState.currentLevel);
 updateCheerStage('manual', 'Fresh attempt! You can crack this level!');
 });

 bind('aptCheerAura', triggerPsychicPartnerHint);
 bind('aptCheerBtn', triggerPsychicPartnerHint);

 window.addEventListener('keydown', (e) => {
 if (!aptitudeState.open) return;
 if (e.code === 'Escape') {
 e.preventDefault();
 closeIvoryInstituteModal();
 } else if (aptitudeState.inTest && aptitudeState.answeredCurrent && aptitudeState.lastCorrect && (e.code === 'Enter' || e.code === 'Space')) {
 e.preventDefault();
 document.getElementById('aptNextLevelBtn')?.click();
 }
 });
}