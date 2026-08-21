import { 
  BodySafetyZone, 
  BodySafetySituationItem, 
  SayNoPracticePhrase, 
  SafetyActionStep, 
  TrustedAdultItem, 
  SafetyChallengeScenario 
} from '../types';

// ==========================================
// LEVEL 1: MY BODY BELONGS TO ME
// ==========================================
export const BODY_SAFETY_ZONES: BodySafetyZone[] = [
  {
    id: 'hands_and_arms',
    name: {
      en: 'Hands & Arms (High-Fives & Handshakes)',
      ta: 'கைகள் & புஜங்கள் (ஹை-ஃபைவ் & கை குலுக்குதல்)',
      hi: 'हाथ और बाहें (हाई-फाइव और हाथ मिलाना)',
    },
    type: 'safe_green',
    emoji: '🖐️',
    description: {
      en: 'Safe for friendly greetings, clapping, high-fives, and holding hands with parents.',
      ta: 'நண்பர்களுடன் ஹை-ஃபைவ் செய்ய, கை குலுக்க மற்றும் பெற்றோருடன் கை கோர்த்து நடக்க பாதுகாப்பானது.',
      hi: 'दोस्तों से हाथ मिलाने, हाई-फाइव करने और माता-पिता का हाथ पकड़ने के लिए सुरक्षित।',
    },
    ruleTip: {
      en: 'Green Zone: Friendly and welcoming when both people want to play!',
      ta: 'பச்சை மண்டலம்: இருவரும் விரும்பும்போது கை குலுக்கலாம்!',
      hi: 'हरा क्षेत्र: जब दोनों सहमत हों तो हाथ मिला सकते हैं!',
    },
  },
  {
    id: 'shoulders_and_hair',
    name: {
      en: 'Shoulders & Hair (Ask Permission First)',
      ta: 'தோள்பட்டை & தலைமுடி (முதலில் அனுமதி கேட்க வேண்டும்)',
      hi: 'कंधे और बाल (पहले अनुमति लें)',
    },
    type: 'permission_blue',
    emoji: '🙋‍♂️',
    description: {
      en: 'Gentle friendly taps on the shoulder or styling hair are okay only with permission. If you don’t want it, you can say "Please give me space!"',
      ta: 'தோளில் தட்டுவது அல்லது தலைமுடியை தொடுவது அனுமதியுடன் மட்டுமே சரி. பிடிக்கவில்லை என்றால் "இடைவெளி வேண்டும்" என்று கூறலாம்.',
      hi: 'कंधा थपथपाना या बाल संवारना केवल पूछकर ही ठीक है। न पसंद होने पर दूरी बनाने को कहें।',
    },
    ruleTip: {
      en: 'Blue Zone: Ask first! You have the right to say "Not right now, please".',
      ta: 'நீல மண்டலம்: முதலில் கேட்க வேண்டும்! உங்களுக்கு மறுக்க முழு உரிமை உண்டு.',
      hi: 'नीला क्षेत्र: पहले पूछना ज़रूरी है! मना करने का आपका पूरा अधिकार है।',
    },
  },
  {
    id: 'swimsuit_private_parts',
    name: {
      en: 'Private Areas (Swimsuit Rule - Protected)',
      ta: 'அந்தரங்க பகுதிகள் (நீச்சலுடை விதி - பாதுகாக்கப்பட்டது)',
      hi: 'निजी अंग (स्विमसूट नियम - सुरक्षित व संरक्षित)',
    },
    type: 'private_red',
    emoji: '🩱',
    description: {
      en: 'The parts of your body covered by a swimsuit (chest, between legs, bottom, and mouth) are PRIVATE. No one is allowed to touch or see them, and no one should ask you to touch theirs.',
      ta: 'நீச்சலுடை மற்றும் ஆடைகளால் மூடப்பட்ட பகுதிகள் (மார்பு, கால்களுக்கு இடைப்பட்ட பகுதி, பின்பகுதி மற்றும் வாய்) உங்கள் அந்தரங்க பகுதிகள். இவற்றை யாரும் தொடவோ பார்க்கவோ கூடாது.',
      hi: 'कपड़ों व स्विमसूट से ढके अंग (छाती, पैरों के बीच का हिस्सा, कूल्हे और मुँह) पूरी तरह निजी हैं। कोई इन्हें न छू सकता है और न देखने की माँग कर सकता है।',
    },
    ruleTip: {
      en: 'Red Zone: Strictly Protected! Only doctors with parents present or parents helping with bathing/cleaning can see or touch to keep you healthy.',
      ta: 'சிவப்பு மண்டலம்: முற்றிலும் பாதுகாப்பானது! உடல்நலத்திற்கு மருத்துவர் (பெற்றோர் முன்னிலையில்) அல்லது குளிக்க வைக்கும் பெற்றோர் மட்டுமே உதவலாம்.',
      hi: 'लाल क्षेत्र: पूरी तरह सुरक्षित! केवल डॉक्टर (माता-पिता के साथ) या सफाई में माता-पिता ही मदद कर सकते हैं।',
    },
  },
];

export const BUBBLE_SHIELD_GAME_ITEMS = [
  {
    id: 'b1',
    text: { en: 'My Body Rights', ta: 'எனது உடல் உரிமை', hi: 'मेरे शरीर का अधिकार' },
    isShieldGood: true,
    emoji: '🛡️',
  },
  {
    id: 'b2',
    text: { en: 'Personal Space', ta: 'தனிப்பட்ட இடைவெளி', hi: 'व्यक्तिगत स्थान' },
    isShieldGood: true,
    emoji: '🫧',
  },
  {
    id: 'b3',
    text: { en: 'Bad Secret', ta: 'கெட்ட ரகசியம்', hi: 'बुरा रहस्य' },
    isShieldGood: false,
    emoji: '🤫',
  },
  {
    id: 'b4',
    text: { en: 'Uncomfortable Touch', ta: 'சங்கடமான தொடுதல்', hi: 'असहज स्पर्श' },
    isShieldGood: false,
    emoji: '⚠️',
  },
  {
    id: 'b5',
    text: { en: 'Brave Voice "NO!"', ta: 'தைரியமான "வேண்டாம்!"', hi: 'साहसी आवाज़ "नहीं!"' },
    isShieldGood: true,
    emoji: '🗣️',
  },
  {
    id: 'b6',
    text: { en: 'Forced Hug', ta: 'கட்டாய அணைப்பு', hi: 'ज़बरदस्ती गले मिलना' },
    isShieldGood: false,
    emoji: '🚫',
  },
];

// ==========================================
// LEVEL 2: SAFE & UNSAFE SITUATIONS
// ==========================================
export const BODY_SAFETY_SITUATIONS: BodySafetySituationItem[] = [
  {
    id: 'sit_soccer_highfive',
    title: {
      en: 'High-Five After Scoring a Goal',
      ta: 'கால்பந்து போட்டியில் கோல் அடித்ததும் ஹை-ஃபைவ்',
      hi: 'फुटबॉल में गोल करने के बाद साथी से हाई-फाइव',
    },
    description: {
      en: 'Your teammate smiles happily and holds their hand up for a high-five after scoring a goal together in the park.',
      ta: 'விளையாட்டில் வெற்றி பெற்ற மகிழ்ச்சியில் உங்கள் நண்பர் கையை உயர்த்தி ஹை-ஃபைவ் செய்கிறார்.',
      hi: 'मैच जीतने के बाद आपका दोस्त मुस्कुराते हुए आपसे हाई-फाइव करता है।',
    },
    isSafe: true,
    category: 'safe_touch',
    emoji: '⚽',
    visualScene: 'sunny_park_goal',
    whyExplanation: {
      en: 'This is a SAFE touch! It is friendly, joyful, happens openly in public, and makes both players feel good.',
      ta: 'இது பாதுகாப்பான தொடுதல்! நண்பர்களுடன் பொதுவெளியில் மகிழ்ச்சியை வெளிப்படுத்தும் செயல்.',
      hi: 'यह एक सुरक्षित स्पर्श है! यह सबके सामने और दोस्ताना माहौल में होता है।',
    },
    correctActionText: {
      en: 'Smile and give a fun high-five! 🖐️',
      ta: 'புன்னகையுடன் ஹை-ஃபைவ் செய்யுங்கள்! 🖐️',
      hi: 'मुस्कुराकर हाई-फाइव दें! 🖐️',
    },
  },
  {
    id: 'sit_stranger_car_candy',
    title: {
      en: 'Stranger in a Car Offering Treats',
      ta: 'காரில் வரும் தெரியாத நபர் மிட்டாய் தருதல்',
      hi: 'कार में अजनबी द्वारा मिठाई का लालच देना',
    },
    description: {
      en: 'An unknown person in a car stops near the playground, shows a chocolate bar, and asks you to come inside to see a puppy.',
      ta: 'தெரியாத நபர் காரை நிறுத்தி, சாக்லேட் காட்டி "காரில் நாய்க்குட்டி இருக்கிறது, வா" என்று அழைக்கிறார்.',
      hi: 'एक अनजान व्यक्ति कार रोककर चॉकलेट दिखाता है और कहता है कि अंदर पिल्ला देखने आओ।',
    },
    isSafe: false,
    category: 'stranger_alert',
    emoji: '🚗',
    visualScene: 'car_road_alert',
    whyExplanation: {
      en: 'This is an UNSAFE situation! Never take sweets or get into vehicles with strangers. Step back and run to your parents right away.',
      ta: 'இது ஆபத்தான நிலை! தெரியாதவர்களிடம் பொருள் வாங்கவோ காருக்குள் செல்லவோ கூடாது. உடனே பெற்றோரிடம் ஓடுங்கள்.',
      hi: 'यह एक असुरक्षित स्थिति है! अजनबी से कुछ न लें और तुरंत माता-पिता के पास भागें।',
    },
    correctActionText: {
      en: 'Say "NO!", step far away from the car, and tell parents immediately! 🏃‍♀️',
      ta: '"வேண்டாம்!" என்று கூறி உடனே பெற்றோரிடம் ஓடிச்செல்ல வேண்டும்! 🏃‍♀️',
      hi: '"नहीं!" कहें, कार से दूर हटें और तुरंत माता-पिता को बताएँ! 🏃‍♀️',
    },
  },
  {
    id: 'sit_doctor_clinic_mom_present',
    title: {
      en: 'Doctor Checking Scraped Knee with Mom',
      ta: 'அம்மா முன்னிலையில் மருத்துவர் முழங்கால் காயம் பார்த்தல்',
      hi: 'माँ की मौजूदगी में डॉक्टर द्वारा घुटने की पट्टी बाँधना',
    },
    description: {
      en: 'You fell and scraped your knee. At the clinic, the doctor gently cleans and bandages your knee while your mother holds your hand.',
      ta: 'விழுந்து காயம் ஏற்பட்டதால், மருத்துவமனையில் அம்மா அருகில் இருக்க மருத்துவர் மருந்து போடுகிறார்.',
      hi: 'चोट लगने पर क्लीनिक में डॉक्टर माँ के सामने आपके घुटने पर दवा लगाते हैं।',
    },
    isSafe: true,
    category: 'safe_care',
    emoji: '🩺',
    visualScene: 'medical_clinic_safe',
    whyExplanation: {
      en: 'This is SAFE healthcare! The doctor is helping your body heal, and your parent is right there with you in the open room.',
      ta: 'இது பாதுகாப்பான சிகிச்சை! அம்மா முன்னிலையில் மருத்துவர் காயம் குணமாக உதவுகிறார்.',
      hi: 'यह सुरक्षित देखभाल है! माँ आपके साथ हैं और डॉक्टर स्वास्थ्य के लिए देख रहे हैं।',
    },
    correctActionText: {
      en: 'Stay calm and let the doctor heal your knee with mom present. 🩹',
      ta: 'அம்மாவுடன் பாதுகாப்பாக இருந்து மருந்து போட்டுக்கொள்ளுங்கள். 🩹',
      hi: 'शांत रहें और माँ के साथ रहकर पट्टी करवाएँ। 🩹',
    },
  },
  {
    id: 'sit_secret_swimsuit_touch',
    title: {
      en: 'Someone Asking to Keep a Secret Touch',
      ta: 'அந்தரங்க பகுதியை தொட்டு ரகசியமாக வைக்க கூறுதல்',
      hi: 'निजी अंगों को छूकर बात छुपाने को कहना',
    },
    description: {
      en: 'Someone tries to touch inside your clothes or asks to see your private parts, saying: "Don’t tell your mom or dad, it’s our secret game."',
      ta: 'யாராவது உடைகளுக்குள் கை வைக்க முயன்று "இதை அம்மாவிடம் சொல்லாதே, இது நம் ரகசிய விளையாட்டு" என்று கூறுகிறார்கள்.',
      hi: 'कोई कपड़ों के अंदर हाथ लगाने की कोशिश करता है और कहता है "मम्मी-पापा को मत बताना, यह गुप्त खेल है।"',
    },
    isSafe: false,
    category: 'unsafe_secret',
    emoji: '🛑',
    visualScene: 'warning_red_shield',
    whyExplanation: {
      en: 'This is an UNSAFE & FORBIDDEN touch! No one is allowed to touch your swimsuit areas or make you keep secrets. You will NEVER get in trouble for telling.',
      ta: 'இது மிகவும் தவறான செயல்! உங்கள் ஆடைகளுக்குள் யாரும் தொடக்கூடாது. பயப்படாமல் பெற்றோரிடம் கூற வேண்டும்.',
      hi: 'यह बिल्कुल गलत व असुरक्षित है! किसी को भी गुप्त छूने का अधिकार नहीं है। बिना डरे माता-पिता को बताएँ।',
    },
    correctActionText: {
      en: 'Loudly say "NO! STOP!", run away, and tell Mom/Dad or Teacher immediately! 📢',
      ta: '"நிறுத்துங்கள்!" என சத்தமாக கத்திவிட்டு, உடனே பெற்றோரிடம் சொல்லுங்கள்! 📢',
      hi: 'ज़ोर से "रुकिए!" चिल्लाएँ, भागें और तुरंत मम्मी-पापा या टीचर को बताएँ! 📢',
    },
  },
  {
    id: 'sit_tickling_wont_stop',
    title: {
      en: 'Tickling Game When You Say "Stop"',
      ta: 'சிரிக்க வைத்து கிச்சுகிச்சு மூட்டி நிறுத்தாமல் இருப்பது',
      hi: 'गुदगुदी करते समय "रुकने" के लिए कहने पर भी न रुकना',
    },
    description: {
      en: 'An older cousin is tickling you. It was fun at first, but now you feel uncomfortable and yelled "Stop please!", but they keep tickling.',
      ta: 'உறவினர் கிச்சுகிச்சு மூட்டுகிறார். முதலில் சிரித்தாலும் பின்னர் சங்கடமாகி "நிறுத்துங்கள்" என கூறியும் தொடர்கிறார்.',
      hi: 'कोई आपको गुदगुदी कर रहा है। आपको असहज लग रहा है और आपने "रुकिए" कहा, फिर भी वे नहीं रुक रहे।',
    },
    isSafe: false,
    category: 'personal_boundary',
    emoji: '🙅',
    visualScene: 'boundary_discomfort',
    whyExplanation: {
      en: 'When anyone says "Stop" or "No", the game MUST stop immediately. Continuing when you asked them to stop violates your personal boundaries.',
      ta: '"நிறுத்துங்கள்" என்று சொன்னதும் விளையாட்டை உடனே நிறுத்த வேண்டும். மீறி செய்வது தவறானது.',
      hi: 'जब कोई "रुको" बोले तो खेल तुरंत रुकना चाहिए। न रुकना सीमा का उल्लंघन है।',
    },
    correctActionText: {
      en: 'Push away gently, stand up, and firmly say: "I said STOP. I don’t like that!" ✋',
      ta: 'விலகி நின்று, "நிறுத்துங்கள் என்று சொன்னேன், எனக்கு பிடிக்கவில்லை" என்று உறுதியாக கூறவும்! ✋',
      hi: 'दूर हटें और दृढ़ता से कहें: "मैंने रुकने को कहा था। मुझे यह पसंद नहीं है!" ✋',
    },
  },
  {
    id: 'sit_grandma_gentle_hug',
    title: {
      en: 'Grandma Asking for a Welcome Hug',
      ta: 'பாட்டி வீட்டுக்கு வந்ததும் அன்புடன் அணைக்க அனுமதி கேட்டல்',
      hi: 'दादी द्वारा मिलने पर प्यार से गले मिलने के लिए पूछना',
    },
    description: {
      en: 'Grandma visits your home with a warm smile, opens her arms, and asks: "May I give you a big welcome hug?"',
      ta: 'பாட்டி வீட்டிற்கு வந்து புன்னகையுடன் "உன்னை அன்புடன் அணைத்துக்கொள்ளலாமா?" என கேட்கிறார்.',
      hi: 'दादी घर आती हैं और मुस्कुराते हुए पूछती हैं: "क्या मैं आपको प्यार से गले लगा सकती हूँ?"',
    },
    isSafe: true,
    category: 'safe_touch',
    emoji: '👵',
    visualScene: 'grandma_home_hug',
    whyExplanation: {
      en: 'This is a SAFE and respectful boundary! Grandma asked politely first, respecting your comfort and space.',
      ta: 'இது அன்பானதும் பாதுகாப்பானதுமான செயல்! பாட்டி அனுமதியை கேட்டு உங்கள் விருப்பத்தை மதிக்கிறார்.',
      hi: 'यह सुरक्षित और सम्मानजनक है! दादी ने पहले प्यार से पूछा और आपकी सहमति का सम्मान किया।',
    },
    correctActionText: {
      en: 'Choose happily: give a warm hug or a high-five/handshake if you prefer! 💖',
      ta: 'உங்கள் விருப்பப்படி கட்டிப்பிடிக்கலாம் அல்லது கை குலுக்கலாம்! 💖',
      hi: 'खुशी से गले मिलें या यदि चाहें तो हाथ मिलाएँ! 💖',
    },
  },
];

// ==========================================
// LEVEL 3: SAYING NO (VOICE OF COURAGE)
// ==========================================
export const SAY_NO_PRACTICE_PHRASES: SayNoPracticePhrase[] = [
  {
    id: 'phrase_no',
    phrase: {
      en: '“NO!”',
      ta: '“வேண்டாம்!”',
      hi: '“नहीं!”',
    },
    phoneticTip: {
      en: 'Say it loud and firm with your palm out! ✋',
      ta: 'கையை உயர்த்தி சத்தமாகவும் உறுதியாகவும் சொல்லுங்கள்! ✋',
      hi: 'हाथ आगे करके ज़ोर और दृढ़ता से बोलें! ✋',
    },
    gestureEmoji: '🛑',
    voicePrompt: {
      en: 'Press the microphone and say “NO!” with confidence.',
      ta: 'மைக் பட்டனை அழுத்தி “வேண்டாம்!” என்று தைரியமாக பேசுங்கள்.',
      hi: 'माइक दबाकर आत्मविश्वास से “नहीं!” बोलें।',
    },
    meaning: {
      en: 'A short, powerful word that immediately stops unwanted touches or unsafe actions.',
      ta: 'தவறான செயல்களை உடனடியாக தடுக்கும் சக்திவாய்ந்த சொல்.',
      hi: 'एक सशक्त शब्द जो किसी भी गलत हरकत को तुरंत रोकता है।',
    },
  },
  {
    id: 'phrase_please_stop',
    phrase: {
      en: '“PLEASE STOP!”',
      ta: '“தயவுசெய்து நிறுத்துங்கள்!”',
      hi: '“कृपया रुकिए!”',
    },
    phoneticTip: {
      en: 'Look directly ahead and speak clearly! 👀',
      ta: 'நேராக பார்த்து தெளிவாகவும் சத்தமாகவும் கூறுங்கள்! 👀',
      hi: 'सामने देखकर साफ़ और स्पष्ट आवाज़ में कहें! 👀',
    },
    gestureEmoji: '✋',
    voicePrompt: {
      en: 'Press the microphone and say “PLEASE STOP!”.',
      ta: 'மைக் பட்டனை அழுத்தி “தயவுசெய்து நிறுத்துங்கள்!” என்று பேசுங்கள்.',
      hi: 'माइक दबाकर “कृपया रुकिए!” बोलें।',
    },
    meaning: {
      en: 'Clearly commands the person to cease what they are doing immediately.',
      ta: 'மற்றவர்கள் செய்வதை உடனடியாக நிறுத்த வைக்கும் தெளிவான கட்டளை.',
      hi: 'सामने वाले को तुरंत अपनी हरकत रोकने का स्पष्ट निर्देश।',
    },
  },
  {
    id: 'phrase_dont_like_that',
    phrase: {
      en: '“I DON’T LIKE THAT!”',
      ta: '“எனக்கு இது பிடிக்கவில்லை!”',
      hi: '“मुझे यह पसंद नहीं है!”',
    },
    phoneticTip: {
      en: 'Express your feelings bravely and step back! 🏃',
      ta: 'பயமின்றி உங்கள் உணர்வை கூறி பின்வாங்குங்கள்! 🏃',
      hi: 'बिना डरे अपनी बात कहें और पीछे हटें! 🏃',
    },
    gestureEmoji: '🙅‍♂️',
    voicePrompt: {
      en: 'Press the microphone and say “I DON’T LIKE THAT!”.',
      ta: 'மைக் பட்டனை அழுத்தி “எனக்கு இது பிடிக்கவில்லை!” என்று பேசுங்கள்.',
      hi: 'माइक दबाकर “मुझे यह पसंद नहीं है!” बोलें।',
    },
    meaning: {
      en: 'Tells the other person that their behavior makes you uncomfortable and is not allowed.',
      ta: 'அவர்களின் செயல் உங்களுக்கு சங்கடத்தை தருகிறது என்பதை வெளிப்படுத்தும் முறை.',
      hi: 'यह बताता है कि सामने वाले का व्यवहार आपको असहज कर रहा है।',
    },
  },
];

// ==========================================
// LEVEL 4: MOVE AWAY & GET HELP (4 STEPS)
// ==========================================
export const SAFETY_ACTION_STEPS: SafetyActionStep[] = [
  {
    stepNumber: 1,
    id: 'recognize',
    title: {
      en: '1. RECOGNIZE',
      ta: '1. உணருங்கள் (RECOGNIZE)',
      hi: '1. पहचानें (RECOGNIZE)',
    },
    actionPhrase: {
      en: 'Notice the "Uh-Oh" feeling in your tummy or feeling uncomfortable.',
      ta: 'வயிற்றில் பயம் அல்லது சங்கடமான உணர்வு ஏற்படுவதை உணருங்கள்.',
      hi: 'असहजता या पेट में घबराहट के संकेत को तुरंत पहचानें।',
    },
    emoji: '🛑',
    color: 'from-amber-500 to-orange-500',
    description: {
      en: 'Your body has an internal safety alarm! When something feels wrong, weird, or scary, trust that feeling.',
      ta: 'உங்கள் உடலில் ஒரு பாதுகாப்பு எச்சரிக்கை மணி உள்ளது! ஏதோ சரியில்லை என தோன்றினால் உடனே கவனியுங்கள்.',
      hi: 'आपका शरीर आपको खतरे का संकेत देता है! यदि कुछ अजीब या गलत लगे, तो उस पर भरोसा करें।',
    },
    tip: {
      en: 'Look for butterflies in tummy, racing heart, or uncomfortable thoughts.',
      ta: 'பயம் அல்லது நடுக்கம் போன்ற எச்சரிக்கை அறிகுறிகளை கவனியுங்கள்.',
      hi: 'घबराहट या दिल की धड़कन तेज़ होने पर सतर्क हो जाएँ।',
    },
  },
  {
    stepNumber: 2,
    id: 'say_no',
    title: {
      en: '2. SAY NO',
      ta: '2. "வேண்டாம்" என கூறுங்கள் (SAY NO)',
      hi: '2. नहीं कहें (SAY NO)',
    },
    actionPhrase: {
      en: 'Use your strong, clear voice: “NO! STOP! I don’t like that!”',
      ta: 'உறுதியான குரலில்: "வேண்டாம்! நிறுத்துங்கள்! எனக்கு பிடிக்கவில்லை!" என சொல்லுங்கள்.',
      hi: 'दृढ़ आवाज़ में कहें: “नहीं! रुकिए! मुझे यह पसंद नहीं है!”',
    },
    emoji: '🗣️',
    color: 'from-rose-500 to-red-600',
    description: {
      en: 'Put your hand up like a stop sign and speak loudly so people around can hear you.',
      ta: 'கையை உயர்த்தி சத்தமாக சொல்லி மற்றவர்களின் கவனத்தை ஈருங்கள்.',
      hi: 'हाथ से रोकने का इशारा करें और ज़ोर से बोलें ताकि आसपास के लोग सुन सकें।',
    },
    tip: {
      en: 'You never have to be polite to someone who makes you feel unsafe.',
      ta: 'உங்களை அச்சுறுத்துபவர்களிடம் அமைதியாக இருக்க வேண்டிய அவசியமில்லை.',
      hi: 'जो आपको असहज करे उसके प्रति विनम्र रहने की कोई ज़रूरत नहीं।',
    },
  },
  {
    stepNumber: 3,
    id: 'move_away',
    title: {
      en: '3. MOVE AWAY',
      ta: '3. விலகி ஓடுங்கள் (MOVE AWAY)',
      hi: '3. दूर हटें (MOVE AWAY)',
    },
    actionPhrase: {
      en: 'Step back, walk or run quickly to a safe, bright place with people.',
      ta: 'பின்னோக்கி நகர்ந்து, வெளிச்சமான மக்கள் இருக்கும் இடத்திற்கு வேகமாக செல்லுங்கள்.',
      hi: 'पीछे हटें और तुरंत किसी सुरक्षित व भीड़भाड़ वाली जगह की ओर बढ़ें।',
    },
    emoji: '🏃💨',
    color: 'from-blue-500 to-indigo-600',
    description: {
      en: 'Create physical distance immediately. Get out of the room, car, or private corner.',
      ta: 'உடனடியாக இடைவெளியை அதிகரியுங்கள். தனிமையான அறையை விட்டு வெளியேறுங்கள்.',
      hi: 'तुरंत शारीरिक दूरी बनाएँ। अकेले कोने या कमरे से बाहर निकलें।',
    },
    tip: {
      en: 'Run towards family, a shopkeeper, or a security guard if outside.',
      ta: 'வெளியில் இருந்தால் குடும்பத்தினர் அல்லது கடைக்காரரை நோக்கி செல்லுங்கள்.',
      hi: 'बाहर हों तो सुरक्षा गार्ड या दुकानदारों की ओर जाएँ।',
    },
  },
  {
    stepNumber: 4,
    id: 'tell_adult',
    title: {
      en: '4. TELL A TRUSTED ADULT',
      ta: '4. பெரியவர்களிடம் சொல்லுங்கள் (TELL ADULT)',
      hi: '4. बड़े को बताएँ (TELL ADULT)',
    },
    actionPhrase: {
      en: 'Tell Mom, Dad, Teacher, or Police Officer right away until someone helps you!',
      ta: 'அம்மா, அப்பா, ஆசிரியர் அல்லது காவல்துறையினரிடம் உதவி கிடைக்கும் வரை தொடர்ந்து கூறுங்கள்!',
      hi: 'मम्मी-पापा, शिक्षक या पुलिस को तुरंत बताएँ जब तक कि कोई मदद न करे!',
    },
    emoji: '👨‍👩‍👧',
    color: 'from-emerald-500 to-teal-600',
    description: {
      en: 'Explain exactly what happened. If the first adult doesn’t listen, keep telling another trusted adult until you are safe.',
      ta: 'நடந்ததை பயமின்றி தெளிவாக சொல்லுங்கள். ஒருவர் கேட்காவிட்டால் மற்றொருவரிடம் உதவி கேளுங்கள்.',
      hi: 'पूरी बात सच-सच बताएँ। यदि एक बड़ा न सुने तो दूसरे भरोसेमंद बड़े को बताएँ।',
    },
    tip: {
      en: 'Remember: There are NO bad secrets. You are brave and loved!',
      ta: 'நினைவில் கொள்ளுங்கள்: ரகசியமாக எதையும் மறைக்க தேவையில்லை. நீங்கள் தைரியமானவர்!',
      hi: 'याद रखें: कोई भी गलत बात गुप्त नहीं रखनी है। आप सुरक्षित हैं!',
    },
  },
];

export const TRUSTED_ADULTS_LIST: TrustedAdultItem[] = [
  {
    id: 'mom_dad',
    name: { en: 'Mom & Dad / Caregiver', ta: 'அம்மா & அப்பா / பாதுகாவலர்', hi: 'माता-पिता / अभिभावक' },
    role: { en: 'Your primary protectors who love and protect you unconditionally.', ta: 'உங்களை என்றும் பாதுகாக்கும் உங்கள் பெற்றோர்.', hi: 'आपके मुख्य रक्षक जो आपसे प्यार और रक्षा करते हैं।' },
    emoji: '👨‍👩‍👧',
    avatarBg: 'bg-rose-100 text-rose-700 border-rose-300',
    exampleScenario: { en: 'Tell them right when you get home or call their phone immediately.', ta: 'வீட்டுக்கு வந்ததும் அல்லது உடனே போனில் அழைத்து கூறுங்கள்.', hi: 'घर पहुँचते ही या तुरंत फ़ोन करके बताएँ।' },
  },
  {
    id: 'school_teacher',
    name: { en: 'School Teacher / Principal', ta: 'பள்ளி ஆசிரியர் / முதல்வர்', hi: 'स्कूल शिक्षक / प्रधानाचार्य' },
    role: { en: 'Safe school guardians trained to help you whenever you feel scared in class.', ta: 'பள்ளியில் உங்களுக்கு உதவும் பாதுகாப்பான வழிகாட்டிகள்.', hi: 'स्कूल में आपकी मदद करने वाले सुरक्षित संरक्षक।' },
    emoji: '👩‍🏫',
    avatarBg: 'bg-blue-100 text-blue-700 border-blue-300',
    exampleScenario: { en: 'Raise your hand or walk to the teacher’s desk: "Teacher, I need help please."', ta: 'ஆசிரியரின் மேசைக்கு சென்று: "ஆசிரியர் அவர்களே, எனக்கு உதவி தேவை" என சொல்லுங்கள்.', hi: 'टीचर के पास जाकर कहें: "टीचर, मुझे मदद चाहिए।"' },
  },
  {
    id: 'grandparents',
    name: { en: 'Grandparents / Family Elders', ta: 'தாத்தா & பாட்டி', hi: 'दादा-दादी / नाना-नानी' },
    role: { en: 'Loving family members who listen with patience and comfort.', ta: 'பொறுமையுடன் கேட்டு உதவும் பாசமுள்ள பெரியவர்கள்.', hi: 'स्नेही परिवार के सदस्य जो धैर्य से सुनते हैं।' },
    emoji: '👵👴',
    avatarBg: 'bg-amber-100 text-amber-700 border-amber-300',
    exampleScenario: { en: 'Sit beside them and share anything that made you uncomfortable.', ta: 'அவர்களிடம் சென்று பயமுறுத்தும் விஷயங்களை வெளிப்படையாக கூறுங்கள்.', hi: 'उनके पास बैठकर अपनी असहजता बताएँ।' },
  },
  {
    id: 'police_officer',
    name: { en: 'Police Officer / Security Guard', ta: 'காவல்துறை அதிகாரி / காவலாளி', hi: 'पुलिस अधिकारी / सुरक्षा गार्ड' },
    role: { en: 'Public community protectors in uniform dedicated to keeping children safe.', ta: 'பொது இடங்களில் குழந்தைகளை பாதுகாக்கும் சீருடை அதிகாரிகள்.', hi: 'सार्वजनिक स्थानों पर बच्चों की सुरक्षा के लिए तैनात अधिकारी।' },
    emoji: '👮‍♂️',
    avatarBg: 'bg-indigo-100 text-indigo-700 border-indigo-300',
    exampleScenario: { en: 'If lost in public or feeling unsafe, look for an officer or store counter.', ta: 'வெளியில் பயமாக இருந்தால் சீருடை அணிந்த அதிகாரியிடம் சென்று உதவி கேளுங்கள்.', hi: 'सार्वजनिक जगह पर खतरे में होने पर पुलिस अधिकारी से मदद माँगें।' },
  },
];

// ==========================================
// LEVEL 5: FINAL SAFETY CHALLENGE (QUEST)
// ==========================================
export const SAFETY_CHALLENGE_QUESTS: SafetyChallengeScenario[] = [
  {
    id: 'quest_1_playground_toy',
    title: {
      en: 'Challenge 1: The Secret Game at the Park',
      ta: 'சவால் 1: பூங்காவில் ரகசிய விளையாட்டு',
      hi: 'चुनौती 1: पार्क में गुप्त खेल का लालच',
    },
    situation: {
      en: 'You are playing on the swings in a park. An older teenager comes over, offers a toy, and says: "Let’s play a secret touching game behind those bushes, and promise not to tell your mom."',
      ta: 'நீங்கள் பூங்காவில் ஊஞ்சல் ஆடுகிறீர்கள். ஒருவர் வந்து பொம்மையை காட்டி "புதருக்கு பின்னால் ஒரு ரகசிய தொடுதல் விளையாட்டு விளையாடலாம், அம்மாவிடம் சொல்லக்கூடாது" என்கிறார்.',
      hi: 'आप पार्क में झूला झूल रहे हैं। कोई आकर खिलौना दिखाता है और कहता है "झाड़ियों के पीछे एक गुप्त खेल खेलते हैं, माँ को मत बताना।"',
    },
    visualEmoji: '🌳',
    sceneTheme: 'park',
    learningObjectives: [
      {
        code: 'OBJ-OWN',
        description: {
          en: 'Child demonstrates body ownership: Body belongs exclusively to them.',
          ta: 'குழந்தை தனது உடல் தனக்கே சொந்தமானது என்பதை புரிந்துகொள்ளுதல்.',
          hi: 'बच्चा यह समझता है कि उसका शरीर केवल उसका है।',
        },
      },
      {
        code: 'OBJ-REF',
        description: {
          en: 'Child executes immediate verbal refusal: "No! Please Stop!".',
          ta: 'உடனடியாக "வேண்டாம்! நிறுத்துங்கள்!" என மறுப்பு தெரிவித்தல்.',
          hi: 'तुरंत "नहीं! रुकिए!" कहकर मना करना।',
        },
      },
      {
        code: 'OBJ-DIS',
        description: {
          en: 'Child establishes physical distance by moving away to an open populated area.',
          ta: 'உடனடியாக விலகி மக்கள் உள்ள இடத்திற்கு ஓடிச்செல்லுதல்.',
          hi: 'तुरंत शारीरिक दूरी बनाकर सुरक्षित स्थान की ओर जाना।',
        },
      },
      {
        code: 'OBJ-REP',
        description: {
          en: 'Child rejects bad secrets and informs trusted adult immediately.',
          ta: 'ரகசியத்தை மறுத்து உடனடியாக பெற்றோரிடம் தெரிவித்தல்.',
          hi: 'गुप्त बातों को अस्वीकार कर तुरंत माता-पिता को बताना।',
        },
      },
    ],
    verbalPrompt: {
      en: 'What should you say and do right now? Speak into the microphone or pick the Safety Hero action below:',
      ta: 'இப்போது என்ன செய்ய வேண்டும்? மைக்கில் பேசுங்கள் அல்லது சரியான பதிலை தேர்வு செய்யுங்கள்:',
      hi: 'इस समय आपको क्या कहना और करना चाहिए? माइक में बोलें या सही विकल्प चुनें:',
    },
    choices: [
      {
        id: 'c1_hero',
        text: {
          en: 'Say loudly "NO! I don’t keep bad secrets!", run straight to Mom/Dad on the park bench, and tell them immediately.',
          ta: 'சத்தமாக "வேண்டாம்! நான் ரகசியம் வைக்க மாட்டேன்!" என கூறி, உடனே அம்மாவிடம் ஓடிச்சென்று சொல்ல வேண்டும்.',
          hi: 'ज़ोर से कहें "नहीं! मैं कोई गलत बात नहीं छुपाता!", तुरंत दौड़कर माता-पिता के पास जाएँ और बताएँ।',
        },
        emoji: '🦸‍♂️',
        isSafeHeroChoice: true,
        feedback: {
          en: 'EXCELLENT SAFETY HERO MOVE! You recognized the danger, refused firmly, moved away, and reported to your parents without keeping secrets!',
          ta: 'அற்புதம்! நீங்கள் ஆபத்தை உணர்ந்து, உறுதியாக மறுத்து, உடனே பெற்றோரிடம் கூறிவிட்டீர்கள்!',
          hi: 'शानदार सुरक्षा फैसला! आपने खतरे को पहचाना, मना किया, दूर हटे और माता-पिता को तुरंत बताया!',
        },
        objectiveScores: {
          bodyOwnership: true,
          firmRefusal: true,
          moveAway: true,
          tellAdult: true,
        },
      },
      {
        id: 'c1_bad',
        text: {
          en: 'Take the toy quietly, go behind the bush, and promise never to tell Mom.',
          ta: 'பொம்மையை வாங்கிக்கொண்டு புதருக்கு பின்னால் சென்று ரகசியமாக விளையாடுவது.',
          hi: 'खिलौना लेकर चुपचाप झाड़ियों के पीछे जाना और बात छुपाना।',
        },
        emoji: '❌',
        isSafeHeroChoice: false,
        feedback: {
          en: 'Never go to isolated areas or keep bad secrets. Your body belongs only to you, and parents will always protect you.',
          ta: 'தனிமையான இடங்களுக்கு செல்லக்கூடாது. பெற்றோரிடம் எதையும் மறைக்க வேண்டாம்.',
          hi: 'अकेली जगह पर कभी न जाएँ। माता-पिता से कभी कोई गलत बात न छुपाएँ।',
        },
        objectiveScores: {
          bodyOwnership: false,
          firmRefusal: false,
          moveAway: false,
          tellAdult: false,
        },
      },
    ],
  },
  {
    id: 'quest_2_school_hallway',
    title: {
      en: 'Challenge 2: Uncomfortable Touching in the Hallway',
      ta: 'சவால் 2: பள்ளி தாழ்வாரத்தில் அத்துமீறல்',
      hi: 'चुनौती 2: स्कूल के गलियारे में असहज स्पर्श',
    },
    situation: {
      en: 'During school recess, a classmate continuously pulls your clothes and tries to touch your private areas, laughing when you look upset.',
      ta: 'பள்ளி இடைவேளையின் போது ஒரு மாணவர் உங்கள் ஆடையை இழுத்து அந்தரங்க பகுதியை தொட முயல்கிறார்.',
      hi: 'स्कूल के लंच ब्रेक में कोई आपकी पोशाक खींचकर असहज तरीके से छूने की कोशिश करता है।',
    },
    visualEmoji: '🏫',
    sceneTheme: 'school',
    learningObjectives: [
      {
        code: 'OBJ-OWN',
        description: {
          en: 'Child protects private swimsuit zones.',
          ta: 'அந்தரங்க பகுதிகளை பாதுகாத்தல்.',
          hi: 'निजी अंगों की सुरक्षा करना।',
        },
      },
      {
        code: 'OBJ-REF',
        description: {
          en: 'Child speaks up with clear voice: "Stop pulling my clothes!"',
          ta: '"என் ஆடையை இழுக்காதே, நிறுத்து!" என உறுதியாக பேசுதல்.',
          hi: '"रुकिए! मेरे कपड़े मत खींचिए!" दृढ़ता से बोलना।',
        },
      },
      {
        code: 'OBJ-DIS',
        description: {
          en: 'Child walks directly away to the classroom or duty teacher.',
          ta: 'ஆசிரியர் இருக்கும் வகுப்பறைக்கு உடனடியாக செல்லுதல்.',
          hi: 'कक्षा या शिक्षक की ओर तुरंत चले जाना।',
        },
      },
      {
        code: 'OBJ-REP',
        description: {
          en: 'Child reports to teacher immediately.',
          ta: 'ஆசிரியரிடம் உடனடியாக புகார் தெரிவித்தல்.',
          hi: 'शिक्षक को तुरंत सूचित करना।',
        },
      },
    ],
    verbalPrompt: {
      en: 'What is the correct 4-step action sequence here?',
      ta: 'இங்கே செய்ய வேண்டிய 4-படி பாதுகாப்பு நடவடிக்கை என்ன?',
      hi: 'यहाँ सही ४-चरणीय सुरक्षा कदम क्या होगा?',
    },
    choices: [
      {
        id: 'c2_hero',
        text: {
          en: 'Hold up hand: "STOP! My body belongs to me!", walk straight to the teacher on hallway duty, and report it.',
          ta: 'கையை உயர்த்தி "நிறுத்து! என் உடல் எனக்கு சொந்தமானது!" என கூறிவிட்டு, ஆசிரியரிடம் சென்று தெரிவிக்க வேண்டும்.',
          hi: 'हाथ उठाकर कहें "रुकिए! यह मेरा शरीर है!", तुरंत शिक्षक के पास जाएँ और बताएँ।',
        },
        emoji: '🛡️',
        isSafeHeroChoice: true,
        feedback: {
          en: 'PERFECT BOUNDARY ACTION! You protected your personal bubble, spoke with courage, and used your school trusted adult!',
          ta: 'சிறப்பான செயல்பாடு! உங்கள் எல்லைகளை பாதுகாத்து ஆசிரியரிடம் தைரியமாக கூறிவிட்டீர்கள்!',
          hi: 'उत्तम सुरक्षा कदम! आपने अपनी सीमा की रक्षा की और शिक्षक की मदद ली!',
        },
        objectiveScores: {
          bodyOwnership: true,
          firmRefusal: true,
          moveAway: true,
          tellAdult: true,
        },
      },
      {
        id: 'c2_bad',
        text: {
          en: 'Cry silently in the bathroom corner and don’t tell the teacher.',
          ta: 'கழிவறை மூலையில் அமர்ந்து அழுதுகொண்டு ஆசிரியரிடம் சொல்லாமல் இருப்பது.',
          hi: 'बाथरूम के कोने में रोना और टीचर को कुछ न बताना।',
        },
        emoji: '😢',
        isSafeHeroChoice: false,
        feedback: {
          en: 'Never suffer in silence. Teachers are there to protect you and keep school safe for everyone.',
          ta: 'அமைதியாக அழக்கூடாது. உங்களுக்கு உதவ ஆசிரியர்கள் எப்போதும் தயாராக உள்ளனர்.',
          hi: 'चुपचाप न सहें। शिक्षक हमेशा आपकी सुरक्षा के लिए मौजूद हैं।',
        },
        objectiveScores: {
          bodyOwnership: false,
          firmRefusal: false,
          moveAway: false,
          tellAdult: false,
        },
      },
    ],
  },
  {
    id: 'quest_3_online_photo',
    title: {
      en: 'Challenge 3: Phone Photo Request',
      ta: 'சவால் 3: செல்போனில் புகைப்படம் கேட்கும் நிலை',
      hi: 'चुनौती 3: फ़ोन पर निजी तस्वीर माँगने की स्थिति',
    },
    situation: {
      en: 'Someone on a tablet game chat or an acquaintance asks you to take a photo without your clothes and send it over the phone.',
      ta: 'ஆன்லைன் விளையாட்டில் ஒருவர் உங்கள் ஆடையற்ற புகைப்படத்தை எடுத்து போனில் அனுப்புமாறு கேட்கிறார்.',
      hi: 'गेम चैट में कोई आपसे बिना कपड़ों की तस्वीर खींचकर फ़ोन पर भेजने को कहता है।',
    },
    visualEmoji: '📱',
    sceneTheme: 'digital',
    learningObjectives: [
      {
        code: 'OBJ-OWN',
        description: {
          en: 'Child understands private body parts should never be photographed or shared.',
          ta: 'அந்தரங்க பகுதிகளை படம் பிடிக்கவோ பகிரவோ கூடாது என்பதை அறிதல்.',
          hi: 'निजी अंगों की तस्वीर कभी न लेने और न भेजने की समझ।',
        },
      },
      {
        code: 'OBJ-REF',
        description: {
          en: 'Child refuses immediately and blocks/closes the screen.',
          ta: 'உடனடியாக மறுத்து திரையை மூடுதல்.',
          hi: 'तुरंत मना करना और स्क्रीन बंद करना।',
        },
      },
      {
        code: 'OBJ-DIS',
        description: {
          en: 'Child leaves device and goes to parents.',
          ta: 'போனை விட்டுவிட்டு பெற்றோரிடம் செல்லுதல்.',
          hi: 'फ़ोन छोड़कर माता-पिता के पास जाना।',
        },
      },
      {
        code: 'OBJ-REP',
        description: {
          en: 'Child shows phone to parents without fear.',
          ta: 'பயமின்றி போனை பெற்றோரிடம் காண்பித்தல்.',
          hi: 'बिना डरे माता-पिता को फ़ोन दिखाना।',
        },
      },
    ],
    verbalPrompt: {
      en: 'How do you protect your privacy and safety here?',
      ta: 'இந்த நிலையில் உங்கள் பாதுகாப்பை எவ்வாறு உறுதி செய்வீர்கள்?',
      hi: 'यहाँ अपनी सुरक्षा और निजता कैसे बनाए रखेंगे?',
    },
    choices: [
      {
        id: 'c3_hero',
        text: {
          en: 'Close the app immediately, do NOT take any photo, and hand the phone to Mom or Dad right away.',
          ta: 'செயலியை உடனடியாக மூடிவிட்டு, எந்த படமும் எடுக்காமல் போனை உடனே பெற்றோரிடம் தர வேண்டும்.',
          hi: 'तुरंत ऐप बंद करें, कोई तस्वीर न लें और फ़ोन माता-पिता को दे दें।',
        },
        emoji: '🔒',
        isSafeHeroChoice: true,
        feedback: {
          en: 'BRILLIANT DIGITAL SAFETY! Private parts are strictly private, online and offline. Parents will handle it safely.',
          ta: 'மிகச்சிறந்த பாதுகாப்பு முறை! உங்கள் அந்தரங்க புகைப்படங்களை யாரிடமும் பகிரக்கூடாது.',
          hi: 'बेहतरीन डिजिटल सुरक्षा! निजी तस्वीरें कभी किसी के साथ साझा नहीं करनी चाहिए।',
        },
        objectiveScores: {
          bodyOwnership: true,
          firmRefusal: true,
          moveAway: true,
          tellAdult: true,
        },
      },
      {
        id: 'c3_bad',
        text: {
          en: 'Take the picture because you want game bonus coins.',
          ta: 'விளையாட்டில் நாணயங்கள் கிடைக்கும் என ஆசைப்பட்டு புகைப்படம் அனுப்புவது.',
          hi: 'गेम में सिक्के पाने के लालच में तस्वीर भेज देना।',
        },
        emoji: '⚠️',
        isSafeHeroChoice: false,
        feedback: {
          en: 'Never share private photos for any game or prize. Safety and privacy are priceless.',
          ta: 'எந்த பரிசுக்காகவும் அந்தரங்க புகைப்படங்களை பகிரக்கூடாது.',
          hi: 'किसी भी इनाम या खेल के लिए निजी तस्वीर कभी न भेजें।',
        },
        objectiveScores: {
          bodyOwnership: false,
          firmRefusal: false,
          moveAway: false,
          tellAdult: false,
        },
      },
    ],
  },
];
