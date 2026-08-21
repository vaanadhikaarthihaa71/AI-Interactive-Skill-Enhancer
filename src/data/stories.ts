import { StoryItem } from '../types';

export const STORIES: StoryItem[] = [
  {
    id: 'story_sharing_toys',
    storyNumber: 1,
    coverEmoji: '🧸',
    themeColor: 'from-amber-500 to-orange-500',
    characterBuddyId: 'simba',
    title: {
      en: 'Simba and the Sharing Game',
      ta: 'சிம்பாவும் பொம்மையை பகிர்ந்து விளையாடுதலும்',
      hi: 'सिम्बा और खिलौना साझा करने का खेल',
    },
    summary: {
      en: 'Simba loves his golden toy lion. Learn how taking turns makes playtime twice as fun!',
      ta: 'சிம்பா தன் பொம்மையை மிகவும் விரும்புகிறான். நண்பர்களுடன் முறை வைத்து விளையாடுவதை கற்கிறான்!',
      hi: 'सिम्बा को अपना खिलौना बहुत पसंद है। वह बारी-बारी से खेलना सीखता है!',
    },
    moralLesson: {
      en: 'Sharing toys with friends brings big smiles and lets everyone play happily together.',
      ta: 'நண்பர்களுடன் பொம்மைகளை பகிர்ந்து விளையாடுவது அனைவருக்கும் மகிழ்ச்சி தரும்.',
      hi: 'दोस्तों के साथ खिलौने साझा करने से सब खुश रहते हैं।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'Playing with Favorite Toy',
          ta: 'விருப்பமான பொம்மையுடன் விளையாடுதல்',
          hi: 'मनपसंद खिलौने से खेलना',
        },
        narration: {
          en: 'Simba is happily rolling his golden toy truck on the soft carpet.',
          ta: 'சிம்பா தன் பொம்மை வண்டியை மென்மையான விரிப்பில் மகிழ்ச்சியாக உருட்டுகிறான்.',
          hi: 'सिम्बा अपनी खिलौना गाड़ी से कालीन पर खुशी से खेल रहा है।',
        },
        characterSpeech: {
          en: 'Vroom vroom! I love my golden truck so much!',
          ta: 'வூம் வூம்! எனக்கு என் பொம்மை வண்டி ரொம்ப பிடிக்கும்!',
          hi: 'ज़ूम ज़ूम! मुझे अपनी खिलौना गाड़ी बहुत पसंद है!',
        },
        visualEmoji: '🦁🚗',
        sceneBgColor: 'bg-amber-50 border-amber-200',
        visualTags: ['Playtime', 'Toy Truck', 'Carpet'],
        actionPrompt: {
          en: 'Look at Simba smiling with his toy.',
          ta: 'சிம்பா தன் பொம்மையுடன் சிரிப்பதை பாருங்கள்.',
          hi: 'सिम्बा को खिलौने के साथ मुस्कुराते हुए देखें।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'A Friend Wants a Turn',
          ta: 'நண்பர் விளையாட கேட்கிறார்',
          hi: 'दोस्त ने खेलने के लिए पूछा',
        },
        narration: {
          en: 'Timon comes over and gently asks: "Can I try the golden truck too?"',
          ta: 'டிமோன் அருகில் வந்து கனிவாக கேட்கிறான்: "நானும் சிறிது நேரம் ஓட்டலாமா?"',
          hi: 'टिमोन पास आकर प्यार से पूछता है: "क्या मैं भी इसे चला सकता हूँ?"',
        },
        characterSpeech: {
          en: 'I felt worried at first, but taking turns is kind!',
          ta: 'முதலில் எனக்கு தயக்கமாக இருந்தது, ஆனால் முறை வைப்பது நல்ல குணம்!',
          hi: 'पहले मुझे थोड़ा संकोच हुआ, लेकिन बारी देना अच्छी बात है!',
        },
        visualEmoji: '🦁🤝🦔',
        sceneBgColor: 'bg-blue-50 border-blue-200',
        visualTags: ['Asking Politely', 'Friendship', 'Turn Taking'],
        actionPrompt: {
          en: 'Timon asked nicely with polite words.',
          ta: 'டிமோன் கனிவான சொற்களுடன் கேட்டான்.',
          hi: 'टिमोन ने विनम्रता से पूछा।',
        },
      },
      {
        sceneNumber: 3,
        title: {
          en: 'The 2-Minute Timer Sandglass',
          ta: '2 நிமிட நேரக் கண்ணாடி மணற்கடிகாரம்',
          hi: '2 मिनट का रेत-टाइमर',
        },
        narration: {
          en: 'Caregiver sets a gentle visual timer. "Simba plays for 2 minutes, then Timon plays for 2 minutes!"',
          ta: 'ஆசிரியர் மணற்கடிகாரத்தை வைக்கிறார். "சிம்பா 2 நிமிடம், பிறகு டிமோன் 2 நிமிடம்!"',
          hi: 'शिक्षक टाइमर रखते हैं: "2 मिनट सिम्बा खेलेगा, फिर 2 मिनट टिमोन!"',
        },
        characterSpeech: {
          en: 'The visual timer helps me know exactly when it is my turn again!',
          ta: 'மணற்கடிகாரம் என் முறை எப்போது வரும் என்பதை தெளிவாக காட்டுகிறது!',
          hi: 'टाइमर से मुझे पता रहता है कि मेरी बारी कब आएगी!',
        },
        visualEmoji: '⏳✨🦁',
        sceneBgColor: 'bg-emerald-50 border-emerald-200',
        visualTags: ['Visual Timer', 'Patience', 'Calm Waiting'],
        actionPrompt: {
          en: 'Watching the sand drops is calm and relaxing.',
          ta: 'மணல் கீழே விழுவதை பார்ப்பது மனதிற்கு அமைதி தரும்.',
          hi: 'रेत को धीरे-धीरे गिरते देखना बहुत सुकून देता है।',
        },
      },
      {
        sceneNumber: 4,
        title: {
          en: 'Playing Together Happily',
          ta: 'இருவரும் மகிழ்ச்சியாக விளையாடுதல்',
          hi: 'दोनों साथ में खुश',
        },
        narration: {
          en: 'Now Simba and Timon build a huge bridge together. Both friends are laughing!',
          ta: 'இப்போது சிம்பாவும் டிமோனும் இணைந்து பெரிய பாலம் கட்டி சிரிக்கிறார்கள்!',
          hi: 'अब सिम्बा और टिमोन मिलकर बड़ा पुल बना रहे हैं और खुश हैं!',
        },
        characterSpeech: {
          en: 'We built an even bigger race track together! Sharing made my heart happy!',
          ta: 'நாம் ஒன்றாக சேர்ந்து பெரிய பாதையை உருவாக்கினோம்! பகிர்வது உள்ளத்திற்கு மகிழ்ச்சி அளிக்கிறது!',
          hi: 'हमने मिलकर और बड़ा ट्रैक बनाया! साथ खेलने में बहुत मज़ा आया!',
        },
        visualEmoji: '🎉🦁🦔🚗',
        sceneBgColor: 'bg-purple-50 border-purple-200',
        visualTags: ['Teamwork', 'Celebration', 'Smiles'],
        actionPrompt: {
          en: 'Great job learning how to share!',
          ta: 'பகிர்ந்து விளையாட கற்றுக்கொண்டதற்கு வாழ்த்துகள்!',
          hi: 'साझा करना सीखने के लिए बहुत बढ़िया!',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'What helped Simba feel calm while waiting for his turn?',
        ta: 'தன் முறை வரும் வரை சிம்பா அமைதியாக காத்திருக்க எது உதவியது?',
        hi: 'अपनी बारी का इंतज़ार करते समय सिम्बा को शांत रहने में किसने मदद की?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'Watching the gentle visual 2-minute timer',
            ta: '2 நிமிட மெதுவான காட்சி மணற்கடிகாரத்தை பார்த்தல்',
            hi: '2 मिनट के विजुअल टाइमर को देखना',
          },
          emoji: '⏳',
          isCorrect: true,
          feedback: {
            en: 'Correct! Visual timers make waiting easy and predictable!',
            ta: 'சரி! காட்சி கடிகாரங்கள் காத்திருப்பதை எளிதாக்கும்!',
            hi: 'बिल्कुल सही! टाइमर से इंतज़ार करना आसान हो जाता है!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Shouting loudly and grabbing the toy back',
            ta: 'சத்தமாக கத்தி பொம்மையை பிடுங்குதல்',
            hi: 'चिल्लाना और खिलौना छीन लेना',
          },
          emoji: '🛑',
          isCorrect: false,
          feedback: {
            en: 'Let’s remember: waiting with a timer keeps friends happy.',
            ta: 'நினைவில் கொள்க: முறை வைத்து விளையாடுவதே நற்பண்பு.',
            hi: 'याद रखें: बारी का इंतज़ार करना अच्छा होता है।',
          },
        },
      ],
    },
  },
  {
    id: 'story_calm_breath',
    storyNumber: 2,
    coverEmoji: '🌬️',
    themeColor: 'from-blue-500 to-teal-500',
    characterBuddyId: 'baymax',
    title: {
      en: 'Baymax and the 3 Balloon Breaths',
      ta: 'பேமேக்ஸும் 3 பலூன் மூச்சுப் பயிற்சியும்',
      hi: 'बेमैक्स और 3 गुब्बारा साँस अभ्यास',
    },
    summary: {
      en: 'When loud sounds or big feelings happen, Baymax shows how breathing like a slow balloon cools the body.',
      ta: 'சத்தமான ஒலிகள் அல்லது கோபம் வரும் போது பலூன் போல மூச்சு விடுவது அமைதியை தரும்.',
      hi: 'जब तेज़ आवाज़ या गुस्सा आए, तो बेमैक्स गुब्बारे जैसी धीमी साँस लेना सिखाता है।',
    },
    moralLesson: {
      en: 'Slow belly breathing resets our nervous system and brings gentle peace.',
      ta: 'மெதுவான மூச்சுப் பயிற்சி நம் உடலுக்கும் மனதிற்கும் அமைதியை தரும்.',
      hi: 'धीमी साँस लेने से मन और शरीर तुरंत शांत हो जाता है।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'A Loud Sound Nearby',
          ta: 'அருகில் ஒரு பெரிய சத்தம்',
          hi: 'अचानक तेज़ आवाज़',
        },
        narration: {
          en: 'A noisy lawnmower starts outside the window: BUZZZZ!',
          ta: 'ஜன்னலுக்கு வெளியே புல் வெட்டும் இயந்திரம் சத்தமிடுகிறது: பஸ்ஸ்ஸ்!',
          hi: 'खिड़की के बाहर घास काटने वाली मशीन की तेज़ आवाज़ आई: भनभन!',
        },
        characterSpeech: {
          en: 'Hello! I notice your shoulders went up. That sound was sudden!',
          ta: 'வணக்கம்! அந்த சத்தம் திடீரென கேட்டதால் நீங்கள் திடுக்கிட்டீர்கள்!',
          hi: 'नमस्ते! आवाज़ तेज़ थी, इसलिए घबराहட் होना स्वाभाविक है।',
        },
        visualEmoji: '📢🤖',
        sceneBgColor: 'bg-red-50 border-red-200',
        visualTags: ['Loud Sound', 'Sensory Notice', 'Body Clues'],
        actionPrompt: {
          en: 'Notice how your body feels.',
          ta: 'உங்கள் உடல் நிலையை கவனியுங்கள்.',
          hi: 'अपने शरीर को महसूस करें।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'Breathe In Like a Balloon',
          ta: 'பலூன் போல காற்றை உள்ளிழுத்தல்',
          hi: 'गुब्बारे की तरह साँस अंदर लें',
        },
        narration: {
          en: 'Baymax places his soft hands on his round tummy. "Breathe in through the nose: 1... 2... 3..."',
          ta: 'பேமேக்ஸ் தன் கைகளை வயிற்றில் வைக்கிறார். "மூக்கு வழியாக காற்றை இழுங்கள்: 1... 2... 3..."',
          hi: 'बेमैक्स अपने पेट पर हाथ रखता है: "नाक से धीरे-धीरे साँस लें: 1... 2... 3..."',
        },
        characterSpeech: {
          en: 'Fill your belly with air like a gentle blue balloon!',
          ta: 'உங்கள் வயிற்றை ஒரு நீல பலூன் போல காற்றால் நிரப்புங்கள்!',
          hi: 'अपने पेट को एक प्यारे नीले गुब्बारे की तरह हवा से भरें!',
        },
        visualEmoji: '🎈🤖🧘',
        sceneBgColor: 'bg-blue-50 border-blue-200',
        visualTags: ['Deep Breath', 'Slow Inhale', 'Sensory Comfort'],
        actionPrompt: {
          en: 'Take a deep breath in through your nose right now.',
          ta: 'இப்போது உங்கள் மூக்கின் வழியாக மெதுவாக காற்றை உள்ளிழுக்கவும்.',
          hi: 'अपनी नाक से एक गहरी साँस अंदर लें।',
        },
      },
      {
        sceneNumber: 3,
        title: {
          en: 'Blow Out Soft Candle Air',
          ta: 'மெழுகுவர்த்தியை அணைப்பது போல காற்றை வெளியேற்றுதல்',
          hi: 'मोमबत्ती बुझाने की तरह फूँक मारें',
        },
        narration: {
          en: 'Now blow out slowly through the lips: Fffff... 1... 2... 3... 4...',
          ta: 'இப்போது உதடுகளின் வழியே மெதுவாக காற்றை வெளிவிடுங்கள்: 1... 2... 3... 4...',
          hi: 'अब होंठों से धीरे-धीरे फूँक छोड़ें: 1... 2... 3... 4...',
        },
        characterSpeech: {
          en: 'Excellent! Your heart is beating calmly and steadily now.',
          ta: 'அருமை! இப்போது உங்கள் உடல் மிகவும் அமைதியாகிவிட்டது.',
          hi: 'बहुत अच्छे! अब आपकी धड़कन शांत और सामान्य हो गई है।',
        },
        visualEmoji: '🕯️🤖✨',
        sceneBgColor: 'bg-teal-50 border-teal-200',
        visualTags: ['Gentle Exhale', 'Peace', 'Body Reset'],
        actionPrompt: {
          en: 'Blow out gently like cooling hot soup.',
          ta: 'சூடான சூப்பை ஆற்றுவது போல மெதுவாக ஊதுங்கள்.',
          hi: 'गरम सूप को ठंडा करने की तरह धीरे से फूँकें।',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'What did Baymax teach us to do when loud sounds happen?',
        ta: 'பெரிய சத்தம் கேட்கும்போது என்ன செய்ய பேமேக்ஸ் கற்றுத்தந்தார்?',
        hi: 'तेज़ आवाज़ होने पर बेमैक्स ने हमें क्या करना सिखाया?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'Take 3 slow balloon breaths through the nose and mouth',
            ta: '3 முறை மெதுவாக பலூன் மூச்சுப் பயிற்சி எடுத்தல்',
            hi: '3 बार गुब्बारे जैसी धीमी और गहरी साँस लेना',
          },
          emoji: '🎈',
          isCorrect: true,
          feedback: {
            en: 'Yes! Slow balloon breathing makes us feel safe and peaceful!',
            ta: 'ஆம்! பலூன் மூச்சுப் பயிற்சி உடலை அமைதிப்படுத்தும்!',
            hi: 'हाँ! धीमी साँस लेने से हम शांत और सुरक्षित महसूस करते हैं!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Run into the street without looking',
            ta: 'சாலையில் பார்க்காமல் ஓடுதல்',
            hi: 'बिना देखे सड़क पर भागना',
          },
          emoji: '🛑',
          isCorrect: false,
          feedback: {
            en: 'Always stay in a safe place and breathe calmly.',
            ta: 'எப்போதும் பாதுகாப்பான இடத்தில் இருந்து மூச்சு பயிற்சி செய்யுங்கள்.',
            hi: 'हमेशा सुरक्षित जगह पर रहकर शांति से साँस लें।',
          },
        },
      ],
    },
  },
  {
    id: 'story_doctor_visit',
    storyNumber: 3,
    coverEmoji: '🩺',
    themeColor: 'from-emerald-500 to-cyan-500',
    characterBuddyId: 'mickey',
    title: {
      en: 'Mickey’s Friendly Doctor Checkup',
      ta: 'மிக்கியின் மருத்துவ பரிசோதனை',
      hi: 'मिकी की डॉक्टर से मुलाकात',
    },
    summary: {
      en: 'Doctors are helpers who keep our bodies strong. See what tools Dr. Owl uses to check your heartbeat and smile!',
      ta: 'மருத்துவர்கள் நம் உடலை ஆரோக்கியமாக வைக்கும் நண்பர்கள். இதயத் துடிப்பை எப்படி பரிசோதிக்கிறார்கள் என பார்ப்போம்!',
      hi: 'डॉक्टर हमारे शरीर को स्वस्थ रखते हैं। देखिए वे धड़कन और मुस्कान की जांच कैसे करते हैं!',
    },
    moralLesson: {
      en: 'Doctor tools like stethoscopes tickle gently and keep us healthy.',
      ta: 'ஸ்டெதாஸ்கோப் போன்ற மருத்துவ கருவிகள் உடலுக்கு நலம் சேர்க்கும்.',
      hi: 'स्टेथोस्कोप जैसे उपकरण हमें कोई नुकसान नहीं पहुँचाते, बल्कि स्वस्थ रखते हैं।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'Entering the Friendly Clinic',
          ta: 'மருத்துவமனைக்கு செல்லுதல்',
          hi: 'क्लिनिक में प्रवेश',
        },
        narration: {
          en: 'Mickey walks in holding his mom’s warm hand. The waiting room has colorful books.',
          ta: 'மிக்கி தன் அம்மாவின் கையை பிடித்துக்கொண்டு செல்கிறான். அங்கே வண்ணமயமான புத்தகங்கள் உள்ளன.',
          hi: 'मिकी अपनी माँ का हाथ पकड़कर अंदर जाता है। वहाँ सुंदर किताबें रखी हैं।',
        },
        characterSpeech: {
          en: 'Oh boy! The clinic is clean and bright!',
          ta: 'ஆஹா! இந்த மருத்துவமனை சுத்தமாகவும் அழகாகவும் இருக்கிறது!',
          hi: 'अरे वाह! यह जगह कितनी साफ और सुंदर है!',
        },
        visualEmoji: '🏥🐭📚',
        sceneBgColor: 'bg-emerald-50 border-emerald-200',
        visualTags: ['Doctor Office', 'Clean', 'Books'],
        actionPrompt: {
          en: 'Hold caregiver hand calmly.',
          ta: 'பெற்றோரின் கையை அமைதியாக பிடியுங்கள்.',
          hi: 'अभिभावक का हाथ आराम से पकड़ें।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'The Cold Metal Stethoscope',
          ta: 'இதயத் துடிப்பை அறியும் கருவி',
          hi: 'स्टेथोस्कोप से धड़कन सुनना',
        },
        narration: {
          en: 'Doctor Owl warms the round stethoscope with his hands first: "Tap tap tap on the chest!"',
          ta: 'மருத்துவர் கருவியை முதலில் தன் கைகளால் தேய்த்து சூடாக்குகிறார். "டப் டப் என இதயம் கேட்கிறது!"',
          hi: 'डॉक्टर पहले स्टेथोस्कोप को हल्का गरम करते हैं और सीने पर रखते हैं: "धक धक!"',
        },
        characterSpeech: {
          en: 'It felt like a little cold coin! It tickled a tiny bit and made me giggle!',
          ta: 'அது ஒரு சிறிய நாணயம் போல குளுமையாக இருந்தது! எனக்கு லேசாக சிரிப்பு வந்தது!',
          hi: 'यह एक छोटे सिक्के जैसा ठंडा लगा और मुझे हल्की सी हँसी आ गई!',
        },
        visualEmoji: '🩺🐭🦉',
        sceneBgColor: 'bg-blue-50 border-blue-200',
        visualTags: ['Heartbeat', 'Tickle', 'Brave'],
        actionPrompt: {
          en: 'Take a calm breath while the doctor listens.',
          ta: 'மருத்துவர் பரிசோதிக்கும் போது அமைதியாக இருங்கள்.',
          hi: 'जांच के दौरान शांत खड़े रहें।',
        },
      },
      {
        sceneNumber: 3,
        title: {
          en: 'Saying AHHH and Earning a Sticker',
          ta: 'ஆஆஆ என்று சொல்லி ஸ்டிக்கர் பெறுதல்',
          hi: 'आह्ह्ह बोलना और चमकता स्टिकर पाना',
        },
        narration: {
          en: 'Mickey opens his mouth wide: "AHHH!" Doctor gives him a shiny golden star sticker!',
          ta: 'மிக்கி வாயை பெரிதாக திறக்கிறான்: "ஆஆஆ!" மருத்துவர் அவனுக்கு தங்க நட்சத்திர ஸ்டிக்கர் தருகிறார்!',
          hi: 'मिकी मुँह खोलकर कहता है: "आह्ह्ह!" डॉक्टर उसे एक सुनहरा तारा स्टिकर देते हैं!',
        },
        characterSpeech: {
          en: 'Look at my shiny star sticker! Going to the doctor was easy!',
          ta: 'என் தங்க நட்சத்திர ஸ்டிக்கரை பாருங்கள்! மருத்துவரிடம் செல்வது மிகவும் எளிது!',
          hi: 'मेरा चमकता सितारा स्टिकर देखिए! डॉक्टर के पास जाना बहुत आसान था!',
        },
        visualEmoji: '⭐🐭🏆',
        sceneBgColor: 'bg-amber-50 border-amber-200',
        visualTags: ['Shiny Sticker', 'Reward', 'Health Hero'],
        actionPrompt: {
          en: 'You are a healthcare champion!',
          ta: 'நீங்கள் ஒரு ஆரோக்கிய வெற்றியாளர்!',
          hi: 'आप स्वास्थ्य के विजेता हैं!',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'What does the doctor’s stethoscope do?',
        ta: 'மருத்துவரின் ஸ்டெதாஸ்கோப் என்ன செய்கிறது?',
        hi: 'डॉक्टर का स्टेथोस्कोप क्या काम करता है?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'Listens gently to our healthy heartbeat like a tiny microphone',
            ta: 'நமது இதயத் துடிப்பை கனிவாக கேட்கிறது',
            hi: 'हमारे दिल की धड़कन को आराम से सुनता है',
          },
          emoji: '💓',
          isCorrect: true,
          feedback: {
            en: 'Bravo! It listens to our strong, healthy heart!',
            ta: 'மிகச் சிறப்பு! அது இதயத் துடிப்பை கேட்கும் கருவி!',
            hi: 'शाबाश! वह हमारे दिल की धड़कन सुनता है!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Throws loud water balloons',
            ta: 'தண்ணீர் பலூன்களை எறிகிறது',
            hi: 'पानी के गुब्बारे फेंकता है',
          },
          emoji: '🎈',
          isCorrect: false,
          feedback: {
            en: 'Doctors use clean tools to keep us healthy.',
            ta: 'மருத்துவர்கள் நம்மை நலமாக வைக்கவே கருவிகளை பயன்படுத்துகின்றனர்.',
            hi: 'डॉक्टर हमें स्वस्थ रखने के लिए उपकरण उपयोग करते हैं।',
          },
        },
      ],
    },
  },
  {
    id: 'story_supermarket_cart',
    storyNumber: 4,
    coverEmoji: '🛒',
    themeColor: 'from-orange-500 to-red-500',
    characterBuddyId: 'donald',
    title: {
      en: 'Donald Stays Close at the Supermarket',
      ta: 'டொனால்ட் பல்பொருள் அங்காடியில் அருகில் இருத்தல்',
      hi: 'डोनाल्ड बाज़ार में साथ रहता है',
    },
    summary: {
      en: 'Supermarkets have lots of bright lights and shelves. Donald learns why holding the shopping cart keeps him safe.',
      ta: 'கடைகளில் பல பொருட்கள் இருக்கும். கார்ட் வண்டியை பிடித்து பாதுகாப்பாக செல்வதை டொனால்ட் கற்கிறான்.',
      hi: 'दुकान में बहुत सारा सामान होता है। डोनाल्ड ट्रॉली पकड़कर सुरक्षित चलना सीखता है।',
    },
    moralLesson: {
      en: 'Staying next to our caregiver in busy stores keeps us protected and found.',
      ta: 'நெரிசலான கடைகளில் பெற்றோரின் அருகில் இருப்பது நம்மை பாதுகாக்கும்.',
      hi: 'बाज़ार में बड़ों के साथ रहने से हम हमेशा सुरक्षित रहते हैं।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'Entering the Big Bright Store',
          ta: 'பெரிய கடைக்குள் நுழைதல்',
          hi: 'बड़ी दुकान में प्रवेश',
        },
        narration: {
          en: 'Donald walks through the automatic sliding doors: WHOOSH!',
          ta: 'டொனால்ட் தானியங்கி கதவு வழியாக உள்ளே செல்கிறான்: வூஷ்!',
          hi: 'डोनाल्ड स्वचालित दरवाज़े से अंदर जाता है: सर्र!',
        },
        characterSpeech: {
          en: 'Quack! So many colorful cereal boxes and bright fruit aisles!',
          ta: 'குவாக்! எத்தனை வண்ணமயமான உணவுப் பெட்டிகள் மற்றும் பழங்கள்!',
          hi: 'क्वैैक! कितने सारे रंग-बिरंगे डिब्बे और फल हैं!',
        },
        visualEmoji: '🏬🦆🍎',
        sceneBgColor: 'bg-yellow-50 border-yellow-200',
        visualTags: ['Store', 'Bright Lights', 'Aisles'],
        actionPrompt: {
          en: 'Look at the neat rows of groceries.',
          ta: 'வரிசையாக அடுக்கி வைக்கப்பட்டுள்ள பொருட்களை பாருங்கள்.',
          hi: 'सामान की सुंदर कतारें देखें।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'Holding the Cart Handle',
          ta: 'வண்டியின் பிடியை பிடித்துக்கொள்ளுதல்',
          hi: 'ट्रॉली का हैंडल पकड़ना',
        },
        narration: {
          en: 'Uncle Scrooge reminds Donald: "Keep one hand on the green cart handle as we walk!"',
          ta: 'அங்கிள் கூறுகிறார்: "நாம் நடக்கும் போது வண்டியின் கைப்பிடியை பிடித்துக்கொள்!"',
          hi: 'अंकल कहते हैं: "चलते समय ट्रॉली का हैंडल पकड़ कर रखो!"',
        },
        characterSpeech: {
          en: 'Holding the handle is my special grocery helper job!',
          ta: 'கைப்பிடியை பிடிப்பது என் சிறப்பு உதவிப் பணி!',
          hi: 'हैंडल पकड़ना मेरा खास मददगार काम है!',
        },
        visualEmoji: '🛒🦆🤝',
        sceneBgColor: 'bg-emerald-50 border-emerald-200',
        visualTags: ['Helper Job', 'Cart Handle', 'Safety Touch'],
        actionPrompt: {
          en: 'Pretend you are holding the cart handle.',
          ta: 'வண்டியின் பிடியை நீங்கள் பிடிப்பது போல செய்து பாருங்கள்.',
          hi: 'ट्रॉली का हैंडल पकड़ने का अभिनय करें।',
        },
      },
      {
        sceneNumber: 3,
        title: {
          en: 'Finding the Green Apples',
          ta: 'பச்சை ஆப்பிள்களை கண்டுபிடித்தல்',
          hi: 'हरे सेब ढूँढना',
        },
        narration: {
          en: 'Donald points with his index finger: "I see the crisp green apples on the list!"',
          ta: 'டொனால்ட் தன் விரலால் சுட்டிக்காட்டுகிறான்: "பட்டியலில் உள்ள பச்சை ஆப்பிளை கண்டேன்!"',
          hi: 'डोनाल्ड उंगली से इशारा करता है: "मुझे हरे सेब दिख गए!"',
        },
        characterSpeech: {
          en: 'We found all items safely without wandering away!',
          ta: 'எங்கும் தனியாக செல்லாமல் பாதுகாப்பாக அனைத்து பொருட்களையும் வாங்கினோம்!',
          hi: 'हमने बिना भटके सारा सामान सुरक्षित रूप से ले लिया!',
        },
        visualEmoji: '🍏🦆✅',
        sceneBgColor: 'bg-teal-50 border-teal-200',
        visualTags: ['Checklist', 'Safe Grocery', 'Success'],
        actionPrompt: {
          en: 'You are an awesome shopping helper!',
          ta: 'நீங்கள் ஒரு சிறந்த உதவி செய்யும் குழந்தை!',
          hi: 'आप बहुत अच्छे मददगार हैं!',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'Where should Donald keep his hands while walking in the supermarket?',
        ta: 'பல்பொருள் அங்காடியில் நடக்கும் போது டொனால்ட் எங்கு கைகளை வைத்திருக்க வேண்டும்?',
        hi: 'दुकान में चलते समय डोनाल्ड को हाथ कहाँ रखना चाहिए?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'On the shopping cart handle or holding caregiver’s hand',
            ta: 'வண்டியின் கைப்பிடியில் அல்லது பெற்றோரின் கையை பிடித்திருத்தல்',
            hi: 'ट्रॉली के हैंडल पर या माता-पिता का हाथ पकड़कर',
          },
          emoji: '🛒',
          isCorrect: true,
          feedback: {
            en: 'Exactly right! Keeping hands on the cart keeps you safe and close!',
            ta: 'மிகச் சரி! வண்டியை பிடித்திருப்பது பாதுகாப்பானது!',
            hi: 'बिल्कुल सही! हैंडल पकड़ने से हम हमेशा साथ रहते हैं!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Running far away into other aisles alone',
            ta: 'தனியாக அடுத்த சந்துக்குள் ஓடுதல்',
            hi: 'अकेले दूर भाग जाना',
          },
          emoji: '🏃',
          isCorrect: false,
          feedback: {
            en: 'Always stay right next to your parent or cart.',
            ta: 'எப்போதும் பெற்றோர் மற்றும் வண்டியின் அருகிலேயே இருக்க வேண்டும்.',
            hi: 'हमेशा बड़ों के साथ ही रहें।',
          },
        },
      ],
    },
  },
  {
    id: 'story_haircut_salon',
    storyNumber: 5,
    coverEmoji: '✂️',
    themeColor: 'from-purple-500 to-indigo-500',
    characterBuddyId: 'minnie',
    title: {
      en: 'Minnie’s Gentle Haircut Adventure',
      ta: 'மின்னியின் இனிய முடி திருத்தும் அனுபவம்',
      hi: 'मिनी की बाल कटवाने की प्यारी यात्रा',
    },
    summary: {
      en: 'Buzzers and capes can feel ticklish. Minnie learns that haircuts make us feel neat and cool!',
      ta: 'முடி வெட்டும் போது கூச்சமாக இருக்கலாம். முடி திருத்துவது நமக்கு புத்துணர்ச்சி தரும் என்பதை மின்னி அறிகிறாள்.',
      hi: 'बाल कटवाते समय थोड़ी गुदगुदी हो सकती है। मिनी सीखती है कि इससे हम कितने सुंदर दिखते हैं!',
    },
    moralLesson: {
      en: 'Hair does not have feelings; trimming it is painless and keeps us comfortable.',
      ta: 'முடி வெட்டுவது வலிக்காது, அது உடலை சுத்தமாகவும் அழகாகவும் வைக்கும்.',
      hi: 'बाल काटने में कोई दर्द नहीं होता, इससे हम साफ और हल्के महसूस करते हैं।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'The Silky Superhero Cape',
          ta: 'வழுவழுப்பான மேலங்கி அணிதல்',
          hi: 'जादुई रेशमी केप पहनना',
        },
        narration: {
          en: 'Minnie sits on the cozy booster cushion. Stylist snaps on a purple cape: CLICK!',
          ta: 'மின்னி மென்மையான நாற்காலியில் அமர்கிறாள். முடி திருத்துபவர் மேலங்கியை மாட்டுகிறார்!',
          hi: 'मिनी आरामदायक कुर्सी पर बैठती है और जादुई केप पहनती है!',
        },
        characterSpeech: {
          en: 'Tee-hee! Look at my superhero cape! It keeps stray hairs away from my neck.',
          ta: 'ஹிஹி! என் மேலங்கியை பாருங்கள்! அது முடிகள் என் கழுத்தில் விழாமல் தடுக்கும்.',
          hi: 'अरे वाह! यह केप बालों को मेरी गर्दन पर गिरने से बचाता है।',
        },
        visualEmoji: '💇‍♀️🐭✨',
        sceneBgColor: 'bg-purple-50 border-purple-200',
        visualTags: ['Cape', 'Salon Chair', 'Sensory Cape'],
        actionPrompt: {
          en: 'Sit tall and steady like Minnie.',
          ta: 'மின்னி போல நேராக அமருங்கள்.',
          hi: 'मिनी की तरह सीधे बैठें।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'The Gentle Water Spray Mist',
          ta: 'மென்மையான தண்ணீர் தெளிப்பு',
          hi: 'पानी की हल्की फुहार',
        },
        narration: {
          en: 'The stylist sprays a tiny mist of cool water: Pssht pssht! It feels refreshing.',
          ta: 'குளிர்ந்த தண்ணீர் லேசாக தெளிக்கப்படுகிறது: ஷ் ஷ்! அது இதமாக இருக்கிறது.',
          hi: 'बालों पर पानी की हल्की फुहार डाली जाती है: फुश फुश!',
        },
        characterSpeech: {
          en: 'It feels like tiny rain drops on a summer flower!',
          ta: 'மழைத்துளி பூவின் மேல் விழுவது போல இதமாக இருக்கிறது!',
          hi: 'यह फूलों पर बारिश की हल्की बूँदों जैसा लगता है!',
        },
        visualEmoji: '💦🐭🌸',
        sceneBgColor: 'bg-blue-50 border-blue-200',
        visualTags: ['Water Mist', 'Cool Refreshing', 'Calm'],
        actionPrompt: {
          en: 'Close your eyes gently if water tickles.',
          ta: 'தண்ணீர் முகத்தில் படாமல் இருக்க கண்களை மெதுவாக மூடுங்கள்.',
          hi: 'आँखें हल्के से बंद कर लें।',
        },
      },
      {
        sceneNumber: 3,
        title: {
          en: 'Snip Snip and All Done!',
          ta: 'கத்தரித்து முடித்தல் - வெற்றி!',
          hi: 'कट-कट और काम पूरा!',
        },
        narration: {
          en: 'Stylist snips the bangs neatly: SNIP SNIP! Minnie looks in the big mirror with a bow.',
          ta: 'முடி அழகாக திருத்தப்படுகிறது! மின்னி பெரிய கண்ணாடியில் தன் முகத்தை பார்த்து சிரிக்கிறாள்.',
          hi: 'कैंची की कट-कट आवाज़ के साथ बाल कट गए। मिनी आईने में देखकर मुस्कुराती है।',
        },
        characterSpeech: {
          en: 'My hair is so light and fresh now! Look at my pretty red polka dot bow!',
          ta: 'என் தலை இப்போது மிகவும் லேசாக இருக்கிறது! என் சிகப்பு ரிப்பனை பாருங்கள்!',
          hi: 'मेरे बाल कितने हल्के और साफ हो गए! मेरा सुंदर रिबन देखिए!',
        },
        visualEmoji: '🎀🐭🪞',
        sceneBgColor: 'bg-pink-50 border-pink-200',
        visualTags: ['Mirror Smile', 'Fresh Hair', 'Hero Bow'],
        actionPrompt: {
          en: 'Smile in the mirror!',
          ta: 'கண்ணாடியில் பார்த்து புன்னகைக்கவும்!',
          hi: 'आईने में देखकर मुस्कुराएँ!',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'Does getting a haircut hurt our head?',
        ta: 'முடி வெட்டுவது நம் தலையை வலிக்குமா?',
        hi: 'क्या बाल कटवाने से दर्द होता है?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'No, hair has no feelings and haircuts are painless and safe',
            ta: 'இல்லை, முடிக்கு உணர்ச்சி இல்லை. முடி வெட்டுவது வலிக்காது.',
            hi: 'नहीं, बाल काटने में कोई दर्द नहीं होता, यह बिल्कुल सुरक्षित है।',
          },
          emoji: '✨',
          isCorrect: true,
          feedback: {
            en: 'Correct! Haircuts are safe, clean, and make us look neat!',
            ta: 'மிகச் சரி! முடி வெட்டுவது பாதுகாப்பானது மற்றும் உடலை சுத்தமாக வைக்கும்!',
            hi: 'बिल्कुल सही! बाल कटवाने से कोई दर्द नहीं होता!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Yes, like getting pinched by a crab',
            ta: 'ஆம், நண்டு கிள்ளுவது போல வலிக்கும்',
            hi: 'हाँ, बहुत दर्द होता है',
          },
          emoji: '🦀',
          isCorrect: false,
          feedback: {
            en: 'Hair trimming does not hurt at all.',
            ta: 'முடி வெட்டுவது வலி ஏற்படுத்தாது.',
            hi: 'बाल कटवाने से दर्द नहीं होता।',
          },
        },
      ],
    },
  },
  {
    id: 'story_school_bus',
    storyNumber: 6,
    coverEmoji: '🚌',
    themeColor: 'from-amber-500 to-yellow-600',
    characterBuddyId: 'nemo',
    title: {
      en: 'Nemo’s Yellow School Bus Ride',
      ta: 'நீமோவின் பள்ளி பேருந்து பயணம்',
      hi: 'नीमो का स्कूल बस का सफर',
    },
    summary: {
      en: 'Taking the school bus is a great adventure. Nemo fastens his seatbelt and waves hello to the bus driver.',
      ta: 'பள்ளி பேருந்தில் சீட்பெல்ட் அணிந்து ஓட்டுநரிடம் வணக்கம் சொல்லி பயணம் செய்வதை நீமோ காட்டுகிறான்.',
      hi: 'स्कूल बस की यात्रा बहुत मज़ेदार है। नीमो सीटबेल्ट बाँधता है और ड्राइवर को नमस्ते कहता है।',
    },
    moralLesson: {
      en: 'Staying seated with our seatbelt on keeps us safe during the whole bus ride.',
      ta: 'பேருந்து ஓடும்போது சீட்பெல்ட் அணிந்து அமர்ந்திருப்பதே சிறந்த பாதுகாப்பு.',
      hi: 'बस में अपनी सीट पर बैठकर सीटबेल्ट लगाना सबसे सुरक्षित होता है।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'The Bus Driver Waves Hello',
          ta: 'பேருந்து ஓட்டுநருக்கு வணக்கம்',
          hi: 'बस ड्राइवर को नमस्ते',
        },
        narration: {
          en: 'The big yellow bus arrives: HONK HONK! Friendly Driver Bob smiles and waves.',
          ta: 'பெரிய மஞ்சள் பேருந்து வருகிறது! ஓட்டுநர் புன்னகையுடன் கை அசைக்கிறார்.',
          hi: 'पीली बस आ गई: पों पों! ड्राइवर अंकल मुस्कुराकर हाथ हिलाते हैं।',
        },
        characterSpeech: {
          en: 'Good morning Mr. Bob! Thank you for driving us safely!',
          ta: 'காலை வணக்கம் அங்கிள்! எங்களை பாதுகாப்பாக அழைத்துச் செல்வதற்கு நன்றி!',
          hi: 'सुप्रभात अंकल! हमें स्कूल ले जाने के लिए धन्यवाद!',
        },
        visualEmoji: '🚌🐠👋',
        sceneBgColor: 'bg-yellow-50 border-yellow-200',
        visualTags: ['School Bus', 'Polite Greeting', 'Friendly Driver'],
        actionPrompt: {
          en: 'Wave gently with a smile.',
          ta: 'புன்னகையுடன் கை அசைக்கவும்.',
          hi: 'मुस्कुराकर हाथ हिलाएँ।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'Fastening the Click-Clack Seatbelt',
          ta: 'சீட்பெல்ட் மாட்டுதல்: கிளிக்!',
          hi: 'सीटबेल्ट लगाना: क्लिक!',
        },
        narration: {
          en: 'Nemo sits on the cushioned window seat and clicks his seatbelt: CLICK!',
          ta: 'நீமோ ஜன்னல் ஓரம் அமர்ந்து சீட்பெல்ட்டை மாட்டுகிறான்: கிளிக்!',
          hi: 'नीमो खिड़की वाली सीट पर बैठता है और सीटबेल्ट लगाता है: क्लिक!',
        },
        characterSpeech: {
          en: 'Click! Now my body is snug and secure while the bus moves.',
          ta: 'கிளிக்! இப்போது பேருந்து நகரும் போது நான் பாதுகாப்பாக இருக்கிறேன்.',
          hi: 'क्लिक! अब बस चलने पर भी मैं बिल्कुल सुरक्षित हूँ।',
        },
        visualEmoji: '💺🐠🔒',
        sceneBgColor: 'bg-blue-50 border-blue-200',
        visualTags: ['Seatbelt Click', 'Safe Seated', 'Window View'],
        actionPrompt: {
          en: 'Imagine hearing the seatbelt click shut.',
          ta: 'சீட்பெல்ட் லாக் ஆகும் சத்தத்தை கற்பனை செய்து பாருங்கள்.',
          hi: 'सीटबेल्ट की आवाज़ को याद करें।',
        },
      },
      {
        sceneNumber: 3,
        title: {
          en: 'Arriving at School with Friends',
          ta: 'பள்ளியை அடைதல்',
          hi: 'स्कूल पहुँचना',
        },
        narration: {
          en: 'The bus reaches the school gates. Nemo unclicks only when the bus stops completely.',
          ta: 'பேருந்து பள்ளியை அடைகிறது. முழுமையாக நின்ற பிறகே நீமோ பெல்ட்டை கழற்றுகிறான்.',
          hi: 'बस स्कूल पहुँचती है। बस पूरी तरह रुकने पर ही नीमो सीट से उठता है।',
        },
        characterSpeech: {
          en: 'Ready for another happy day of learning and fun!',
          ta: 'இன்றைய மகிழ்ச்சியான பள்ளிப் பாடங்களுக்கு நான் தயார்!',
          hi: 'पढ़ाई और खेल के एक नए दिन के लिए तैयार!',
        },
        visualEmoji: '🏫🐠🎒',
        sceneBgColor: 'bg-emerald-50 border-emerald-200',
        visualTags: ['School Gate', 'Safe Arrival', 'Ready to Learn'],
        actionPrompt: {
          en: 'Have a wonderful day at school!',
          ta: 'பள்ளியில் சிறந்த நாளாக அமைய வாழ்த்துகள்!',
          hi: 'आपका दिन शुभ हो!',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'When should we stand up in a moving school bus?',
        ta: 'நகரும் பள்ளி பேருந்தில் நாம் எப்போது எழுந்து நிற்க வேண்டும்?',
        hi: 'चलती स्कूल बस में हमें कब खड़ा होना चाहिए?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'Never while moving; only when the bus completely stops at school',
            ta: 'நகரும் போது நிற்கக் கூடாது; பேருந்து முழுமையாக நின்ற பிறகே எழ வேண்டும்',
            hi: 'चलती बस में कभी नहीं; बस के पूरी तरह रुकने पर ही उठना चाहिए',
          },
          emoji: '💺',
          isCorrect: true,
          feedback: {
            en: 'Super! Staying seated protects everyone from bumps!',
            ta: 'அருமை! அமர்ந்திருப்பதே பயணத்தை பாதுகாப்பானதாக மாற்றும்!',
            hi: 'बहुत अच्छे! बैठे रहने से हम गिरने से बचते हैं!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Jumping up and dancing in the aisle while moving fast',
            ta: 'பேருந்து வேகமாக போகும் போது குதித்து ஆடுதல்',
            hi: 'चलती बस में कूदना और नाचना',
          },
          emoji: '🛑',
          isCorrect: false,
          feedback: {
            en: 'Always stay buckled in your seat while the bus drives.',
            ta: 'பேருந்து ஓடும் போது எப்போதும் சீட்பெல்ட் அணிந்து அமர வேண்டும்.',
            hi: 'बस चलने पर हमेशा अपनी सीट पर बैठें।',
          },
        },
      ],
    },
  },
  {
    id: 'story_trying_new_food',
    storyNumber: 7,
    coverEmoji: '🥦',
    themeColor: 'from-green-500 to-emerald-600',
    characterBuddyId: 'pooh',
    title: {
      en: 'Winnie’s Tiny Nibble of Green Broccoli',
      ta: 'பூவின் சிறிய ப்ராக்கோலி ருசித்தல்',
      hi: 'पू द्वारा ब्रोकली का एक छोटा निवाला चखना',
    },
    summary: {
      en: 'New foods with different textures can feel scary. Winnie shows how taking one tiny mouse nibble helps our tongue explore!',
      ta: 'புதிய உணவுகளை ஒரேயடியாக சாப்பிடாமல் சிறிய அளவில் தொட்டு ருசிப்பதை பூ காட்டுகிறான்.',
      hi: 'नई चीज़ें खाने में झिझक हो सकती है। पू दिखाता है कि कैसे एक छोटा सा टुकड़ा चखकर स्वाद जाना जाता है!',
    },
    moralLesson: {
      en: 'Trying a tiny mouse nibble of a new food makes us brave and healthy food explorers.',
      ta: 'சிறிய அளவில் புதிய உணவை ருசித்து பார்ப்பது ஆரோக்கியத்திற்கு நல்லது.',
      hi: 'नया खाना थोड़ा सा चखने से हमें नया स्वाद पता चलता है।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'A Green Tiny Tree on the Plate',
          ta: 'தட்டில் ஒரு சிறிய பச்சை மரம் போன்ற உணவு',
          hi: 'थाली में छोटा सा हरा पेड़',
        },
        narration: {
          en: 'Winnie sees a warm steamed broccoli floret on his plate. It looks like a miniature tree!',
          ta: 'பூவின் தட்டில் வேகவைத்த ப்ராக்கோலி இருக்கிறது. அது ஒரு சிறிய மரம் போல உள்ளது!',
          hi: 'पू की थाली में ब्रोकली रखी है, जो छोटे पेड़ जैसी दिखती है!',
        },
        characterSpeech: {
          en: 'Oh bother, it looks very green and bumpy!',
          ta: 'ஆஹா, இது மிகவும் பச்சையாகவும் வித்தியாசமாகவும் இருக்கிறதே!',
          hi: 'अरे, यह तो बहुत हरी और अलग दिख रही है!',
        },
        visualEmoji: '🥦🐻🍽️',
        sceneBgColor: 'bg-emerald-50 border-emerald-200',
        visualTags: ['Broccoli', 'Sensory Plate', 'Curious Look'],
        actionPrompt: {
          en: 'Smell the food gently first.',
          ta: 'உணவின் மணத்தை முதலில் நுகர்ந்து பாருங்கள்.',
          hi: 'खाने की खुशबू महसूस करें।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'The One Tiny Mouse Nibble',
          ta: 'ஒரு சிறிய சுண்டெலி கடித்தல்',
          hi: 'चूहे जैसा एक छोटा सा निवाला',
        },
        narration: {
          en: 'Winnie touches one tiny crumb to the tip of his tongue: Mmm, it is soft and slightly sweet!',
          ta: 'பூ தன் நாக்கின் நுனியால் லேசாக தொட்டுப் பார்க்கிறான்: ஆஹா, இது மென்மையாகவும் சுவையாகவும் இருக்கிறது!',
          hi: 'पू जीभ की नोक से हल्का सा छूकर देखता है: अरे, यह तो मीठी और नरम है!',
        },
        characterSpeech: {
          en: 'Just one tiny bite! That was easy and did not hurt at all!',
          ta: 'ஒரே ஒரு சிறிய சுவைதான்! இது மிகவும் எளிதாக இருந்தது!',
          hi: 'बस एक छोटा सा निवाला! यह तो बहुत आसान था!',
        },
        visualEmoji: '👅🐻🥦',
        sceneBgColor: 'bg-amber-50 border-amber-200',
        visualTags: ['Tiny Taste', 'Soft Texture', 'Food Explorer'],
        actionPrompt: {
          en: 'Praise yourself for trying one small taste.',
          ta: 'ஒரு சிறிய சுவையை முயற்சித்ததற்கு உங்களை பாராட்டிக்கொள்ளுங்கள்.',
          hi: 'एक बार कोशिश करने के लिए खुद को शाबाशी दें।',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'What is the best way to explore a new food on our plate?',
        ta: 'தட்டில் உள்ள புதிய உணவை எவ்வாறு முயற்சித்துப் பார்க்கலாம்?',
        hi: 'थाली में नई चीज़ को चखने का सबसे अच्छा तरीका क्या है?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'Take one tiny mouse nibble or smell it calmly first',
            ta: 'முதலில் மெதுவாக நுகர்ந்து பார்த்து ஒரு சிறிய அளவை ருசித்தல்',
            hi: 'पहले खुशबू लें और फिर चूहे जैसा एक छोटा सा निवाला चखें',
          },
          emoji: '🥦',
          isCorrect: true,
          feedback: {
            en: 'Wonderful! Small bites help our taste buds learn new flavors comfortably!',
            ta: 'அற்புதம்! சிறிய சுவைகள் புதிய உணவை பழக உதவும்!',
            hi: 'बहुत अच्छे! छोटे निवाले से नया स्वाद आसानी से समझ आता है!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Throw the entire plate across the dining room',
            ta: 'தட்டை தரையில் வீசி எறிதல்',
            hi: 'थाली को फेंक देना',
          },
          emoji: '🛑',
          isCorrect: false,
          feedback: {
            en: 'Food stays on our plate and we try polite small tastes.',
            ta: 'உணவை தட்டிலேயே வைத்து சிறிய அளவில் சுவைக்க வேண்டும்.',
            hi: 'खाना थाली में ही रहना चाहिए।',
          },
        },
      ],
    },
  },
  {
    id: 'story_bedtime_calm',
    storyNumber: 8,
    coverEmoji: '🌙',
    themeColor: 'from-indigo-600 to-slate-800',
    characterBuddyId: 'elsa',
    title: {
      en: 'Elsa’s Cozy Bedtime Star Lights',
      ta: 'எல்சாவின் இரவுக் கண் உறங்கும் நேரம்',
      hi: 'एल्सा की मीठी नींद और तारों वाली रात',
    },
    summary: {
      en: 'Turning off screens and dimming lights prepares our brain for magical sweet dreams.',
      ta: 'இரவில் திரைகளை அணைத்து விட்டு விளக்கை குறைப்பது நல்ல ஆழ்ந்த தூக்கத்தை தரும்.',
      hi: 'सोने से पहले स्क्रीन बंद करना और लाइट धीमी करना हमें अच्छी नींद देता है।',
    },
    moralLesson: {
      en: 'Good sleep gives our body super energy for tomorrow’s fun games.',
      ta: 'நல்ல தூக்கம் மறுநாள் நாம் சுறுசுறுப்பாக விளையாட ஆற்றல் தரும்.',
      hi: 'अच्छी नींद से कल के खेल के लिए नई ऊर्जा मिलती है।',
    },
    scenes: [
      {
        sceneNumber: 1,
        title: {
          en: 'Dimming the Bedroom Lights',
          ta: 'படுக்கையறை வெளிச்சத்தை குறைத்தல்',
          hi: 'कमरे की रोशनी धीमी करना',
        },
        narration: {
          en: 'The clock shows 8:30 PM. Elsa turns off bright tablets and switches on a soft warm nightlight.',
          ta: 'இரவு 8:30 மணி. எல்சா திரைகளை அணைத்து மென்மையான இரவு விளக்கை போடுகிறாள்.',
          hi: 'रात के 8:30 बजे हैं। एल्सा स्क्रीन बंद करती है और हल्की नाइट-लाइट जलाती है।',
        },
        characterSpeech: {
          en: 'Time to let our eyes rest from glowing screens and embrace the stars!',
          ta: 'ஒளிரும் திரைகளுக்கு ஓய்வு கொடுத்துவிட்டு விண்மீன்களை ரசிக்கும் நேரம்!',
          hi: 'अब आँखों को स्क्रीन से आराम देने का समय आ गया है!',
        },
        visualEmoji: '🌙❄️🛋️',
        sceneBgColor: 'bg-indigo-950 text-indigo-100 border-indigo-800',
        visualTags: ['Soft Nightlight', 'Screen Off', 'Cozy Warmth'],
        actionPrompt: {
          en: 'Blink your eyes softly.',
          ta: 'உங்கள் கண்களை மெதுவாக சிமிட்டுங்கள்.',
          hi: 'आँखों को धीरे से झपकाएँ।',
        },
      },
      {
        sceneNumber: 2,
        title: {
          en: 'The Weighted Blanket Hug',
          ta: 'கதகதப்பான போர்வையை போர்த்துதல்',
          hi: 'गर्म और आरामदायक कंबल',
        },
        narration: {
          en: 'Elsa pulls up her cozy soft blanket. It feels like a gentle, reassuring hug.',
          ta: 'எல்சா தன் மெல்லிய போர்வையை போர்த்துகிறாள். அது ஒரு பாசமான அணைப்பு போல உள்ளது.',
          hi: 'एल्सा अपना मुलायम कंबल ओढ़ती है। यह एक प्यारे आलिंगन जैसा लगता है।',
        },
        characterSpeech: {
          en: 'Goodnight world. My body is resting, growing, and healing.',
          ta: 'அனைவருக்கும் இனிய இரவு வணக்கம். என் உடல் அமைதியாக ஓய்வெடுக்கிறது.',
          hi: 'शुभ रात्रि! मेरा शरीर अब आराम कर रहा है।',
        },
        visualEmoji: '🛌❄️⭐',
        sceneBgColor: 'bg-slate-900 text-slate-100 border-slate-700',
        visualTags: ['Sweet Dreams', 'Rest', 'Recharge'],
        actionPrompt: {
          en: 'Rest your head and dream happy thoughts.',
          ta: 'தலையை சாய்த்து நல்ல கனவுகளை காணுங்கள்.',
          hi: 'सिर तकिए पर रखें और सुखद नींद लें।',
        },
      },
    ],
    interactiveQuestion: {
      question: {
        en: 'What helps our eyes and brain relax before bedtime?',
        ta: 'இரவில் தூங்குவதற்கு முன் கண்களுக்கும் மூளைக்கும் ஓய்வு தர எது உதவும்?',
        hi: 'सोने से पहले आँखों और दिमाग को आराम देने के लिए क्या करना चाहिए?',
      },
      choices: [
        {
          id: 'c1',
          text: {
            en: 'Turning off bright screens and dimming lights with a warm blanket',
            ta: 'வெளிச்சமான திரைகளை அணைத்துவிட்டு மென்மையான வெளிச்சத்தில் படுத்தல்',
            hi: 'चमकती स्क्रीन बंद करना और धीमी रोशनी में कंबल ओढ़ना',
          },
          emoji: '🌙',
          isCorrect: true,
          feedback: {
            en: 'Yes! Screen rest protects our eyes and brings peaceful sleep!',
            ta: 'ஆம்! திரை ஓய்வு கண்களை பாதுகாத்து ஆழ்ந்த உறக்கத்தை தரும்!',
            hi: 'हाँ! स्क्रीन बंद करने से आँखों को आराम मिलता है और अच्छी नींद आती है!',
          },
        },
        {
          id: 'c2',
          text: {
            en: 'Watching loud action movies in bed until midnight',
            ta: 'நள்ளிரவு வரை சத்தமாக படம் பார்த்தல்',
            hi: 'देर रात तक तेज़ आवाज़ में वीडियो देखना',
          },
          emoji: '🛑',
          isCorrect: false,
          feedback: {
            en: 'Dim lights and calm silence bring the best rest.',
            ta: 'அமைதியான சூழலே சிறந்த உறக்கத்தை தரும்.',
            hi: 'शांत वातावरण में ही अच्छी नींद आती है।',
          },
        },
      ],
    },
  },
];
