import { DoDontItem } from '../types';

export const DOS_AND_DONTS: DoDontItem[] = [
  // =================================================================
  // LEVEL 1: PERSONAL BOUNDARIES & SPACE BUBBLE
  // =================================================================
  {
    id: 'level_1_personal_space',
    levelNumber: 1,
    category: 'personal_space',
    iconEmoji: '🫧',
    themeColor: 'from-emerald-500 to-teal-600',
    title: {
      en: 'Personal Space Bubble',
      ta: 'தனிப்பட்ட இடைவெளி வளையம்',
      hi: 'व्यक्तिगत स्थान का दायरा',
    },
    subtitle: {
      en: 'Keep 1 arm distance and ask before touching',
      ta: 'ஒரு கை இடைவெளி விட்டு நின்று, தொடுவதற்கு முன் கேளுங்கள்',
      hi: 'एक हाथ की दूरी रखें और छूने से पहले पूछें',
    },
    slides: [
      {
        slideNumber: 1,
        type: 'do',
        illustrationKey: 'personal_space_do',
        title: {
          en: 'DO: Keep an Arm’s Distance & Wave',
          ta: 'செய்ய வேண்டியது: ஒரு கை இடைவெளி & கை அசைத்தல்',
          hi: 'करें: एक हाथ की दूरी रखें और हाथ हिलाएँ',
        },
        shortRule: {
          en: 'Stand 1 arm away. Wave gently and ask: "Can I hug you?"',
          ta: 'ஒரு கை தூரத்தில் நில்லுங்கள். கனிவாக கை அசைத்து "நான் உங்களை அணைக்கலாமா?" என்று கேளுங்கள்.',
          hi: 'एक हाथ की दूरी पर खड़े हों। हाथ हिलाएँ और पूछें: "क्या मैं आपको गले लगा सकता हूँ?"',
        },
        visualCue: '📏 Stand 1 Arm Length Away • Wave Politely 👋',
        badgeText: {
          en: 'DO THIS ✅',
          ta: 'செய்ய வேண்டியது ✅',
          hi: 'यह करें ✅',
        },
        badgeColor: 'bg-emerald-600 text-white',
        audioText: {
          en: 'Stand one arm away. Wave gently and ask before touching or hugging.',
          ta: 'ஒரு கை தூரத்தில் நில்லுங்கள். கனிவாக கை அசைத்து அனுமதி கேளுங்கள்.',
          hi: 'एक हाथ की दूरी पर खड़े हों और छूने से पहले अनुमति लें।',
        },
      },
      {
        slideNumber: 2,
        type: 'dont',
        illustrationKey: 'personal_space_dont',
        title: {
          en: 'DON’T: Grab, Push, or Crowd Others',
          ta: 'செய்யக்கூடாதது: அனுமதியின்றி பிடித்திழுக்கவோ தள்ளவோ கூடாது',
          hi: 'न करें: बिना पूछे पकड़ना या धक्का देना',
        },
        shortRule: {
          en: 'Never grab someone’s clothes, hair, or hug without asking first.',
          ta: 'கேட்காமல் மற்றவர்களின் முடி, ஆடை அல்லது உடலை தொடக்கூடாது.',
          hi: 'बिना पूछे किसी के बाल, कपड़े या शरीर को अचानक न छुएँ।',
        },
        visualCue: '🛑 No Sudden Grabbing • No Invading Space 🙅‍♂️',
        badgeText: {
          en: 'DON’T DO THIS 🛑',
          ta: 'செய்யக்கூடாதது 🛑',
          hi: 'यह न करें 🛑',
        },
        badgeColor: 'bg-rose-600 text-white',
        audioText: {
          en: 'Do not grab, push, or crowd people. Everyone has an invisible comfort bubble.',
          ta: 'அனுமதியின்றி யாரையும் பிடிக்கவோ தள்ளவோ வேண்டாம்.',
          hi: 'दूसरों को धक्का न दें और न ही अचानक पकड़ें।',
        },
      },
      {
        slideNumber: 3,
        type: 'compare',
        illustrationKey: 'personal_space_compare',
        title: {
          en: 'Remember the Space Bubble',
          ta: 'இடைவெளி வளையத்தை நினைவில் வையுங்கள்',
          hi: 'व्यक्तिगत दायरे को याद रखें',
        },
        shortRule: {
          en: 'Green bubble = Stand 1 arm away! Everyone feels calm and safe.',
          ta: 'பச்சை வளையம் = ஒரு கை தூரம்! அனைவரும் பாதுகாப்பாக உணர்வார்கள்.',
          hi: 'हरा दायरा = एक हाथ की दूरी! सभी सुरक्षित और शांत महसूस करते हैं।',
        },
        visualCue: '💡 Green = 1 Arm Distance • Red = Too Close',
        badgeText: {
          en: 'KEY LESSON 💡',
          ta: 'முக்கிய பாடம் 💡',
          hi: 'मुख्य सीख 💡',
        },
        badgeColor: 'bg-indigo-600 text-white',
        audioText: {
          en: 'Remember, everyone has a comfort bubble. Keeping an arm distance makes friends happy.',
          ta: 'நினைவில் கொள்ளுங்கள்: ஒரு கை இடைவெளி உங்கள் நண்பர்களுக்கு மகிழ்ச்சி தரும்.',
          hi: 'याद रखें, एक हाथ की दूरी रखने से दोस्त खुश रहते हैं।',
        },
      },
    ],
    doAction: {
      title: {
        en: 'DO: Keep an arm’s distance & ask before hugging',
        ta: 'செய்ய வேண்டியது: ஒரு கை இடைவெளி விட்டு நின்று அனுமதி கேட்கவும்',
        hi: 'करें: एक हाथ की दूरी रखें और गले मिलने से पहले पूछें',
      },
      description: {
        en: 'Everyone has an invisible personal space bubble. Stand one arm-length away. If you want to hug or hold hands, ask first: "Can I give you a hug?"',
        ta: 'ஒவ்வொருவருக்கும் ஒரு கை இடைவெளி தேவைப்படும். யாரையாவது கட்டிப்பிடிக்க விரும்பினால் கேட்டு அனுமதியோடு செய்யுங்கள்.',
        hi: 'हर व्यक्ति के चारों ओर एक सुरक्षित दायरा होता है। एक हाथ की दूरी बनाए रखें और अनुमति लें।',
      },
      emoji: '📏',
    },
    dontAction: {
      title: {
        en: "DON'T: Touch, grab, or push other people without permission",
        ta: 'செய்யக்கூடாதது: அனுமதியின்றி மற்றவர்களை தொடுதல் அல்லது தள்ளுதல்',
        hi: 'न करें: बिना पूछे किसी को छूना या धक्का देना',
      },
      description: {
        en: 'Do not touch other people’s hair, face, or clothes unexpectedly. Touching others without asking can make them feel startled or unhappy.',
        ta: 'அனுமதியின்றி மற்றவர்களின் தலைமுடி அல்லது உடைகளை தொடுவது அவர்களை அச்சுறுத்தும்.',
        hi: 'किसी के बाल या चेहरे को अचानक न छुएँ। यह दूसरों को असहज कर सकता है।',
      },
      emoji: '🛑',
    },
    parentAlertTip: {
      en: 'Teach children the "Hula-Hoop" concept — imagining an invisible ring of comfort around themselves and others.',
      ta: 'குழந்தைகளுக்கு தங்களை சுற்றியுள்ள "பாதுகாப்பு வளையம்" பற்றிய விழிப்புணர்வை கற்பியுங்கள்.',
      hi: 'बच्चे को समझाएँ कि हर किसी का अपना दायरा होता है जिसका सम्मान करना चाहिए।',
    },
    interactiveCheck: {
      scenario: {
        en: 'You want to say hello to a friend at school. What is the kindest and safest way?',
        ta: 'பள்ளியில் ஒரு நண்பரிடம் வணக்கம் சொல்ல விரும்பினால் நீங்கள் என்ன செய்ய வேண்டும்?',
        hi: 'कक्षा में किसी दोस्त से नमस्ते कहना हो, तो सबसे सही तरीका क्या है?',
      },
      choices: [
        {
          id: 'choice_1',
          text: {
            en: 'Stand 1 arm away, smile, and wave your hand 👋',
            ta: 'ஒரு கை இடைவெளியில் நின்று, புன்னகைத்து கை அசைப்பது 👋',
            hi: 'एक हाथ की दूरी पर खड़े होकर मुस्कुराएँ और हाथ हिलाएँ 👋',
          },
          emoji: '👋',
          isCorrect: true,
          feedback: {
            en: 'Perfect! Waving politely from an arm distance respects their comfort bubble!',
            ta: 'மிகச் சிறப்பு! ஒரு கை தூரத்தில் இருந்து கை அசைப்பது மிகச் சிறந்த நற்பண்பு!',
            hi: 'बहुत बढ़िया! दूरी बनाकर हाथ हिलाना सबसे अच्छा और सुरक्षित तरीका है!',
          },
        },
        {
          id: 'choice_2',
          text: {
            en: 'Run up and grab their shirt tightly without saying anything',
            ta: 'ஓடிவந்து பேசாமல் அவர்கள் சட்டையை பிடித்திழுப்பது',
            hi: 'अचानक दौड़कर उनकी कमीज़ पकड़ लेना',
          },
          emoji: '🙅‍♂️',
          isCorrect: false,
          feedback: {
            en: 'Let’s remember: Sudden grabbing startles our friends. Stand an arm away and wave!',
            ta: 'நினைவில் கொள்ளுங்கள்: திடீரென பிடிப்பது பயமுறுத்தும். தூரத்தில் நின்று கை அசைப்போம்!',
            hi: 'याद रखें: अचानक पकड़ना दोस्त को डरा सकता है। दूर से हाथ हिलाएँ!',
          },
        },
      ],
    },
  },

  // =================================================================
  // LEVEL 2: CLASSROOM & SCHOOL RULES
  // =================================================================
  {
    id: 'level_2_classroom_rules',
    levelNumber: 2,
    category: 'classroom_school',
    iconEmoji: '🏫',
    themeColor: 'from-sky-500 to-blue-600',
    title: {
      en: 'Classroom & School Manners',
      ta: 'வகுப்பறை நற்பண்புகள் & விதிகள்',
      hi: 'कक्षा और स्कूल के नियम',
    },
    subtitle: {
      en: 'Raise hand to speak and use quiet walking feet',
      ta: 'பேசுவதற்கு முன் கையை உயர்த்துங்கள் & மெதுவாக நடங்கள்',
      hi: 'बोलने से पहले हाथ उठाएँ और शांत रहें',
    },
    slides: [
      {
        slideNumber: 1,
        type: 'do',
        illustrationKey: 'classroom_do',
        title: {
          en: 'DO: Raise Hand & Wait Your Turn',
          ta: 'செய்ய வேண்டியது: கையை உயர்த்தி பொறுமையாக காத்திருங்கள்',
          hi: 'करें: हाथ उठाएँ और अपनी बारी का इंतज़ार करें',
        },
        shortRule: {
          en: 'Sit quietly, raise your hand, and wait for the teacher to call you.',
          ta: 'அமைதியாக அமர்ந்து, கையை உயர்த்தி ஆசிரியர் அழைக்கும் வரை காத்திருங்கள்.',
          hi: 'शांत बैठें, हाथ उठाएँ और शिक्षक द्वारा नाम लेने की प्रतीक्षा करें।',
        },
        visualCue: '✋ Raise Hand • Sit Calmly at Desk 📚',
        badgeText: {
          en: 'DO THIS ✅',
          ta: 'செய்ய வேண்டியது ✅',
          hi: 'यह करें ✅',
        },
        badgeColor: 'bg-sky-600 text-white',
        audioText: {
          en: 'Raise your hand when you have a question. Wait calmly for the teacher.',
          ta: 'கேள்வி கேட்க விரும்பினால் கையை உயர்த்துங்கள். ஆசிரியர் அழைக்கும் வரை பொறுமையாக இருங்கள்.',
          hi: 'प्रश्न पूछने के लिए हाथ उठाएँ और शिक्षक के बोलने का इंतज़ार करें।',
        },
      },
      {
        slideNumber: 2,
        type: 'dont',
        illustrationKey: 'classroom_dont',
        title: {
          en: 'DON’T: Shout Out or Run Around',
          ta: 'செய்யக்கூடாதது: சத்தமாக கத்துவதோ வகுப்பில் ஓடுவதோ கூடாது',
          hi: 'न करें: ज़ोर से चिल्लाना या कक्षा में दौड़ना',
        },
        shortRule: {
          en: 'Never shout over the teacher or run across the classroom.',
          ta: 'ஆசிரியர் பேசும்போது சத்தமாக கத்தவோ குறுக்கிடவோ வேண்டாம்.',
          hi: 'शिक्षक के बोलते समय बीच में न चिल्लाएँ और न ही दौड़ें।',
        },
        visualCue: '🛑 No Shouting • No Running Inside 🏃❌',
        badgeText: {
          en: 'DON’T DO THIS 🛑',
          ta: 'செய்யக்கூடாதது 🛑',
          hi: 'यह न करें 🛑',
        },
        badgeColor: 'bg-rose-600 text-white',
        audioText: {
          en: 'Do not shout out loud or run inside. It disturbs the other learners.',
          ta: 'வகுப்பறையில் சத்தமாக கத்தவோ ஓடவோ கூடாது.',
          hi: 'कक्षा में चिल्लाना या दौड़ना मना है।',
        },
      },
      {
        slideNumber: 3,
        type: 'compare',
        illustrationKey: 'classroom_compare',
        title: {
          en: 'Quiet Hands Make Calm Classes',
          ta: 'அமைதியான கைகள் வகுப்பறையை மகிழ்விக்கும்',
          hi: 'शांत हाथ कक्षा को सुखद बनाते हैं',
        },
        shortRule: {
          en: 'Raise hand = Everyone gets a turn to speak nicely!',
          ta: 'கை உயர்த்துதல் = அனைவருக்கும் சமமான பேசும் வாய்ப்பு கிடைக்கும்!',
          hi: 'हाथ उठाना = सबको अपनी बात कहने का मौका मिलता है!',
        },
        visualCue: '💡 Raise Hand = Polite • Shouting = Noise',
        badgeText: {
          en: 'KEY LESSON 💡',
          ta: 'முக்கிய பாடம் 💡',
          hi: 'मुख्य सीख 💡',
        },
        badgeColor: 'bg-blue-600 text-white',
        audioText: {
          en: 'Quiet hands and raising your hand makes school fun and easy for everyone.',
          ta: 'அமைதியான நற்பண்புகள் வகுப்பறையை மகிழ்ச்சியாக மாற்றும்.',
          hi: 'हाथ उठाकर बात करने से कक्षा का माहौल बहुत अच्छा रहता है।',
        },
      },
    ],
    doAction: {
      title: {
        en: 'DO: Raise hand and wait for your turn to speak',
        ta: 'செய்ய வேண்டியது: கையை உயர்த்தி பேசும் முறைக்காக காத்திருக்கவும்',
        hi: 'करें: हाथ उठाएँ और अपनी बारी का इंतज़ार करें',
      },
      description: {
        en: 'In school or group settings, raising your hand shows respect and gives everyone a peaceful turn to share their thoughts.',
        ta: 'வகுப்பறையில் கையை உயர்த்தி பேசுவது நல்ல ஒழுக்கமாகும்.',
        hi: 'कक्षा में हाथ उठाकर अपनी बात कहना अनुशासन का प्रतीक है।',
      },
      emoji: '✋',
    },
    dontAction: {
      title: {
        en: "DON'T: Shout out loud or interrupt when others are talking",
        ta: 'செய்யக்கூடாதது: சத்தமாக கத்துவது அல்லது மற்றவர்கள் பேசும்போது குறுக்கிடுவது',
        hi: 'न करें: ज़ोर से चिल्लाना या दूसरों की बात काटना',
      },
      description: {
        en: 'Shouting can hurt sensitive ears and makes it hard for teachers and friends to hear.',
        ta: 'சத்தமாக கத்துவது பிறருக்கு தொந்தரவு அளிக்கும்.',
        hi: 'चिल्लाने से दूसरों को परेशानी होती है।',
      },
      emoji: '📢',
    },
    parentAlertTip: {
      en: 'Practice the "Hand-Raise Game" at home during dinnertime discussions.',
      ta: 'வீட்டில் பேசும்போது கையை உயர்த்தி பேசும் பழக்கத்தை விளையாட்டாக பழக்குங்கள்.',
      hi: 'घर पर भोजन के समय हाथ उठाकर बात करने का अभ्यास करवाएँ।',
    },
    interactiveCheck: {
      scenario: {
        en: 'The teacher asks a question, and you know the right answer. What should you do?',
        ta: 'ஆசிரியர் ஒரு கேள்வி கேட்கிறார், உங்களுக்கு விடை தெரியும். நீங்கள் என்ன செய்ய வேண்டும்?',
        hi: 'शिक्षक ने एक प्रश्न पूछा और आपको उत्तर आता है। आप क्या करेंगे?',
      },
      choices: [
        {
          id: 'choice_1',
          text: {
            en: 'Raise your hand quietly and wait for the teacher to call your name ✋',
            ta: 'அமைதியாக கையை உயர்த்தி ஆசிரியர் பெயர் அழைக்கும் வரை காத்திருப்பது ✋',
            hi: 'शांति से हाथ उठाएँ और शिक्षक द्वारा नाम पुकारे जाने का इंतज़ार करें ✋',
          },
          emoji: '✋',
          isCorrect: true,
          feedback: {
            en: 'Superstar! Raising your hand shows excellent school manners!',
            ta: 'அற்புதம்! கையை உயர்த்துவது மிகச் சிறந்த மாணவர் நற்பண்பு!',
            hi: 'शानदार! हाथ उठाना बहुत अच्छी आदत है!',
          },
        },
        {
          id: 'choice_2',
          text: {
            en: 'Jump on your chair and shout the answer as loud as possible',
            ta: 'நாற்காலியில் ஏறி நின்று மிக சத்தமாக கத்துவது',
            hi: 'कुर्सी पर खड़े होकर ज़ोर-ज़ोर से चिल्लाना',
          },
          emoji: '📢',
          isCorrect: false,
          feedback: {
            en: 'Let’s practice: Stay seated and raise your hand gently.',
            ta: 'நினைவில் வையுங்கள்: அமைதியாக அமர்ந்து கையை உயர்த்துவோம்.',
            hi: 'याद रखें: आराम से बैठकर हाथ उठाना सही तरीका है।',
          },
        },
      ],
    },
  },

  // =================================================================
  // LEVEL 3: MEALTIME & TABLE ETIQUETTE
  // =================================================================
  {
    id: 'level_3_mealtime_etiquette',
    levelNumber: 3,
    category: 'mealtime_etiquette',
    iconEmoji: '🍽️',
    themeColor: 'from-amber-500 to-orange-600',
    title: {
      en: 'Mealtime & Table Etiquette',
      ta: 'உணவு மேஜை நற்பண்புகள்',
      hi: 'भोजन के समय के अच्छे नियम',
    },
    subtitle: {
      en: 'Sit politely, use spoons, and chew with mouth closed',
      ta: 'அமர்ந்து உண்ணுங்கள், கரண்டியை பயன்படுத்துங்கள் & மெதுவாக மெல்லுங்கள்',
      hi: 'आराम से बैठें, चम्मच का उपयोग करें और मुँह बंद करके चबाएँ',
    },
    slides: [
      {
        slideNumber: 1,
        type: 'do',
        illustrationKey: 'mealtime_do',
        title: {
          en: 'DO: Chew With Mouth Closed & Sit Down',
          ta: 'செய்ய வேண்டியது: வாயை மூடி மெல்லுதல் & அமர்ந்து உண்ணுதல்',
          hi: 'करें: मुँह बंद करके चबाएँ और बैठकर खाएँ',
        },
        shortRule: {
          en: 'Sit at the dining table, use a spoon/fork, and keep food on your own plate.',
          ta: 'உணவு மேஜையில் அமர்ந்து, கரண்டியை பயன்படுத்தி அமைதியாக சாப்பிடுங்கள்.',
          hi: 'मेज़ पर बैठें, चम्मच का प्रयोग करें और आराम से भोजन करें।',
        },
        visualCue: '🥄 Use Utensils • Chew Politely 🥗',
        badgeText: {
          en: 'DO THIS ✅',
          ta: 'செய்ய வேண்டியது ✅',
          hi: 'यह करें ✅',
        },
        badgeColor: 'bg-amber-600 text-white',
        audioText: {
          en: 'Sit down for meals. Use your spoon and chew with your mouth closed.',
          ta: 'உணவை அமர்ந்து உண்ணுங்கள். வாயை மூடி மெதுவாக மெல்லுங்கள்.',
          hi: 'भोजन हमेशा बैठकर करें और मुँह बंद करके चबाएँ।',
        },
      },
      {
        slideNumber: 2,
        type: 'dont',
        illustrationKey: 'mealtime_dont',
        title: {
          en: 'DON’T: Throw Food or Grab Others’ Plates',
          ta: 'செய்யக்கூடாதது: உணவை வீசுவதோ மற்றவர் தட்டில் எடுப்பதோ கூடாது',
          hi: 'न करें: खाना फेंकना या दूसरों की थाली से उठाना',
        },
        shortRule: {
          en: 'Never throw food, play with drinks, or reach into others’ plates.',
          ta: 'உணவை வீசவோ, கீழே சிந்தவோ அல்லது பிறர் உணவை பறிக்கவோ வேண்டாம்.',
          hi: 'खाना कभी न फेंकें और न ही दूसरों की थाली से बिना पूछे लें।',
        },
        visualCue: '🛑 No Throwing Food • No Spilling 🍝❌',
        badgeText: {
          en: 'DON’T DO THIS 🛑',
          ta: 'செய்யக்கூடாதது 🛑',
          hi: 'यह न करें 🛑',
        },
        badgeColor: 'bg-rose-600 text-white',
        audioText: {
          en: 'Do not throw food or touch other people’s food without asking.',
          ta: 'உணவை வீசவோ விளையாடவோ கூடாது.',
          hi: 'खाने की चीज़ों को कभी न फेंकें।',
        },
      },
      {
        slideNumber: 3,
        type: 'compare',
        illustrationKey: 'mealtime_compare',
        title: {
          en: 'Happy & Clean Table Manners',
          ta: 'மகிழ்ச்சியான தூய்மை உணவு பழக்கம்',
          hi: 'स्वच्छ और सुखद भोजन',
        },
        shortRule: {
          en: 'Using spoon + sitting nicely = Yummy and clean meal for you!',
          ta: 'கரண்டி + அமைதியாக அமருதல் = சுவையான தூய்மையான உணவு!',
          hi: 'चम्मच से खाना + शांति से बैठना = सुखद भोजन!',
        },
        visualCue: '💡 Polite Eating = Clean Shirt & Happy Tummy',
        badgeText: {
          en: 'KEY LESSON 💡',
          ta: 'முக்கிய பாடம் 💡',
          hi: 'मुख्य सीख 💡',
        },
        badgeColor: 'bg-amber-700 text-white',
        audioText: {
          en: 'Good table manners keep our clothes clean and make eating joyful.',
          ta: 'நல்ல உணவு பழக்கம் நம்மை எப்போதும் சுத்தமாகவும் ஆரோக்கியமாகவும் வைக்கும்.',
          hi: 'अच्छे तरीके से भोजन करने से कपड़े साफ रहते हैं और पेट खुश रहता है।',
        },
      },
    ],
    doAction: {
      title: {
        en: 'DO: Sit at table, chew quietly, and use a napkin',
        ta: 'செய்ய வேண்டியது: மேஜையில் அமர்ந்து, வாயை மூடி மென்று உண்பது',
        hi: 'करें: मेज़ पर बैठें, आराम से चबाएँ और नैपकिन का उपयोग करें',
      },
      description: {
        en: 'Eating calmly with small bites helps digestion and prevents choking.',
        ta: 'சிறிய அளவில் எடுத்து அமைதியாக உண்பது செரிமானத்திற்கு உதவும்.',
        hi: 'छोटे-छोटे निवाले लेकर चबाना स्वास्थ्य के लिए अच्छा होता है।',
      },
      emoji: '🥗',
    },
    dontAction: {
      title: {
        en: "DON'T: Spill, throw food, or grab from someone else's plate",
        ta: 'செய்யக்கூடாதது: உணவை வீசுவது அல்லது மற்றவர் உணவை பிடுங்குவது',
        hi: 'न करें: खाना गिराना, फेंकना या दूसरों की थाली से झपटना',
      },
      description: {
        en: 'Food is for eating safely, not for throwing or playing.',
        ta: 'உணவு உண்பதற்கே, விளையாடவோ வீசவோ அல்ல.',
        hi: 'खाना खाने के लिए है, फेंकने या खेलने के लिए नहीं।',
      },
      emoji: '🚫',
    },
    parentAlertTip: {
      en: 'Use weighted placemats or suction bowls to support fine-motor confidence.',
      ta: 'குழந்தைகள் எளிதாக உண்ண வசதியான தட்டுகளையும் கரண்டிகளையும் கொடுங்கள்.',
      hi: 'बच्चे की सुविधा के लिए आसान बर्तनों का उपयोग करें।',
    },
    interactiveCheck: {
      scenario: {
        en: 'You are having lunch with your family. How should you eat your food?',
        ta: 'குடும்பத்துடன் மதிய உணவு சாப்பிடும் போது நீங்கள் எவ்வாறு உண்ண வேண்டும்?',
        hi: 'परिवार के साथ खाना खाते समय आपको कैसे खाना चाहिए?',
      },
      choices: [
        {
          id: 'choice_1',
          text: {
            en: 'Sit in your chair, use your spoon, and chew with mouth closed 🥄',
            ta: 'நாற்காலியில் அமர்ந்து, கரண்டியை பயன்படுத்தி வாயை மூடி மெல்லுதல் 🥄',
            hi: 'कुर्सी पर बैठें, चम्मच से खाएँ और मुँह बंद करके चबाएँ 🥄',
          },
          emoji: '🥄',
          isCorrect: true,
          feedback: {
            en: 'Great job! Eating politely makes family meals enjoyable!',
            ta: 'அருமை! நல்ல உணவு பழக்கத்தை கடைபிடிக்கிறீர்கள்!',
            hi: 'बहुत अच्छे! ऐसे खाना खाने से सब खुश होते हैं!',
          },
        },
        {
          id: 'choice_2',
          text: {
            en: 'Throw rice at your brother and run around the room',
            ta: 'உணவை மற்றவர்கள் மீது வீசி அறையை சுற்றி ஓடுவது',
            hi: 'चावल फेंकना और कमरे में इधर-उधर भागना',
          },
          emoji: '🍝',
          isCorrect: false,
          feedback: {
            en: 'Remember: Food stays on our plate. Sit nicely and enjoy your meal!',
            ta: 'நினைவில் வையுங்கள்: உணவை வீசக்கூடாது. அமைதியாக அமர்வோம்!',
            hi: 'याद रखें: खाना थाली में रहना चाहिए, शांति से बैठें!',
          },
        },
      ],
    },
  },

  // =================================================================
  // LEVEL 4: EMOTION REGULATION & CALMING HABITS
  // =================================================================
  {
    id: 'level_4_emotional_calm',
    levelNumber: 4,
    category: 'emotional_calm',
    iconEmoji: '🍃',
    themeColor: 'from-teal-500 to-emerald-600',
    title: {
      en: 'Emotional Regulation & Calm Down',
      ta: 'உணர்ச்சிக் கட்டுப்பாடு & அமைதி வழிகள்',
      hi: 'भावनाओं पर नियंत्रण और शांत होने के तरीके',
    },
    subtitle: {
      en: 'Take deep belly breaths or ask for a sensory break',
      ta: 'ஆழமாக மூச்சை இழுங்கள் அல்லது அமைதி இடைவேளை கேளுங்கள்',
      hi: 'गहरी सांस लें और शांत जगह पर कुछ देर आराम करें',
    },
    slides: [
      {
        slideNumber: 1,
        type: 'do',
        illustrationKey: 'calm_do',
        title: {
          en: 'DO: Deep Breaths & Ask for a Break',
          ta: 'செய்ய வேண்டியது: ஆழமான மூச்சு & அமைதி இடைவேளை',
          hi: 'करें: गहरी सांस लें और ब्रेक माँगें',
        },
        shortRule: {
          en: 'Breathe like a balloon: In (1-2-3-4)... Out (1-2-3-4). Hug a soft cushion.',
          ta: 'பலூன் போல மூச்சை இழுத்து விடுங்கள். மென்மையான தலையணையை அணையுங்கள்.',
          hi: 'गुब्बारे की तरह सांस अंदर लें और बाहर छोड़ें। तकिए को गले लगाएँ।',
        },
        visualCue: '🌬️ Balloon Breathing • Ask for Calm Time 🍃',
        badgeText: {
          en: 'DO THIS ✅',
          ta: 'செய்ய வேண்டியது ✅',
          hi: 'यह करें ✅',
        },
        badgeColor: 'bg-teal-600 text-white',
        audioText: {
          en: 'When you feel angry or overwhelmed, take deep breaths and ask for a quiet break.',
          ta: 'கோபம் அல்லது பயம் வந்தால், ஆழமாக மூச்சை இழுத்து அமைதி இடைவேளை கேளுங்கள்.',
          hi: 'जब गुस्सा आए, तो गहरी सांस लें और कुछ देर शांत बैठें।',
        },
      },
      {
        slideNumber: 2,
        type: 'dont',
        illustrationKey: 'calm_dont',
        title: {
          en: 'DON’T: Hit, Scream, or Throw Things',
          ta: 'செய்யக்கூடாதது: அடிப்பது, கத்துவது அல்லது பொருட்களை வீசுவது',
          hi: 'न करें: मारना, चिल्लाना या चीजें फेंकना',
        },
        shortRule: {
          en: 'Never hit yourself or others, slam doors, or break toys when upset.',
          ta: 'கோபத்தில் யாரையும் அடிக்கவோ, கதவை அடிக்கவோ, பொருட்களை உடைக்கவோ கூடாது.',
          hi: 'गुस्से में किसी को न मारें और न ही सामान तोड़ें।',
        },
        visualCue: '🛑 No Hitting • No Breaking Objects 📦❌',
        badgeText: {
          en: 'DON’T DO THIS 🛑',
          ta: 'செய்யக்கூடாதது 🛑',
          hi: 'यह न करें 🛑',
        },
        badgeColor: 'bg-rose-600 text-white',
        audioText: {
          en: 'Do not hit, scream, or throw objects. It is okay to be upset, but keep hands gentle.',
          ta: 'பொருட்களை வீசவோ கத்தவோ வேண்டாம். கைகளை மென்மையாக வைத்திருப்போம்.',
          hi: 'चीजें न फेंकें और शांत होने का प्रयास करें।',
        },
      },
      {
        slideNumber: 3,
        type: 'compare',
        illustrationKey: 'calm_compare',
        title: {
          en: 'Gentle Hands, Peaceful Mind',
          ta: 'மென்மையான கைகள், அமைதியான மனம்',
          hi: 'शांत हाथ, शांत मन',
        },
        shortRule: {
          en: 'Feelings come and go like clouds. Deep breaths help you feel happy again!',
          ta: 'உணர்வுகள் மேகங்கள் போன்றவை. ஆழமான மூச்சு உங்களை மீண்டும் புத்துணர்ச்சியாக்கும்!',
          hi: 'गहरी सांसें लेने से गुस्सा शांत हो जाता है और मन खुश होता है!',
        },
        visualCue: '💡 Breathe = Peace • Hitting = Hurts',
        badgeText: {
          en: 'KEY LESSON 💡',
          ta: 'முக்கிய பாடம் 💡',
          hi: 'मुख्य सीख 💡',
        },
        badgeColor: 'bg-emerald-600 text-white',
        audioText: {
          en: 'Taking deep breaths and asking for help is the brave and safe way to calm down.',
          ta: 'ஆழமாக மூச்சு விடுவது உங்களை மிக விரைவாக அமைதிப்படுத்தும்.',
          hi: 'गहरी सांस लेना और मदद माँगना सबसे अच्छा तरीका है।',
        },
      },
    ],
    doAction: {
      title: {
        en: 'DO: Practice 4-count breathing & use calming sensory tools',
        ta: 'செய்ய வேண்டியது: 4-வினாடி மூச்சு பயிற்சி & அமைதிப் பொருட்களை பயன்படுத்துதல்',
        hi: 'करें: गहरी सांस लें और शांत करने वाले खिलौनों का प्रयोग करें',
      },
      description: {
        en: 'When feelings get big, put hands on tummy, breathe slowly, or hug a soft weighted plush.',
        ta: 'பயம் அல்லது கோபம் வரும்போது வயிற்றில் கை வைத்து மெதுவாக மூச்சு விடுங்கள்.',
        hi: 'जब तेज गुस्सा आए, तो पेट पर हाथ रखकर गहरी सांस लें।',
      },
      emoji: '🌬️',
    },
    dontAction: {
      title: {
        en: "DON'T: Throw objects, slam doors, or hurt yourself/others",
        ta: 'செய்யக்கூடாதது: பொருட்களை எறிவது அல்லது பிறரை காயப்படுத்துவது',
        hi: 'न करें: चीजें फेंकना, दरवाजे पटकना या खुद को चोट पहुँचाना',
      },
      description: {
        en: 'Throwing hard items can break things and make loud noises that increase panic.',
        ta: 'பொருட்களை வீசுவது சத்தத்தை உண்டாக்கி பயத்தை அதிகரிக்கும்.',
        hi: 'सामान फेंकने से नुकसान हो सकता है।',
      },
      emoji: '📦',
    },
    parentAlertTip: {
      en: 'Create a designated "Cozy Corner" with soft pillows and noise-canceling headphones.',
      ta: 'வீட்டில் ஒரு "அமைதி மூலை" உருவாக்கி தலையணைகள் வைத்து கொடுங்கள்.',
      hi: 'घर पर एक शांत कोना बनाएँ जहाँ बच्चा आराम से बैठ सके।',
    },
    interactiveCheck: {
      scenario: {
        en: 'You feel very frustrated because a game didn’t go your way. What can help you calm down?',
        ta: 'விளையாட்டு நீங்கள் நினைத்தபடி செல்லாததால் கோபம் வருகிறது. உங்களை அமைதிப்படுத்த என்ன செய்ய வேண்டும்?',
        hi: 'खेल में हारने पर आपको गुस्सा आ रहा है। शांत होने के लिए क्या करें?',
      },
      choices: [
        {
          id: 'choice_1',
          text: {
            en: 'Take 5 slow balloon breaths and say: "I need a 2-minute break please" 🌬️',
            ta: '5 முறை மெதுவாக மூச்சை இழுத்து: "எனக்கு 2 நிமிடம் ஓய்வு வேண்டும்" என்று கூறுதல் 🌬️',
            hi: '५ बार गहरी सांस लें और कहें: "मुझे २ मिनट का ब्रेक चाहिए" 🌬️',
          },
          emoji: '🌬️',
          isCorrect: true,
          feedback: {
            en: 'Outstanding! Deep breathing puts your superhero brain back in control!',
            ta: 'அற்புதம்! ஆழமான மூச்சு உங்கள் மனதை அமைதிப்படுத்தும்!',
            hi: 'बहुत अच्छे! गहरी सांस लेने से गुस्सा तुरंत शांत होता है!',
          },
        },
        {
          id: 'choice_2',
          text: {
            en: 'Throw the tablet on the floor and yell loudly',
            ta: 'பொருட்களை தரையில் வீசி சத்தமாக கத்துவது',
            hi: 'टैबलेट को ज़मीन पर फेंकना और चिल्लाना',
          },
          emoji: '💥',
          isCorrect: false,
          feedback: {
            en: 'Remember: Throwing breaks toys. Take deep belly breaths instead!',
            ta: 'நினைவில் கொள்ளுங்கள்: பொருட்களை எறியக்கூடாது. ஆழமாக மூச்சு விடுவோம்!',
            hi: 'याद रखें: चीजें फेंकने से टूट जाती हैं। गहरी सांस लें!',
          },
        },
      ],
    },
  },

  // =================================================================
  // LEVEL 5: SHARING & SOCIAL PLAY
  // =================================================================
  {
    id: 'level_5_social_sharing',
    levelNumber: 5,
    category: 'social_sharing',
    iconEmoji: '🧸',
    themeColor: 'from-pink-500 to-purple-600',
    title: {
      en: 'Sharing & Taking Turns',
      ta: 'பகிர்ந்து கொள்ளுதல் & முறை வைத்து விளையாடுதல்',
      hi: 'खिलौने बांटना और बारी-बारी से खेलना',
    },
    subtitle: {
      en: 'Take turns with toys and ask kindly: "Can I play next?"',
      ta: 'பொம்மைகளை பகிர்ந்து முறை வைத்து விளையாடுங்கள்',
      hi: 'खिलौनों को बारी-बारी से खेलें और प्यार से पूछें',
    },
    slides: [
      {
        slideNumber: 1,
        type: 'do',
        illustrationKey: 'sharing_do',
        title: {
          en: 'DO: Take Turns & Use a Timer',
          ta: 'செய்ய வேண்டியது: முறை வைத்து விளையாடுதல் & கடிகாரம் வைத்தல்',
          hi: 'करें: बारी-बारी से खेलें और टाइमर का उपयोग करें',
        },
        shortRule: {
          en: 'Play for 3 minutes, then hand the toy happily to your friend: "Your turn now!"',
          ta: 'சிறிது நேரம் விளையாடிவிட்டு "இப்போது உன் முறை!" என நண்பரிடம் கொடுங்கள்.',
          hi: 'कुछ देर खेलें और फिर दोस्त को दें: "अब आपकी बारी!"',
        },
        visualCue: '🤝 Share Toys • Friendly Turn-Taking 🧸',
        badgeText: {
          en: 'DO THIS ✅',
          ta: 'செய்ய வேண்டியது ✅',
          hi: 'यह करें ✅',
        },
        badgeColor: 'bg-pink-600 text-white',
        audioText: {
          en: 'Sharing toys and waiting for your turn makes playing with friends so much fun.',
          ta: 'பொம்மைகளை பகிர்ந்து விளையாடுவது புதிய நண்பர்களை உருவாக்கும்.',
          hi: 'खिलौने बांटकर खेलने से दोस्ती मजबूत होती है।',
        },
      },
      {
        slideNumber: 2,
        type: 'dont',
        illustrationKey: 'sharing_dont',
        title: {
          en: 'DON’T: Snatch Toys or Refuse to Share',
          ta: 'செய்யக்கூடாதது: பொம்மையை பறிப்பதோ கொடுக்க மறுப்பதோ கூடாது',
          hi: 'न करें: खिलौने छीनना या देने से मना करना',
        },
        shortRule: {
          en: 'Never grab a toy directly from a friend’s hands or push them away.',
          ta: 'நண்பரின் கையில் இருக்கும் பொம்மையை பலவந்தமாக பிடுங்கக்கூடாது.',
          hi: 'दोस्त के हाथ से खिलौना कभी न छीनें।',
        },
        visualCue: '🛑 No Snatching • No Hoarding Toys 🚫',
        badgeText: {
          en: 'DON’T DO THIS 🛑',
          ta: 'செய்யக்கூடாதது 🛑',
          hi: 'यह न करें 🛑',
        },
        badgeColor: 'bg-rose-600 text-white',
        audioText: {
          en: 'Do not snatch toys. If someone is playing, ask politely: "Can I play after you?"',
          ta: 'பொம்மைகளை பறிக்க வேண்டாம். கனிவாக கேளுங்கள்.',
          hi: 'खिलौने न छीनें, प्यार से अपनी बारी का इंतज़ार करें।',
        },
      },
      {
        slideNumber: 3,
        type: 'compare',
        illustrationKey: 'sharing_compare',
        title: {
          en: 'Sharing Makes Best Friends',
          ta: 'பகிர்வு சிறந்த நண்பர்களை உருவாக்கும்',
          hi: 'बांटने से पक्के दोस्त बनते हैं',
        },
        shortRule: {
          en: 'Taking turns means both of you get to have fun with the toy!',
          ta: 'முறை வைத்து விளையாடினால் இருவருமே மகிழ்ச்சியாக விளையாடலாம்!',
          hi: 'बारी-बारी से खेलने से दोनों को खेलने का आनंद मिलता है!',
        },
        visualCue: '💡 Sharing = 2 Happy Smiles • Snatching = Tears',
        badgeText: {
          en: 'KEY LESSON 💡',
          ta: 'முக்கிய பாடம் 💡',
          hi: 'मुख्य सीख 💡',
        },
        badgeColor: 'bg-purple-600 text-white',
        audioText: {
          en: 'When we share, everyone smiles and plays happily together.',
          ta: 'நாம் பகிர்ந்து விளையாடும் போது எல்லோரும் மகிழ்ச்சியாக இருப்பார்கள்.',
          hi: 'बांटकर खेलने से सब मुस्कुराते हैं।',
        },
      },
    ],
    doAction: {
      title: {
        en: 'DO: Offer to trade toys or use a sand timer for turns',
        ta: 'செய்ய வேண்டியது: முறை வைத்து விளையாட கடிகாரத்தை பயன்படுத்துவது',
        hi: 'करें: टाइमर लगाकर बारी-बारी से खिलौने बदलें',
      },
      description: {
        en: 'Saying: "You can play for 2 minutes, then my turn" makes sharing fair and clear.',
        ta: '"நீ 2 நிமிடம் விளையாடு, பிறகு என் முறை" என்று சொல்வது தெளிவான பகிர்வாகும்.',
        hi: 'समय तय करके खेलना बहुत आसान और निष्पक्ष होता है।',
      },
      emoji: '🤝',
    },
    dontAction: {
      title: {
        en: "DON'T: Snatch toys or hoard all materials for yourself",
        ta: 'செய்யக்கூடாதது: பொம்மைகளை பறிப்பது அல்லது தனக்கு மட்டுமே என பதுக்குவது',
        hi: 'न करें: खिलौने छीनना या सारे खिलौने अकेले छुपाकर रखना',
      },
      description: {
        en: 'Snatching hurts feelings and can damage toys.',
        ta: 'பறிப்பது நண்பர்களின் மனதை புண்படுத்தும்.',
        hi: 'छीनने से दोस्त उदास हो जाते हैं।',
      },
      emoji: '❌',
    },
    parentAlertTip: {
      en: 'Use a visual visual sand timer or colorful countdown clock for turn-taking.',
      ta: 'முறை வைத்து விளையாட மணல் கடிகாரம் போன்ற காட்சி வழிகளை பயன்படுத்துங்கள்.',
      hi: 'बारी समझाने के लिए विज़ुअल टाइमर का उपयोग करें।',
    },
    interactiveCheck: {
      scenario: {
        en: 'Your classmate is building with colorful blocks that you want to play with. What should you do?',
        ta: 'உங்கள் நண்பர் கட்டை பொம்மைகளை வைத்து விளையாடுகிறார், உங்களுக்கும் அது வேண்டும். நீங்கள் என்ன செய்ய வேண்டும்?',
        hi: 'आपका दोस्त उन खिलौना ब्लॉकों से खेल रहा है जिनसे आप भी खेलना चाहते हैं। आप क्या करेंगे?',
      },
      choices: [
        {
          id: 'choice_1',
          text: {
            en: 'Smile and ask: "Can I build with you, or can I have a turn next?" 🤝',
            ta: 'புன்னகைத்து: "நானும் உன்னுடன் விளையாடலாமா, அல்லது அடுத்த முறை எனக்குத் தருவாயா?" எனக் கேட்பது 🤝',
            hi: 'मुस्कुराकर पूछें: "क्या हम साथ खेल सकते हैं या इसके बाद मेरी बारी होगी?" 🤝',
          },
          emoji: '🤝',
          isCorrect: true,
          feedback: {
            en: 'Bravo! Asking kindly and playing together makes you a wonderful friend!',
            ta: 'அருமை! கனிவாக கேட்டு ஒன்றாக விளையாடுவது மிகச்சிறந்த குணம்!',
            hi: 'बहुत खूब! प्यार से पूछना और साथ खेलना सबसे अच्छी बात है!',
          },
        },
        {
          id: 'choice_2',
          text: {
            en: 'Kick down their tower and take all the blocks',
            ta: 'அவர்கள் கோபுரத்தை காலால் தள்ளிவிட்டு அனைத்து கட்டைகளையும் பிடுங்குவது',
            hi: 'उनका बनाया टावर तोड़ देना और सारे ब्लॉक छीन लेना',
          },
          emoji: '🚫',
          isCorrect: false,
          feedback: {
            en: 'Remember: Never kick or snatch. Ask politely and build together!',
            ta: 'நினைவில் வையுங்கள்: தள்ளவோ பிடுங்கவோ கூடாது. ஒன்றாக சேர்ந்து கட்டுவோம்!',
            hi: 'याद रखें: तोड़ना या छीनना गलत है। मिलकर खेलें!',
          },
        },
      ],
    },
  },

  // =================================================================
  // LEVEL 6: STREET, CROSSING & PUBLIC SAFETY
  // =================================================================
  {
    id: 'level_6_street_public_safety',
    levelNumber: 6,
    category: 'road_public_safety',
    iconEmoji: '🚦',
    themeColor: 'from-indigo-600 to-sky-700',
    isHighPrioritySafety: true,
    title: {
      en: 'Street & Road Safety',
      ta: 'சாலை & பொது இட பாதுகாப்பு',
      hi: 'सड़क एवं सार्वजनिक सुरक्षा',
    },
    subtitle: {
      en: 'Hold hands near roads, stop at curbs, and look both ways',
      ta: 'சாலையில் கையை பிடித்து நடங்கள் & சாலையை கவனித்து கடங்கள்',
      hi: 'सड़क पर हाथ पकड़ें और दोनों तरफ देखकर चलें',
    },
    slides: [
      {
        slideNumber: 1,
        type: 'do',
        illustrationKey: 'street_do',
        title: {
          en: 'DO: Hold Hands & Look Both Ways',
          ta: 'செய்ய வேண்டியது: கை பிடித்து நடப்பது & இருபுறமும் கவனிப்பது',
          hi: 'करें: हाथ पकड़ें और दोनों तरफ देखें',
        },
        shortRule: {
          en: 'Always hold a caregiver’s hand near streets, parking lots, and crosswalks.',
          ta: 'சாலையிலும் வாகனங்கள் செல்லும் இடங்களிலும் எப்போதும் பெரியவர்களின் கையை பிடித்து நடங்கள்.',
          hi: 'सड़क और पार्किंग में हमेशा माता-पिता का हाथ पकड़कर चलें।',
        },
        visualCue: '🤝 Hold Hand Tight • Look Left & Right 👀',
        badgeText: {
          en: 'DO THIS ✅',
          ta: 'செய்ய வேண்டியது ✅',
          hi: 'यह करें ✅',
        },
        badgeColor: 'bg-indigo-600 text-white',
        audioText: {
          en: 'Always hold your caregiver’s hand when walking near cars, streets, or parking lots.',
          ta: 'சாலையில் நடக்கும் போது எப்போதும் பெற்றோரின் கையை பிடித்துக் கொள்ளுங்கள்.',
          hi: 'सड़क पर चलते समय हमेशा माता-पिता का हाथ पकड़कर रखें।',
        },
      },
      {
        slideNumber: 2,
        type: 'dont',
        illustrationKey: 'street_dont',
        title: {
          en: 'DON’T: Run Into the Street or Cross Alone',
          ta: 'செய்யக்கூடாதது: சாலையில் ஓடுவதோ தனியாக கடப்பதோ கூடாது',
          hi: 'न करें: सड़क पर भागना या अकेले पार करना',
        },
        shortRule: {
          en: 'Never chase a ball into the street or let go of hands near traffic.',
          ta: 'பந்தை எடுக்கவோ மற்ற காரணங்களுக்காகவோ சாலையில் ஓடவேண்டாம்.',
          hi: 'गेंद के पीछे सड़क पर कभी न भागें और न ही अकेले सड़क पार करें।',
        },
        visualCue: '🛑 No Running into Traffic • Moving Cars Danger 🚗❌',
        badgeText: {
          en: 'DON’T DO THIS 🛑',
          ta: 'செய்யக்கூடாதது 🛑',
          hi: 'यह न करें 🛑',
        },
        badgeColor: 'bg-rose-600 text-white',
        audioText: {
          en: 'Do not run into the road. Cars move very fast and cannot stop quickly.',
          ta: 'சாலையில் ஓடக்கூடாது. வாகனங்கள் மிக வேகமாக வரும்.',
          hi: 'सड़क पर कभी न दौड़ें, गाड़ियाँ बहुत तेज़ चलती हैं।',
        },
      },
      {
        slideNumber: 3,
        type: 'compare',
        illustrationKey: 'street_compare',
        title: {
          en: 'Holding Hands Keeps You Safe',
          ta: 'கை பிடித்து நடப்பது உங்களை பாதுகாக்கும்',
          hi: 'हाथ पकड़ना सुरक्षित रखता है',
        },
        shortRule: {
          en: 'Holding hands + stopping at zebra crossing = Safe arrival anywhere!',
          ta: 'கை பிடித்தல் + சிக்னல் கவனித்தல் = பாதுகாப்பான பயணம்!',
          hi: 'हाथ पकड़ना + ज़ेबरा क्रॉसिंग = सुरक्षित सफर!',
        },
        visualCue: '💡 Hold Hands = Safe & Protected • Running = Danger',
        badgeText: {
          en: 'KEY LESSON 💡',
          ta: 'முக்கிய பாடம் 💡',
          hi: 'मुख्य सीख 💡',
        },
        badgeColor: 'bg-indigo-700 text-white',
        audioText: {
          en: 'Holding hands with mom, dad, or teacher keeps you 100% safe on every road.',
          ta: 'பெற்றோரின் கையை பிடித்து நடப்பது உங்களை எப்போதும் பாதுகாக்கும்.',
          hi: 'बड़ों का हाथ पकड़कर चलने से आप हमेशा सुरक्षित रहते हैं।',
        },
      },
    ],
    doAction: {
      title: {
        en: 'DO: Hold hands with parents and look left-right-left before crossing',
        ta: 'செய்ய வேண்டியது: பெற்றோர் கையை பிடித்து இருபுறமும் கவனித்து கடப்பது',
        hi: 'करें: माता-पिता का हाथ पकड़ें और दोनों तरफ देखकर पार करें',
      },
      description: {
        en: 'Cars cannot always see small children. Holding hands and stopping at curbs prevents accidents.',
        ta: 'வாகனங்களுக்கு சிறிய குழந்தைகள் உடனடியாக தெரிய மாட்டார்கள். கையை பிடித்து நடப்பது பாதுகாப்பானது.',
        hi: 'वाहन चालकों को छोटे बच्चे आसानी से नहीं दिखते, इसलिए हाथ पकड़ना आवश्यक है।',
      },
      emoji: '🤝',
    },
    dontAction: {
      title: {
        en: "DON'T: Run into the street, chase toys onto roads, or cross on red lights",
        ta: 'செய்யக்கூடாதது: சாலையில் ஓடுவது அல்லது சிக்னலை மீறுவது',
        hi: 'न करें: सड़क पर दौड़ना या खिलौनों के पीछे भागना',
      },
      description: {
        en: 'Never step off the sidewalk without an adult.',
        ta: 'பெரியவர்கள் இன்றி சாலையின் நடைபாதையை விட்டு இறங்காதீர்கள்.',
        hi: 'बिना बड़ों के सड़क पर कदम न रखें।',
      },
      emoji: '🚗',
    },
    parentAlertTip: {
      en: 'Use "Red Light, Green Light" walk cues when approaching driveways and street curbs.',
      ta: 'நடைபாதையை அடையும் போது "நில், கவனி, செல்" என்ற பழக்கத்தை குழந்தைகளுக்கு சொல்லிக் கொடுங்கள்.',
      hi: 'सड़क पर रुकने और चलने के लिए स्पष्ट संकेतों का उपयोग करें।',
    },
    interactiveCheck: {
      scenario: {
        en: 'Your toy rolls into the street near parking cars. What is the safe hero choice?',
        ta: 'உங்கள் பொம்மை உருண்டு கார்கள் செல்லும் சாலையின் பக்கம் செல்கிறது. நீங்கள் என்ன செய்ய வேண்டும்?',
        hi: 'आपका खिलौना लुढ़ककर सड़क की तरफ चला गया। सबसे सुरक्षित तरीका क्या है?',
      },
      choices: [
        {
          id: 'choice_1',
          text: {
            en: 'Stop at the sidewalk curb and tell Mom/Dad to get it for you 🛑',
            ta: 'நடைபாதையிலேயே நின்றுவிட்டு, அம்மா/அப்பாவிடம் எடுத்துத் தரச் சொல்வது 🛑',
            hi: 'किनारे पर ही रुकें और मम्मी-पापा को उठाकर लाने के लिए कहें 🛑',
          },
          emoji: '🛑',
          isCorrect: true,
          feedback: {
            en: 'Champion safety decision! Never chase toys into the street alone!',
            ta: 'மிகச் சிறந்த பாதுகாப்பு முடிவு! ஒருபோதும் தனியாக சாலையில் ஓடக்கூடாது!',
            hi: 'शानदार सुरक्षा फैसला! सड़क पर कभी अकेले नहीं जाना चाहिए!',
          },
        },
        {
          id: 'choice_2',
          text: {
            en: 'Dash into the street between parked cars quickly',
            ta: 'கார்களுக்கு இடையே வேகமாக சாலையினுள் ஓடுவது',
            hi: 'खड़ी गाड़ियों के बीच से तेज़ी से सड़क पर भागना',
          },
          emoji: '🚗',
          isCorrect: false,
          feedback: {
            en: 'Danger! Cars might be backing up. Stop at the curb and ask an adult!',
            ta: 'ஆபத்து! கார்கள் வரக்கூடும். நடைபாதையிலேயே நின்று பெரியவர்களிடம் கூறுங்கள்!',
            hi: 'खतरा! गाड़ियाँ आ सकती हैं। किनारे पर रुकें और बड़ों को बताएँ!',
          },
        },
      ],
    },
  },
];
