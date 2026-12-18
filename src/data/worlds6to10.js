// Worlds 6 to 10 (Questions 51–100) for Grade 5 Python: Basic Debugging & Error Identification

export const WORLDS_6_TO_10 = [
  // =========================================================================
  // WORLD 6: Indentation Island (Q51–60)
  // =========================================================================
  {
    id: 'w6_q1',
    world: 5,
    type: 'mcq',
    questionText: 'Why does Python show an IndentationError here?',
    codeSnippet: 'if 5 > 2:\nprint("5 is bigger!")',
    spokenText: 'Look at line 1: if 5 is greater than 2 colon. Line 2: print 5 is bigger right at the left edge. Why does Python show an IndentationError here?',
    options: [
      'Line 2 must be indented (pushed right with 4 spaces) inside the if block',
      '5 > 2 is false',
      'print needs square brackets',
      'Line 1 should not have a colon'
    ],
    correctAnswer: 0,
    hint: 'After a line ending with a colon :, the code inside that block must step to the right with spaces!',
    explanation: 'Code inside an if statement must be indented (typically 4 spaces).'
  },
  {
    id: 'w6_q2',
    world: 5,
    type: 'tap-line',
    questionText: 'Tap the line that has an unexpected extra space at the start!',
    codeSnippet: 'name = "PyBot"\n  print(name)\nprint("Ready!")',
    spokenText: 'Tap the line that has an unexpected extra space at the start!',
    correctAnswer: 2,
    hint: 'There is no if or for loop here, so every line should start flush against the left edge!',
    explanation: 'Line 2 has extra spaces before print(name) when it is not inside any block.'
  },
  {
    id: 'w6_q3',
    world: 5,
    type: 'mcq',
    questionText: 'How many spaces do Python programmers normally use for one level of indentation?',
    codeSnippet: 'if ready:\n    print("Go!")',
    spokenText: 'How many spaces do Python programmers normally use for one level of indentation?',
    options: [
      '4 spaces',
      '0 spaces',
      '10 spaces',
      '100 spaces'
    ],
    correctAnswer: 0,
    hint: 'It is the standard number of spaces Python editors add when you press the Tab key.',
    explanation: '4 spaces is the standard Python indentation width.'
  },
  {
    id: 'w6_q4',
    world: 5,
    type: 'fix-code',
    questionText: 'Fix line 2 by adding indentation inside the for loop.',
    codeSnippet: 'for i in range(3):\nprint("Hop!")',
    spokenText: 'Fix line 2 by adding indentation inside the for loop.',
    buggyLineIndex: 2,
    quickChoices: [
      '    print("Hop!")',
      'print("Hop!")',
      '  print("Hop!)',
      '    Print("Hop!")'
    ],
    correctAnswer: '    print("Hop!")',
    acceptedAnswers: ['    print("Hop!")', '  print("Hop!")', '\tprint("Hop!")', "    print('Hop!')"],
    hint: 'Because line 1 starts a for loop with a colon, line 2 needs 4 spaces in front of print("Hop!").',
    explanation: 'Indenting print("Hop!") with 4 spaces puts it inside the for loop.'
  },
  {
    id: 'w6_q5',
    world: 5,
    type: 'mcq',
    questionText: 'What is wrong with the indentation in this if/else block?',
    codeSnippet: 'if coins > 10:\n    print("Rich!")\n    else:\n    print("Keep going!")',
    spokenText: 'Look at the if and else block. What is wrong with the indentation of else?',
    options: [
      'else: is indented, but it should line up directly under if',
      'if should be indented',
      'else does not need a colon',
      'Nothing is wrong'
    ],
    correctAnswer: 0,
    hint: 'if and else are partners at the same level! Does else line up straight below if?',
    explanation: 'else: must align with its matching if at the left edge, not inside the if block.'
  },
  {
    id: 'w6_q6',
    world: 5,
    type: 'tap-line',
    questionText: 'Tap the line that breaks indentation alignment inside the if block!',
    codeSnippet: 'if power == 100:\n    print("Max power!")\n  print("Shield ready!")',
    spokenText: 'Tap the line that breaks indentation alignment inside the if block!',
    correctAnswer: 3,
    hint: 'All lines inside the same if block must start at the exact same number of spaces!',
    explanation: 'Line 3 uses 2 spaces while line 2 uses 4 spaces, causing an IndentationError.'
  },
  {
    id: 'w6_q7',
    world: 5,
    type: 'mcq',
    questionText: 'Look carefully! When will print("Done") run in this properly indented code?',
    codeSnippet: 'if score > 50:\n    print("You win!")\nprint("Done")',
    spokenText: 'Line 1: if score greater than 50 colon. Line 2 indented: print You win. Line 3 not indented: print Done. When will print Done run?',
    options: [
      'Always — because it is NOT indented inside the if block',
      'Only when score > 50',
      'Never — it causes a crash',
      'Only when score is 0'
    ],
    correctAnswer: 0,
    hint: 'Notice that print("Done") stepped back out to the left wall, outside the if block!',
    explanation: 'Unindented code runs after the if block finishes, no matter what score is.'
  },
  {
    id: 'w6_q8',
    world: 5,
    type: 'fix-code',
    questionText: 'Fix line 1 by removing the accidental space at the start of the line.',
    codeSnippet: '  score = 10\nprint(score)',
    spokenText: 'Fix line 1 by removing the accidental space at the start of the line.',
    buggyLineIndex: 1,
    quickChoices: [
      'score = 10',
      '  score = 10',
      '    score = 10',
      'score == 10'
    ],
    correctAnswer: 'score = 10',
    acceptedAnswers: ['score = 10', 'score=10'],
    hint: 'Top-level lines should start right at column 1 with zero leading spaces.',
    explanation: 'Removing the leading spaces gives score = 10.'
  },
  {
    id: 'w6_q9',
    world: 5,
    type: 'mcq',
    questionText: 'Why does mixing Tabs and Spaces on the same block cause an error?',
    codeSnippet: 'if jump:\n\tprint("Up!")\n    print("Down!")',
    spokenText: 'Why does mixing tabs and spaces in the same block cause an error in Python?',
    options: [
      'Python gets confused by inconsistent tab and space indentation',
      'Tabs are only for numbers',
      'Spaces delete the print command',
      'You can only have one line per if'
    ],
    correctAnswer: 0,
    hint: 'Pick one style — 4 spaces — and stick to it for every indented line!',
    explanation: 'Python 3 raises TabError if tabs and spaces are mixed inconsistently.'
  },
  {
    id: 'w6_q10',
    world: 5,
    type: 'mcq',
    questionText: 'Which code block has 100% valid Python indentation?',
    codeSnippet: '# Choose the cleanly indented block',
    spokenText: 'Which code block has 100 percent valid Python indentation?',
    options: [
      'for n in range(2):\n    print(n)',
      'for n in range(2):\nprint(n)',
      '  for n in range(2):\nprint(n)',
      'for n in range(2):\n  print(n)\n    print(n)'
    ],
    correctAnswer: 0,
    hint: 'The for line starts at the left edge, and the line inside it is indented 4 spaces.',
    explanation: 'Only option 1 starts the loop at the left edge and indents its body cleanly.'
  },

  // =========================================================================
  // WORLD 7: Colon Canyon (Q61–70)
  // =========================================================================
  {
    id: 'w7_q1',
    world: 6,
    type: 'mcq',
    questionText: 'What punctuation mark is missing at the end of line 1?',
    codeSnippet: 'if hearts == 3\n    print("Full health!")',
    spokenText: 'Look at line 1: if hearts equals equals 3. What punctuation mark is missing at the end of line 1?',
    options: [
      'A colon :',
      'A semicolon ;',
      'A comma ,',
      'A period .'
    ],
    correctAnswer: 0,
    hint: 'Every if, else, elif, and for header line ends with two vertical dots!',
    explanation: 'Python if statements must end with a colon: if hearts == 3:.'
  },
  {
    id: 'w7_q2',
    world: 6,
    type: 'tap-line',
    questionText: 'Tap the line that is missing its colon : at the end!',
    codeSnippet: 'if level == 5:\n    print("Boss battle!")\nelse\n    print("Keep training!")',
    spokenText: 'Tap the line that is missing its colon at the end!',
    correctAnswer: 3,
    hint: 'Check both if and else! Does else also need a colon : right after it?',
    explanation: 'Line 3 writes else without a colon; it must be else:.'
  },
  {
    id: 'w7_q3',
    world: 6,
    type: 'fix-code',
    questionText: 'Fix line 1 by adding the missing colon at the end of the for loop.',
    codeSnippet: 'for step in range(4)\n    print("Step!")',
    spokenText: 'Fix line 1 by adding the missing colon at the end of the for loop.',
    buggyLineIndex: 1,
    quickChoices: [
      'for step in range(4):',
      'for step in range(4)',
      'for step in range(4);',
      'for step in range(4).'
    ],
    correctAnswer: 'for step in range(4):',
    acceptedAnswers: ['for step in range(4):'],
    hint: 'Just like if statements, a for loop header always ends with a colon :.',
    explanation: 'Adding : at the end gives for step in range(4):.'
  },
  {
    id: 'w7_q4',
    world: 6,
    type: 'mcq',
    questionText: 'Should you put a colon : at the end of a normal print() line?',
    codeSnippet: 'print("Hello"):',
    spokenText: 'Should you put a colon at the end of a normal print line like print Hello colon?',
    options: [
      'No! Colons only go on block headers like if, else, and for',
      'Yes, every single Python line needs a colon',
      'Yes, whenever you print words',
      'Only on Fridays'
    ],
    correctAnswer: 0,
    hint: 'Remember: a colon is a doorway into an indented block! Normal lines do not open a block.',
    explanation: 'Putting a colon after print("Hello") causes a SyntaxError.'
  },
  {
    id: 'w7_q5',
    world: 6,
    type: 'tap-line',
    questionText: 'Tap the line with the misplaced colon bug!',
    codeSnippet: 'points = 20:\nif points > 10:\n    print("Nice!")',
    spokenText: 'Tap the line with the misplaced colon bug!',
    correctAnswer: 1,
    hint: 'Should creating a variable like points = 20 end with a colon?',
    explanation: 'Line 1 has an extra colon after points = 20, which causes a SyntaxError.'
  },
  {
    id: 'w7_q6',
    world: 6,
    type: 'mcq',
    questionText: 'Which punctuation mark did this student accidentally use instead of a colon :?',
    codeSnippet: 'if fuel > 0;\n    print("Launch!")',
    spokenText: 'Look at line 1: if fuel greater than 0 semicolon. Which wrong punctuation mark did this student use instead of a colon?',
    options: [
      'A semicolon ; instead of a colon :',
      'A comma , instead of a colon :',
      'A question mark ? instead of a colon :',
      'A quote " instead of a colon :'
    ],
    correctAnswer: 0,
    hint: 'Look closely at the two dots at the end of line 1: the bottom dot has a little tail!',
    explanation: 'Python requires a colon (:), not a semicolon (;), to start an if block.'
  },
  {
    id: 'w7_q7',
    world: 6,
    type: 'fix-code',
    questionText: 'Fix line 3 so the else block starts properly.',
    codeSnippet: 'if key == "gold":\n    print("Open!")\nelse;\n    print("Locked!")',
    spokenText: 'Fix line 3 so the else block starts properly.',
    buggyLineIndex: 3,
    quickChoices: [
      'else:',
      'else;',
      'else',
      'Else:'
    ],
    correctAnswer: 'else:',
    acceptedAnswers: ['else:'],
    hint: 'Replace the semicolon ; after else with a colon :.',
    explanation: 'else: uses a colon, never a semicolon.'
  },
  {
    id: 'w7_q8',
    world: 6,
    type: 'mcq',
    questionText: 'How many bugs are in this 2-line if statement?',
    codeSnippet: 'if age >= 10\nprint("Grade 5!")',
    spokenText: 'Look at these two lines: if age greater than or equal to 10, and on line 2: print Grade 5 with no spaces. How many bugs are in this 2-line if statement?',
    options: [
      '2 bugs: missing colon on line 1 AND missing indentation on line 2',
      '1 bug: only a missing quote',
      '0 bugs: it works fine',
      '3 bugs'
    ],
    correctAnswer: 0,
    hint: 'Check the end of line 1 first, then check the start of line 2!',
    explanation: 'Line 1 needs a colon : at the end, and line 2 needs 4 spaces of indentation.'
  },
  {
    id: 'w7_q9',
    world: 6,
    type: 'mcq',
    questionText: 'Which elif line is written with proper Python syntax?',
    codeSnippet: '# Pick the bug-free elif line',
    spokenText: 'Which elif line is written with proper Python syntax?',
    options: [
      'elif score >= 50:',
      'elif score >= 50',
      'elif (score >= 50);',
      'Elif score >= 50:'
    ],
    correctAnswer: 0,
    hint: 'elif must be all lowercase and must end with a colon :.',
    explanation: 'elif score >= 50: uses lowercase elif and a trailing colon.'
  },
  {
    id: 'w7_q10',
    world: 6,
    type: 'tap-line',
    questionText: 'Tap the line that forgot its colon before the indented print!',
    codeSnippet: 'for star in range(5):\n    print("★")\nif True\n    print("All stars!")',
    spokenText: 'Tap the line that forgot its colon before the indented print!',
    correctAnswer: 3,
    hint: 'Line 1 has its colon. Check line 3 before its indented print!',
    explanation: 'Line 3 writes if True without a colon : at the end.'
  },

  // =========================================================================
  // WORLD 8: Type Trouble (Q71–80)
  // =========================================================================
  {
    id: 'w8_q1',
    world: 7,
    type: 'mcq',
    questionText: 'Why does "5" + 3 cause a TypeError in Python?',
    codeSnippet: 'total = "5" + 3\nprint(total)',
    spokenText: 'Why does string 5 plus number 3 cause a TypeError in Python?',
    options: [
      'You cannot directly add text (string) and a number (integer)',
      '5 plus 3 is too large',
      'total is a reserved word',
      'You need a colon at the end'
    ],
    correctAnswer: 0,
    hint: '"5" in quotes is text (a string), while 3 without quotes is a math number (an integer)!',
    explanation: 'Python raises TypeError when you try to add a str and an int directly.'
  },
  {
    id: 'w8_q2',
    world: 7,
    type: 'tap-line',
    questionText: 'Tap the line that causes a TypeError by mixing a string and an integer!',
    codeSnippet: 'level = 4\nmsg = "Level: " + level\nprint(msg)',
    spokenText: 'Tap the line that causes a TypeError by mixing a string and an integer!',
    correctAnswer: 2,
    hint: 'Which line uses + to join a text string in quotes with a number variable?',
    explanation: 'Line 2 tries to add the string "Level: " to the integer level without str(level).'
  },
  {
    id: 'w8_q3',
    world: 7,
    type: 'mcq',
    questionText: 'How can you fix "Score: " + 100 so Python prints Score: 100?',
    codeSnippet: 'score = 100\nprint("Score: " + score)',
    spokenText: 'How can you fix string Score plus 100 so Python prints Score 100?',
    options: [
      'Convert score to text using str(score): "Score: " + str(score)',
      'Remove all parentheses',
      'Change + to -',
      'Capitalize Score'
    ],
    correctAnswer: 0,
    hint: 'The str() helper wraps a number and turns it into text so + can join two strings!',
    explanation: 'str(score) turns 100 into "100", allowing "Score: " + "100".'
  },
  {
    id: 'w8_q4',
    world: 7,
    type: 'fix-code',
    questionText: 'Fix line 2 using str() so it joins the text and number without a TypeError.',
    codeSnippet: 'age = 11\nprint("Age: " + age)',
    spokenText: 'Fix line 2 using s-t-r parentheses so it joins the text and number without a TypeError.',
    buggyLineIndex: 2,
    quickChoices: [
      'print("Age: " + str(age))',
      'print("Age: " + age)',
      'print("Age: " + int(age))',
      'print("Age: " + "age")'
    ],
    correctAnswer: 'print("Age: " + str(age))',
    acceptedAnswers: ['print("Age: " + str(age))', 'print("Age:", age)'],
    hint: 'Wrap age inside str(...) so Python treats it as text when using +.',
    explanation: 'Using str(age) fixes the TypeError and prints Age: 11.'
  },
  {
    id: 'w8_q5',
    world: 7,
    type: 'mcq',
    questionText: 'What happens if you run "3" + "4" in Python?',
    codeSnippet: 'answer = "3" + "4"\nprint(answer)',
    spokenText: 'What happens if you run string 3 plus string 4 in Python?',
    options: [
      'It joins the two strings together and prints 34',
      'It adds the numbers and prints 7',
      'It crashes with a TypeError',
      'It prints 12'
    ],
    correctAnswer: 0,
    hint: 'Because both "3" and "4" have quotes, Python treats them like puzzle words and glues them side by side!',
    explanation: 'Adding two strings concatenates them: "3" + "4" becomes "34".'
  },
  {
    id: 'w8_q6',
    world: 7,
    type: 'mcq',
    questionText: 'How do you turn the text "10" into a real integer number so you can add 5?',
    codeSnippet: 'num_text = "10"\n# Need 10 + 5 = 15',
    spokenText: 'How do you turn the text 10 in quotes into a real integer number so you can add 5?',
    options: [
      'Use int(num_text) + 5',
      'Use str(num_text) + 5',
      'Use print(num_text) + 5',
      'Use quotes around 5'
    ],
    correctAnswer: 0,
    hint: 'Just like str() makes a string, int() turns a numeric string into a math integer!',
    explanation: 'int("10") converts the string "10" into the number 10, so 10 + 5 = 15.'
  },
  {
    id: 'w8_q7',
    world: 7,
    type: 'tap-line',
    questionText: 'Tap the line that creates a TypeError when multiplying or dividing text!',
    codeSnippet: 'word = "Hi"\ntotal = word - 2\nprint(word)',
    spokenText: 'Tap the line that creates a TypeError when subtracting a number from text!',
    correctAnswer: 2,
    hint: 'You cannot subtract a number from a word! Find the line with word minus 2.',
    explanation: 'Line 2 tries to subtract integer 2 from string "Hi", causing a TypeError.'
  },
  {
    id: 'w8_q8',
    world: 7,
    type: 'fix-code',
    questionText: 'Fix line 2 so Python adds 8 + 2 mathematically to get 10.',
    codeSnippet: 'a = "8"\nprint(a + 2)',
    spokenText: 'Fix line 2 so Python adds 8 plus 2 mathematically to get 10.',
    buggyLineIndex: 2,
    quickChoices: [
      'print(int(a) + 2)',
      'print(str(a) + 2)',
      'print(a + 2)',
      'print("a" + 2)'
    ],
    correctAnswer: 'print(int(a) + 2)',
    acceptedAnswers: ['print(int(a) + 2)', 'print(int(a)+2)'],
    hint: 'Variable a holds the string "8". Wrap a in int(...) before adding 2!',
    explanation: 'int(a) converts "8" to 8, so int(a) + 2 equals 10.'
  },
  {
    id: 'w8_q9',
    world: 7,
    type: 'mcq',
    questionText: 'Which print() way avoids TypeError WITHOUT needing str()?',
    codeSnippet: 'coins = 25',
    spokenText: 'Which print command avoids TypeError without needing s-t-r?',
    options: [
      'print("Coins:", coins)',
      'print("Coins: " + coins)',
      'print("Coins: " - coins)',
      'print(Coins: + coins)'
    ],
    correctAnswer: 0,
    hint: 'Using a comma , inside print() lets you pass both text and numbers safely!',
    explanation: 'print("Coins:", coins) separates items with a comma, which works with mixed types.'
  },
  {
    id: 'w8_q10',
    world: 7,
    type: 'mcq',
    questionText: 'Why does len(42) raise a TypeError?',
    codeSnippet: 'print(len(42))',
    spokenText: 'Why does len of 42 raise a TypeError?',
    options: [
      'len() counts characters in text, not digits in an integer',
      '42 is an unlucky number',
      'print cannot wrap len()',
      'Missing a colon after len(42)'
    ],
    correctAnswer: 0,
    hint: 'If you wanted to count how many characters are in "42", you would pass a string, not a plain number.',
    explanation: 'Integers have no length in Python; len() expects a string or collection like "42".'
  },

  // =========================================================================
  // WORLD 9: Logic Labyrinth (Q81–90)
  // =========================================================================
  {
    id: 'w9_q1',
    world: 8,
    type: 'mcq',
    questionText: 'Maya wants the total cost of 4 tickets at 10 coins each. Spot the logic bug!',
    codeSnippet: 'tickets = 4\nprice = 10\ntotal = tickets + price\nprint(total)',
    spokenText: 'Maya wants the total cost of 4 tickets at 10 coins each. Look at line 3: total equals tickets plus price. What is the logic bug?',
    options: [
      'It uses + instead of * (multiplication), printing 14 instead of 40',
      'tickets should be in quotes',
      'print(total) causes a NameError',
      'Line 1 needs a colon'
    ],
    correctAnswer: 0,
    hint: '4 tickets at 10 coins each should equal 40, not 14! Which math operator multiplies?',
    explanation: 'Using + adds 4 + 10 = 14; multiplying tickets * price gives 40.'
  },
  {
    id: 'w9_q2',
    world: 8,
    type: 'tap-line',
    questionText: 'PyBot wants to ADD 10 bonus points, not lose them! Tap the logic bug line.',
    codeSnippet: 'score = 50\nscore = score - 10\nprint(score)',
    spokenText: 'PyBot wants to add 10 bonus points, not lose them! Tap the line with the logic bug.',
    correctAnswer: 2,
    hint: 'The program runs without crashing, but it prints 40 instead of 60! Which line has the wrong math sign?',
    explanation: 'Line 2 subtracts 10 instead of adding 10 (score = score + 10).'
  },
  {
    id: 'w9_q3',
    world: 8,
    type: 'mcq',
    questionText: 'Which output does this code ACTUALLY print instead of the intended 10?',
    codeSnippet: 'result = 2 + 3 * 2\nprint(result)',
    spokenText: 'Look at result equals 2 plus 3 times 2. What does Python actually print instead of 10?',
    options: [
      '8, because Python multiplies 3 * 2 before adding 2',
      '10, because Python goes strictly left to right',
      '12',
      'SyntaxError'
    ],
    correctAnswer: 0,
    hint: 'Remember order of operations! Multiplication * happens before addition + unless you use parentheses (2 + 3) * 2.',
    explanation: '3 * 2 = 6, then 2 + 6 = 8. Adding parentheses (2 + 3) * 2 gives 10.'
  },
  {
    id: 'w9_q4',
    world: 8,
    type: 'fix-code',
    questionText: 'Fix line 1 using parentheses so the average of 4 and 6 is 5 (not 7!).',
    codeSnippet: 'avg = 4 + 6 / 2\nprint(avg)',
    spokenText: 'Fix line 1 using parentheses so the average of 4 and 6 is 5 instead of 7.',
    buggyLineIndex: 1,
    quickChoices: [
      'avg = (4 + 6) / 2',
      'avg = 4 + (6 / 2)',
      'avg = 4 + 6 / 2',
      'avg = (4 + 6) * 2'
    ],
    correctAnswer: 'avg = (4 + 6) / 2',
    acceptedAnswers: ['avg = (4 + 6) / 2', 'avg=(4+6)/2'],
    hint: 'Without parentheses, Python divides 6 / 2 first! Wrap 4 + 6 in parentheses so it adds first.',
    explanation: '(4 + 6) / 2 = 10 / 2 = 5.'
  },
  {
    id: 'w9_q5',
    world: 8,
    type: 'mcq',
    questionText: 'Why does this code print "Too cold!" even when temp is 35?',
    codeSnippet: 'temp = 35\nif temp < 20:\n    print("Hot!")\nelse:\n    print("Too cold!")',
    spokenText: 'Look at temp equals 35. Line 2 says if temp less than 20 print Hot, else print Too cold. Why does it print Too cold when temp is 35?',
    options: [
      'The comparison operator is backwards: it used < instead of >',
      '35 is a string',
      'else is missing indentation',
      'temp needs quotes'
    ],
    correctAnswer: 0,
    hint: '35 is GREATER than 20, not less than 20! Check the alligator mouth < vs >.',
    explanation: 'It should be if temp > 20: so temperatures above 20 print "Hot!".'
  },
  {
    id: 'w9_q6',
    world: 8,
    type: 'tap-line',
    questionText: 'Maya wants to greet the user AFTER setting their name, but it prints the old name! Tap the line in the wrong order.',
    codeSnippet: 'player = "Guest"\nprint("Hi", player)\nplayer = "Maya"',
    spokenText: 'Maya wants to greet the user with Maya, but it prints Hi Guest! Tap the line that happened too early.',
    correctAnswer: 2,
    hint: 'Line 2 runs while player is still "Guest" because player = "Maya" is below it!',
    explanation: 'Line 2 prints "Guest" because it runs before player is updated to "Maya" on line 3.'
  },
  {
    id: 'w9_q7',
    world: 8,
    type: 'mcq',
    questionText: 'PyBot wants a loop that counts 1, 2, 3. Why does range(3) print 0, 1, 2 instead?',
    codeSnippet: 'for n in range(3):\n    print(n)',
    spokenText: 'PyBot wants to print 1, 2, 3, but range 3 prints 0, 1, 2. Why?',
    options: [
      'range(3) starts counting at 0 and stops before 3',
      'for loops always count backwards',
      'print(n) subtracts 1',
      'range(3) has a syntax bug'
    ],
    correctAnswer: 0,
    hint: 'In Python, range(3) produces 0, 1, 2! To start at 1 and reach 3, use range(1, 4).',
    explanation: 'Python counting in range(3) begins at 0; range(1, 4) gives 1, 2, 3.'
  },
  {
    id: 'w9_q8',
    world: 8,
    type: 'fix-code',
    questionText: 'Fix line 2 so the loop prints "Beep!" 3 times instead of only 1 time.',
    codeSnippet: 'for i in range(3):\n    print("Hello")\nprint("Beep!")',
    spokenText: 'Fix line 3 by indenting it so Beep prints 3 times inside the loop, or fix the loop body.',
    buggyLineIndex: 3,
    quickChoices: [
      '    print("Beep!")',
      'print("Beep!")',
      '  print("Beep!")',
      'print("Beep!) '
    ],
    correctAnswer: '    print("Beep!")',
    acceptedAnswers: ['    print("Beep!")', "    print('Beep!')"],
    hint: 'Right now print("Beep!") is NOT indented, so it only runs once after the loop ends!',
    explanation: 'Indenting print("Beep!") puts it inside the for loop so it repeats 3 times.'
  },
  {
    id: 'w9_q9',
    world: 8,
    type: 'mcq',
    questionText: 'What is the logic error in this "is it equal to 10?" check?',
    codeSnippet: 'score = 10\nif score = 10:\n    print("Perfect!")',
    spokenText: 'Look at line 2: if score single equals 10 colon. What is the bug in this check?',
    options: [
      'Checking equality needs double equals ==, not single =',
      '10 must be in quotes',
      'score should be on the right side',
      'There is no bug'
    ],
    correctAnswer: 0,
    hint: 'Single = stores a value into a variable. Double == compares if two values are equal!',
    explanation: 'if conditions use == to compare values: if score == 10:.'
  },
  {
    id: 'w9_q10',
    world: 8,
    type: 'mcq',
    questionText: 'Maya wants to double her points (from 15 to 30). Which line actually doubles points?',
    codeSnippet: 'points = 15',
    spokenText: 'Maya has points equals 15. Which line actually doubles points to 30?',
    options: [
      'points = points * 2',
      'points = points + 2',
      'points * 2',
      'points = 2'
    ],
    correctAnswer: 0,
    hint: 'Just writing points * 2 without points = calculates it, then throws it away! You must save it back into points.',
    explanation: 'points = points * 2 multiplies 15 by 2 and stores 30 back into points.'
  },

  // =========================================================================
  // WORLD 10: Grand Debugger Arena (Q91–100)
  // =========================================================================
  {
    id: 'w10_q1',
    world: 9,
    type: 'tap-line',
    questionText: 'Arena Challenge 1: Tap the buggy line in PyBot\'s rocket launcher!',
    codeSnippet: 'fuel = 100\nif fuel > 50\n    print("Launch ready!")',
    spokenText: 'Arena Challenge 1. Tap the buggy line in PyBot\'s rocket launcher!',
    correctAnswer: 2,
    hint: 'Check the end of the if line! Every if statement needs a doorway symbol.',
    explanation: 'Line 2 is missing a colon : at the end of if fuel > 50:.'
  },
  {
    id: 'w10_q2',
    world: 9,
    type: 'mcq',
    questionText: 'Arena Challenge 2: How many bugs are hiding in this 3-line mini-program?',
    codeSnippet: 'name = "Maya\nprnt("Hello", name)\nprint("Go!")',
    spokenText: 'Arena Challenge 2. Look closely at lines 1, 2, and 3. How many bugs are hiding in this 3-line mini-program?',
    options: [
      '2 bugs (missing closing quote on line 1, typo prnt on line 2)',
      '1 bug (only on line 1)',
      '3 bugs (one on every line)',
      '0 bugs'
    ],
    correctAnswer: 0,
    hint: 'Check line 1 for a quote, line 2 for spelling, and line 3 for everything!',
    explanation: 'Line 1 is missing its closing ", and line 2 misspells print as prnt.'
  },
  {
    id: 'w10_q3',
    world: 9,
    type: 'fix-code',
    questionText: 'Arena Challenge 3: Fix line 2 to stop the TypeError in this scoreboard.',
    codeSnippet: 'level = 9\nprint("Now entering Level " + level)',
    spokenText: 'Arena Challenge 3. Fix line 2 to stop the TypeError in this scoreboard.',
    buggyLineIndex: 2,
    quickChoices: [
      'print("Now entering Level " + str(level))',
      'print("Now entering Level " + level)',
      'print("Now entering Level " + int(level))',
      'Print("Now entering Level " + str(level))'
    ],
    correctAnswer: 'print("Now entering Level " + str(level))',
    acceptedAnswers: [
      'print("Now entering Level " + str(level))',
      'print("Now entering Level", level)'
    ],
    hint: 'level is an integer (9), so convert it with str(level) before joining with +.',
    explanation: 'str(level) converts 9 to "9" so + can join both strings.'
  },
  {
    id: 'w10_q4',
    world: 9,
    type: 'mcq',
    questionText: 'Arena Challenge 4: Which error will Python raise FIRST when running this code?',
    codeSnippet: 'score = 10\nprint(scroe)\nprint("Nice!"',
    spokenText: 'Arena Challenge 4. Which error will Python raise first when running this code?',
    options: [
      'SyntaxError on line 3 (Python checks grammar before running!)',
      'NameError on line 2 first',
      'TypeError on line 1',
      'IndentationError'
    ],
    correctAnswer: 0,
    hint: 'Fun Python secret: Python checks the whole file for SyntaxErrors like missing brackets BEFORE it runs line 1!',
    explanation: 'Python parses syntax across the file first, catching the unclosed ( on line 3 as a SyntaxError.'
  },
  {
    id: 'w10_q5',
    world: 9,
    type: 'tap-line',
    questionText: 'Arena Challenge 5: Tap the line that causes an IndentationError!',
    codeSnippet: 'gems = 3\nif gems >= 3:\nprint("Portal unlocked!")',
    spokenText: 'Arena Challenge 5. Tap the line that causes an IndentationError!',
    correctAnswer: 3,
    hint: 'Line 2 ends with a colon :, so which line forgot to step right with 4 spaces?',
    explanation: 'Line 3 is inside the if block and needs 4 spaces of indentation.'
  },
  {
    id: 'w10_q6',
    world: 9,
    type: 'mcq',
    questionText: 'Arena Challenge 6: This code runs without crashing, so why is the total wrong?',
    codeSnippet: 'apples = 5\nbag_price = 3\ncost = apples + bag_price\nprint("Cost:", cost)',
    spokenText: 'Arena Challenge 6. Five bags of apples cost 3 coins each. Why does this code print Cost 8 instead of 15?',
    options: [
      'Logic Error: line 3 added + instead of multiplying *',
      'TypeError on line 4',
      'NameError on line 1',
      'SyntaxError on line 2'
    ],
    correctAnswer: 0,
    hint: 'If 1 bag is 3 coins, 5 bags cost 5 times 3 = 15, not 5 plus 3!',
    explanation: 'Replacing + with * fixes the logic error so cost = apples * bag_price = 15.'
  },
  {
    id: 'w10_q7',
    world: 9,
    type: 'fix-code',
    questionText: 'Arena Challenge 7: Fix line 2 so it prints the variable robot_name (not a NameError).',
    codeSnippet: 'robot_name = "PyBot"\nprint(Robot_Name)',
    spokenText: 'Arena Challenge 7. Fix line 2 so it prints the variable robot name without a NameError.',
    buggyLineIndex: 2,
    quickChoices: [
      'print(robot_name)',
      'print(Robot_Name)',
      'print("robot_name")',
      'Print(robot_name)'
    ],
    correctAnswer: 'print(robot_name)',
    acceptedAnswers: ['print(robot_name)'],
    hint: 'Match the exact lowercase letters of robot_name from line 1!',
    explanation: 'Python is case-sensitive, so Robot_Name must match robot_name.'
  },
  {
    id: 'w10_q8',
    world: 9,
    type: 'mcq',
    questionText: 'Arena Challenge 8: Which bug is inside this loop?',
    codeSnippet: 'for x in range(3):\n    print("Star")',
    spokenText: 'Arena Challenge 8. Look at line 1 and line 2: for x in range 3 colon, indented print Star. Which bug is inside this loop?',
    options: [
      'There is NO bug! It prints Star 3 times cleanly',
      'Missing colon',
      'Missing indentation',
      'x is undefined'
    ],
    correctAnswer: 0,
    hint: 'Check every detail: lowercase for, colon :, 4 spaces indent, lowercase print, matching quotes and brackets!',
    explanation: 'Every rule is followed! Good debuggers also recognize bug-free code.'
  },
  {
    id: 'w10_q9',
    world: 9,
    type: 'tap-line',
    questionText: 'Arena Challenge 9: Tap the line that forgets a closing parenthesis )!',
    codeSnippet: 'score = (10 + 5) * 2\nprint("Final score:"\nprint(score)',
    spokenText: 'Arena Challenge 9. Tap the line that forgets a closing parenthesis!',
    correctAnswer: 2,
    hint: 'Check the end of each print statement!',
    explanation: 'Line 2 opens ( before "Final score:" and never closes it with ).'
  },
  {
    id: 'w10_q10',
    world: 9,
    type: 'mcq',
    questionText: 'Final Boss Question: You see NameError: name \'pybot\' is not defined. What is the BEST first debugging step?',
    codeSnippet: 'PyBot = "Online"\nprint(pybot)',
    spokenText: 'Final Boss Question. You see NameError: name pybot is not defined. What is the best first debugging step?',
    options: [
      'Check if pybot was misspelled or has different capital letters above',
      'Add quotes around pybot even though you want the variable value',
      'Delete the whole file and start over',
      'Add a colon after print(pybot)'
    ],
    correctAnswer: 0,
    hint: 'NameError almost always means a typo, wrong capitalization, or using a variable before creating it!',
    explanation: 'Comparing spelling and capitalization reveals PyBot vs pybot immediately.'
  }
];
