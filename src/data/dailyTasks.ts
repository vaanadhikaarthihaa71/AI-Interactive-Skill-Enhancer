import { DailyTaskItem } from '../types';

export const DAILY_TASKS: DailyTaskItem[] = [
  {
    id: 'potty_training',
    category: 'toilet',
    title: {
      en: 'Potty & Toilet Training Routine',
      ta: 'கழிப்பறை & டாய்லெட் பயிற்சி முறை',
      hi: 'शौचालय (Potty) प्रशिक्षण दिनचर्या',
    },
    description: {
      en: 'Learn the calm, clean steps for using the toilet independently, flushing, and washing hands.',
      ta: 'கழிப்பறையை பயமின்றி சுயமாக பயன்படுத்துதல், ஃப்ளஷ் செய்தல் மற்றும் கைகளை சுத்தமாக கழுவுதல்.',
      hi: 'शौचालय का उपयोग करने, फ्लश करने और हाथ धोने के स्वच्छ और शांत चरण सीखें।',
    },
    iconEmoji: '🚽',
    importance: {
      en: 'Builds vital personal hygiene independence, confidence, and dignity for every growing child.',
      ta: 'ஒவ்வொரு குழந்தையின் சுய கவனிப்பு, உடல் சுகாதாரம் மற்றும் தன்னம்பிக்கையை வளர்க்கிறது.',
      hi: 'हर बढ़ते बच्चे के लिए स्वच्छता, आत्मविश्वास और स्वतंत्रता का निर्माण करता है।',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Notice Tummy Feeling & Tell Caregiver',
          ta: 'உணர்வை கவனித்து பெரியவர்களிடம் கூறவும்',
          hi: 'आवश्यकता महसूस होने पर बड़े को बताएँ',
        },
        instruction: {
          en: 'When your tummy feels full or pressed, stop what you are doing. Say calmly: "I need the washroom please" and walk with your caregiver to the bathroom.',
          ta: 'வயிற்றில் அழுத்தம் உணர்ந்ததும், செய்கின்ற வேலையை நிறுத்துங்கள். "எனக்கு கழிப்பறை வேண்டும்" என்று அமைதியாகக் கூறி பெரியவர்களுடன் செல்லவும்.',
          hi: 'जब पेट में भारीपन या आवश्यकता महसूस हो, तो रुकें। शांत स्वर में कहें: "मुझे शौचालय जाना है" और बड़े के साथ जाएँ।',
        },
        emoji: '🚶‍♂️',
        tip: {
          en: 'Do not wait or hold it in; telling someone early keeps you comfortable and accident-free.',
          ta: 'தாமதிக்காமல் உடனே கூறுவது உங்களை பதற்றமின்றி சுத்தமாக வைத்திருக்க உதவும்.',
          hi: 'देर न करें; समय पर बताने से आप शांत और स्वच्छ रहते हैं।',
        },
      },
      {
        stepNumber: 2,
        title: {
          en: 'Lower Pants & Underpants, Then Sit Down',
          ta: 'ஆடையை கீழே இறக்கி வசதியாக அமரவும்',
          hi: 'कपड़े नीचे करें और आराम से बैठें',
        },
        instruction: {
          en: 'Pull down your pants and underpants together down to your knees. Sit evenly on the toilet seat and rest your feet flat on the step stool.',
          ta: 'பேண்ட் மற்றும் உள்ளாடையை முழங்கால் வரை இறக்கி, கால்களை தாங்கியில் வைத்து கழிப்பறை இருக்கையில் நேராக அமரவும்.',
          hi: 'पैंट और अंडरवियर को घुटनों तक नीचे करें। सीट पर आराम से बैठें और पैर स्टूल पर टिकाएँ।',
        },
        emoji: '🧘',
        tip: {
          en: 'Relax your shoulders and take 3 slow, deep belly breaths while you sit.',
          ta: 'தோள்களை தளர்த்தி, 3 மெதுவான ஆழமான மூச்சு எடுத்து அமைதியாக இருக்கவும்.',
          hi: 'कंधे ढीले छोड़ें और बैठते समय ३ गहरी व शांत साँसें लें।',
        },
      },
      {
        stepNumber: 3,
        title: {
          en: 'Wipe Gently from Front to Back',
          ta: 'முன்னிருந்து பின்னோக்கி மென்மையாக துடைக்கவும்',
          hi: 'आगे से पीछे की ओर धीरे से पोंछें',
        },
        instruction: {
          en: 'Take 3 sheets of soft toilet paper or use water spray. Wipe gently from front to back until your skin feels completely clean and dry.',
          ta: 'சுத்தமான டாய்லெட் பேப்பர் அல்லது நீரால் முன்னிருந்து பின்னோக்கி மென்மையாக துடைக்கவும்.',
          hi: 'साफ टिशू या पानी से आगे से पीछे की दिशा में कोमलता से सफाई करें।',
        },
        emoji: '🧻',
        tip: {
          en: 'Always wipe front to back to protect sensitive skin and prevent germs.',
          ta: 'முன்னிருந்து பின்னோக்கி துடைப்பது சருமத்தை கிருமிகளிடமிருந்து பாதுகாக்கும்.',
          hi: 'हमेशा आगे से पीछे पोंछने से त्वचा सुरक्षित रहती है।',
        },
      },
      {
        stepNumber: 4,
        title: {
          en: 'Pull Up Pants & Press the Flush Button',
          ta: 'ஆடையை அணிந்து ஃப்ளஷ் பட்டனை அழுத்தவும்',
          hi: 'कपड़े पहनें और फ्लश का बटन दबाएँ',
        },
        instruction: {
          en: 'Pull up your underpants and pants to your waist. Turn around and give the flush button one firm, gentle press to wash everything away.',
          ta: 'ஆடைகளை இடுப்பு வரை சரியாக இழுத்து அணிந்து, ஃப்ளஷ் பட்டனை ஒருமுறை மென்மையாக அழுத்தவும்.',
          hi: 'कपड़े ठीक से ऊपर खींचें और फिर फ्लश का बटन एक बार धीरे से दबाएँ।',
        },
        emoji: '🌊',
        tip: {
          en: 'If the flush sound is loud, you can cover one ear while pressing with the other hand.',
          ta: 'ஃப்ளஷ் சத்தம் அதிகமாக இருந்தால் ஒரு காதை பொத்திக் கொண்டு அழுத்தலாம்.',
          hi: 'यदि फ्लश की आवाज़ तेज़ लगे, तो एक कान पर हाथ रख सकते हैं।',
        },
      },
      {
        stepNumber: 5,
        title: {
          en: 'Wash Hands with Soap & Dry with Towel',
          ta: '20 நொடிகள் சோப்பால் கை கழுவி துடைக்கவும்',
          hi: '२० सेकंड साबुन से हाथ धोएँ और तौलिये से सुखाएँ',
        },
        instruction: {
          en: 'Turn on the tap, rub soap to make rich white bubbles all over your palms and fingers for 20 seconds, rinse with water, and dry on a clean towel.',
          ta: 'தண்ணீரை திறந்து, சோப்பு நுரை வரும் வரை 20 நொடிகள் கைகளை நன்றாக தேய்த்துக் கழுவி துண்டால் துடைக்கவும்.',
          hi: 'नल खोलें, २० सेकंड तक साबुन से झाग बनाकर दोनों हाथ धोएँ, पानी से धोकर साफ तौलिये से सुखाएँ।',
        },
        emoji: '🧼',
        tip: {
          en: 'Sing the ABC song or count to 20 while rubbing soap bubbles!',
          ta: 'பாடல் பாடிக்கொண்டே 20 நொடிகள் கை கழுவுவது மகிழ்ச்சியளிக்கும்!',
          hi: '२० सेकंड तक हाथ धोने से सभी कीटाणु दूर भाग जाते हैं!',
        },
      },
    ],
    interactivePractice: {
      question: {
        en: 'When your tummy feels full and you need the toilet, what is the best first step?',
        ta: 'வயிற்றில் அழுத்தம் உணர்ந்து கழிப்பறை செல்ல வேண்டியிருக்கும் போது முதலில் என்ன செய்ய வேண்டும்?',
        hi: 'जब पेट में आवश्यकता लगे, तो सबसे पहला कदम क्या होना चाहिए?',
      },
      choices: [
        {
          id: 'opt_tell_caregiver',
          text: {
            en: 'Tell caregiver calmly: "I need washroom please" and walk to the toilet',
            ta: '"எனக்கு கழிப்பறை வேண்டும்" என்று கூறி பெரியவர்களிடம் உடனே தெரிவிக்க வேண்டும்',
            hi: 'शांत स्वर में कहें: "मुझे शौचालय जाना है" और बड़े को बताएँ',
          },
          emoji: '🗣️',
          isCorrect: true,
          feedback: {
            en: 'Super job! Telling someone immediately keeps you comfortable, safe, and clean!',
            ta: 'அருமை! உடனே தெரிவிப்பது உங்களை சுத்தமாகவும் பயமின்றியும் வைத்திருக்க உதவும்!',
            hi: 'बहुत बढ़िया! समय पर बताने से आप सुरक्षित और स्वच्छ रहते हैं!',
          },
        },
        {
          id: 'opt_hold_and_hide',
          text: {
            en: 'Keep holding it in and hide in the room',
            ta: 'அப்படியே அடக்கிக்கொண்டு அறையில் ஒளிந்துகொள்வது',
            hi: 'रोक कर रखना और कमरे में छिप जाना',
          },
          emoji: '🙈',
          isCorrect: false,
          feedback: {
            en: 'Holding it in hurts your tummy. Always tell a caregiver right away!',
            ta: 'அடக்கி வைப்பது வயிற்றுக்கு வலி தரும். உடனே பெரியவர்களிடம் சொல்லுங்கள்.',
            hi: 'रोकने से पेट दर्द हो सकता है। हमेशा तुरंत बताएँ!',
          },
        },
      ],
    },
  },

  {
    id: 'eating_cutlery_skills',
    category: 'eating',
    title: {
      en: 'Eating with Spoon, Fork & Table Manners',
      ta: 'ஸ்பூன், ஃபோர்க் மற்றும் உணவருந்தும் நற்பழக்கங்கள்',
      hi: 'चम्मच, कांटे और भोजन के अच्छे शिष्टाचार',
    },
    description: {
      en: 'Master sitting upright, holding your spoon with a 3-finger pencil grip, using a fork, and chewing calmly.',
      ta: 'நேராக அமர்ந்து, ஸ்பூனை 3 விரல்களால் சரியாக பிடித்து, சிந்தாமல் மென்று உண்பது.',
      hi: 'सीधे बैठकर चम्मच को सही पकड़ना, कांटे का उपयोग और शांति से चबाकर खाना सीखें।',
    },
    iconEmoji: '🍽️',
    importance: {
      en: 'Builds fine-motor coordination, neat meal habits, and calm dining with family and friends.',
      ta: 'உணவு மேஜையில் சிந்தாமல் நேர்த்தியாக உண்ணவும், கைகளின் ஒருங்கிணைப்பை வளர்க்கவும் உதவுகிறது.',
      hi: 'भोजन के समय आत्मनिर्भरता, स्वच्छता और पारिवारिक शिष्टाचार को बढ़ाता है।',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Sit Upright & Unfold Napkin on Lap',
          ta: 'நேராக அமர்ந்து நாப்கினை மடியில் விரிக்கவும்',
          hi: 'सीधे बैठें और नैपकिन को गोद में रखें',
        },
        instruction: {
          en: 'Sit comfortably upright on your chair with feet resting on the floor. Unfold your cloth napkin and place it flat on your lap to catch any food drops.',
          ta: 'நாற்காலியில் நேராக அமர்ந்து, நாப்கினை விரித்து மடியில் வைக்கவும். இது உணவு ஆடையின் மேல் சிந்துவதை தடுக்கும்.',
          hi: 'कुर्सी पर सीधे बैठें। भोजन को गिरने से बचाने के लिए नैपकिन को खोलकर अपनी गोद में रखें।',
        },
        emoji: '🪑',
        tip: {
          en: 'Keeping elbows off the table gives your arms plenty of room to eat comfortably.',
          ta: 'மேஜை மீது சாய்ந்து படுக்காமல் நேராக அமரவும்.',
          hi: 'संतुलन बनाए रखने के लिए मेज पर सीधे बैठें।',
        },
      },
      {
        stepNumber: 2,
        title: {
          en: 'Hold Spoon with 3-Finger Pencil Grip',
          ta: 'ஸ்பூனை 3 விரல்களால் சரியாக பிடித்து உண்ணவும்',
          hi: 'चम्मच को ३ उंगलियों से पेंसिल की तरह पकड़ें',
        },
        instruction: {
          en: 'Grip your spoon handle using your thumb, index, and middle finger (just like holding a crayon or pencil). Scoop a small bite of food from the bowl toward you.',
          ta: 'பென்சில் பிடிப்பது போல் பெருவிரல், ஆள்காட்டி மற்றும் நடுவிரலால் ஸ்பூனை பிடித்து, சிறிய அளவில் உணவை எடுக்கவும்.',
          hi: 'पेंसिल की तरह अंगूठे और दो उंगलियों से चम्मच पकड़ें और थोड़ा भोजन उठाकर मुँह तक लाएँ।',
        },
        emoji: '🥄',
        tip: {
          en: 'Small spoonfuls prevent food from spilling and make chewing easy.',
          ta: 'சிறிய அளவு உணவை எடுப்பது சிந்தாமல் சாப்பிட உதவும்.',
          hi: 'छोटे निवाले लेने से खाना गिरता नहीं है।',
        },
      },
      {
        stepNumber: 3,
        title: {
          en: 'Hold Fork Prongs Down & Spear Food Gently',
          ta: 'ஃபோர்க்கை கீழ்நோக்கி பிடித்து மெதுவாக குத்தி எடுக்கவும்',
          hi: 'कांटे को फल या सब्जी में धीरे से दबाकर उठाएँ',
        },
        instruction: {
          en: 'Hold the fork handle with prongs pointing down. Press the prongs gently into a piece of fruit or vegetable, lift it to your mouth, and bite.',
          ta: 'ஃபோர்க்கை கீழ்நோக்கி பிடித்து, பழம் அல்லது காய்கறியில் மெதுவாக குத்தி வாய்க்கு கொண்டு செல்லவும்.',
          hi: 'कांटे को फल या सब्जी के टुकड़े में धीरे से चुभोकर मुँह तक लाएँ।',
        },
        emoji: '🍴',
        tip: {
          en: 'Only put the front prongs in your mouth; never push the fork too deep.',
          ta: 'ஃபோர்க்கை வாயின் உள்ளே அதிகமாக நுழைக்க வேண்டாம்.',
          hi: 'कांटे को मुँह में बहुत गहरा न ले जाएँ।',
        },
      },
      {
        stepNumber: 4,
        title: {
          en: 'Chew with Lips Closed & Dab Mouth with Napkin',
          ta: 'உதடுகளை மூடி மெல்லுதல் & நாப்கினால் வாயை துடைத்தல்',
          hi: 'मुँह बंद करके चबाएँ और नैपकिन से मुँह पोंछें',
        },
        instruction: {
          en: 'Keep your lips closed and chew food 10 times until soft before swallowing. Use your lap napkin to gently dab around your mouth when finished.',
          ta: 'உதடுகளை மூடி 10 முறை நன்றாக மென்று விழுங்கவும். சாப்பிட்ட பின் நாப்கினால் வாயை மென்மையாக துடைக்கவும்.',
          hi: 'मुँह बंद करके धीरे-धीरे चबाएँ। निगलने के बाद नैपकिन से मुँह साफ करें।',
        },
        emoji: '😋',
        tip: {
          en: 'Swallow completely before taking a sip of water or speaking.',
          ta: 'முழுமையாக விழுங்கிய பின்னரே நீர் அருந்தவும் அல்லது பேசவும்.',
          hi: 'बोलने या पानी पीने से पहले निवाला निगल लें।',
        },
      },
    ],
    interactivePractice: {
      question: {
        en: 'How should you hold your spoon when eating rice, cereal, or soup?',
        ta: 'சாதம் அல்லது சூப் சாப்பிடும் போது ஸ்பூனை எவ்வாறு பிடிக்க வேண்டும்?',
        hi: 'चावल, दलिया या सूप खाते समय चम्मच को कैसे पकड़ना चाहिए?',
      },
      choices: [
        {
          id: 'opt_pencil_grip',
          text: {
            en: 'Hold gently with 3 fingers like a pencil and take small scoops',
            ta: 'பென்சில் பிடிப்பது போல் 3 விரல்களால் பிடித்து சிறிய கவளமாக எடுக்க வேண்டும்',
            hi: 'पेंसिल की तरह ३ उंगलियों से पकड़ें और छोटे निवाले लें',
          },
          emoji: '🥄',
          isCorrect: true,
          feedback: {
            en: 'Brilliant meal skills! Holding gently with fingers gives you full control and zero spills!',
            ta: 'மிகச் சிறந்த முறை! இவ்வாறு பிடிப்பது உணவு சிந்தாமல் அழகாக சாப்பிட உதவும்!',
            hi: 'बहुत बढ़िया! चम्मच को सही से पकड़ने से खाना गिरता नहीं है!',
          },
        },
        {
          id: 'opt_fist_slam',
          text: {
            en: 'Grab with a tight fist and fling food across the table',
            ta: 'முழு கையால் இறுக்கமாக பிடித்து உணவை சிதறடித்தல்',
            hi: 'पूरी मुट्ठी से कसकर पकड़ना और खाना बिखेरना',
          },
          emoji: '👊',
          isCorrect: false,
          feedback: {
            en: 'Gentle fingers keep the table clean. Let us use a calm 3-finger pencil grip.',
            ta: 'விரல்களால் மென்மையாக பிடிப்பதே சிறந்த வழி. அமைதியாக உண்ண பழகுங்கள்.',
            hi: 'शांत तरीके से उंगलियों से पकड़ें ताकि खाना न बिखरे।',
          },
        },
      ],
    },
  },

  {
    id: 'brushing_teeth_hygiene',
    category: 'hygiene',
    title: {
      en: 'Brushing Teeth Morning & Night',
      ta: 'காலை மற்றும் இரவு பல் துலக்கும் முறை',
      hi: 'सुबह और रात को दाँत साफ करने का तरीका',
    },
    description: {
      en: 'Keep your smile bright, fresh, and healthy with pea-sized toothpaste, gentle circles, and water rinsing.',
      ta: 'பற்களை சுத்தமாகவும் பிரகாசமாகவும் வைத்திருக்க பட்டாணி அளவு பேஸ்ட்டால் வட்ட வடிவில் துலக்குதல்.',
      hi: 'मटर के दाने जितना पेस्ट लगाकर गोल-गोल घुमाते हुए दाँतों की कोमलता से सफाई करना सीखें।',
    },
    iconEmoji: '🪥',
    importance: {
      en: 'Protects teeth from cavities, pain, and sensitive sensory discomfort.',
      ta: 'பல் சொத்தை, வலி மற்றும் தொந்தரவுகளில் இருந்து பற்களை பாதுகாக்கிறது.',
      hi: 'दाँतों को कीड़ों और दर्द से सुरक्षित रखता है।',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Pea-Sized Toothpaste on Soft Toothbrush',
          ta: 'மென்மையான பிரஷில் பட்டாணி அளவு பேஸ்ட் வைக்கவும்',
          hi: 'ब्रश पर मटर के दाने जितना टूथपेस्ट लगाएँ',
        },
        instruction: {
          en: 'Wet your brush bristles for 1 second under the tap. Squeeze a tiny pea-sized drop of toothpaste right in the center of the bristles.',
          ta: 'பிரஷை நனைத்து, அதன் நடுவில் பட்டாணி அளவு சிறிதளவு டூத்பேஸ்ட் வைக்கவும்.',
          hi: 'ब्रश को हल्का गीला करें और बीच में मटर के दाने जितना टूथपेस्ट लगाएँ।',
        },
        emoji: '🫛',
        tip: {
          en: 'A tiny pea-sized amount is plenty to clean all your teeth cleanly.',
          ta: 'சிறிய அளவு பேஸ்ட்டே பற்களை முழுமையாக சுத்தம் செய்ய போதுமானது.',
          hi: 'थोड़ा सा पेस्ट ही दाँतों की पूरी सफाई के लिए काफी है।',
        },
      },
      {
        stepNumber: 2,
        title: {
          en: 'Brush in Gentle Circles for 2 Minutes',
          ta: '2 நிமிடங்கள் அனைத்து பற்களையும் வட்ட வடிவில் துலக்கவும்',
          hi: '२ मिनट तक हल्के हाथों से गोल-गोल घुमाकर ब्रश करें',
        },
        instruction: {
          en: 'Move your brush in small friendly circles across front teeth, back molars, and chewing tops for 2 full minutes.',
          ta: 'முன் பற்கள், பக்கவாட்டு பற்கள் மற்றும் மெல்லும் பகுதிகளை 2 நிமிடங்கள் மென்மையாக வட்ட வடிவில் துலக்கவும்.',
          hi: 'सामने, पीछे और चबाने वाले सभी दाँतों को २ मिनट तक गोल-गोल घुमाते हुए ब्रश करें।',
        },
        emoji: '🔄',
        tip: {
          en: 'Brush softly like petting a kitten; soft bristles protect your delicate gums.',
          ta: 'மென்மையாக தேய்ப்பது ஈறுகளுக்கு எந்த வலியும் தராது.',
          hi: 'हल्के हाथों से ब्रश करने से मसूड़ों को आराम मिलता है।',
        },
      },
      {
        stepNumber: 3,
        title: {
          en: 'Spit Foam, Swish Water Cup & Smile Bright',
          ta: 'துப்பிவிட்டு, நீரால் வாய் கொப்பளித்து புன்னகைக்கவும்',
          hi: 'झाग थूकें, पानी से कुल्ला करें और मुस्कुराएँ',
        },
        instruction: {
          en: 'Spit out all toothpaste foam into the sink. Take water in a cup, swish around your mouth, spit it out, and show off your sparkling smile!',
          ta: 'நுரையை வாஷ்பேசினில் துப்பி, நீரால் வாய் கொப்பளித்து முகம் துடைத்து புன்னகைக்கவும்!',
          hi: 'झाग बेसिन में थूकें, कप से पानी लेकर कुल्ला करें और चमकती मुस्कान दिखाएँ!',
        },
        emoji: '✨',
        tip: {
          en: 'Rinse your toothbrush clean and stand it upright in your cup.',
          ta: 'பிரஷை நீரால் கழுவி நேராக வைக்கவும்.',
          hi: 'ब्रश को धोकर सीधा रखें।',
        },
      },
    ],
    interactivePractice: {
      question: {
        en: 'How should you move your toothbrush to keep gums safe and teeth sparkling?',
        ta: 'பற்களையும் ஈறுகளையும் பாதுகாக்க பிரஷை எவ்வாறு நகர்த்த வேண்டும்?',
        hi: 'दाँतों और मसूड़ों की सुरक्षा के लिए ब्रश कैसे करना चाहिए?',
      },
      choices: [
        {
          id: 'opt_gentle_circles',
          text: {
            en: 'Use gentle small circles on all teeth for 2 minutes',
            ta: 'மென்மையான சிறிய வட்ட வடிவில் 2 நிமிடங்கள் துலக்க வேண்டும்',
            hi: '२ मिनट तक हल्के हाथों से गोल-गोल घुमाकर दाँत साफ करें',
          },
          emoji: '🪥',
          isCorrect: true,
          feedback: {
            en: 'Outstanding brushing! Gentle circles clean every corner without hurting your gums!',
            ta: 'அருமை! மென்மையாக துலக்குவது பற்களை பளபளப்பாகவும் ஆரோக்கியமாகவும் மாற்றும்!',
            hi: 'बहुत खूब! कोमलता से ब्रश करने से दाँत चमकते हैं और मसूड़े सुरक्षित रहते हैं!',
          },
        },
        {
          id: 'opt_scrub_hard',
          text: {
            en: 'Scrub roughly like a broom and swallow the foam',
            ta: 'மிக வேகமாக தேய்த்து பேஸ்ட்டை விழுங்குவது',
            hi: 'बहुत जोर से रगड़ना और झाग निगल जाना',
          },
          emoji: '💥',
          isCorrect: false,
          feedback: {
            en: 'Rough scrubbing hurts gums. Always use soft friendly circles and spit foam out.',
            ta: 'வேகமாக தேய்ப்பது ஈறுகளை புண்ணாக்கும். மென்மையாக துலக்க பழகுங்கள்.',
            hi: 'जोर से रगड़ने से दर्द हो सकता है। हमेशा प्यार से गोल-गोल ब्रश करें।',
          },
        },
      ],
    },
  },

  {
    id: 'handwashing_clean_routine',
    category: 'hygiene',
    title: {
      en: 'Handwashing: 20-Second Clean Routine',
      ta: '20 நொடிகள் கை கழுவும் சுகாதார முறை',
      hi: '२० सेकंड हाथ धोने की स्वच्छ दिनचर्या',
    },
    description: {
      en: 'Learn how to make rich soap bubbles on palms, backs, and fingers to keep hands germ-free and fresh.',
      ta: 'கைகளை நனைத்து, சோப்பு நுரை கொண்டு 20 நொடிகள் சுத்தமாக கழுவி துடைக்கும் முறை.',
      hi: 'हाथों को गीला करना, साबुन से झाग बनाना और कीटाणुओं को दूर भगाने का तरीका।',
    },
    iconEmoji: '🧼',
    importance: {
      en: 'Prevents illnesses and keeps tummy safe before eating and after playing or touching surfaces.',
      ta: 'உணவு உண்பதற்கு முன்பும் விளையாடிய பின்பும் கிருமிகளை நீக்கி நோய்களிலிருந்து பாதுகாக்கிறது.',
      hi: 'खाने से पहले और खेलने के बाद हाथ धोना बीमारियों से बचाता है।',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Turn on Tap Water & Wet Both Hands',
          ta: 'தண்ணீரை திறந்து இரு கைகளையும் நனைக்கவும்',
          hi: 'नल खोलें और दोनों हाथ गीले करें',
        },
        instruction: {
          en: 'Turn on the tap water gently so it flows smoothly. Hold both hands under the running stream until completely wet.',
          ta: 'தண்ணீரை திறந்து, இரு கைகளையும் ஓடும் தண்ணீரில் நன்றாக நனைக்கவும்.',
          hi: 'नल को हल्का खोलें और दोनों हाथों को पानी से अच्छी तरह गीला करें।',
        },
        emoji: '🚰',
        tip: {
          en: 'Use lukewarm, comfortable water that feels nice on your skin.',
          ta: 'மிதமான நீரால் கைகளை நனைப்பது சுகமாக இருக்கும்.',
          hi: 'आरामदायक पानी से हाथ गीले करें।',
        },
      },
      {
        stepNumber: 2,
        title: {
          en: 'Rub Soap to Make Rich Bubbles (20 Seconds)',
          ta: '20 நொடிகள் சோப்பால் நுரை வரும் வரை தேய்க்கவும்',
          hi: '२० सेकंड तक साबुन से झाग बनाकर मलें',
        },
        instruction: {
          en: 'Pump 1 drop of liquid soap or lather soap bar. Rub palms together, scrub the backs of both hands, and clean between all 10 fingers until covered in white bubbles.',
          ta: 'சோப்பை எடுத்து உள்ளங்கைகள், புறங்கைகள் மற்றும் விரல்களுக்கு இடையே நுரை வரும் வரை 20 நொடிகள் தேய்க்கவும்.',
          hi: 'साबुन लेकर दोनों हथेलियों, हाथों के पीछे और उंगलियों के बीच २० सेकंड तक झाग बनाएँ।',
        },
        emoji: '🫧',
        tip: {
          en: 'Sing the Happy Birthday song twice to easily count 20 seconds!',
          ta: 'பாடல் பாடிக்கொண்டே 20 நொடிகள் நுரை தேய்ப்பது சுலபமானது!',
          hi: '२० सेकंड गिनने के लिए मन में कोई प्यारी कविता गुनगुनाएँ!',
        },
      },
      {
        stepNumber: 3,
        title: {
          en: 'Rinse Away All Bubbles Under Clean Water',
          ta: 'தண்ணீரில் சோப்பு நுரையை முழுமையாக கழுவவும்',
          hi: 'पानी से सारा साबुन अच्छी तरह धोएँ',
        },
        instruction: {
          en: 'Hold both hands under running water and rub until every single slippery soap bubble washes down the drain.',
          ta: 'ஓடும் தண்ணீரில் கைகளை தேய்த்து சோப்பு நுரையை சுத்தமாக கழுவி வெளியேற்றவும்.',
          hi: 'नल के नीचे हाथ रगड़कर सारा झाग और साबुन पूरी तरह से धो लें।',
        },
        emoji: '🌊',
        tip: {
          en: 'Make sure no slippery soap remains on your wrists or fingers.',
          ta: 'சோப்பு முற்றிலும் நீங்கிவிட்டதா என்று பார்க்கவும்.',
          hi: 'सुनिश्चित करें कि हाथों पर कोई चिकनाहट न रहे।',
        },
      },
      {
        stepNumber: 4,
        title: {
          en: 'Dry Thoroughly with a Clean Soft Towel',
          ta: 'சுத்தமான மென்மையான துண்டால் கைகளை துடைக்கவும்',
          hi: 'साफ और सूखे तौलिये से हाथ पोंछें',
        },
        instruction: {
          en: 'Turn off the tap using your elbow or a towel. Pat both hands gently with a clean dry towel until fresh and dry.',
          ta: 'குழாயை மூடிவிட்டு, சுத்தமான துண்டால் கைகளை மென்மையாக துடைத்து உலர்த்தவும்.',
          hi: 'नल बंद करें और साफ तौलिये से थपथपाकर दोनों हाथ पूरी तरह सुखाएँ।',
        },
        emoji: '🧖',
        tip: {
          en: 'Dry between all your fingers so hands feel cozy and fresh.',
          ta: 'விரல்களுக்கு இடையேயும் ஈரம் இல்லாமல் துடைக்கவும்.',
          hi: 'उंगलियों के बीच भी अच्छी तरह सुखाएँ।',
        },
      },
    ],
    interactivePractice: {
      question: {
        en: 'For how long should you rub soap bubbles on your hands before rinsing?',
        ta: 'கைகளை கழுவும் போது சோப்பு நுரையால் எத்தனை நொடிகள் தேய்க்க வேண்டும்?',
        hi: 'हाथ धोते समय साबुन का झाग कितनी देर तक मलना चाहिए?',
      },
      choices: [
        {
          id: 'opt_twenty_sec',
          text: {
            en: 'Rub soap bubbles everywhere for 20 seconds',
            ta: '20 நொடிகள் அனைத்து பக்கங்களிலும் சோப்பு நுரையை தேய்க்க வேண்டும்',
            hi: '२० सेकंड तक चारों तरफ साबुन का झाग मलें',
          },
          emoji: '🧼',
          isCorrect: true,
          feedback: {
            en: 'Super hygiene habit! 20 seconds of soapy bubbles washes away every germ!',
            ta: 'அருமையான பழக்கம்! 20 நொடிகள் தேய்ப்பது கிருமிகளை முழுமையாக விரட்டும்!',
            hi: 'शाबाश! २० सेकंड तक हाथ धोने से सभी कीटाणु समाप्त हो जाते हैं!',
          },
        },
        {
          id: 'opt_one_sec_wipe',
          text: {
            en: 'Dip for 1 second and wipe wet hands on your shirt',
            ta: '1 நொடி நனைத்துவிட்டு சட்டையில் துடைப்பது',
            hi: '१ सेकंड में हाथ निकालकर कपड़े पर पोंछ लेना',
          },
          emoji: '👕',
          isCorrect: false,
          feedback: {
            en: 'Wiping on clothes keeps germs alive. Always lather 20 seconds and use a clean towel.',
            ta: 'சட்டையில் துடைப்பது தவறானது. 20 நொடிகள் தேய்த்து துண்டால் துடைக்கவும்.',
            hi: 'कपड़ों पर पोंछने से कीटाणु नहीं जाते। हमेशा तौलिये का प्रयोग करें।',
          },
        },
      ],
    },
  },

  {
    id: 'dressing_clothing_routine',
    category: 'self_care',
    title: {
      en: 'Getting Dressed: Shirt, Pants & Shoes',
      ta: 'ஆடை மற்றும் காலணிகள் அணியும் முறை',
      hi: 'कपड़े और जूते पहनने का आसान तरीका',
    },
    description: {
      en: 'Step-by-step calm guide to putting on your shirt, pulling up pants, wearing socks, and fastening shoes.',
      ta: 'சட்டை அணிவது, பேண்ட் போடுவது, சாக்ஸ் மற்றும் காலணிகளை சுயமாக அணியும் எளிய படிநிலைகள்.',
      hi: 'शर्ट, पैंट, मोज़े और जूते आसानी से खुद पहनने के सरल चरण।',
    },
    iconEmoji: '👕',
    importance: {
      en: 'Fosters motor planning, self-confidence, and joyful daily morning independence.',
      ta: 'சுயமாக உடை அணியும் திறனையும் தன்னம்பிக்கையையும் வளர்க்கிறது.',
      hi: 'यह आत्मविश्वास और सुबह तैयार होने की स्वतंत्रता को बढ़ाता है।',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Lay Out Clean Clothes on Bed',
          ta: 'சுத்தமான ஆடைகளை படுக்கையில் நேராக வைக்கவும்',
          hi: 'साफ कपड़े बिस्तर पर सीधे फैलाकर रखें',
        },
        instruction: {
          en: 'Lay your shirt with the picture facing up and pants with waistband at the top on your bed so they are easy to grab.',
          ta: 'சட்டையின் முன் பகுதி மேலே இருக்கும்படியும், பேண்ட்டை நேராகவும் படுக்கையில் எடுத்து வைக்கவும்.',
          hi: 'शर्ट को सामने की तरफ से और पैंट को सीधा करके बिस्तर पर सजाकर रखें।',
        },
        emoji: '🛏️',
        tip: {
          en: 'Labels or tags always go in the back to keep your neck comfy.',
          ta: 'லேபிள் எப்போதும் பின்புறம் இருக்க வேண்டும்.',
          hi: 'टैग हमेशा पीछे की ओर रहना चाहिए ताकि चुभे नहीं।',
        },
      },
      {
        stepNumber: 2,
        title: {
          en: 'Head Through Neck Hole & Arms in Sleeves',
          ta: 'தலையை கழுத்து துவாரத்திலும் கைகளை சட்டையிலும் நுழைக்கவும்',
          hi: 'सिर को गले के हिस्से से और हाथों को आस्तीन में डालें',
        },
        instruction: {
          en: 'Hold the bottom of your shirt, slide your head through the neck hole, then push your arms through each sleeve.',
          ta: 'சட்டையின் கீழ் பகுதியை பிடித்து, தலையை கழுத்து வழியே நுழைத்து, கைகளை சட்டையில் நுழைக்கவும்.',
          hi: 'शर्ट को नीचे से पकड़ें, सिर को गले से बाहर निकालें और दोनों हाथ आस्तीन में डालें।',
        },
        emoji: '🙆‍♂️',
        tip: {
          en: 'Pull your shirt down smoothly over your tummy.',
          ta: 'சட்டையை கீழ்நோக்கி நேராக இழுத்து சரிசெய்யவும்.',
          hi: 'शर्ट को पेट के ऊपर आराम से नीचे खींचें।',
        },
      },
      {
        stepNumber: 3,
        title: {
          en: 'Sit Down, Step Feet in Pants & Pull Up',
          ta: 'அமர்ந்து கால்களை பேண்ட்டில் நுழைத்து இடுப்பு வரை இழுக்கவும்',
          hi: 'बैठकर दोनों पैर पैंट में डालें और ऊपर खींचें',
        },
        instruction: {
          en: 'Sit on the bed, slide one foot into the first pant leg, slide the second foot into the other leg, stand up, and pull waistband to your hips.',
          ta: 'படுக்கையில் அமர்ந்து, ஒவ்வொரு காலாக பேண்ட்டில் நுழைத்து, எழுந்து நின்று இடுப்பு வரை இழுக்கவும்.',
          hi: 'बिस्तर पर बैठें, एक-एक करके दोनों पैर पैंट में डालें, खड़े हों और कमर तक खींचें।',
        },
        emoji: '👖',
        tip: {
          en: 'Sitting down keeps your balance steady and prevents tipping over.',
          ta: 'அமர்ந்து அணிவது கீழே விழாமல் இருக்க உதவும்.',
          hi: 'बैठकर पहनने से संतुलन बना रहता है।',
        },
      },
      {
        stepNumber: 4,
        title: {
          en: 'Put on Socks & Fasten Shoes with Velcro',
          ta: 'சாக்ஸ் மற்றும் ஷூக்களை சுயமாக அணியவும்',
          hi: 'मोज़े पहनें और वेल्क्रो वाले जूते चिपकाएँ',
        },
        instruction: {
          en: 'Scrunch sock over toes and pull up over your heel. Slip each foot into the matching shoe and press the Velcro straps firmly closed.',
          ta: 'சாக்ஸை விரல்களில் மாட்டி குதிகால் வரை இழுக்கவும். ஷூவில் காலை நுழைத்து வெல்க்ரோவை ஒட்டவும்.',
          hi: 'मोज़े एड़ी तक खींचें। पैर जूते में डालकर वेल्क्रो की पट्टी अच्छी तरह चिपकाएँ।',
        },
        emoji: '👟',
        tip: {
          en: 'Match the curve of your shoes so your big toes point forward comfortably.',
          ta: 'வலது மற்றும் இடது காலணிகளை சரியாக பார்த்து அணியவும்.',
          hi: 'दायाँ और बायाँ जूता सही पैर में पहनें।',
        },
      },
    ],
    interactivePractice: {
      question: {
        en: 'Where should the shirt tag or label go when putting on your t-shirt?',
        ta: 'சட்டை அணியும் போது அதன் லேபிள் எந்தப் பகுதியில் இருக்க வேண்டும்?',
        hi: 'शर्ट पहनते समय उसका टैग (लेबल) किस तरफ होना चाहिए?',
      },
      choices: [
        {
          id: 'opt_tag_back',
          text: {
            en: 'The label or tag always goes in the back',
            ta: 'லேபிள் எப்போதும் பின்புறத்தில் இருக்க வேண்டும்',
            hi: 'टैग हमेशा पीछे की तरफ होना चाहिए',
          },
          emoji: '🏷️',
          isCorrect: true,
          feedback: {
            en: 'Perfect! Putting the tag in the back ensures your shirt fits comfortably and looks great!',
            ta: 'அருமை! லேபிள் பின்புறம் இருப்பது சட்டை நேர்த்தியாக பொருந்த உதவும்!',
            hi: 'बहुत बढ़िया! टैग पीछे रहने से शर्ट बिल्कुल सही बैठती है!',
          },
        },
        {
          id: 'opt_tag_front',
          text: {
            en: 'Wear the tag right on your chin in front',
            ta: 'லேபிளை முகத்தின் முன்புறம் வைத்து அணிவது',
            hi: 'टैग को आगे चेहरे की तरफ रखना',
          },
          emoji: '🙈',
          isCorrect: false,
          feedback: {
            en: 'Tag in front makes the shirt backwards. Always put the tag in the back.',
            ta: 'முன்புறம் வைத்தால் சட்டை தலைகீழாக மாறும். எப்போதும் பின்புறம் வைக்கவும்.',
            hi: 'आगे रखने से शर्ट उल्टी हो जाती है। हमेशा पीछे रखें।',
          },
        },
      ],
    },
  },

  {
    id: 'greeting_manners_social',
    category: 'manners',
    title: {
      en: 'How to Greet Someone & Say Please/Thank You',
      ta: 'வணக்கம் கூறுதல் & நன்றி தெரிவிக்கும் நற்பழக்கம்',
      hi: 'अभिवादन (नमस्ते / Hello) और धन्यवाद कहना',
    },
    description: {
      en: 'Learn how to wave hello, say "Namaste / Good Morning", ask with "Please", and thank others with a smile.',
      ta: 'வணக்கம் கூறுவது, "தயவுசெய்து" என்று கேட்பது மற்றும் உதவியவர்களுக்கு அன்புடன் நன்றி தெரிவிப்பது.',
      hi: 'मुस्कुराकर नमस्ते कहना, "कृपया" और "धन्यवाद" बोलना सीखें।',
    },
    iconEmoji: '👋',
    importance: {
      en: 'Helps people understand your kind heart and makes social interaction friendly, warm, and calm.',
      ta: 'மற்றவர்களோடு அன்பான நட்பை உருவாக்கவும் நல்ல பழக்கங்களை வெளிப்படுத்தவும் உதவுகிறது.',
      hi: 'यह आपके अच्छे व्यवहार को दर्शाता है और सभी से संबंध मधुर बनाता है।',
    },
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Look with a Gentle Smile & Wave Hand Hello',
          ta: 'புன்னகையுடன் பார்த்து மென்மையாக கை அசைக்கவும்',
          hi: 'मुस्कुराएँ और हाथ हिलाकर स्वागत करें',
        },
        instruction: {
          en: 'When someone walks up to you, look towards them gently, give a soft smile, and raise your hand for a friendly wave.',
          ta: 'யாராவது வரும்போது, அவர்களை பார்த்து புன்னகைத்து மென்மையாக கை அசைக்கவும் அல்லது வணக்கம் கூறவும்.',
          hi: 'जब कोई आए, तो उनकी तरफ देखकर मुस्कुराएँ और हाथ हिलाएँ या नमस्ते करें।',
        },
        emoji: '😊',
        tip: {
          en: 'You can also put your hands together in a polite Namaste.',
          ta: 'கைகளை கூப்பி "வணக்கம்" என்றும் கூறலாம்.',
          hi: 'हाथ जोड़कर "नमस्ते" भी कह सकते हैं।',
        },
      },
      {
        stepNumber: 2,
        title: {
          en: 'Say Greeting in a Calm, Clear Voice',
          ta: 'தெளிவான குரலில் வணக்கம் அல்லது குட் மார்னிங் கூறவும்',
          hi: 'शांत आवाज़ में "नमस्ते" या "सुप्रभात" बोलें',
        },
        instruction: {
          en: 'Say: "Good Morning!" or "Hello! How are you?" in a steady, medium voice that is easy for others to hear.',
          ta: '"காலை வணக்கம்" அல்லது "வணக்கம், நலமா?" என்று அமைதியான தெளிவான குரலில் கூறவும்.',
          hi: '"सुप्रभात" या "नमस्ते, आप कैसे हैं?" शांत और स्पष्ट स्वर में बोलें।',
        },
        emoji: '🗣️',
        tip: {
          en: 'No need to shout; a soft, calm normal voice is perfect.',
          ta: 'சத்தமாக கத்தாமல் மிதமான குரலில் பேசவும்.',
          hi: 'चिल्लाने की ज़रूरत नहीं, मध्यम आवाज़ सबसे अच्छी है।',
        },
      },
      {
        stepNumber: 3,
        title: {
          en: 'Magic Words: "Please" to Ask & "Thank You!"',
          ta: 'மந்திர வார்த்தைகள்: "தயவுசெய்து" & "மிக்க நன்றி"',
          hi: 'जादुई शब्द: "कृपया" और "धन्यवाद"',
        },
        instruction: {
          en: 'When asking for help, water, or toys say: "Please". When someone hands you something or helps you, look at them and say: "Thank you!"',
          ta: 'உதவி கேட்கும்போது "தயவுசெய்து" என்றும், உதவி பெற்றதும் "மிக்க நன்றி" என்றும் கூறவும்.',
          hi: 'मदद मांगते समय "कृपया" और मदद मिलने पर "धन्यवाद" कहें।',
        },
        emoji: '🙏',
        tip: {
          en: 'Magic words show your kind heart and make everyone joyful to help you.',
          ta: 'நன்றி கூறுவது அனைவரையும் மகிழ்ச்சியடைய செய்யும்.',
          hi: 'धन्यवाद बोलने से सभी को खुशी मिलती है।',
        },
      },
    ],
    interactivePractice: {
      question: {
        en: 'A teacher or friend hands you a drawing book or a toy. What is the kindest thing to say?',
        ta: 'ஆசிரியர் அல்லது நண்பர் உங்களுக்கு ஒரு பொருளை தரும்போது என்ன கூற வேண்டும்?',
        hi: 'शिक्षक या दोस्त आपको कोई वस्तु देते हैं। आपको क्या कहना चाहिए?',
      },
      choices: [
        {
          id: 'opt_say_thank_you',
          text: {
            en: 'Smile, look at them and say: "Thank you very much!"',
            ta: 'புன்னகைத்து "மிக்க நன்றி!" என்று கூற வேண்டும்',
            hi: 'मुस्कुराकर कहें: "बहुत-बहुत धन्यवाद!"',
          },
          emoji: '🌟',
          isCorrect: true,
          feedback: {
            en: 'Wonderful manners! Saying thank you makes everyone feel respected and joyful!',
            ta: 'அருமையான பண்பு! நன்றி கூறுவது மற்றவர்களிடம் அன்பை வளர்க்கும்!',
            hi: 'बहुत सुंदर शिष्टाचार! धन्यवाद कहने से सब खुश होते हैं!',
          },
        },
        {
          id: 'opt_grab_ignore',
          text: {
            en: 'Snatch it quickly and walk away silently',
            ta: 'சத்தமில்லாமல் பிடுங்கிவிட்டு பேசாமல் நடப்பது',
            hi: 'छीनकर चुपचाप चले जाना',
          },
          emoji: '🙈',
          isCorrect: false,
          feedback: {
            en: 'Snatching hurts feelings. Always say a cheerful "Thank you!" when receiving things.',
            ta: 'பிடுங்குவது தவறான பழக்கம். அன்புடன் "நன்றி" சொல்ல பழகுங்கள்.',
            hi: 'छीनना गलत है। हमेशा मुस्कुराकर "धन्यवाद" कहें।',
          },
        },
      ],
    },
  },
];
