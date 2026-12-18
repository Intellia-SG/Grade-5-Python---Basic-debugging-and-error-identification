// Worlds 1 to 5 (Questions 1–50) for Grade 5 Python: Basic Debugging & Error Identification

export const WORLDS_1_TO_5 = [
  // =========================================================================
  // WORLD 1: What is a Bug? (Q1–10)
  // =========================================================================
  {
    id: 'w1_q1',
    world: 0,
    type: 'mcq',
    questionText: 'What does "debugging" mean in Python programming?',
    codeSnippet: 'print("Hello, PyBot!")',
    spokenText: 'Question 1. What does debugging mean in Python programming?',
    options: [
      'Finding and fixing errors in your code',
      'Deleting your whole computer program',
      'Adding insect emojis to your code',
      'Turning off the monitor when code fails'
    ],
    correctAnswer: 0,
    hint: 'Think of a bug as a mistake in your code. What does a bug detective do to fix it?',
    explanation: 'Debugging means carefully finding and fixing mistakes, or bugs, in a program.'
  },
  {
    id: 'w1_q2',
    world: 0,
    type: 'mcq',
    questionText: 'Which of these Python lines has NO bugs and will print cleanly?',
    codeSnippet: '# Pick the working line below',
    spokenText: 'Look at the four choices. Which of these Python lines has no bugs and will print cleanly?',
    options: [
      'print("Ready to code!")',
      'print("Ready to code!)',
      'prnt("Ready to code!")',
      'print("Ready to code!"'
    ],
    correctAnswer: 0,
    hint: 'Check that print is spelled right, and both the quotes and parentheses are opened and closed.',
    explanation: 'print("Ready to code!") has correct spelling, matching quotes, and matching parentheses.'
  },
  {
    id: 'w1_q3',
    world: 0,
    type: 'tap-line',
    questionText: 'Tap the line in this program that contains a bug!',
    codeSnippet: 'name = "Maya"\nprint("Welcome!")\nprnt(name)',
    spokenText: 'Look at this three-line program. Tap the line that contains a bug.',
    correctAnswer: 3,
    hint: 'Read each command name slowly. Is print spelled with all its letters on every line?',
    explanation: 'Line 3 says prnt(name) instead of print(name) — the letter i is missing.'
  },
  {
    id: 'w1_q4',
    world: 0,
    type: 'mcq',
    questionText: 'What will happen when Python runs this buggy code?',
    codeSnippet: 'print("Score is 100")\nprint("Game Over!',
    spokenText: 'Look at line 1 and line 2. What will happen when Python runs this buggy code?',
    options: [
      'Python shows an error because line 2 is unfinished',
      'It prints Game Over twice',
      'It secretly fixes the line for you',
      'It deletes line 1 automatically'
    ],
    correctAnswer: 0,
    hint: 'Line 2 is missing its closing quote and closing bracket. Python refuses to guess what you meant!',
    explanation: 'Python stops and shows a SyntaxError when a line is missing quotes or brackets.'
  },
  {
    id: 'w1_q5',
    world: 0,
    type: 'mcq',
    questionText: 'Why do programmers read Python error messages carefully?',
    codeSnippet: 'SyntaxError: invalid syntax\n  line 2',
    spokenText: 'Why do programmers read Python error messages carefully?',
    options: [
      'They tell you the line number and clue about the bug',
      'They automatically write a new game',
      'They make the computer run faster',
      'They change the background color'
    ],
    correctAnswer: 0,
    hint: 'Notice how the error message says line 2 and SyntaxError! Those are clues for you.',
    explanation: 'Error messages point to the line number and explain what confused Python.'
  },
  {
    id: 'w1_q6',
    world: 0,
    type: 'tap-line',
    questionText: 'Tap the buggy line that stops PyBot from greeting you.',
    codeSnippet: 'print("Beep boop!")\nprint("I am PyBot")\nprint("Let us play)',
    spokenText: 'Tap the buggy line that stops PyBot from greeting you.',
    correctAnswer: 3,
    hint: 'Check the end of each string! One message never closes its quotation mark.',
    explanation: 'Line 3 is missing the closing double quote before the closing parenthesis.'
  },
  {
    id: 'w1_q7',
    world: 0,
    type: 'fix-code',
    questionText: 'Fix line 2 so Python prints "Blast off!" without any error.',
    codeSnippet: 'print("3, 2, 1...")\nPrint("Blast off!")',
    spokenText: 'Fix line 2 so Python prints Blast off without any error.',
    buggyLineIndex: 2,
    quickChoices: [
      'print("Blast off!")',
      'Print("Blast off!")',
      'PRINT("Blast off!")',
      'print("Blast off!)'
    ],
    correctAnswer: 'print("Blast off!")',
    acceptedAnswers: ['print("Blast off!")', "print('Blast off!')"],
    hint: 'Python commands are case-sensitive! Look closely at the capital P in Print.',
    explanation: 'Changing Print to lowercase print fixes the NameError.'
  },
  {
    id: 'w1_q8',
    world: 0,
    type: 'mcq',
    questionText: 'What is the output of this bug-free Python code?',
    codeSnippet: 'level = 3\nprint("Level:")\nprint(level)',
    spokenText: 'What is the output of this bug-free Python code? Line 1: level equals 3. Line 2: print Level. Line 3: print level.',
    options: [
      'Level: followed by 3 on the next line',
      'level followed by 3',
      'Level: 3 on one single line',
      'NameError: level is not defined'
    ],
    correctAnswer: 0,
    hint: 'Line 2 prints the word inside quotes, and line 3 prints the number stored in the level variable.',
    explanation: 'Each print() starts a new line, printing Level: then 3.'
  },
  {
    id: 'w1_q9',
    world: 0,
    type: 'mcq',
    questionText: 'Which of these is a "Logic Error" rather than a crash?',
    codeSnippet: 'stars = 5 + 5\nprint(stars)',
    spokenText: 'Which of these is a Logic Error rather than a crash?',
    options: [
      'Writing + instead of * so the answer is wrong even though code runs',
      'Forgetting a closing parenthesis )',
      'Spelling print as prnt',
      'Forgetting a quote around text'
    ],
    correctAnswer: 0,
    hint: 'A logic error lets the program run without crashing, yet it prints the wrong answer.',
    explanation: 'Logic errors run cleanly but produce an unintended result because the math or steps are wrong.'
  },
  {
    id: 'w1_q10',
    world: 0,
    type: 'fix-code',
    questionText: 'Fix the buggy line so this code prints "Python Hero".',
    codeSnippet: 'prnt("Python Hero")',
    spokenText: 'Fix the buggy line so this code prints Python Hero.',
    buggyLineIndex: 1,
    quickChoices: [
      'print("Python Hero")',
      'prnt("Python Hero")',
      'print("Python Hero)',
      'Print("Python Hero")'
    ],
    correctAnswer: 'print("Python Hero")',
    acceptedAnswers: ['print("Python Hero")', "print('Python Hero')"],
    hint: 'Look at the very first word. Which vowel is missing between r and n?',
    explanation: 'prnt must be spelled print with an i.'
  },

  // =========================================================================
  // WORLD 2: Quote Quest (Q11–20)
  // =========================================================================
  {
    id: 'w2_q1',
    world: 1,
    type: 'mcq',
    questionText: 'Why does this code give a SyntaxError?',
    codeSnippet: 'print("Hello World)',
    spokenText: 'Look at line 1: print open parenthesis quote Hello World close parenthesis. Why does this code give a SyntaxError?',
    options: [
      'It is missing the closing double quote "',
      'Hello World cannot have a space',
      'print must be in ALL CAPS',
      'It has too many parentheses'
    ],
    correctAnswer: 0,
    hint: 'Every string that starts with a double quote " must end with a matching double quote "!',
    explanation: 'Strings need a closing quote before the closing parenthesis: print("Hello World").'
  },
  {
    id: 'w2_q2',
    world: 1,
    type: 'tap-line',
    questionText: 'Tap the line with the mismatched quotes bug!',
    codeSnippet: 'pet = "Dragon"\ncolor = \'Emerald"\nprint(pet)',
    spokenText: 'Tap the line with the mismatched quotes bug!',
    correctAnswer: 2,
    hint: 'Look at the start and end of each word in quotes. Do both sides use the exact same type of quote?',
    explanation: "Line 2 starts with a single quote ' and tries to end with a double quote \"."
  },
  {
    id: 'w2_q3',
    world: 1,
    type: 'mcq',
    questionText: 'Which line fixes the quote bug in name = Maya"?',
    codeSnippet: 'name = Maya"\nprint(name)',
    spokenText: 'Look at line 1: name equals Maya end quote. Which line fixes the quote bug?',
    options: [
      'name = "Maya"',
      'name = Maya',
      'name = "Maya\'',
      'name == "Maya"'
    ],
    correctAnswer: 0,
    hint: 'Text strings need a quote on BOTH the left side and the right side.',
    explanation: 'Adding the opening quote gives name = "Maya".'
  },
  {
    id: 'w2_q4',
    world: 1,
    type: 'fix-code',
    questionText: 'Fix line 1 by adding the missing quote so Python prints "Coin collected!".',
    codeSnippet: 'print(Coin collected!")',
    spokenText: 'Fix line 1 by adding the missing quote so Python prints Coin collected.',
    buggyLineIndex: 1,
    quickChoices: [
      'print("Coin collected!")',
      'print(Coin collected!")',
      'print("Coin collected!)',
      'print(\'Coin collected!")'
    ],
    correctAnswer: 'print("Coin collected!")',
    acceptedAnswers: ['print("Coin collected!")', "print('Coin collected!')"],
    hint: 'There is a closing double quote after the exclamation mark, so we need an opening double quote right before Coin.',
    explanation: 'Strings must start and end with matching quotes: print("Coin collected!").'
  },
  {
    id: 'w2_q5',
    world: 1,
    type: 'mcq',
    questionText: 'What happens if you forget BOTH quotes around text like print(Hello)?',
    codeSnippet: 'print(Hello)',
    spokenText: 'What happens if you forget both quotes around text like print Hello?',
    options: [
      'Python looks for a variable named Hello and shows a NameError',
      'Python prints Hello normally',
      'Python prints quotes around it for you',
      'Python plays a chime sound'
    ],
    correctAnswer: 0,
    hint: 'Without quotes, Python thinks Hello is the name of a variable box, not plain text!',
    explanation: 'Text without quotes is treated as a variable name, causing a NameError if Hello was never defined.'
  },
  {
    id: 'w2_q6',
    world: 1,
    type: 'mcq',
    questionText: 'Which string uses single quotes inside double quotes WITHOUT an error?',
    codeSnippet: '# Choose the bug-free apostrophe string',
    spokenText: 'Which string uses an apostrophe inside quotes without causing a Python error?',
    options: [
      'print("PyBot\'s battery is full!")',
      'print(\'PyBot\'s battery is full!\')',
      'print("PyBot\'s battery is full!\')',
      'print(PyBot\'s battery is full!)'
    ],
    correctAnswer: 0,
    hint: 'If your word has an apostrophe like PyBot\'s, wrap the whole sentence in double quotes " " so the apostrophe doesn\'t close the string early!',
    explanation: 'Double quotes safely hold a single-quote apostrophe inside: "PyBot\'s battery is full!".'
  },
  {
    id: 'w2_q7',
    world: 1,
    type: 'tap-line',
    questionText: 'Tap the line that causes an unterminated string error.',
    codeSnippet: 'hero = "Maya"\nplanet = \'Nova\nprint(hero)',
    spokenText: 'Tap the line that causes an unterminated string error.',
    correctAnswer: 2,
    hint: 'Unterminated means unclosed! Find the string that opens a quote on the left but forgets to close it on the right.',
    explanation: "Line 2 opens a single quote before Nova but never closes it."
  },
  {
    id: 'w2_q8',
    world: 1,
    type: 'mcq',
    questionText: 'How many quote marks are missing in this broken line?',
    codeSnippet: 'message = Ready, set, go!',
    spokenText: 'Look at line 1: message equals Ready, set, go! How many quote marks are missing in this broken line?',
    options: [
      '2 quote marks (one at the start and one at the end)',
      '0 quote marks',
      '1 quote mark in the middle',
      '4 quote marks'
    ],
    correctAnswer: 0,
    hint: 'Count the quotes currently around Ready, set, go! A string needs a pair of quotes.',
    explanation: 'Both the opening and closing quotes are missing around "Ready, set, go!".'
  },
  {
    id: 'w2_q9',
    world: 1,
    type: 'fix-code',
    questionText: 'Fix line 2 so both quotes match cleanly.',
    codeSnippet: 'game = "Space Dash"\nprint(\'Loading..." )',
    spokenText: 'Fix line 2 so both quotes match cleanly.',
    buggyLineIndex: 2,
    quickChoices: [
      'print("Loading...")',
      'print(\'Loading...")',
      'print("Loading...\')',
      'print(Loading...)'
    ],
    correctAnswer: 'print("Loading...")',
    acceptedAnswers: ['print("Loading...")', "print('Loading...')"],
    hint: 'Never mix a single quote on one side with a double quote on the other side.',
    explanation: 'Use two double quotes ("Loading...") or two single quotes (\'Loading...\').'
  },
  {
    id: 'w2_q10',
    world: 1,
    type: 'mcq',
    questionText: 'Spot the hidden bug in this two-line greeting!',
    codeSnippet: 'city = "Starlight"\nprint("Welcome to", city")',
    spokenText: 'Spot the hidden bug in this two-line greeting! Line 1: city equals Starlight. Line 2: print Welcome to comma city quote.',
    options: [
      'There is an extra stray quote after city',
      'city should be in quotes on line 1 without equals',
      'The comma should be a semicolon',
      'There is no bug at all'
    ],
    correctAnswer: 0,
    hint: 'Look closely after the variable name city on line 2. Should a variable name have a quote attached to its end?',
    explanation: 'Variables are written without quotes, so the stray " after city causes a SyntaxError.'
  },

  // =========================================================================
  // WORLD 3: Bracket Bay (Q21–30)
  // =========================================================================
  {
    id: 'w3_q1',
    world: 2,
    type: 'mcq',
    questionText: 'What is missing at the end of this Python line?',
    codeSnippet: 'print("Jump higher!"',
    spokenText: 'Look at line 1. What is missing at the end of this Python line?',
    options: [
      'A closing parenthesis )',
      'A closing quote "',
      'An equals sign =',
      'A hashtag #'
    ],
    correctAnswer: 0,
    hint: 'Count the parentheses! You opened one ( after print, so you must close it at the end.',
    explanation: 'Every opening ( needs a matching closing ): print("Jump higher!").'
  },
  {
    id: 'w3_q2',
    world: 2,
    type: 'tap-line',
    questionText: 'Tap the line that has an unclosed bracket bug!',
    codeSnippet: 'print("Shields up!")\nprint("Speed x2"\nprint("Go!")',
    spokenText: 'Tap the line that has an unclosed bracket bug!',
    correctAnswer: 2,
    hint: 'Look at the very end of each of the three lines. Which line forgot its closing curved bracket?',
    explanation: 'Line 2 opens ( before "Speed x2" but never closes it with ).'
  },
  {
    id: 'w3_q3',
    world: 2,
    type: 'mcq',
    questionText: 'What is wrong with this line of Python code?',
    codeSnippet: 'print("Boom!"))',
    spokenText: 'Look closely at print Boom with two closing parentheses. What is wrong with this line of Python code?',
    options: [
      'There is an extra closing parenthesis )',
      'There is a missing quote',
      'Boom cannot have an exclamation mark',
      'print needs square brackets []'
    ],
    correctAnswer: 0,
    hint: 'Count the opening brackets ( versus the closing brackets ). They must match in number!',
    explanation: 'There is 1 opening ( and 2 closing )), creating an unmatched parenthesis error.'
  },
  {
    id: 'w3_q4',
    world: 2,
    type: 'fix-code',
    questionText: 'Fix line 1 by adding the missing opening or closing parenthesis.',
    codeSnippet: 'print"Turbo Boost!")',
    spokenText: 'Fix line 1 by adding the missing parenthesis for Turbo Boost.',
    buggyLineIndex: 1,
    quickChoices: [
      'print("Turbo Boost!")',
      'print"Turbo Boost!")',
      'print(("Turbo Boost!")',
      'print["Turbo Boost!"]'
    ],
    correctAnswer: 'print("Turbo Boost!")',
    acceptedAnswers: ['print("Turbo Boost!")', "print('Turbo Boost!')"],
    hint: 'Right after print, there should be an opening parenthesis ( before the string starts.',
    explanation: 'Adding ( right after print fixes the line: print("Turbo Boost!").'
  },
  {
    id: 'w3_q5',
    world: 2,
    type: 'mcq',
    questionText: 'Which math expression has balanced parentheses that Python accepts?',
    codeSnippet: '# Find the balanced expression',
    spokenText: 'Which math expression has balanced parentheses that Python accepts?',
    options: [
      'points = (10 + 5) * 2',
      'points = (10 + 5 * 2',
      'points = 10 + 5) * 2',
      'points = ((10 + 5) * 2'
    ],
    correctAnswer: 0,
    hint: 'Count left parentheses and right parentheses in each choice. They must be equal!',
    explanation: '(10 + 5) * 2 has 1 opening ( and 1 closing ), so it is balanced.'
  },
  {
    id: 'w3_q6',
    world: 2,
    type: 'tap-line',
    questionText: 'Tap the line that uses the WRONG kind of brackets for print!',
    codeSnippet: 'score = 50\nprint["Score:", score]\nprint("Great job!")',
    spokenText: 'Tap the line that uses the wrong kind of brackets for print!',
    correctAnswer: 2,
    hint: 'Functions like print() use curved parentheses (), never square brackets [].',
    explanation: 'Line 2 uses square brackets [] instead of parentheses () for print().'
  },
  {
    id: 'w3_q7',
    world: 2,
    type: 'mcq',
    questionText: 'Why does Python report a SyntaxError on line 2 here?',
    codeSnippet: 'print("HP:",\n100',
    spokenText: 'Look at line 1 and line 2. Why does Python report a SyntaxError on line 2 here?',
    options: [
      'Line 1 opened ( and never closed it with )',
      '100 is too big for Python',
      'HP needs a hashtag',
      'Variables cannot hold numbers'
    ],
    correctAnswer: 0,
    hint: 'Follow the opening ( on line 1. Did it ever find its closing ) partner?',
    explanation: 'Because ( on line 1 was never closed, Python reaches the end of line 2 and raises a SyntaxError.'
  },
  {
    id: 'w3_q8',
    world: 2,
    type: 'fix-code',
    questionText: 'Fix line 2 so the calculation prints 20 without a bracket error.',
    codeSnippet: 'bonus = 4\nprint((6 + bonus) * 2',
    spokenText: 'Fix line 2 so the calculation prints 20 without a bracket error.',
    buggyLineIndex: 2,
    quickChoices: [
      'print((6 + bonus) * 2)',
      'print((6 + bonus) * 2',
      'print(6 + bonus) * 2)',
      'print((6 + bonus * 2)'
    ],
    correctAnswer: 'print((6 + bonus) * 2)',
    acceptedAnswers: ['print((6 + bonus) * 2)'],
    hint: 'Count the opening ( brackets: there are 2! So we need 2 closing ) brackets in total.',
    explanation: 'Adding the outer closing ) balances both pairs: print((6 + bonus) * 2).'
  },
  {
    id: 'w3_q9',
    world: 2,
    type: 'mcq',
    questionText: 'In Python 3, what happens if you forget parentheses completely like print "Hi"?',
    codeSnippet: 'print "Hi"',
    spokenText: 'In Python 3, what happens if you forget parentheses completely like print space Hi?',
    options: [
      'SyntaxError: Missing parentheses in call to print',
      'It prints Hi in bold letters',
      'It saves Hi to a file',
      'It repeats Hi three times'
    ],
    correctAnswer: 0,
    hint: 'In Python 3, print is a function, so it always needs parentheses () around what it prints.',
    explanation: 'Python 3 requires parentheses around print arguments: print("Hi").'
  },
  {
    id: 'w3_q10',
    world: 2,
    type: 'mcq',
    questionText: 'Which fix repairs BOTH bracket bugs in print((10 + 2)?',
    codeSnippet: 'print((10 + 2)',
    spokenText: 'Look at print with two open brackets before 10 plus 2 and only one close bracket. Which fix repairs it?',
    options: [
      'Add one more ) at the end: print((10 + 2))',
      'Remove the quotes',
      'Add a colon at the end',
      'Change + to ='
    ],
    correctAnswer: 0,
    hint: 'There are 2 opening ( brackets on the left, but only 1 closing ) on the right.',
    explanation: 'Two opening parentheses require two closing parentheses: print((10 + 2)).'
  },

  // =========================================================================
  // WORLD 4: Spelling & Case Castle (Q31–40)
  // =========================================================================
  {
    id: 'w4_q1',
    world: 3,
    type: 'mcq',
    questionText: 'Why does Print("Hello!") cause a NameError in Python?',
    codeSnippet: 'Print("Hello!")',
    spokenText: 'Why does capital P Print Hello cause a NameError in Python?',
    options: [
      'Python is case-sensitive: print must start with lowercase p',
      'Hello cannot have an exclamation mark',
      'You need single quotes instead of double quotes',
      'Python cannot print words'
    ],
    correctAnswer: 0,
    hint: 'Python treats Print and print as two totally different names!',
    explanation: 'Built-in Python commands like print() are all lowercase.'
  },
  {
    id: 'w4_q2',
    world: 3,
    type: 'tap-line',
    questionText: 'Tap the line that has a spelling typo in a Python command!',
    codeSnippet: 'print("Scanning...")\npritn("Found 3 gems!")\nprint("Done!")',
    spokenText: 'Tap the line that has a spelling typo in a Python command!',
    correctAnswer: 2,
    hint: 'Check the letters in p-r-i-n-t on every line. One line swapped the n and t!',
    explanation: 'Line 2 spells pritn instead of print.'
  },
  {
    id: 'w4_q3',
    world: 3,
    type: 'mcq',
    questionText: 'Which command spelling is 100% valid in Python?',
    codeSnippet: '# Pick the exact right spelling and case',
    spokenText: 'Which command spelling is 100 percent valid in Python?',
    options: [
      'print("Win!")',
      'PRINT("Win!")',
      'Print("Win!")',
      'pint("Win!")'
    ],
    correctAnswer: 0,
    hint: 'Every letter in print must be lowercase and spelled p-r-i-n-t.',
    explanation: 'Only lowercase print("Win!") is recognized by Python.'
  },
  {
    id: 'w4_q4',
    world: 3,
    type: 'fix-code',
    questionText: 'Fix line 1 so Python recognizes the print command.',
    codeSnippet: 'PRINT("Power Up!")',
    spokenText: 'Fix line 1 so Python recognizes the print command for Power Up.',
    buggyLineIndex: 1,
    quickChoices: [
      'print("Power Up!")',
      'PRINT("Power Up!")',
      'Print("Power Up!")',
      'prnt("Power Up!")'
    ],
    correctAnswer: 'print("Power Up!")',
    acceptedAnswers: ['print("Power Up!")', "print('Power Up!')"],
    hint: 'Change all the uppercase letters in PRINT to lowercase.',
    explanation: 'print must be written in lowercase letters.'
  },
  {
    id: 'w4_q5',
    world: 3,
    type: 'mcq',
    questionText: 'Why does this code fail with a SyntaxError?',
    codeSnippet: 'IF score > 10:\n    print("Winner!")',
    spokenText: 'Look at line 1: capital I F score greater than 10 colon. Why does this code fail with a SyntaxError?',
    options: [
      'IF is capitalized — Python requires lowercase if',
      '10 should be in quotes',
      'Winner needs two exclamation marks',
      'You cannot use > in Python'
    ],
    correctAnswer: 0,
    hint: 'Just like print, Python keywords like if, else, and for must be lowercase!',
    explanation: 'Python keywords are case-sensitive, so IF must be written as lowercase if.'
  },
  {
    id: 'w4_q6',
    world: 3,
    type: 'tap-line',
    questionText: 'Tap the line with the case-sensitivity bug!',
    codeSnippet: 'coins = 5\nIf coins == 5:\n    print("Bonus!")',
    spokenText: 'Tap the line with the case-sensitivity bug!',
    correctAnswer: 2,
    hint: 'Look at the start of line 2. Should the keyword if start with a capital I?',
    explanation: 'Line 2 writes If with a capital I instead of lowercase if.'
  },
  {
    id: 'w4_q7',
    world: 3,
    type: 'mcq',
    questionText: 'What error happens if you write true instead of True?',
    codeSnippet: 'shield = true\nprint(shield)',
    spokenText: 'What error happens if you write lowercase true instead of capital T True?',
    options: [
      'NameError: name \'true\' is not defined',
      'It prints False',
      'It doubles the shield',
      'Zero errors — true works too'
    ],
    correctAnswer: 0,
    hint: 'In Python, True and False are special values that ALWAYS start with a capital letter!',
    explanation: 'Booleans in Python must be capitalized as True and False, otherwise Python treats true as an undefined variable.'
  },
  {
    id: 'w4_q8',
    world: 3,
    type: 'fix-code',
    questionText: 'Fix line 1 so the boolean value is valid in Python.',
    codeSnippet: 'game_over = false\nprint(game_over)',
    spokenText: 'Fix line 1 so the boolean value false is valid in Python.',
    buggyLineIndex: 1,
    quickChoices: [
      'game_over = False',
      'game_over = false',
      'game_over = FALSE',
      'game_over = "false"'
    ],
    correctAnswer: 'game_over = False',
    acceptedAnswers: ['game_over = False', 'game_over=False'],
    hint: 'True and False in Python always start with one capital letter at the front!',
    explanation: 'Capitalizing F gives the valid boolean False.'
  },
  {
    id: 'w4_q9',
    world: 3,
    type: 'mcq',
    questionText: 'Which typo causes a NameError in len("Maya")?',
    codeSnippet: 'length = lne("Maya")\nprint(length)',
    spokenText: 'Look at line 1: length equals l n e Maya. What is the bug here?',
    options: [
      'lne is a typo for len',
      'Maya should be a number',
      'length is too long a word',
      'Missing a colon at the end'
    ],
    correctAnswer: 0,
    hint: 'The Python function for length is short for length: l-e-n.',
    explanation: 'lne is misspelled; the correct Python function is len("Maya").'
  },
  {
    id: 'w4_q10',
    world: 3,
    type: 'mcq',
    questionText: 'Look at line 2: Why won\'t Python print the player\'s name?',
    codeSnippet: 'Player = "Alex"\nprint(player)',
    spokenText: 'Look at line 1 and line 2. Capital P Player equals Alex. Line 2 says print lowercase p player. Why does Python show an error?',
    options: [
      'Player and player have different capital letters, so player is undefined',
      'Alex cannot be stored in a variable',
      'print needs quotes around player',
      'You cannot use = in Python'
    ],
    correctAnswer: 0,
    hint: 'Because Python is case-sensitive, Player with a capital P and player with a lowercase p are two completely different names!',
    explanation: 'Variable names are case-sensitive: Player and player do not match.'
  },

  // =========================================================================
  // WORLD 5: Variable Valley (Q41–50)
  // =========================================================================
  {
    id: 'w5_q1',
    world: 4,
    type: 'mcq',
    questionText: 'Why does this code give NameError: name \'scroe\' is not defined?',
    codeSnippet: 'score = 25\nprint(scroe)',
    spokenText: 'Why does this code give a NameError saying scroe is not defined?',
    options: [
      'score was misspelled as scroe on line 2',
      '25 is not allowed in score',
      'You need quotes around scroe',
      'Missing parentheses on line 1'
    ],
    correctAnswer: 0,
    hint: 'Compare the spelling on line 1 and line 2 letter by letter!',
    explanation: 'The variable is named score, so typing scroe causes a NameError.'
  },
  {
    id: 'w5_q2',
    world: 4,
    type: 'tap-line',
    questionText: 'Tap the line that tries to use a variable BEFORE it is created!',
    codeSnippet: 'print(lives)\nlives = 3\nprint("Ready")',
    spokenText: 'Tap the line that tries to use a variable before it is created!',
    correctAnswer: 1,
    hint: 'Python reads from top to bottom. On which line does Python ask for lives before lives = 3 runs?',
    explanation: 'Line 1 tries to print lives before line 2 defines lives = 3.'
  },
  {
    id: 'w5_q3',
    world: 4,
    type: 'mcq',
    questionText: 'Which variable name is VALID in Python?',
    codeSnippet: '# Choose the legal Python variable name',
    spokenText: 'Which variable name is valid in Python?',
    options: [
      'player_score = 10',
      'player score = 10',
      '1st_player = 10',
      'player-score = 10'
    ],
    correctAnswer: 0,
    hint: 'Variable names cannot have spaces, cannot start with a digit, and cannot use a minus sign (-). Underscores _ are allowed!',
    explanation: 'player_score uses letters and an underscore, which is valid in Python.'
  },
  {
    id: 'w5_q4',
    world: 4,
    type: 'fix-code',
    questionText: 'Fix line 2 so it prints the variable energy properly.',
    codeSnippet: 'energy = 80\nprint(enrgy)',
    spokenText: 'Fix line 2 so it prints the variable energy properly.',
    buggyLineIndex: 2,
    quickChoices: [
      'print(energy)',
      'print(enrgy)',
      'print("energy")',
      'print(Energy)'
    ],
    correctAnswer: 'print(energy)',
    acceptedAnswers: ['print(energy)'],
    hint: 'Match the exact spelling of energy from line 1, without quotes so it prints 80.',
    explanation: 'Fixing the typo enrgy to energy prints 80.'
  },
  {
    id: 'w5_q5',
    world: 4,
    type: 'mcq',
    questionText: 'What happens when you put quotes around a variable name like print("apples")?',
    codeSnippet: 'apples = 12\nprint("apples")',
    spokenText: 'Line 1 says apples equals 12. Line 2 says print apples inside quotes. What does this print?',
    options: [
      'It prints the word apples instead of the number 12',
      'It prints 12',
      'It crashes with a NameError',
      'It prints 12 apples'
    ],
    correctAnswer: 0,
    hint: 'Quotes tell Python: print these exact letters! Without quotes, Python looks inside the variable.',
    explanation: 'Putting quotes around "apples" prints the literal text apples instead of the value 12.'
  },
  {
    id: 'w5_q6',
    world: 4,
    type: 'tap-line',
    questionText: 'Tap the line with the invalid variable name that has a space!',
    codeSnippet: 'speed = 5\nhigh score = 99\nprint(speed)',
    spokenText: 'Tap the line with the invalid variable name that has a space!',
    correctAnswer: 2,
    hint: 'Variable names must be one connected word (using _ if needed). Find the variable with a space in its name!',
    explanation: 'Line 2 writes high score with a space instead of high_score.'
  },
  {
    id: 'w5_q7',
    world: 4,
    type: 'mcq',
    questionText: 'Why does 2stars = 10 cause a SyntaxError?',
    codeSnippet: '2stars = 10',
    spokenText: 'Why does 2stars equals 10 cause a SyntaxError?',
    options: [
      'Variable names cannot start with a number',
      '10 is too small',
      'You need quotes around 10',
      'stars must be singular'
    ],
    correctAnswer: 0,
    hint: 'In Python, numbers can appear inside or at the end of a variable name like stars2, but never as the very first character!',
    explanation: 'Python variable names must start with a letter or underscore, never a digit.'
  },
  {
    id: 'w5_q8',
    world: 4,
    type: 'fix-code',
    questionText: 'Fix line 1 so the variable name uses an underscore instead of a space.',
    codeSnippet: 'my level = 4\nprint(my_level)',
    spokenText: 'Fix line 1 so the variable name uses an underscore instead of a space.',
    buggyLineIndex: 1,
    quickChoices: [
      'my_level = 4',
      'my level = 4',
      'my-level = 4',
      '4_my_level = 4'
    ],
    correctAnswer: 'my_level = 4',
    acceptedAnswers: ['my_level = 4', 'my_level=4'],
    hint: 'Look at line 2: it expects the variable to be named my_level!',
    explanation: 'Replacing the space with an underscore gives my_level = 4.'
  },
  {
    id: 'w5_q9',
    world: 4,
    type: 'mcq',
    questionText: 'What error do you get when running this snippet?',
    codeSnippet: 'gems = 7\nprint(coins)',
    spokenText: 'Line 1 defines gems equals 7. Line 2 asks to print coins. What error do you get?',
    options: [
      'NameError: name \'coins\' is not defined',
      'TypeError: cannot print gems',
      'IndentationError',
      'No error — it prints 7'
    ],
    correctAnswer: 0,
    hint: 'You created a box called gems, but then asked Python to open a box called coins!',
    explanation: 'coins was never defined, so Python raises a NameError.'
  },
  {
    id: 'w5_q10',
    world: 4,
    type: 'mcq',
    questionText: 'Which fix makes this 2-line program work properly?',
    codeSnippet: 'print(total)\ntotal = 15',
    spokenText: 'Line 1 says print total. Line 2 says total equals 15. Which fix makes this 2-line program work properly?',
    options: [
      'Swap the lines so total = 15 comes BEFORE print(total)',
      'Put a colon after print(total)',
      'Change 15 to "15"',
      'Indent line 2'
    ],
    correctAnswer: 0,
    hint: 'You have to put a number inside the variable box before you can print what is inside it!',
    explanation: 'Variables must always be assigned before they are used.'
  }
];
