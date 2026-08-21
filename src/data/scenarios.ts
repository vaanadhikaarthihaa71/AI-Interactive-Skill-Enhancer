import { Scenario, PracticeSessionRecord, SkillCategory, ContextEnvironment } from '../types';

export const SCENARIOS: Scenario[] = [
  // -------------------------------------------------------------
  // SKILL: ASKING FOR HELP
  // -------------------------------------------------------------
  {
    id: 'ask_help_classroom_1',
    skillId: 'asking_help',
    skillTitle: 'Asking for Help',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    contextIcon: 'GraduationCap',
    contextColor: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    situationTitle: 'Reaching the Art Supplies',
    situationDescription: 'Your colored pencils are on a high shelf in the art room and you cannot reach them.',
    speechPrompt: 'Your colored pencils are on a high shelf in the classroom and you cannot reach them. What should you do?',
    characterName: 'Teacher Alex',
    characterRole: 'Teacher',
    choices: [
      {
        id: 'c1',
        text: 'Tap teacher gently and say: "Can you please help me reach my pencils?"',
        isCorrect: true,
        visualIconName: 'Hand',
        visualEmoji: '🙋',
        speechText: 'Tap teacher gently and say: Can you please help me reach my pencils?',
        positiveFeedback: 'Wonderful! Asking politely with clear words lets teachers know exactly how to help.',
        gentleRedirection: 'Climbing unstable furniture can be unsafe. Let\'s try asking our teacher for help!'
      },
      {
        id: 'c2',
        text: 'Climb on top of a chair by yourself to grab the box.',
        isCorrect: false,
        visualIconName: 'AlertCircle',
        visualEmoji: '🪑',
        speechText: 'Climb on top of a chair by yourself to grab the box.',
        positiveFeedback: 'Great choice!',
        gentleRedirection: 'Standing on chairs might make us wobble and fall. Asking Teacher Alex is much safer!'
      }
    ],
    level1Support: {
      explicitGuidance: 'Step 1: Walk to Teacher Alex. Step 2: Say "Excuse me, can you help me reach the top shelf?"',
      hintTitle: 'How to Ask for Help in Class',
      hintSteps: [
        'Look at Teacher Alex',
        'Raise your hand or say "Excuse me"',
        'Ask: "Could you please help me with the shelf?"',
        'Say "Thank you!" when they help'
      ],
      visualCueEmoji: '🙋'
    },
    level2Support: {
      subtleHint: 'Tip: Look for an adult and use the magic word "Please".'
    },
    level3Support: {
      selfCheckPrompt: 'Think about who is nearby to keep you safe.'
    }
  },
  {
    id: 'ask_help_grocery_1',
    skillId: 'asking_help',
    skillTitle: 'Asking for Help',
    contextId: 'grocery_store',
    contextTitle: 'Grocery Store',
    contextIcon: 'ShoppingCart',
    contextColor: 'bg-amber-50 border-amber-200 text-amber-800',
    situationTitle: 'Finding the Oatmeal Cookies',
    situationDescription: 'You and Mom are looking for your favorite oatmeal cookies, but the aisle is long and confusing.',
    speechPrompt: 'You cannot find the oatmeal cookies in the grocery store aisle. What is the best choice?',
    characterName: 'Store Clerk Sam',
    characterRole: 'Store Clerk',
    choices: [
      {
        id: 'c1',
        text: 'Ask the grocery clerk: "Excuse me, where are the oatmeal cookies?"',
        isCorrect: true,
        visualIconName: 'HelpCircle',
        visualEmoji: '🛒',
        speechText: 'Ask the grocery clerk: Excuse me, where are the oatmeal cookies?',
        positiveFeedback: 'Excellent! Grocery store workers wearing uniforms are happy to guide us to items.',
        gentleRedirection: 'Running away can separate you from family. Asking the clerk keeps you safe!'
      },
      {
        id: 'c2',
        text: 'Run down every aisle alone looking for the cookies.',
        isCorrect: false,
        visualIconName: 'Footprints',
        visualEmoji: '🏃',
        speechText: 'Run down every aisle alone looking for the cookies.',
        positiveFeedback: 'Great choice!',
        gentleRedirection: 'Staying near our family and asking the store helper in uniform is much safer.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Store helpers wear aprons or name tags. You can say: "Excuse me, which aisle has cookies?"',
      hintTitle: 'Asking in the Grocery Store',
      hintSteps: [
        'Stay close to your parent or guardian',
        'Find a staff member wearing a store badge',
        'Politely ask: "Excuse me, where can I find the cookies?"',
        'Follow their direction with your parent'
      ],
      visualCueEmoji: '🏪'
    },
    level2Support: {
      subtleHint: 'Tip: Find someone with a store apron or name tag.'
    },
    level3Support: {
      selfCheckPrompt: 'Remember how to spot a helpful community worker.'
    }
  },
  {
    id: 'ask_help_playground_1',
    skillId: 'asking_help',
    skillTitle: 'Asking for Help',
    contextId: 'playground',
    contextTitle: 'Playground',
    contextIcon: 'Trees',
    contextColor: 'bg-teal-50 border-teal-200 text-teal-800',
    situationTitle: 'Shoelace Untied at the Park',
    situationDescription: 'Your shoelace came untied while playing near the slide and you don\'t know double-knot tying yet.',
    speechPrompt: 'Your shoelace is untied and you might trip while running. What can you do?',
    characterName: 'Playground Supervisor Maya',
    characterRole: 'Park Aide',
    choices: [
      {
        id: 'c1',
        text: 'Walk carefully to the supervisor or parent and ask: "Can you help tie my shoe?"',
        isCorrect: true,
        visualIconName: 'HeartHandshake',
        visualEmoji: '👟',
        speechText: 'Walk carefully to the supervisor or parent and ask: Can you help tie my shoe?',
        positiveFeedback: 'Super job! Stopping to get your shoe tied prevents slips and keeps playground fun safe.',
        gentleRedirection: 'Running with open shoelaces might cause a trip. Getting help tying it is great!'
      },
      {
        id: 'c2',
        text: 'Keep running fast on the woodchips with untied laces.',
        isCorrect: false,
        visualIconName: 'ZapOff',
        visualEmoji: '⚠️',
        speechText: 'Keep running fast on the woodchips with untied laces.',
        positiveFeedback: 'Great choice!',
        gentleRedirection: 'Untied laces can make you trip. Let\'s ask an adult nearby to help tie them.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Stop running, walk safely to an adult, and say: "My shoe is untied, could you help me?"',
      hintTitle: 'Playground Safety Steps',
      hintSteps: [
        'Pause and look down at your shoe',
        'Walk safely without running',
        'Ask an adult: "Can you please help tie my shoelace?"',
        'Test your step and enjoy playing!'
      ],
      visualCueEmoji: '👟'
    },
    level2Support: {
      subtleHint: 'Tip: Walking to an adult prevents tripping over long laces.'
    },
    level3Support: {
      selfCheckPrompt: 'Think about how to prevent accidents while playing.'
    }
  },

  // -------------------------------------------------------------
  // SKILL: GREETING SOMEONE
  // -------------------------------------------------------------
  {
    id: 'greeting_classroom_1',
    skillId: 'greeting',
    skillTitle: 'Greeting Someone',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    contextIcon: 'GraduationCap',
    contextColor: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    situationTitle: 'Morning Arrival in Class',
    situationDescription: 'You walk into the classroom in the morning and see your teacher smiling at the door.',
    speechPrompt: 'You walk into the classroom and your teacher says "Good morning!". What is a friendly response?',
    characterName: 'Teacher Alex',
    characterRole: 'Teacher',
    choices: [
      {
        id: 'c1',
        text: 'Look up, smile or wave, and say: "Good morning, Teacher Alex!"',
        isCorrect: true,
        visualIconName: 'Smile',
        visualEmoji: '👋',
        speechText: 'Look up, smile or wave, and say: Good morning, Teacher Alex!',
        positiveFeedback: 'Awesome greeting! A friendly wave or smile helps everyone start the school day happily.',
        gentleRedirection: 'Saying hello or waving lets friends know we are ready to learn together!'
      },
      {
        id: 'c2',
        text: 'Walk past looking at the floor without answering.',
        isCorrect: false,
        visualIconName: 'UserX',
        visualEmoji: '🚶',
        speechText: 'Walk past looking at the floor without answering.',
        positiveFeedback: 'Great greeting!',
        gentleRedirection: 'A little wave or saying "Good morning" is a great way to reply when someone greets you.'
      }
    ],
    level1Support: {
      explicitGuidance: 'When someone says good morning, you can wave your hand or say "Good morning!" back.',
      hintTitle: 'How to Greet Your Teacher',
      hintSteps: [
        'Make gentle eye contact or look near their forehead',
        'Give a soft smile or gentle wave',
        'Say: "Good morning!" or "Hi!"'
      ],
      visualCueEmoji: '👋'
    },
    level2Support: {
      subtleHint: 'Tip: Even a simple gentle hand wave is a great friendly greeting.'
    },
    level3Support: {
      selfCheckPrompt: 'Think about how you like friends to say hello to you.'
    }
  },
  {
    id: 'greeting_grocery_1',
    skillId: 'greeting',
    skillTitle: 'Greeting Someone',
    contextId: 'grocery_store',
    contextTitle: 'Grocery Store',
    contextIcon: 'ShoppingCart',
    contextColor: 'bg-amber-50 border-amber-200 text-amber-800',
    situationTitle: 'At the Checkout Register',
    situationDescription: 'The friendly cashier scanning your groceries smiles and says "Hi there! How are you today?"',
    speechPrompt: 'The grocery cashier smiles and says hello at checkout. What is a polite reply?',
    characterName: 'Cashier Jordan',
    characterRole: 'Cashier',
    choices: [
      {
        id: 'c1',
        text: 'Smile and reply: "Hello! I am doing good, thank you."',
        isCorrect: true,
        visualIconName: 'MessageSquare',
        visualEmoji: '🗣️',
        speechText: 'Smile and reply: Hello! I am doing good, thank you.',
        positiveFeedback: 'Wonderful manners! Cashiers appreciate warm, courteous responses.',
        gentleRedirection: 'A quick "Hi" or thumbs up shows our community helpers kindness!'
      },
      {
        id: 'c2',
        text: 'Cover your ears and turn completely around backward.',
        isCorrect: false,
        visualIconName: 'EarOff',
        visualEmoji: '🙈',
        speechText: 'Cover your ears and turn completely around backward.',
        positiveFeedback: 'Great reply!',
        gentleRedirection: 'If the store feels loud, you can give a gentle head nod or wave.'
      }
    ],
    level1Support: {
      explicitGuidance: 'You can say: "Hi, I am good!" or simply give a friendly nod.',
      hintTitle: 'Greeting at Checkout',
      hintSteps: [
        'Look towards the cashier',
        'Use a calm inside voice',
        'Say: "Hi! Good, thanks!" or give a friendly nod'
      ],
      visualCueEmoji: '😊'
    },
    level2Support: {
      subtleHint: 'Tip: You can use a calm voice or a friendly nod.'
    },
    level3Support: {
      selfCheckPrompt: 'How do we show polite manners at the checkout counter?'
    }
  },
  {
    id: 'greeting_playground_1',
    skillId: 'greeting',
    skillTitle: 'Greeting Someone',
    contextId: 'playground',
    contextTitle: 'Playground',
    contextIcon: 'Trees',
    contextColor: 'bg-teal-50 border-teal-200 text-teal-800',
    situationTitle: 'Meeting a Friend by the Swings',
    situationDescription: 'A child from your neighborhood waves at you from the swing set and smiles.',
    speechPrompt: 'A kid waves at you from the swing set. What is a great way to say hi?',
    characterName: 'Friend Leo',
    characterRole: 'Playmate',
    choices: [
      {
        id: 'c1',
        text: 'Wave back with a smile and say: "Hi! Can I swing next to you?"',
        isCorrect: true,
        visualIconName: 'Hand',
        visualEmoji: '👋',
        speechText: 'Wave back with a smile and say: Hi! Can I swing next to you?',
        positiveFeedback: 'Fantastic! Waving back opens the door to making great new playground buddies.',
        gentleRedirection: 'When someone waves, waving back shows we are happy to share the park!'
      },
      {
        id: 'c2',
        text: 'Stare without saying anything or waving back.',
        isCorrect: false,
        visualIconName: 'Eye',
        visualEmoji: '😐',
        speechText: 'Stare without saying anything or waving back.',
        positiveFeedback: 'Great friendly reply!',
        gentleRedirection: 'Waving your hand back lets other kids know you are friendly!'
      }
    ],
    level1Support: {
      explicitGuidance: 'Wave your hand high so your friend can see, and say "Hi!"',
      hintTitle: 'Playground Greetings',
      hintSteps: [
        'Raise your hand and wave',
        'Say: "Hi Leo!" or "Hello!"',
        'Smile to show you are friendly'
      ],
      visualCueEmoji: '✨'
    },
    level2Support: {
      subtleHint: 'Tip: Return the wave to show you noticed them.'
    },
    level3Support: {
      selfCheckPrompt: 'Remember how waving builds friendships on the playground.'
    }
  },

  // -------------------------------------------------------------
  // SKILL: TURN TAKING
  // -------------------------------------------------------------
  {
    id: 'turn_taking_classroom_1',
    skillId: 'turn_taking',
    skillTitle: 'Turn Taking',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    contextIcon: 'GraduationCap',
    contextColor: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    situationTitle: 'Using the Tablet Learning App',
    situationDescription: 'Another student is finishing their math puzzle on the classroom tablet station.',
    speechPrompt: 'A classmate is using the classroom tablet and you want to play next. What should you do?',
    characterName: 'Classmate Mia',
    characterRole: 'Student',
    choices: [
      {
        id: 'c1',
        text: 'Wait calmly at your desk and say: "Can I have a turn when you finish?"',
        isCorrect: true,
        visualIconName: 'Timer',
        visualEmoji: '⏳',
        speechText: 'Wait calmly at your desk and say: Can I have a turn when you finish?',
        positiveFeedback: 'Terrific patience! Asking for next turn gives classmates time to wrap up smoothly.',
        gentleRedirection: 'Grabbing items can surprise friends. Waiting for our turn makes sharing fair!'
      },
      {
        id: 'c2',
        text: 'Pull the tablet out of Mia\'s hands right away.',
        isCorrect: false,
        visualIconName: 'Grab',
        visualEmoji: '🖐️',
        speechText: 'Pull the tablet out of Mias hands right away.',
        positiveFeedback: 'Great patience!',
        gentleRedirection: 'Taking things from hands can upset friends. Let\'s ask for a turn when they finish.'
      }
    ],
    level1Support: {
      explicitGuidance: 'We wait patiently and say: "Mia, may I use the tablet after you?"',
      hintTitle: 'Turn Taking Steps',
      hintSteps: [
        'Look at the visual timer or teacher clock',
        'Ask: "May I be next, please?"',
        'Do another quiet activity while waiting'
      ],
      visualCueEmoji: '⏱️'
    },
    level2Support: {
      subtleHint: 'Tip: Waiting for your turn keeps the classroom calm and safe.'
    },
    level3Support: {
      selfCheckPrompt: 'How do we practice patient waiting with shared toys?'
    }
  },
  {
    id: 'turn_taking_grocery_1',
    skillId: 'turn_taking',
    skillTitle: 'Turn Taking',
    contextId: 'grocery_store',
    contextTitle: 'Grocery Store',
    contextIcon: 'ShoppingCart',
    contextColor: 'bg-amber-50 border-amber-200 text-amber-800',
    situationTitle: 'Waiting in the Checkout Line',
    situationDescription: 'There is a person ahead of you in line unloading their basket onto the checkout belt.',
    speechPrompt: 'Someone is in front of you at the grocery store register. What is the best action?',
    characterName: 'Customer Ben',
    characterRole: 'Shopper',
    choices: [
      {
        id: 'c1',
        text: 'Stand patiently behind the divider line with your cart until it is your turn.',
        isCorrect: true,
        visualIconName: 'CheckCircle2',
        visualEmoji: '🛒',
        speechText: 'Stand patiently behind the divider line with your cart until it is your turn.',
        positiveFeedback: 'Spot-on! Staying in line behind the divider line gives everyone personal space and order.',
        gentleRedirection: 'Pushing past others can cause bumps. Staying in our spot is polite!'
      },
      {
        id: 'c2',
        text: 'Push your cart ahead of them and put your items on top of theirs.',
        isCorrect: false,
        visualIconName: 'MoveRight',
        visualEmoji: '🚧',
        speechText: 'Push your cart ahead of them and put your items on top of theirs.',
        positiveFeedback: 'Great waiting in line!',
        gentleRedirection: 'Lines work best when everyone waits for the person in front to finish.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Wait behind the floor line until the cashier finishes with the customer ahead of you.',
      hintTitle: 'Waiting in Line',
      hintSteps: [
        'Find the line marker on the floor',
        'Keep two steps of space behind the cart in front',
        'Wait until the belt is empty before placing items'
      ],
      visualCueEmoji: '📏'
    },
    level2Support: {
      subtleHint: 'Tip: Keep cart behind the floor line.'
    },
    level3Support: {
      selfCheckPrompt: 'Remember how lines work in public stores.'
    }
  },
  {
    id: 'turn_taking_playground_1',
    skillId: 'turn_taking',
    skillTitle: 'Turn Taking',
    contextId: 'playground',
    contextTitle: 'Playground',
    contextIcon: 'Trees',
    contextColor: 'bg-teal-50 border-teal-200 text-teal-800',
    situationTitle: 'Waiting for the Big Yellow Slide',
    situationDescription: 'Two kids are in front of you on the ladder waiting to slide down.',
    speechPrompt: 'There is a line of kids climbing the slide ladder. What should you do?',
    characterName: 'Playground Pal Noah',
    characterRole: 'Kid on Slide',
    choices: [
      {
        id: 'c1',
        text: 'Wait at the bottom of the ladder until the kid ahead reaches the top.',
        isCorrect: true,
        visualIconName: 'ShieldCheck',
        visualEmoji: '🪜',
        speechText: 'Wait at the bottom of the ladder until the kid ahead reaches the top.',
        positiveFeedback: 'Awesome safety awareness! Leaving space on the ladder prevents crowding and keeps everyone safe.',
        gentleRedirection: 'Crowding on the ladder can cause slips. Waiting one step at a time keeps everyone smiling!'
      },
      {
        id: 'c2',
        text: 'Push past the kids on the ladder so you can slide first.',
        isCorrect: false,
        visualIconName: 'AlertTriangle',
        visualEmoji: '⚠️',
        speechText: 'Push past the kids on the ladder so you can slide first.',
        positiveFeedback: 'Great turn taking!',
        gentleRedirection: 'Climbing one by one keeps the slide safe and fun for all friends.'
      }
    ],
    level1Support: {
      explicitGuidance: 'One person on the ladder rungs at a time. Count: 1, 2, 3... then climb!',
      hintTitle: 'Slide Safety Rules',
      hintSteps: [
        'Check if the ladder is clear',
        'Wait with your feet on the ground',
        'Climb when the child ahead has slid down safely'
      ],
      visualCueEmoji: '🛝'
    },
    level2Support: {
      subtleHint: 'Tip: Give friends space on the ladder.'
    },
    level3Support: {
      selfCheckPrompt: 'Think about keeping playground climbing safe for all.'
    }
  },

  // -------------------------------------------------------------
  // SKILL: HANDLING FRUSTRATION
  // -------------------------------------------------------------
  {
    id: 'frustration_classroom_1',
    skillId: 'handling_frustration',
    skillTitle: 'Handling Frustration',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    contextIcon: 'GraduationCap',
    contextColor: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    situationTitle: 'Block Tower Fell Over',
    situationDescription: 'You spent ten minutes building a tall block castle, and it accidentally wobbled and collapsed.',
    speechPrompt: 'Your tall block tower fell down and you feel upset. What is a helpful way to calm down?',
    characterName: 'Teacher Alex',
    characterRole: 'Teacher',
    choices: [
      {
        id: 'c1',
        text: 'Take 3 deep belly breaths (smell the flower, blow out the candle) and rebuild.',
        isCorrect: true,
        visualIconName: 'Wind',
        visualEmoji: '🌬️',
        speechText: 'Take 3 deep belly breaths and rebuild.',
        positiveFeedback: 'Magnificent emotional regulation! Deep belly breaths help calm our heart and mind so we can try again.',
        gentleRedirection: 'Throwing blocks can hurt someone or damage toys. Deep breathing helps us reset!'
      },
      {
        id: 'c2',
        text: 'Throw the blocks across the room and yell.',
        isCorrect: false,
        visualIconName: 'Flame',
        visualEmoji: '💥',
        speechText: 'Throw the blocks across the room and yell.',
        positiveFeedback: 'Great calming strategy!',
        gentleRedirection: 'It\'s okay to feel upset, but throwing blocks is unsafe. Let\'s breathe in and breathe out slowly.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Breathe in slowly through your nose, then blow out gently like blowing bubbles.',
      hintTitle: 'Calm Down Breathing',
      hintSteps: [
        'Put your hands on your tummy',
        'Breathe in deeply (smell the rose 🌹)',
        'Breathe out slowly (blow the candle 🕯️)',
        'Feel your body relax'
      ],
      visualCueEmoji: '🧘'
    },
    level2Support: {
      subtleHint: 'Tip: Slow breaths give your brain time to feel peaceful.'
    },
    level3Support: {
      selfCheckPrompt: 'How can you soothe your body when something doesn\'t go as planned?'
    }
  },
  {
    id: 'frustration_grocery_1',
    skillId: 'handling_frustration',
    skillTitle: 'Handling Frustration',
    contextId: 'grocery_store',
    contextTitle: 'Grocery Store',
    contextIcon: 'ShoppingCart',
    contextColor: 'bg-amber-50 border-amber-200 text-amber-800',
    situationTitle: 'Favorite Snack is Out of Stock',
    situationDescription: 'The shelf where your favorite berry fruit snacks usually sit is empty today.',
    speechPrompt: 'The store is out of your favorite berry snacks. How can you handle this unexpected change?',
    characterName: 'Parent Robin',
    characterRole: 'Parent',
    choices: [
      {
        id: 'c1',
        text: 'Say: "I feel disappointed, but let\'s pick an apple snack or grape box instead."',
        isCorrect: true,
        visualIconName: 'Sparkles',
        visualEmoji: '🍎',
        speechText: 'Say: I feel disappointed, but lets pick an apple snack instead.',
        positiveFeedback: 'Incredible flexibility! Being flexible with backups makes grocery shopping smooth and fun.',
        gentleRedirection: 'Stores sometimes run out of items. Choosing a yummy alternative is a great super-power!'
      },
      {
        id: 'c2',
        text: 'Sit on the grocery floor and refuse to move.',
        isCorrect: false,
        visualIconName: 'XCircle',
        visualEmoji: '🛑',
        speechText: 'Sit on the grocery floor and refuse to move.',
        positiveFeedback: 'Great problem solving!',
        gentleRedirection: 'It\'s disappointing when our snack is gone, but we can find another tasty treat together!'
      }
    ],
    level1Support: {
      explicitGuidance: 'Use your words to share your feeling, then choose a backup snack with your parent.',
      hintTitle: 'Dealing with Changes',
      hintSteps: [
        'Notice your feeling: "I am disappointed"',
        'Ask parent: "What is a good second choice?"',
        'Pick another fun snack'
      ],
      visualCueEmoji: '🔄'
    },
    level2Support: {
      subtleHint: 'Tip: Flexible thinkers look for another yummy option.'
    },
    level3Support: {
      selfCheckPrompt: 'Remember that sometimes plans change and we can find good alternatives.'
    }
  },
  {
    id: 'frustration_playground_1',
    skillId: 'handling_frustration',
    skillTitle: 'Handling Frustration',
    contextId: 'playground',
    contextTitle: 'Playground',
    contextIcon: 'Trees',
    contextColor: 'bg-teal-50 border-teal-200 text-teal-800',
    situationTitle: 'Time to Leave the Park',
    situationDescription: 'You are having fun on the monkey bars, but your parent says: "It\'s time to head home for dinner in 2 minutes."',
    speechPrompt: 'It is time to leave the fun playground. What is the best way to transition?',
    characterName: 'Parent Robin',
    characterRole: 'Parent',
    choices: [
      {
        id: 'c1',
        text: 'Say "Okay, one last swing!" and wave goodbye to the playground.',
        isCorrect: true,
        visualIconName: 'Check',
        visualEmoji: '👋',
        speechText: 'Say Okay, one last swing! and wave goodbye to the playground.',
        positiveFeedback: 'Outstanding transition! Giving the playground a friendly wave makes leaving peaceful and easy.',
        gentleRedirection: 'Leaving when called shows great maturity and means we get to visit again soon!'
      },
      {
        id: 'c2',
        text: 'Hide under the jungle gym so no one can find you.',
        isCorrect: false,
        visualIconName: 'EyeOff',
        visualEmoji: '🙈',
        speechText: 'Hide under the jungle gym so no one can find you.',
        positiveFeedback: 'Great transition!',
        gentleRedirection: 'Hiding can scare our family. Leaving calmly means we can come back to the park again!'
      }
    ],
    level1Support: {
      explicitGuidance: 'Say "Goodbye swings, see you next time!" and take your parent\'s hand.',
      hintTitle: 'Leaving Gracefully',
      hintSteps: [
        'Listen to the 2-minute reminder',
        'Finish your last turn on the equipment',
        'Walk happily to your family'
      ],
      visualCueEmoji: '🚗'
    },
    level2Support: {
      subtleHint: 'Tip: Saying goodbye to equipment helps transition smoothly.'
    },
    level3Support: {
      selfCheckPrompt: 'Think about smooth transitions when fun activities end.'
    }
  },

  // -------------------------------------------------------------
  // SKILL: PERSONAL SPACE
  // -------------------------------------------------------------
  {
    id: 'space_classroom_1',
    skillId: 'personal_space',
    skillTitle: 'Personal Space',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    contextIcon: 'GraduationCap',
    contextColor: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    situationTitle: 'Circle Time Rug',
    situationDescription: 'The class is sitting on the big circle rug listening to storybook reading.',
    speechPrompt: 'You are sitting on the story rug with classmates. Where is the best spot to sit?',
    characterName: 'Teacher Alex',
    characterRole: 'Teacher',
    choices: [
      {
        id: 'c1',
        text: 'Sit in your own square with legs crossed, leaving an arm\'s length of space.',
        isCorrect: true,
        visualIconName: 'Shield',
        visualEmoji: '🧘‍♂️',
        speechText: 'Sit in your own square with legs crossed, leaving an arms length of space.',
        positiveFeedback: 'Super personal space bubble! Giving friends an arm\'s length keeps everyone comfortable.',
        gentleRedirection: 'Sitting in your own space bubble gives everyone room to see the book!'
      },
      {
        id: 'c2',
        text: 'Sit right on top of your classmate\'s lap and touch their hair.',
        isCorrect: false,
        visualIconName: 'UserX',
        visualEmoji: '🤼',
        speechText: 'Sit right on top of your classmates lap and touch their hair.',
        positiveFeedback: 'Great personal space!',
        gentleRedirection: 'Everyone has an invisible personal bubble. Staying in your own spot is respectful.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Keep your hands in your lap and stay inside your rug carpet square.',
      hintTitle: 'The Personal Bubble',
      hintSteps: [
        'Check your invisible bubble (one arm length around)',
        'Sit with criss-cross applesauce legs',
        'Keep hands in your own lap'
      ],
      visualCueEmoji: '🫧'
    },
    level2Support: {
      subtleHint: 'Tip: One arm\'s length is the perfect distance.'
    },
    level3Support: {
      selfCheckPrompt: 'Check your personal bubble around your body.'
    }
  },
  {
    id: 'space_grocery_1',
    skillId: 'personal_space',
    skillTitle: 'Personal Space',
    contextId: 'grocery_store',
    contextTitle: 'Grocery Store',
    contextIcon: 'ShoppingCart',
    contextColor: 'bg-amber-50 border-amber-200 text-amber-800',
    situationTitle: 'Walking Down the Cereal Aisle',
    situationDescription: 'Another shopper is looking at granola boxes on the shelf in front of you.',
    speechPrompt: 'A shopper is looking at cereal on the shelf. Where should you stand?',
    characterName: 'Shopper Taylor',
    characterRole: 'Shopper',
    choices: [
      {
        id: 'c1',
        text: 'Stand back 2 steps and say: "Excuse me, may I reach that box when you are done?"',
        isCorrect: true,
        visualIconName: 'Compass',
        visualEmoji: '👣',
        speechText: 'Stand back 2 steps and say: Excuse me, may I reach that box when you are done?',
        positiveFeedback: 'Brilliant spatial awareness! Keeping gentle distance in store aisles is polite and respectful.',
        gentleRedirection: 'Standing very close can startle shoppers. Giving two steps of room is wonderful!'
      },
      {
        id: 'c2',
        text: 'Stand 2 inches behind them breathing on their shoulder.',
        isCorrect: false,
        visualIconName: 'AlertCircle',
        visualEmoji: '👥',
        speechText: 'Stand 2 inches behind them breathing on their shoulder.',
        positiveFeedback: 'Great space keeping!',
        gentleRedirection: 'Giving people 2 steps of space makes them feel safe and comfortable in the aisle.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Leave space for carts and people. 2 big steps back is the golden rule.',
      hintTitle: 'Store Space Bubble',
      hintSteps: [
        'Look at your feet',
        'Take two gentle steps back',
        'Wait or say "Excuse me"'
      ],
      visualCueEmoji: '🫧'
    },
    level2Support: {
      subtleHint: 'Tip: Keep two steps distance from strangers.'
    },
    level3Support: {
      selfCheckPrompt: 'How much distance keeps aisle browsing comfortable for everyone?'
    }
  },
  {
    id: 'space_playground_1',
    skillId: 'personal_space',
    skillTitle: 'Personal Space',
    contextId: 'playground',
    contextTitle: 'Playground',
    contextIcon: 'Trees',
    contextColor: 'bg-teal-50 border-teal-200 text-teal-800',
    situationTitle: 'Water Fountain Line',
    situationDescription: 'A child is drinking water from the outdoor park fountain on a sunny day.',
    speechPrompt: 'A kid is drinking at the water fountain. Where should you wait for a drink?',
    characterName: 'Playmate Sam',
    characterRole: 'Kid at Fountain',
    choices: [
      {
        id: 'c1',
        text: 'Wait behind the concrete step with hands by your side until they finish.',
        isCorrect: true,
        visualIconName: 'Droplet',
        visualEmoji: '💧',
        speechText: 'Wait behind the concrete step with hands by your side until they finish.',
        positiveFeedback: 'Terrific personal space! Giving water fountain drinkers room prevents bumps and wet spills.',
        gentleRedirection: 'Bumping into the fountain can hurt teeth. Waiting a step back is safe!'
      },
      {
        id: 'c2',
        text: 'Lean over their head and push the button while they are drinking.',
        isCorrect: false,
        visualIconName: 'X',
        visualEmoji: '🚫',
        speechText: 'Lean over their head and push the button while they are drinking.',
        positiveFeedback: 'Great fountain manners!',
        gentleRedirection: 'Leaning over can bump their head. Waiting behind the line is safe and thoughtful.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Wait on the dry grass until your friend steps away from the water stream.',
      hintTitle: 'Water Fountain Manners',
      hintSteps: [
        'Stand two feet behind the fountain base',
        'Keep hands to yourself',
        'Step forward only when the fountain is free'
      ],
      visualCueEmoji: '💧'
    },
    level2Support: {
      subtleHint: 'Tip: Stay behind the fountain marker.'
    },
    level3Support: {
      selfCheckPrompt: 'Remember water fountain safety for friends.'
    }
  },
  // -------------------------------------------------------------
  // PRESET EXTENDED ENVIRONMENTS: GAME GROUND, TEMPLE, LIBRARY, DOCTOR
  // -------------------------------------------------------------
  {
    id: 'turn_taking_game_ground_1',
    skillId: 'turn_taking',
    skillTitle: 'Turn Taking & Fair Play',
    contextId: 'game_ground',
    contextTitle: 'Game Ground & Arcade',
    contextIcon: 'Gamepad2',
    contextColor: 'bg-purple-50 border-purple-200 text-purple-800',
    situationTitle: 'Waiting for the Racing Arcade Game',
    situationDescription: 'Another player is currently driving the racing arcade game you really want to try.',
    speechPrompt: 'Another child is playing on the racing game. What is the polite, friendly choice?',
    characterName: 'Player Jordan',
    characterRole: 'Fellow Gamer',
    difficultyScore: 1,
    choices: [
      {
        id: 'c1',
        text: 'Stand politely behind the yellow line and ask: "Can I have next turn when you finish?"',
        isCorrect: true,
        visualIconName: 'Timer',
        visualEmoji: '🏎️',
        speechText: 'Stand politely behind the yellow line and ask: Can I have next turn when you finish?',
        positiveFeedback: 'Awesome job! Asking politely and waiting your turn makes the game ground fun and fair for everyone.',
        gentleRedirection: 'Grabbing joysticks while others are playing can surprise them. Waiting your turn keeps play friendly!'
      },
      {
        id: 'c2',
        text: 'Push their hands off the steering wheel and press start yourself.',
        isCorrect: false,
        visualIconName: 'AlertCircle',
        visualEmoji: '💥',
        speechText: 'Push their hands off the steering wheel and press start yourself.',
        positiveFeedback: 'Great!',
        gentleRedirection: 'Grabbing controls can upset other players. Asking for the next turn is much better.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Step 1: Wait on the player marker. Step 2: Say "May I play when you are done?" with a smile.',
      hintTitle: 'Arcade Turn Taking Guide',
      hintSteps: [
        'Look for the waiting boundary line',
        'Watch the round timer count down',
        'Ask politely for the next turn',
        'Give a thumbs up when they finish'
      ],
      visualCueEmoji: '🎮'
    },
    level2Support: {
      subtleHint: 'Tip: Remember the rule of lines at the game ground.'
    },
    level3Support: {
      selfCheckPrompt: 'Am I respecting other gamers playing space?'
    }
  },
  {
    id: 'respect_temple_1',
    skillId: 'sensory_regulation',
    skillTitle: 'Respectful Quiet Manners',
    contextId: 'temple',
    contextTitle: 'Temple & Sacred Grounds',
    contextIcon: 'Building',
    contextColor: 'bg-orange-50 border-orange-200 text-orange-800',
    situationTitle: 'Entering the Sacred Prayer Hall',
    situationDescription: 'You step onto the peaceful temple grounds. People are sitting quietly in meditation.',
    speechPrompt: 'You are entering the quiet temple. What should you do with your voice and shoes?',
    characterName: 'Temple Guide Arya',
    characterRole: 'Temple Greeter',
    difficultyScore: 1,
    choices: [
      {
        id: 'c1',
        text: 'Take off your shoes at the rack and walk softly with a quiet whisper voice.',
        isCorrect: true,
        visualIconName: 'Sparkles',
        visualEmoji: '🛕',
        speechText: 'Take off your shoes at the rack and walk softly with a quiet whisper voice.',
        positiveFeedback: 'Peaceful and respectful! Quiet voices and soft footsteps honor the temple traditions.',
        gentleRedirection: 'Running and shouting disturbs sacred meditation. Walking softly keeps the space calm.'
      },
      {
        id: 'c2',
        text: 'Run across the marble floor with dirty shoes shouting loudly.',
        isCorrect: false,
        visualIconName: 'Footprints',
        visualEmoji: '🏃',
        speechText: 'Run across the marble floor with dirty shoes shouting loudly.',
        positiveFeedback: 'Great choice!',
        gentleRedirection: 'Temple floors stay clean and quiet for prayer. Let us remove shoes and whisper softly.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Place shoes neatly on the rack, fold your hands gently, and use your quietest whisper voice.',
      hintTitle: 'Temple Manners Guide',
      hintSteps: [
        'Place shoes on the entrance shoe rack',
        'Walk on tip-toes or soft steps',
        'Keep your hands calm in front of you',
        'Whisper softly only if you need to speak'
      ],
      visualCueEmoji: '🪷'
    },
    level2Support: {
      subtleHint: 'Tip: Think of the temple like a quiet library of peace.'
    },
    level3Support: {
      selfCheckPrompt: 'Is my body calm and respectful in this sacred place?'
    }
  },
  {
    id: 'quiet_library_1',
    skillId: 'personal_space',
    skillTitle: 'Quiet Voice & Book Care',
    contextId: 'library',
    contextTitle: 'Community Library',
    contextIcon: 'BookOpen',
    contextColor: 'bg-blue-50 border-blue-200 text-blue-800',
    situationTitle: 'Searching for a Favorite Storybook',
    situationDescription: 'You are looking for an illustrated animal book in the quiet reading room.',
    speechPrompt: 'You found the animal storybook on the shelf. How should you handle it and speak?',
    characterName: 'Librarian Marcus',
    characterRole: 'Librarian',
    difficultyScore: 1,
    choices: [
      {
        id: 'c1',
        text: 'Use two gentle hands to pull the book and speak in a soft level-1 whisper.',
        isCorrect: true,
        visualIconName: 'Book',
        visualEmoji: '📚',
        speechText: 'Use two gentle hands to pull the book and speak in a soft level-1 whisper.',
        positiveFeedback: 'Wonderful library etiquette! Gentle hands protect books so other children can enjoy them too.',
        gentleRedirection: 'Tearing pages or yelling can distract readers. Using two hands keeps books safe!'
      },
      {
        id: 'c2',
        text: 'Yank the book hard, rip out the picture page, and shout to your friend.',
        isCorrect: false,
        visualIconName: 'AlertCircle',
        visualEmoji: '📢',
        speechText: 'Yank the book hard, rip out the picture page, and shout to your friend.',
        positiveFeedback: 'Great!',
        gentleRedirection: 'Let us take care of our shared library books and keep our voices low.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Hold book with two hands. If you need help finding another story, whisper to Librarian Marcus.',
      hintTitle: 'Library Success Guide',
      hintSteps: [
        'Use level 1 whisper voice',
        'Hold books with both hands',
        'Turn pages gently from the corner',
        'Return books to the return cart when done'
      ],
      visualCueEmoji: '📖'
    },
    level2Support: {
      subtleHint: 'Tip: Soft voices help everyone focus on their stories.'
    },
    level3Support: {
      selfCheckPrompt: 'Am I treating library materials with care?'
    }
  },
  {
    id: 'calm_doctor_1',
    skillId: 'handling_frustration',
    skillTitle: 'Calm Breathing & Sensory Regulation',
    contextId: 'doctor',
    contextTitle: "Doctor's Clinic",
    contextIcon: 'HeartPulse',
    contextColor: 'bg-cyan-50 border-cyan-200 text-cyan-800',
    situationTitle: 'Having a Routine Health Checkup',
    situationDescription: 'The doctor is ready to listen to your lungs with a cold stethoscope.',
    speechPrompt: 'The stethoscope feels cold on your chest. What can help you stay brave and calm?',
    characterName: 'Dr. Clara',
    characterRole: 'Pediatrician',
    difficultyScore: 1,
    choices: [
      {
        id: 'c1',
        text: 'Take 3 slow deep breaths like smelling a flower and blowing out a candle.',
        isCorrect: true,
        visualIconName: 'Wind',
        visualEmoji: '🫁',
        speechText: 'Take 3 slow deep breaths like smelling a flower and blowing out a candle.',
        positiveFeedback: 'Super brave! Deep belly breaths calm your body and help Dr. Clara listen to your strong heartbeat.',
        gentleRedirection: 'Pulling away quickly can startle you. Taking a slow breath makes checkups easy and fast!'
      },
      {
        id: 'c2',
        text: 'Scream and jump off the exam bed suddenly.',
        isCorrect: false,
        visualIconName: 'AlertCircle',
        visualEmoji: '🙈',
        speechText: 'Scream and jump off the exam bed suddenly.',
        positiveFeedback: 'Great!',
        gentleRedirection: 'Jumping off high exam tables is dangerous. Holding your caregiver hand and breathing is much safer.'
      }
    ],
    level1Support: {
      explicitGuidance: 'Squeeze a soft stress ball or hold your parent hand while breathing in for 4 counts and out for 4 counts.',
      hintTitle: 'Clinic Calm Guide',
      hintSteps: [
        'Hold your caregiver hand or favorite toy',
        'Smell the flower (breathe in slowly)',
        'Blow out the birthday candle (breathe out gently)',
        'Listen to the friendly doctor count'
      ],
      visualCueEmoji: '🩺'
    },
    level2Support: {
      subtleHint: 'Tip: Slow breaths tell your brain that you are safe.'
    },
    level3Support: {
      selfCheckPrompt: 'Remember: Checkups keep my body healthy and strong.'
    }
  }
];

// Initial realistic practice session history for Caregiver Analytics
export const INITIAL_PRACTICE_HISTORY: PracticeSessionRecord[] = [
  {
    id: 'rec_1',
    timestamp: Date.now() - 86400000 * 2,
    scenarioId: 'ask_help_classroom_1',
    skillId: 'asking_help',
    skillTitle: 'Asking for Help',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    supportLevel: 1,
    attempts: 1,
    firstTryCorrect: true,
    hintUsed: true,
    selectedChoiceId: 'c1',
    dateStr: '2 days ago'
  },
  {
    id: 'rec_2',
    timestamp: Date.now() - 86400000 * 2,
    scenarioId: 'greeting_classroom_1',
    skillId: 'greeting',
    skillTitle: 'Greeting Someone',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    supportLevel: 1,
    attempts: 1,
    firstTryCorrect: true,
    hintUsed: false,
    selectedChoiceId: 'c1',
    dateStr: '2 days ago'
  },
  {
    id: 'rec_3',
    timestamp: Date.now() - 86400000 * 1.5,
    scenarioId: 'turn_taking_classroom_1',
    skillId: 'turn_taking',
    skillTitle: 'Turn Taking',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    supportLevel: 1,
    attempts: 1,
    firstTryCorrect: true,
    hintUsed: true,
    selectedChoiceId: 'c1',
    dateStr: 'Yesterday'
  },
  {
    id: 'rec_4',
    timestamp: Date.now() - 86400000 * 1.2,
    scenarioId: 'ask_help_grocery_1',
    skillId: 'asking_help',
    skillTitle: 'Asking for Help',
    contextId: 'grocery_store',
    contextTitle: 'Grocery Store',
    supportLevel: 2,
    attempts: 2,
    firstTryCorrect: false,
    hintUsed: true,
    selectedChoiceId: 'c1',
    dateStr: 'Yesterday'
  },
  {
    id: 'rec_5',
    timestamp: Date.now() - 86400000 * 0.8,
    scenarioId: 'frustration_classroom_1',
    skillId: 'handling_frustration',
    skillTitle: 'Handling Frustration',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    supportLevel: 2,
    attempts: 1,
    firstTryCorrect: true,
    hintUsed: false,
    selectedChoiceId: 'c1',
    dateStr: 'Today'
  },
  {
    id: 'rec_6',
    timestamp: Date.now() - 86400000 * 0.3,
    scenarioId: 'space_classroom_1',
    skillId: 'personal_space',
    skillTitle: 'Personal Space',
    contextId: 'classroom',
    contextTitle: 'Classroom',
    supportLevel: 2,
    attempts: 1,
    firstTryCorrect: true,
    hintUsed: false,
    selectedChoiceId: 'c1',
    dateStr: 'Today'
  },
  {
    id: 'rec_7',
    timestamp: Date.now() - 86400000 * 0.1,
    scenarioId: 'greeting_playground_1',
    skillId: 'greeting',
    skillTitle: 'Greeting Someone',
    contextId: 'playground',
    contextTitle: 'Playground',
    supportLevel: 2,
    attempts: 1,
    firstTryCorrect: true,
    hintUsed: false,
    selectedChoiceId: 'c1',
    dateStr: 'Today'
  }
];

export const SKILL_LABELS: Record<SkillCategory, { title: string; icon: string; description: string }> = {
  asking_help: {
    title: 'Asking for Help',
    icon: 'Hand',
    description: 'Politely requesting assistance from teachers, clerks, and parents'
  },
  greeting: {
    title: 'Greeting Someone',
    icon: 'Smile',
    description: 'Welcoming peers, helpers, and adults with waves and friendly words'
  },
  turn_taking: {
    title: 'Turn Taking',
    icon: 'Timer',
    description: 'Waiting patiently in line or for equipment without frustration'
  },
  handling_frustration: {
    title: 'Handling Frustration',
    icon: 'Wind',
    description: 'Using calming belly breaths and flexible thinking during upsets'
  },
  personal_space: {
    title: 'Personal Space',
    icon: 'Shield',
    description: 'Respecting personal bubbles and maintaining comfortable distances'
  },
  following_rules: {
    title: 'Following Environment Rules',
    icon: 'CheckCircle2',
    description: 'Observing venue guidelines, signs, and instructions calmly'
  },
  sensory_regulation: {
    title: 'Sensory Regulation',
    icon: 'Sparkles',
    description: 'Using calming sensory tools and gentle voice volumes'
  }
};

export const CONTEXT_LABELS: Record<string, { title: string; emoji: string; bgBadge: string }> = {
  classroom: {
    title: 'Classroom',
    emoji: '🏫',
    bgBadge: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  },
  grocery_store: {
    title: 'Grocery Store',
    emoji: '🛒',
    bgBadge: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  playground: {
    title: 'Playground',
    emoji: '🛝',
    bgBadge: 'bg-teal-100 text-teal-900 border-teal-300'
  },
  game_ground: {
    title: 'Game Ground & Arcade',
    emoji: '🎮',
    bgBadge: 'bg-purple-100 text-purple-900 border-purple-300'
  },
  temple: {
    title: 'Temple & Sacred Grounds',
    emoji: '🛕',
    bgBadge: 'bg-orange-100 text-orange-900 border-orange-300'
  },
  library: {
    title: 'Library',
    emoji: '📚',
    bgBadge: 'bg-blue-100 text-blue-900 border-blue-300'
  },
  doctor: {
    title: "Doctor's Clinic",
    emoji: '🩺',
    bgBadge: 'bg-cyan-100 text-cyan-900 border-cyan-300'
  }
};

export const PRESET_ENVIRONMENTS = [
  { id: 'classroom', title: 'Classroom', emoji: '🏫', description: 'School desk, teacher interaction, raising hand' },
  { id: 'grocery_store', title: 'Grocery Store', emoji: '🛒', description: 'Shopping aisles, asking clerks, checkout line' },
  { id: 'playground', title: 'Playground', emoji: '🛝', description: 'Swings, slides, taking turns, outdoor play' },
  { id: 'game_ground', title: 'Game Ground & Arcade', emoji: '🎮', description: 'Arcade consoles, sports fields, waiting in line' },
  { id: 'temple', title: 'Temple & Sacred Grounds', emoji: '🛕', description: 'Quiet prayer halls, respectful bowing, shoe area' },
  { id: 'library', title: 'Library', emoji: '📚', description: 'Quiet whisper voice, gentle book handling, asking librarian' },
  { id: 'doctor', title: "Doctor's Clinic", emoji: '🩺', description: 'Waiting room, calm checkups, deep belly breaths' },
];

