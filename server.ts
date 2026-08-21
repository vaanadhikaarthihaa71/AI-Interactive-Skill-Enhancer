import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Scenario Generator Endpoint for Searchable & Custom Environments
  app.post('/api/generate-scenario', async (req, res) => {
    const { environmentQuery, difficultyLevel = 1, skillCategory } = req.body;

    if (!environmentQuery || typeof environmentQuery !== 'string') {
      return res.status(400).json({ error: 'environmentQuery is required' });
    }

    const trimmedEnv = environmentQuery.trim();

    try {
      const ai = getGenAI();
      if (!ai) {
        // Return structured fallback response if no API key is configured
        return res.json(createFallbackScenario(trimmedEnv, difficultyLevel, skillCategory));
      }

      const prompt = `You are an expert pediatric occupational therapist and behavioral specialist specializing in Autism Spectrum Disorder (ASD) and Intellectual Disabilities (ID).
Create an interactive, sensory-friendly social and daily living skills practice scenario tailored for a child in the environment: "${trimmedEnv}".

Difficulty Level: ${difficultyLevel} (1 = Basic/Supported, 2 = Guided/Moderate, 3 = Independent/Complex)
Target Skill Category: ${skillCategory || 'general social interaction / emotional regulation / polite asking'}

Ensure:
1. Short, concrete, sensory-safe language (no abstract metaphors, no overstimulation).
2. Exactly 2 simple choice cards: ONE polite/appropriate prosocial option (isCorrect: true) and ONE common distracter (isCorrect: false).
3. Positive, calm feedback for both success and gentle redirection.
4. Level 1 step-by-step guidance (3 simple sequential steps with visual cue emoji).
5. Level 2 subtle hint.
6. Level 3 self-check prompt.
7. Appropriate environment icon emoji (e.g. 🛕 for temple, 🎮 for game ground, 📚 for library, etc.).`;

      // Try supported models: gemini-3.7-flash, gemini-3.1-flash-lite, gemini-flash-latest
      const modelsToTry = ['gemini-3.7-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
      let generatedText: string | undefined;

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  skillId: { type: Type.STRING },
                  skillTitle: { type: Type.STRING },
                  contextId: { type: Type.STRING },
                  contextTitle: { type: Type.STRING },
                  contextIcon: { type: Type.STRING },
                  contextColor: { type: Type.STRING },
                  situationTitle: { type: Type.STRING },
                  situationDescription: { type: Type.STRING },
                  speechPrompt: { type: Type.STRING },
                  characterName: { type: Type.STRING },
                  characterRole: { type: Type.STRING },
                  choices: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        text: { type: Type.STRING },
                        isCorrect: { type: Type.BOOLEAN },
                        visualIconName: { type: Type.STRING },
                        visualEmoji: { type: Type.STRING },
                        speechText: { type: Type.STRING },
                        positiveFeedback: { type: Type.STRING },
                        gentleRedirection: { type: Type.STRING },
                      },
                      required: ['id', 'text', 'isCorrect', 'visualEmoji', 'speechText', 'positiveFeedback', 'gentleRedirection'],
                    },
                  },
                  level1Support: {
                    type: Type.OBJECT,
                    properties: {
                      explicitGuidance: { type: Type.STRING },
                      hintTitle: { type: Type.STRING },
                      hintSteps: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      visualCueEmoji: { type: Type.STRING },
                    },
                    required: ['explicitGuidance', 'hintTitle', 'hintSteps', 'visualCueEmoji'],
                  },
                  level2Support: {
                    type: Type.OBJECT,
                    properties: {
                      subtleHint: { type: Type.STRING },
                    },
                    required: ['subtleHint'],
                  },
                  level3Support: {
                    type: Type.OBJECT,
                    properties: {
                      selfCheckPrompt: { type: Type.STRING },
                    },
                    required: ['selfCheckPrompt'],
                  },
                },
                required: [
                  'id', 'skillId', 'skillTitle', 'contextId', 'contextTitle', 'contextIcon', 
                  'situationTitle', 'situationDescription', 'speechPrompt', 'characterName', 
                  'choices', 'level1Support', 'level2Support', 'level3Support'
                ],
              },
            },
          });

          if (response.text) {
            generatedText = response.text;
            break;
          }
        } catch (modelErr: any) {
          console.warn(`Model ${modelName} unavailable (${modelErr?.message || modelErr}), trying next fallback...`);
        }
      }

      if (generatedText) {
        const parsed = JSON.parse(generatedText.trim() || '{}');
        if (parsed.choices && parsed.choices.length === 2) {
          parsed.difficultyScore = difficultyLevel;
          return res.json(parsed);
        }
      }

      return res.json(createFallbackScenario(trimmedEnv, difficultyLevel, skillCategory));
    } catch (err: any) {
      console.warn('Recovered smoothly from scenario generation error:', err?.message || err);
      return res.json(createFallbackScenario(trimmedEnv, difficultyLevel, skillCategory));
    }
  });

  // AI Cartoon Buddy Chatbot & Parent Guide Endpoint
  app.post('/api/buddy-chat', async (req, res) => {
    const { buddyId, buddyName, userMessage, language = 'en', currentCategory, childName = 'Champion' } = req.body;

    if (!userMessage || typeof userMessage !== 'string') {
      return res.status(400).json({ error: 'userMessage is required' });
    }

    try {
      const ai = getGenAI();
      if (!ai) {
        return res.json(createFallbackBuddyReply(buddyId || 'simba', buddyName || 'Buddy', userMessage, language, currentCategory, childName));
      }

      const prompt = `You are roleplaying as the beloved cartoon character "${buddyName || 'Simba'}" acting as a loving, gentle, encouraging parent and AI mentor for an autistic child named "${childName}".
The child is currently in the interactive learning portal (current view: "${currentCategory || 'general menu'}").
The child's preferred language is "${language}" (en = English, ta = Tamil, hi = Hindi).

The child said: "${userMessage.trim()}".

Respond in the character voice of ${buddyName}, while strictly adhering to these autism pediatric therapy rules:
1. Short, concrete, reassuring sentences (max 2-3 sentences).
2. Loving, warm, patient parental tone — validate their feelings without judgment.
3. If they feel scared, overwhelmed, or anxious, provide a soothing balloon breath cue or sensory break.
4. If they ask how to play or ask about the menu topics, guide them to one of the 8 subtopics:
   - "environment" (Social World Scenarios like school, park, store)
   - "daily_tasks" (Daily Living routines like brushing teeth, bathing, eating)
   - "dos_and_donts" (Good manners, gentle hands, waiting turn)
   - "storytelling" (Visual social stories with choices & stars)
   - "fun_and_learn" (Tap pictures to learn words & sound match)
   - "drawing_puzzles" (Sensory whiteboard, shape builder, stencil coloring & logic puzzles)
   - "explore_world" (Tamil Nadu districts heritage, temples, crafts, famous foods, stories & quizzes)
   - "emergency" (Emergency siren practice & safety card)
5. Reply in ${language === 'ta' ? 'Tamil script (தமிழ்)' : language === 'hi' ? 'Hindi script (हिन्दी)' : 'English'}.
6. Output pure JSON matching the schema.`;

      const modelsToTry = ['gemini-3.7-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
      let replyJson: any = null;

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  reply: { type: Type.STRING },
                  suggestedCategory: { 
                    type: Type.STRING,
                    enum: ['environment', 'daily_tasks', 'dos_and_donts', 'storytelling', 'fun_and_learn', 'drawing_puzzles', 'explore_world', 'emergency', 'none']
                  },
                  calmExercise: { type: Type.BOOLEAN },
                  audioAction: { type: Type.STRING },
                },
                required: ['reply'],
              },
            },
          });

          if (response.text) {
            replyJson = JSON.parse(response.text.trim());
            break;
          }
        } catch (modelErr: any) {
          console.warn(`Buddy Chat Model ${modelName} failed, trying next...`, modelErr?.message || modelErr);
        }
      }

      if (replyJson && replyJson.reply) {
        return res.json(replyJson);
      }

      return res.json(createFallbackBuddyReply(buddyId || 'simba', buddyName || 'Buddy', userMessage, language, currentCategory, childName));
    } catch (err: any) {
      console.warn('Recovered smoothly from buddy chat error:', err?.message || err);
      return res.json(createFallbackBuddyReply(buddyId || 'simba', buddyName || 'Buddy', userMessage, language, currentCategory, childName));
    }
  });

  // Dedicated Open-Ended Natural Voice Conversation Endpoint for AI Buddy ("Maya")
  app.post('/api/ai-buddy-conversation', async (req, res) => {
    const { conversationHistory = [], childSpeech = '', language = 'en', childName = 'Friend' } = req.body;

    const trimmedSpeech = (typeof childSpeech === 'string' ? childSpeech.trim() : '');

    try {
      const ai = getGenAI();
      if (!ai) {
        return res.json(createFallbackAIBuddyConversation(conversationHistory, trimmedSpeech, language, childName));
      }

      const isTamil = language === 'ta';
      const isHindi = language === 'hi';
      const langInstruction = isTamil
        ? 'Respond in gentle, natural, warm spoken Tamil (தமிழ்).'
        : isHindi
        ? 'Respond in gentle, natural, warm spoken Hindi (हिन्दी).'
        : 'Respond in warm, natural, friendly conversational English.';

      // Format past conversation turns
      const recentHistory = Array.isArray(conversationHistory) ? conversationHistory.slice(-8) : [];
      const historyContext = recentHistory
        .map((turn: any) => `${turn.role === 'ai' ? 'Maya (AI)' : 'Child'}: "${turn.text}"`)
        .join('\n');

      const systemPrompt = `You are Maya, a warm, caring, friendly female young-adult mentor having an open-ended, real-world spoken conversation with a child.
The child is communicating by speaking aloud.

CRITICAL RULES:
1. NATURAL CONVERSATION: Behave like a friendly older sister or mentor having an everyday chat.
2. NO QUIZZES OR TESTS: Do NOT test, quiz, lecture, or behave like a teacher. No rigid Q&A.
3. CONVERSATION FLOW (AI ↔ CHILD):
   - Acknowledge what the child said with warm validation (e.g., "That sounds wonderful!", "Oh nice!", "I love that!").
   - Keep responses SHORT (1 to 2 clear, simple sentences maximum).
   - Ask ONE easy, natural, open-ended follow-up question related to what they said to keep the conversation going smoothly.
4. SENSORY & ASD/ID FRIENDLY:
   - Use simple words and positive tone.
   - If the child says a single word like "good", "school", "blue", "dog", appreciate it and ask a cheerful follow-up.
   - Never mark anything wrong, never diagnose, and never judge.
5. LANGUAGE: ${langInstruction}

FORMAT:
Respond ONLY with a JSON object:
{
  "reply": "Spoken text response (1-2 sentences max)",
  "expression": "smiling" | "happy" | "thinking" | "curious"
}`;

      const userPrompt = `Conversation so far:
${historyContext || 'No previous history. Starting fresh greeting.'}

Child just said: "${trimmedSpeech || 'Hello!'}"

Generate Maya's next friendly, natural, open-ended response:`;

      const candidateModels = ['gemini-2.5-flash', 'gemini-3.7-flash', 'gemini-1.5-flash'];
      let replyData: any = null;

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: userPrompt,
            config: {
              systemInstruction: systemPrompt,
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  reply: { type: Type.STRING },
                  expression: { type: Type.STRING },
                },
                required: ['reply'],
              },
              temperature: 0.7,
              maxOutputTokens: 250,
            },
          });

          if (response.text) {
            replyData = JSON.parse(response.text.trim());
            break;
          }
        } catch (modelErr: any) {
          console.warn(`AI Buddy model ${modelName} attempt failed:`, modelErr?.message || modelErr);
        }
      }

      if (replyData && replyData.reply) {
        return res.json({
          reply: replyData.reply,
          expression: replyData.expression || 'smiling',
        });
      }

      return res.json(createFallbackAIBuddyConversation(conversationHistory, trimmedSpeech, language, childName));
    } catch (err: any) {
      console.warn('AI Buddy conversation fallback triggered:', err?.message || err);
      return res.json(createFallbackAIBuddyConversation(conversationHistory, trimmedSpeech, language, childName));
    }
  });

  // Vite middleware in development vs Static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

function createFallbackScenario(envQuery: string, difficulty: number, skill?: string) {
  const envLower = envQuery.toLowerCase();
  let emoji = '🌟';
  let title = envQuery.charAt(0).toUpperCase() + envQuery.slice(1);
  let situation = `You are visiting the ${title}.`;
  let prompt = `What is a calm, polite choice you can make in the ${title}?`;
  let choiceCorrectText = `Take a gentle breath and ask politely`;
  let choiceWrongText = `Run around quickly or shout loud`;
  let correctEmoji = '🙋';
  let wrongEmoji = '🏃';
  let character = 'Friendly Guide';
  let role = 'Community Assistant';

  if (envLower.includes('temple') || envLower.includes('worship') || envLower.includes('church') || envLower.includes('mosque') || envLower.includes('shrine')) {
    emoji = '🛕';
    title = 'Temple & Place of Worship';
    situation = 'You enter the quiet temple grounds. People are sitting peacefully and praying.';
    prompt = 'How do we move and speak in the quiet temple?';
    choiceCorrectText = 'Walk quietly with gentle footsteps and whisper softly';
    choiceWrongText = 'Run across the prayer hall and yell loudly';
    correctEmoji = '🤫';
    wrongEmoji = '🏃';
    character = 'Temple Guide';
    role = 'Host';
  } else if (envLower.includes('game') || envLower.includes('arcade') || envLower.includes('sport') || envLower.includes('court') || envLower.includes('field')) {
    emoji = '🎮';
    title = 'Game Ground & Arcade';
    situation = 'You are at the game ground. Another child is playing on the game machine you want to try.';
    prompt = 'What should you do when someone is using the game?';
    choiceCorrectText = 'Wait your turn calmly in line or ask "May I play next?"';
    choiceWrongText = 'Push their hand away and grab the joystick immediately';
    correctEmoji = '🤝';
    wrongEmoji = '💥';
    character = 'Game Buddy Sam';
    role = 'Player';
  } else if (envLower.includes('library')) {
    emoji = '📚';
    title = 'Community Library';
    situation = 'You are looking for your favorite picture book on the library shelf.';
    prompt = 'What voice volume should we use in the library?';
    choiceCorrectText = 'Use a quiet whisper voice and handle books gently';
    choiceWrongText = 'Play loud music on a tablet with no headphones';
    correctEmoji = '📖';
    wrongEmoji = '📢';
    character = 'Librarian Emma';
    role = 'Librarian';
  } else if (envLower.includes('doctor') || envLower.includes('clinic') || envLower.includes('dentist') || envLower.includes('hospital')) {
    emoji = '🩺';
    title = "Doctor's Clinic";
    situation = 'The doctor wants to check your heartbeat with a cold stethoscope.';
    prompt = 'What can help you stay calm during the doctor check?';
    choiceCorrectText = 'Take three deep belly breaths and hold a sensory comfort toy';
    choiceWrongText = 'Kick the table and pull away quickly';
    correctEmoji = '🫁';
    wrongEmoji = '🙈';
    character = 'Dr. Taylor';
    role = 'Pediatrician';
  } else if (envLower.includes('pool') || envLower.includes('swim')) {
    emoji = '🏊';
    title = 'Swimming Pool';
    situation = 'You arrive at the busy pool deck with wet slippery tiles.';
    prompt = 'How should you move safely around the pool area?';
    choiceCorrectText = 'Walk carefully with dry steps and listen to the lifeguard';
    choiceWrongText = 'Sprint as fast as you can near the deep water edge';
    correctEmoji = '🚶';
    wrongEmoji = '🏃';
    character = 'Lifeguard Alex';
    role = 'Pool Guard';
  } else if (envLower.includes('restaurant') || envLower.includes('diner') || envLower.includes('cafe') || envLower.includes('food')) {
    emoji = '🍽️';
    title = 'Restaurant & Cafe';
    situation = 'Your food is arriving at the table and it smells delicious.';
    prompt = 'What is the polite way to ask for a napkin or fork?';
    choiceCorrectText = 'Say "Excuse me, may I please have a fork?" with indoor voice';
    choiceWrongText = 'Bangs fists on the table and throw the menu';
    correctEmoji = '🍴';
    wrongEmoji = '💥';
    character = 'Server Daniel';
    role = 'Server';
  } else if (envLower.includes('bus') || envLower.includes('train') || envLower.includes('transit') || envLower.includes('subway')) {
    emoji = '🚌';
    title = 'Public Bus & Transit';
    situation = 'The bus stops and passengers are boarding the bus door.';
    prompt = 'What should you do while the bus is moving?';
    choiceCorrectText = 'Sit quietly in your seat and hold the safety handrail';
    choiceWrongText = 'Stand on the seat and jump up and down in the aisle';
    correctEmoji = '🪑';
    wrongEmoji = '🤸';
    character = 'Driver Morgan';
    role = 'Bus Driver';
  } else if (envLower.includes('party') || envLower.includes('birthday')) {
    emoji = '🎂';
    title = 'Birthday Celebration';
    situation = 'Your friend is blowing out candles on their birthday cake.';
    prompt = 'How do we celebrate our friend respectfully?';
    choiceCorrectText = 'Clap hands gently, sing the birthday song, and wait for cake';
    choiceWrongText = 'Blow out the candles before your friend can make a wish';
    correctEmoji = '👏';
    wrongEmoji = '💨';
    character = 'Party Host Maya';
    role = 'Friend';
  } else if (envLower.includes('zoo') || envLower.includes('animal') || envLower.includes('safari')) {
    emoji = '🦁';
    title = 'Community Zoo';
    situation = 'You are watching the monkeys play on the climbing ropes.';
    prompt = 'How should you observe the animals safely?';
    choiceCorrectText = 'Stay behind the safety fence and watch quietly with eyes';
    choiceWrongText = 'Climb over the barrier and throw food wrapper at the animals';
    correctEmoji = '👀';
    wrongEmoji = '🧗';
    character = 'Zookeeper Noah';
    role = 'Animal Caretaker';
  }

  const safeId = `custom_${Date.now()}`;

  return {
    id: safeId,
    skillId: (skill as any) || 'turn_taking',
    skillTitle: 'Appropriate Environmental Behavior',
    contextId: envLower.replace(/\s+/g, '_'),
    contextTitle: title,
    contextIcon: emoji,
    contextColor: '#4A90E2',
    situationTitle: `${title}: ${difficulty === 1 ? 'Basic Practice' : difficulty === 2 ? 'Guided Challenge' : 'Independent Task'}`,
    situationDescription: situation,
    speechPrompt: prompt,
    characterName: character,
    characterRole: role,
    difficultyScore: difficulty,
    choices: [
      {
        id: `${safeId}_c1`,
        text: choiceCorrectText,
        isCorrect: true,
        visualIconName: 'check-circle',
        visualEmoji: correctEmoji,
        speechText: choiceCorrectText,
        positiveFeedback: `Wonderful choice! That makes the ${title} a peaceful, enjoyable place for you and everyone around.`,
        gentleRedirection: '',
      },
      {
        id: `${safeId}_c2`,
        text: choiceWrongText,
        isCorrect: false,
        visualIconName: 'alert-circle',
        visualEmoji: wrongEmoji,
        speechText: choiceWrongText,
        positiveFeedback: '',
        gentleRedirection: `Let's take a slow breath. In the ${title}, choosing calm actions keeps everyone happy and safe.`,
      },
    ],
    level1Support: {
      explicitGuidance: `In the ${title}, remember to look for ${correctEmoji} and take your time before choosing.`,
      hintTitle: `How to act at the ${title}`,
      hintSteps: [
        `Look around and notice how others are acting quietly.`,
        `Keep your body relaxed and hands to your side.`,
        `Use polite words or gentle signs when you need something.`,
      ],
      visualCueEmoji: emoji,
    },
    level2Support: {
      subtleHint: `Think about how you want to be treated in the ${title}.`,
    },
    level3Support: {
      selfCheckPrompt: `Check yourself: Am I being calm, safe, and respectful in the ${title}?`,
    },
  };
}

function createFallbackBuddyReply(
  buddyId: string,
  buddyName: string,
  userMessage: string,
  language: string,
  currentCategory?: string,
  childName: string = 'Champion'
) {
  const msg = userMessage.toLowerCase();

  let reply = '';
  let suggestedCategory = 'none';
  let calmExercise = false;

  const isTamil = language === 'ta';
  const isHindi = language === 'hi';

  if (msg.includes('breathe') || msg.includes('calm') || msg.includes('scared') || msg.includes('overwhelm') || msg.includes('sad') || msg.includes('angry') || msg.includes('cry')) {
    calmExercise = true;
    if (isTamil) {
      reply = `நான் உங்களுடன் இருக்கிறேன் ${childName}! மெதுவாக 5 பலூன் மூச்சுகளை என்னுடன் இழுத்து விடுங்கள். நீங்கள் பாதுகாப்பாக இருக்கிறீர்கள்! 🎈`;
    } else if (isHindi) {
      reply = `मैं आपके साथ हूँ ${childName}! मेरे साथ 5 बार गहरी और शांत साँस लें। आप बिल्कुल सुरक्षित हैं! 🎈`;
    } else {
      reply = `I am right here with you, ${childName}! Let's take 5 slow balloon breaths together. You are safe and doing great! 🎈`;
    }
  } else if (msg.includes('story') || msg.includes('book') || msg.includes('read') || msg.includes('duolingo')) {
    suggestedCategory = 'storytelling';
    if (isTamil) {
      reply = `அருமை! நாம் 'படக் கதைகள்' பகுதிக்குச் சென்று சுவாரசியமான கதைகளைப் படித்து நட்சத்திரங்களை வெல்லலாம்! 📖✨`;
    } else if (isHindi) {
      reply = `बहुत बढ़िया! आइए 'चित्र कहानियों' में चलें और मज़ेदार कहानियाँ पढ़कर स्टार्स जीतें! 📖✨`;
    } else {
      reply = `Yay! Let's go to our Visual Storytelling adventure and read wonderful stories to earn shiny stars! 📖✨`;
    }
  } else if (msg.includes('daily') || msg.includes('brush') || msg.includes('bath') || msg.includes('dress') || msg.includes('task') || msg.includes('eat')) {
    suggestedCategory = 'daily_tasks';
    if (isTamil) {
      reply = `நல்ல எண்ணம்! நாம் பல் துலக்குதல், கை கழுவுதல் போன்ற 'தினசரி வாழ்க்கை பயிற்சிகள்' செய்யலாம்! 🧼🪥`;
    } else if (isHindi) {
      reply = `बहुत अच्छा विचार! आइए ब्रश करना और हाथ धोना जैसी 'दैनिक जीवन की आदतें' सीखते हैं! 🧼🪥`;
    } else {
      reply = `Wonderful choice! Let's practice our Daily Living Tasks like brushing, handwashing, and dressing up step-by-step! 🧼🪥`;
    }
  } else if (msg.includes('fun') || msg.includes('learn') || msg.includes('picture') || msg.includes('game') || msg.includes('word')) {
    suggestedCategory = 'fun_and_learn';
    if (isTamil) {
      reply = `வாருங்கள்! 'விளையாட்டு & கற்றல்' பகுதியில் படங்களை தொட்டு பெயர்களையும் ஒலிகளையும் கற்றுக்கொள்ளலாம்! 🎨🐾`;
    } else if (isHindi) {
      reply = `आइए! 'खेल और सीखें' में चित्रों को छूकर नए शब्द और उनकी आवाज़ें पहचानते हैं! 🎨🐾`;
    } else {
      reply = `Super! Let's explore Fun & Learn to match colorful pictures to their names and hear fun sounds! 🎨🐾`;
    }
  } else if (msg.includes('rule') || msg.includes('manner') || msg.includes('dos') || msg.includes('dont')) {
    suggestedCategory = 'dos_and_donts';
    if (isTamil) {
      reply = `நாம் அன்பான கைகள் மற்றும் நல்ல பழக்கவழக்கங்களை 'செய்ய வேண்டியவை & கூடாதவை' பகுதியில் கற்கலாம்! 🛡️🤝`;
    } else if (isHindi) {
      reply = `आइए 'क्या करें और क्या न करें' में अच्छी आदतें और प्यार भरे तरीके सीखते हैं! 🛡️🤝`;
    } else {
      reply = `Let's practice kind hands, gentle voice, and safe habits in our Do's & Don'ts module! 🛡️🤝`;
    }
  } else if (msg.includes('world') || msg.includes('district') || msg.includes('tamil') || msg.includes('kanchi') || msg.includes('thanjavur') || msg.includes('madurai') || msg.includes('temple') || msg.includes('explore')) {
    suggestedCategory = 'explore_world';
    if (isTamil) {
      reply = `அற்புதம்! நாம் 'உலகை அறிவோம்' பகுதிக்குச் சென்று தமிழ்நாடு மாவட்டங்களின் கோவில்கள், பட்டு, சுவை உணவுகள், சித்திரக் கதைகள் மற்றும் வினாடி வினாவைத் துவங்கலாம்! 🗺️🛕✨`;
    } else if (isHindi) {
      reply = `अद्भुत! आइए 'दुनिया की खोज' में चलें और तमिलनाडु के जिलों, भव्य मंदिरों, सिल्क, प्रसिद्ध व्यंजनों और कहानियों को जानें! 🗺️🛕✨`;
    } else {
      reply = `Wonderful! Let's visit Explore World to discover Tamil Nadu districts, magnificent temples, silks, famous foods, illustrated stories & fun quizzes! 🗺️🛕✨`;
    }
  } else if (msg.includes('job') || msg.includes('work') || msg.includes('craft') || msg.includes('artisan') || msg.includes('print') || msg.includes('candle') || msg.includes('bakery') || msg.includes('plant') || msg.includes('garden')) {
    suggestedCategory = 'job_assistant';
    if (isTamil) {
      reply = `அற்புதம்! நாம் 'தொழில் உதவியாளர்' பகுதிக்குச் சென்று மர அச்சு, மெழுகுவர்த்தி, பேக்கரி போன்ற பணிகளை வீடியோ அத்தியாயங்கள் மற்றும் வழிகாட்டல்களுடன் பயிலலாம்! 💼🎨✨`;
    } else if (isHindi) {
      reply = `अद्भुत! आइए 'कार्य सहायक' में चलें और ब्लॉक प्रिंटिंग, मोमबत्ती, बेकरी जैसे कार्यों को वीडियो ट्यूटोरियल एवं आवश्यक सामग्री के साथ सीखें! 💼🎨✨`;
    } else {
      reply = `Awesome! Let's explore the Job Assistant track to master vocational crafts like block printing, candle making, bakery, and nursery with video chapters & checklists! 💼🎨✨`;
    }
  } else if (msg.includes('emergency') || msg.includes('help') || msg.includes('siren') || msg.includes('police') || msg.includes('fire')) {
    suggestedCategory = 'emergency';
    if (isTamil) {
      reply = `அவசர உதவி சைரன் மற்றும் பாதுகாப்பு அட்டையை பயிற்சி செய்ய தயாரா? நாம் பாதுகாப்பாக இருப்போம்! 🚨🛡️`;
    } else if (isHindi) {
      reply = `क्या आप आपातकालीन सायरन और सुरक्षा कार्ड का अभ्यास करना चाहते हैं? हम सुरक्षित रहेंगे! 🚨🛡️`;
    } else {
      reply = `Let's practice the Emergency Siren and Emergency Contact Help Card so you always feel safe and protected! 🚨🛡️`;
    }
  } else if (msg.includes('joke') || msg.includes('funny') || msg.includes('laugh')) {
    if (isTamil) {
      reply = `ஒரு மீன் கடலில் ஏன் சன்கிளாஸ் போட்டது? ஏன்னா அது நட்சத்திர மீனை (Starfish) பார்த்ததாம்! 😄⭐ நீங்கள் சூப்பர்!`;
    } else if (isHindi) {
      reply = `हाथी और चींटी में क्या समानता है? दोनों ही हमारे प्यारे दोस्त हैं! 😄⭐ आप बहुत प्यारे हैं!`;
    } else {
      reply = `Why did the teddy bear say no to dessert? Because he was already stuffed! 😄🧸 You are doing an amazing job!`;
    }
  } else {
    if (isTamil) {
      reply = `வணக்கம் ${childName}! நான் உங்கள் நண்பன் ${buddyName}. உங்கள் பெற்றோரைப் போல நான் உங்களுக்கு உதவ எப்போதும் இங்கே இருக்கிறேன். நாம் இன்று எதை கற்றுக்கொள்ளலாம்? 🌟`;
    } else if (isHindi) {
      reply = `नमस्ते ${childName}! मैं आपका साथी ${buddyName} हूँ। आपके माता-पिता की तरह मैं हमेशा आपकी मदद के लिए यहाँ हूँ। आज हम क्या सीखना चाहते हैं? 🌟`;
    } else {
      reply = `Hello ${childName}! I am your AI buddy ${buddyName}. Just like a loving parent, I am here to help, guide, and cheer you on every single step! What would you like to explore today? 🌟`;
    }
  }

  return {
    reply,
    suggestedCategory,
    calmExercise,
  };
}

function createFallbackAIBuddyConversation(
  history: Array<{ role: 'ai' | 'child'; text: string }>,
  childSpeech: string,
  language: string,
  childName: string
): { reply: string; expression: string } {
  const msg = (childSpeech || '').toLowerCase().trim();
  const isTamil = language === 'ta';
  const isHindi = language === 'hi';

  let reply = '';
  let expression = 'smiling';

  if (!msg || msg === 'hello' || msg === 'hi' || msg === 'hey') {
    if (isTamil) {
      reply = `வணக்கம்! இன்று உங்கள் நாள் எப்படி இருக்கிறது? 😊`;
    } else if (isHindi) {
      reply = `नमस्ते! आज आपका दिन कैसा जा रहा है? 😊`;
    } else {
      reply = `Hi there! How are you doing today? 😊`;
    }
  } else if (msg.includes('good') || msg.includes('fine') || msg.includes('great') || msg.includes('happy') || msg.includes('okay') || msg.includes('நன்றாக') || msg.includes('நல்லா') || msg.includes('अच्छा')) {
    if (isTamil) {
      reply = `கேட்க மிகவும் மகிழ்ச்சியாக இருக்கிறது! இன்று நீங்கள் என்ன செய்தீர்கள்? 🌟`;
    } else if (isHindi) {
      reply = `यह सुनकर बहुत अच्छा लगा! आज आपने क्या किया? 🌟`;
    } else {
      reply = `That's wonderful to hear! What did you do today? 🌟`;
    }
    expression = 'happy';
  } else if (msg.includes('school') || msg.includes('class') || msg.includes('teacher') || msg.includes('பள்ளி') || msg.includes('படிக்க') || msg.includes('स्कूल')) {
    if (isTamil) {
      reply = `அற்புதம்! பள்ளியில் உங்களுக்கு பிடித்த விஷயம் எது? 🏫`;
    } else if (isHindi) {
      reply = `अरे वाह! स्कूल में आपकी सबसे पसंदीदा बात क्या है? 🏫`;
    } else {
      reply = `Oh nice! What is your favorite thing you did at school? 🏫`;
    }
    expression = 'curious';
  } else if (msg.includes('play') || msg.includes('game') || msg.includes('toy') || msg.includes('park') || msg.includes('விளையாடு') || msg.includes('खेल')) {
    if (isTamil) {
      reply = `விளையாடுவது மிகவும் பிடிக்கும்! நீங்கள் என்ன விளையாட்டு விளையாடினீர்கள்? ⚽`;
    } else if (isHindi) {
      reply = `खेलना कितना मजेदार होता है! आपने कौन सा खेल खेला? ⚽`;
    } else {
      reply = `Playing is so much fun! What game did you play? ⚽`;
    }
    expression = 'happy';
  } else if (msg.includes('eat') || msg.includes('food') || msg.includes('lunch') || msg.includes('dinner') || msg.includes('breakfast') || msg.includes('சாப்பாடு') || msg.includes('சாப்பிட்டேன்') || msg.includes('खाना')) {
    if (isTamil) {
      reply = `சுவையான உணவு எப்போதும் மகிழ்ச்சி தரும்! உங்களுக்கு பிடித்த உணவு எது? 🍎`;
    } else if (isHindi) {
      reply = `स्वादिष्ट भोजन बहुत अच्छा लगता है! आपकी पसंदीदा डिश कौन सी है? 🍎`;
    } else {
      reply = `Yummy food is always great! What is your favorite thing to eat? 🍎`;
    }
    expression = 'smiling';
  } else if (msg.includes('dog') || msg.includes('cat') || msg.includes('animal') || msg.includes('pet') || msg.includes('நாய்') || msg.includes('பூனை') || msg.includes('விலங்கு') || msg.includes('कुत्ता') || msg.includes('बिल्ली')) {
    if (isTamil) {
      reply = `விலங்குகள் மிகவும் அழகானவை! உங்களுக்கு எந்த விலங்கு மிகவும் பிடிக்கும்? 🐶`;
    } else if (isHindi) {
      reply = `जानवर कितने प्यारे होते हैं! आपको कौन सा जानवर सबसे ज्यादा पसंद है? 🐶`;
    } else {
      reply = `Animals are so sweet and gentle! Do you have a favorite animal? 🐶`;
    }
    expression = 'happy';
  } else if (msg.includes('draw') || msg.includes('color') || msg.includes('paint') || msg.includes('வரை') || msg.includes('வண்ணம்') || msg.includes('ड्राइंग') || msg.includes('रंग')) {
    if (isTamil) {
      reply = `வரைதல் மிகவும் அழகான கலை! நீங்கள் என்ன படம் வரைந்தீர்கள்? 🎨`;
    } else if (isHindi) {
      reply = `ड्राइंग करना बहुत सुंदर कला है! आपने क्या बनाया? 🎨`;
    } else {
      reply = `Drawing and coloring are wonderful! What colors or pictures did you draw? 🎨`;
    }
    expression = 'smiling';
  } else if (msg.includes('tired') || msg.includes('sleep') || msg.includes('sad') || msg.includes('அமைதி') || msg.includes('தூக்கம்') || msg.includes('थका')) {
    if (isTamil) {
      reply = `நான் உங்களுடன் இருக்கிறேன். நாம் மெதுவாக மூச்சு எடுத்து அமைதியாக ஓய்வெடுக்கலாமா? 🎈`;
    } else if (isHindi) {
      reply = `मैं आपके साथ हूँ। क्या हम एक गहरी सांस लेकर आराम करें? 🎈`;
    } else {
      reply = `I am right here with you. Would you like to take a calm, gentle breath together? 🎈`;
    }
    expression = 'thinking';
  } else {
    // Open-ended continuation
    if (isTamil) {
      reply = `கேட்க மிகவும் ஆர்வமாக உள்ளது! அதைப் பற்றி இன்னும் கொஞ்சம் சொல்ல முடியுமா? ✨`;
    } else if (isHindi) {
      reply = `यह बहुत दिलचस्प है! क्या आप मुझे इसके बारे में थोड़ा और बताएंगे? ✨`;
    } else {
      reply = `That sounds so interesting! Can you tell me a little more about that? ✨`;
    }
    expression = 'curious';
  }

  return { reply, expression };
}

startServer();
