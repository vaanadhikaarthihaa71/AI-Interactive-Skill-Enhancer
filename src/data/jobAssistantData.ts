import { AppLanguage } from '../types';

import fabricBlockStampingImg from '../assets/images/fabric_block_stamping_1787286253501.jpg';
import fabricInkLoadingImg from '../assets/images/fabric_ink_loading_1787286264210.jpg';
import fabricDryingRackImg from '../assets/images/fabric_drying_rack_1787286274172.jpg';

import candleWaxPouringImg from '../assets/images/candle_wax_pouring_1787286288670.jpg';
import candleBotanicalArtImg from '../assets/images/candle_botanical_art_1787286300897.jpg';
import candlePackagingImg from '../assets/images/candle_packaging_1787286313512.jpg';

import nurseryPottingMixImg from '../assets/images/nursery_potting_mix_1787286325346.jpg';
import nurseryTransplantingImg from '../assets/images/nursery_transplanting_1787286337043.jpg';
import nurseryCareTagsImg from '../assets/images/nursery_care_tags_1787286349229.jpg';

export interface JobMaterial {
  id: string;
  name: string;
  nameTa: string;
  nameHi: string;
  emoji: string;
  purpose: string;
  purposeTa: string;
  purposeHi: string;
  safetyTip?: string;
  safetyTipTa?: string;
  safetyTipHi?: string;
}

export interface VocationalVisualSkill {
  id: string;
  title: string;
  titleTa: string;
  titleHi: string;
  desc: string;
  descTa: string;
  descHi: string;
  image: string;
  visualAlt?: string;
  visualTags: string[];
  visualTagsTa?: string[];
  visualTagsHi?: string[];
  emoji: string;
  difficulty?: 'Gentle (Level 1)' | 'Medium (Level 2)' | 'Artisan (Level 3)';
  difficultyTa?: string;
  difficultyHi?: string;
  proTip?: string;
  proTipTa?: string;
  proTipHi?: string;
}

export interface VideoChapter {
  id: string;
  title: string;
  titleTa: string;
  titleHi: string;
  duration: string; // e.g. "01:45"
  timestampSec: number;
  emoji: string;
  keyLearning: string;
  keyLearningTa: string;
  keyLearningHi: string;
  narrationScript: string;
  narrationScriptTa: string;
  narrationScriptHi: string;
  professionalTip: string;
  professionalTipTa: string;
  professionalTipHi: string;
}

export interface WorkEtiquetteRule {
  id: string;
  title: string;
  titleTa: string;
  titleHi: string;
  emoji: string;
  category: 'hygiene' | 'communication' | 'time' | 'safety' | 'quality';
  goodHabit: string;
  goodHabitTa: string;
  goodHabitHi: string;
  avoidHabit: string;
  avoidHabitTa: string;
  avoidHabitHi: string;
}

export interface StruggleCopingStrategy {
  id: string;
  struggleTitle: string;
  struggleTitleTa: string;
  struggleTitleHi: string;
  emoji: string;
  solutionSteps: { en: string; ta: string; hi: string }[];
  calmPhrase: { en: string; ta: string; hi: string };
}

export interface JobReadinessQuiz {
  id: string;
  question: string;
  questionTa: string;
  questionHi: string;
  options: {
    id: string;
    text: string;
    textTa: string;
    textHi: string;
    isCorrect: boolean;
    feedback: string;
    feedbackTa: string;
    feedbackHi: string;
  }[];
}

export interface VocationalJobProfile {
  id: string;
  title: string;
  titleTa: string;
  titleHi: string;
  category: 'Artisan & Craft' | 'Agriculture & Nature' | 'Food & Culinary' | 'Digital & Office' | 'Packaging & Eco-Products';
  categoryTa: string;
  categoryHi: string;
  emoji: string;
  badgeGradient: string;
  shortDesc: string;
  shortDescTa: string;
  shortDescHi: string;
  neurodivergentStrengths: string[];
  neurodivergentStrengthsTa: string[];
  neurodivergentStrengthsHi: string[];
  sensoryEnvironment: {
    noiseLevel: 'Quiet (Silent)' | 'Low (Soft)' | 'Moderate';
    noiseLevelTa: string;
    noiseLevelHi: string;
    motionPace: 'Gentle & Rhythmic' | 'Steady Pace' | 'Flexible';
    motionPaceTa: string;
    motionPaceHi: string;
    tactileType: 'Natural Fiber' | 'Smooth Paper' | 'Earthen Clay' | 'Organic Plants' | 'Bakery Dough';
    tactileTypeTa: string;
    tactileTypeHi: string;
  };
  videoTutorial: {
    videoTitle: string;
    videoTitleTa: string;
    videoTitleHi: string;
    totalDuration: string;
    visualPreviewTheme: string;
    instructorName: string;
    instructorRole: string;
    instructorRoleTa: string;
    instructorRoleHi: string;
    chapters: VideoChapter[];
  };
  requiredMaterials: JobMaterial[];
  stepByStepGuidelines: {
    stepNumber: number;
    title: string;
    titleTa: string;
    titleHi: string;
    emoji: string;
    instruction: string;
    instructionTa: string;
    instructionHi: string;
    proCheck: string;
    proCheckTa: string;
    proCheckHi: string;
    image?: string;
    visualAlt?: string;
    visualTags?: string[];
    visualTagsTa?: string[];
    visualTagsHi?: string[];
  }[];
  visualSkills?: VocationalVisualSkill[];
  etiquetteRules: WorkEtiquetteRule[];
  struggleCoping: StruggleCopingStrategy[];
  readinessQuiz: JobReadinessQuiz[];
}

export const VOCATIONAL_JOBS: VocationalJobProfile[] = [
  {
    id: 'fabric_block_printing',
    title: 'Fabric Block Printing Artisan',
    titleTa: 'துணி மர அச்சு கலைஞர் (Fabric Block Printing)',
    titleHi: 'कपड़ा ब्लॉक प्रिंटिंग कारीगर (Fabric Block Printing)',
    category: 'Artisan & Craft',
    categoryTa: 'கைவினை & கலை',
    categoryHi: 'हस्तशिल्प और कला',
    emoji: '🎨',
    badgeGradient: 'from-amber-600 via-orange-600 to-rose-700',
    shortDesc: 'Create artistic ethnic clothing and home decor by stamping intricate carved wooden blocks onto pure cotton textiles.',
    shortDescTa: 'பாரம்பரிய மர அச்சுகளைக் கொண்டு தூய பருத்தி துணிகளில் கண்கவர் வண்ண அச்சு பதிக்கும் கலைத் தொழில்.',
    shortDescHi: 'पारंपरिक लकड़ी के नक्काशीदार ब्लॉकों से सूती कपड़ों पर सुंदर व कलात्मक डिज़ाइन छापने का कार्य।',
    neurodivergentStrengths: [
      'Exceptional visual pattern alignment',
      'Calming repetitive rhythmic stamping',
      'Meticulous color consistency focus'
    ],
    neurodivergentStrengthsTa: [
      'கண்கவர் வடிவங்களை துல்லியமாக சீரமைக்கும் திறன்',
      'தொடர்ச்சியான தாள லயத்துடன் கூடிய அச்சு பதிவு',
      'வண்ணங்களை சமமாக கையாளும் ஆழ்ந்த கவனம்'
    ],
    neurodivergentStrengthsHi: [
      'पैटर्न को सटीक रूप से संरेखित करने की अद्भुत क्षमता',
      'लयबद्ध और शांत गति से दोहराव का काम',
      'समान रंगों और गुणवत्ता पर गहरा ध्यान'
    ],
    sensoryEnvironment: {
      noiseLevel: 'Low (Soft)',
      noiseLevelTa: 'குறைந்த ஒலி (மென்மையானது)',
      noiseLevelHi: 'कम आवाज (शांत)',
      motionPace: 'Gentle & Rhythmic',
      motionPaceTa: 'மெதுவான மற்றும் தாள லயம்',
      motionPaceHi: 'सौम्य और लयबद्ध',
      tactileType: 'Natural Fiber',
      tactileTypeTa: 'இயற்கை பருத்தி இழை',
      tactileTypeHi: 'प्राकृतिक सूती धागे',
    },
    videoTutorial: {
      videoTitle: 'Masterclass: Professional Block Printing & Client Presentation',
      videoTitleTa: 'நேரடி பயிற்சி: தொழில்முறை மர அச்சு மற்றும் வாடிக்கையாளர் மதிப்பு',
      videoTitleHi: 'व्यावसायिक प्रशिक्षण: कपड़ा ब्लॉक प्रिंटिंग और कार्यकुशलता',
      totalDuration: '10:45',
      visualPreviewTheme: 'from-orange-500 to-amber-700',
      instructorName: 'Master Weaver Annamalai & Trainer Priya',
      instructorRole: 'Lead Textile Artisan & Sensory Vocational Mentor',
      instructorRoleTa: 'தலைமை நெசவு கலைஞர் & தொழிற்பயிற்சி வழிகாட்டி',
      instructorRoleHi: 'वरिष्ठ कपड़ा शिल्पकार और व्यावसायिक मार्गदर्शक',
      chapters: [
        {
          id: 'bp_ch1',
          title: 'Workstation Setup & Apron Hygiene',
          titleTa: 'பணி மேடை அமைப்பு & ஆடை பாதுகாப்பு',
          titleHi: 'कार्यस्थल की तैयारी और एप्रन पहनना',
          duration: '02:15',
          timestampSec: 0,
          emoji: '🥼',
          keyLearning: 'Always keep your printing table flat, smooth, and clean before laying the fabric.',
          keyLearningTa: 'துணியை விரிப்பதற்கு முன் அச்சு மேடை தட்டையாகவும் சுத்தமாகவும் இருப்பதை உறுதி செய்யவும்.',
          keyLearningHi: 'कपड़ा बिछाने से पहले टेबल को पूरी तरह साफ और समतल रखें।',
          narrationScript: 'Welcome! First, wear your clean artisan apron. Smooth out the felt padding on your printing table so there are no wrinkles. Place your ink tray to your dominant hand side.',
          narrationScriptTa: 'வணக்கம்! முதலில் உங்கள் சுத்தமான ஆடை ஏப்ரானை அணியுங்கள். அச்சு மேடையில் எந்த மடிப்பும் இல்லாமல் மென்மையாக சரிசெய்யுங்கள்.',
          narrationScriptHi: 'नमस्ते! सबसे पहले साफ एप्रन पहनें। प्रिंटिंग टेबल को समतल करें और रंग की ट्रे को अपने हाथ के पास रखें।',
          professionalTip: 'A tidy table shows respect for the artisan craft and prevents accidental ink smudges.',
          professionalTipTa: 'சுத்தமான மேசை உயர்தர கைவினைக்கு அடையாளம் மற்றும் துணி கறைகளைத் தடுக்கும்.',
          professionalTipHi: 'साफ टेबल से कपड़ों पर अतिरिक्त दाग नहीं लगते और काम पेशेवर दिखता है।'
        },
        {
          id: 'bp_ch2',
          title: 'Ink Sponge Dipping & Even Pressure',
          titleTa: 'மை தொடுதல் & சமமான அழுத்தம்',
          titleHi: 'रंग में ब्लॉक भिगोना और समान दबाव',
          duration: '02:40',
          timestampSec: 135,
          emoji: '🪵',
          keyLearning: 'Tap the wooden block gently 2 times on the ink sponge. Never submerge it deeply.',
          keyLearningTa: 'மர அச்சை மை பஞ்சில் மெதுவாக 2 முறை தட்டுங்கள். ஆழமாக அமிழ்த்த வேண்டாம்.',
          keyLearningHi: 'लकड़ी के ब्लॉक को रंग स्पंज पर हल्के से 2 बार थपथपाएं, ज्यादा न डुबोएं।',
          narrationScript: 'Hold the wooden handle firmly with your fingers. Lightly dab onto the color tray pad. Check the bottom: every carved floral line must have a thin, even coat of ink.',
          narrationScriptTa: 'மரப்பிடியை விரல்களால் உறுதியாகப் பிடியுங்கள். வண்ணப் பஞ்சின் மீது மென்மையாகத் தட்டி அச்சு முழுவதும் சமமாக மை பரவியுள்ளதா எனப் பாருங்கள்.',
          narrationScriptHi: 'हैंडल को अच्छे से पकड़ें। रंग पैड पर हल्का थपथपाएं और देखें कि सभी नक्काशी पर बराबर रंग लगा हो।',
          professionalTip: 'Too much ink causes bleeding; too little leaves faint spots. Two gentle taps create perfection.',
          professionalTipTa: 'அதிக மை பரவினால் கறைபடும், குறைவான மை மங்கலாக்கும். இரண்டு மென்மையான தட்டுகள் போதும்.',
          professionalTipHi: 'अधिक रंग फैल सकता है, दो हल्के थपकी से सबसे सुंदर छाप आती है।'
        },
        {
          id: 'bp_ch3',
          title: 'Rhythmic Alignment & Fist Tap',
          titleTa: 'சீரான இடைவெளி & கைமுட்டி தட்டல்',
          titleHi: 'सटीक संरेखण और हाथ की मुट्ठी से थपकी',
          duration: '03:10',
          timestampSec: 295,
          emoji: '👊',
          keyLearning: 'Align guide notches carefully. Strike the top of the block with the heel of your hand.',
          keyLearningTa: 'வடிவங்களின் முனைகளை நேராக வைத்து, கைமுட்டியால் மையத்தில் மெதுவாக தட்டுங்கள்.',
          keyLearningHi: 'डिज़ाइन को सीधा रखें और हाथ की हथेली या मुट्ठी से बीच में हल्का सा दबाएं।',
          narrationScript: 'Place the block down without sliding. Use your other hand to give one firm, centered tap with your closed fist. Lift straight up vertically!',
          narrationScriptTa: 'துணியின் மீது அச்சை சறுக்காமல் வைக்கவும். மற்றொரு கைமுட்டியால் மையத்தில் ஒரே சீரான தட்டு கொடுத்து நேராக மேலே உயர்த்தவும்.',
          narrationScriptHi: 'ब्लॉक को कपड़े पर बिना खिसकाए रखें। दूसरी मुट्ठी से बीच में एक बार दबाकर सीधे ऊपर उठाएं।',
          professionalTip: 'Lifting straight up prevents smearing, creating crisp borders prized by boutique designers.',
          professionalTipTa: 'நேராக உயர்த்துவது நேர்த்தியான விளிம்புகளை உருவாக்கும், இது சந்தையில் அதிக மதிப்பு பெறும்.',
          professionalTipHi: 'सीधे ऊपर उठाने से साफ बॉर्डर बनते हैं जो बहुत खूबसूरत लगते हैं।'
        },
        {
          id: 'bp_ch4',
          title: 'Drying, Ironing & Quality Inspection',
          titleTa: 'உலர்த்துதல், தேய்த்தல் & தரப்பரிசோதனை',
          titleHi: 'सुखाना, इस्त्री करना और गुणवत्ता जांच',
          duration: '02:40',
          timestampSec: 485,
          emoji: '✨',
          keyLearning: 'Hang printed cloth in shadow breeze. Heat cure from the reverse side after 24 hours.',
          keyLearningTa: 'அச்சிட்ட துணியை நிழலில் உலர்த்தவும். 24 மணி நேரத்திற்குப் பின் பின்புறமாக தேய்க்கவும்.',
          keyLearningHi: 'कपड़े को छाया में सुखाएं और 24 घंटे बाद पीछे की तरफ से हल्की इस्त्री करें।',
          narrationScript: 'Let the fabric breathe on the drying rack. After full drying, iron the reverse side to permanently lock the eco-friendly colors. Fold neatly in batches of 5.',
          narrationScriptTa: 'துணியை உலர்த்தும் கம்பியில் நேராக தொங்கவிடுங்கள். நன்கு உலர்ந்த பின் பின்புறம் தேய்த்து 5 துணிகளாக நேர்த்தியாக மடியுங்கள்.',
          narrationScriptHi: 'कपड़े को सुखाने वाले स्टैंड पर फैलाएं। सूखने के बाद पीछे से इस्त्री करके 5-5 के सेट में मोड़ें।',
          professionalTip: 'Folded edges must align like book pages for a 5-star commercial grade deliverable.',
          professionalTipTa: 'மடிப்புகள் புத்தகத்தின் பக்கங்கள் போல் நேராக இருக்க வேண்டும்.',
          professionalTipHi: 'कपड़े की तह एकदम सीधी और साफ होनी चाहिए।'
        }
      ]
    },
    requiredMaterials: [
      {
        id: 'mat_wood_block',
        name: 'Carved Teak/Sheesham Wooden Blocks',
        nameTa: 'பாரம்பரிய மர அச்சுக்கட்டைகள்',
        nameHi: 'नक्काशीदार लकड़ी के ब्लॉक',
        emoji: '🪵',
        purpose: 'Imprints floral, peacock, or geometric motifs.',
        purposeTa: 'மயில், பூ மற்றும் வடிவியல் உருவங்களை பதிக்கிறது.',
        purposeHi: 'फूल, मोर और ज्यामितीय पैटर्न छापने के लिए।',
        safetyTip: 'Store in dry place with carved side up to protect fine carvings.',
        safetyTipTa: 'அச்சு சேதமடையாமல் இருக்க செதுக்கிய பகுதியை மேல்நோக்கி வைக்கவும்.',
        safetyTipHi: 'नक्काशी को सुरक्षित रखने के लिए ऊपर की ओर मुंह करके रखें।'
      },
      {
        id: 'mat_dye_tray',
        name: 'Eco-Friendly Color Tray with Sponge Felt',
        nameTa: 'சுற்றுச்சூழல் மை தட்டு & பஞ்சு மெத்தை',
        nameHi: 'रंग की ट्रे और स्पंज पैड',
        emoji: '🎨',
        purpose: 'Distributes natural dye evenly onto the block surface.',
        purposeTa: 'அச்சுக்கட்டை முழுவதும் மையை சமமாக பரப்புகிறது.',
        purposeHi: 'ब्लॉक पर रंग को बराबर लगाने के लिए।',
        safetyTip: 'Wash sponge gently with plain water after every shift.',
        safetyTipTa: 'வேலை முடிந்ததும் பஞ்சை தண்ணீரில் மென்மையாக அலசவும்.',
        safetyTipHi: 'काम के बाद स्पंज को साफ पानी से धो लें।'
      },
      {
        id: 'mat_cotton_fabric',
        name: 'Washed Pure Cotton / Linen Fabric',
        nameTa: 'சலவை செய்த தூய பருத்தி துணி',
        nameHi: 'धुला हुआ सूती/लिनन का कपड़ा',
        emoji: '🧵',
        purpose: 'Base material for sarees, dupattas, napkins, and bags.',
        purposeTa: 'சேலை, துண்டு, பை மற்றும் அலங்கார துணிகளுக்கான அடிப்படை.',
        purposeHi: 'साड़ी, दुपट्टा, थैले और सजावटी कपड़ों का आधार।',
        safetyTip: 'Iron pre-washed cloth to remove all wrinkles before printing.',
        safetyTipTa: 'அச்சிடும் முன் துணியின் சுருக்கங்களை தேய்த்து நீக்கவும்.',
        safetyTipHi: 'प्रिंटिंग से पहले कपड़े की सिलवटें हटा लें।'
      },
      {
        id: 'mat_apron_gloves',
        name: 'Cotton Artisan Apron & Wet Towel',
        nameTa: 'பருத்தி ஏப்ரன் & ஈரத்துண்டு',
        nameHi: 'सूती एप्रन और नम तौलिया',
        emoji: '🥼',
        purpose: 'Keeps personal clothes pristine; damp towel cleans finger tips.',
        purposeTa: 'உடை தூய்மை காக்கவும் விரல்களை உடனுக்குடன் துடைக்கவும் உதவும்.',
        purposeHi: 'कपड़ों को साफ रखने और उंगलियों को पोंछने के लिए।',
        safetyTip: 'Keep a clean damp hand towel on your waist belt.',
        safetyTipTa: 'இடுப்பில் சிறிய ஈரத்துண்டை எப்போதும் வைத்திருங்கள்.',
        safetyTipHi: 'पास में एक नम तौलिया रखें।'
      }
    ],
    stepByStepGuidelines: [
      {
        stepNumber: 1,
        title: 'Table Prep & Fabric Pinning',
        titleTa: 'மேடை அமைப்பு & துணி பொருத்துதல்',
        titleHi: 'टेबल की तैयारी और कपड़े को लगाना',
        emoji: '📌',
        instruction: 'Lay the cotton cloth tightly on the padded table and fix corner pins without pulling fabric off-grain.',
        instructionTa: 'துணியை அச்சு மேடையில் சமமாக விரித்து நான்கு மூலைகளிலும் குண்டூசியால் அசைவின்றி பொருத்தவும்.',
        instructionHi: 'कपड़े को टेबल पर सीधा फैलाएं और कोनों पर पिन लगाकर स्थिर करें।',
        proCheck: 'Run palm over fabric: Zero bumps or air pockets.',
        proCheckTa: 'கையால் வருடிப் பாருங்கள்: எந்த சுருக்கமும் இருக்கக் கூடாது.',
        proCheckHi: 'हाथ फेरकर देखें: कोई सिलवट नहीं होनी चाहिए।',
        image: fabricBlockStampingImg,
        visualAlt: 'Artisan pinning pure cotton fabric on printing table',
        visualTags: ['Smooth Surface', 'Corner Pinning', 'Zero Creases'],
        visualTagsTa: ['சமமான மேடை', 'மூலை ஊசி பொருத்தம்', 'சுருக்கமின்மை'],
        visualTagsHi: ['समतल सतह', 'कोने पर पिन', 'सिलवट रहित']
      },
      {
        stepNumber: 2,
        title: 'Two-Tap Ink Loading',
        titleTa: 'இரண்டு முறை மை தொடுதல்',
        titleHi: 'दो बार रंग में थपथपाना',
        emoji: '🖌️',
        instruction: 'Tap the wooden block lightly twice on the felt dye tray. Inspect for uniform thin sheen.',
        instructionTa: 'அச்சை மை தட்டில் இருமுறை மெதுவாக தட்டி மை சீராக படிந்துள்ளதா என கவனிக்கவும்.',
        instructionHi: 'ब्लॉक को रंग ट्रे पर दो बार हल्के से थपथपाएं और रंग की परत देखें।',
        proCheck: 'No dripping or pools of ink in carved gaps.',
        proCheckTa: 'இடுக்குகளில் மை வழியாமல் சீராக இருக்க வேண்டும்.',
        proCheckHi: 'नक्काशी के कोनों में अतिरिक्त रंग न भरा हो।',
        image: fabricInkLoadingImg,
        visualAlt: 'Artisan gently dabbing carved wood stamp on ink sponge pad',
        visualTags: ['Two-Tap Rhythm', 'Felt Sponge', 'Uniform Color Film'],
        visualTagsTa: ['2 தட்டு முறை', 'பஞ்சு மெத்தை', 'சீரான மை பூச்சு'],
        visualTagsHi: ['2 बार थपथपाना', 'स्पंज पैड', 'बराबर रंग']
      },
      {
        stepNumber: 3,
        title: 'Precise Alignment & Center Tap',
        titleTa: 'நேர்க்கோட்டு அமைப்பும் தட்டலும்',
        titleHi: 'सीध में रखना और बीच में थपकी',
        emoji: '🎯',
        instruction: 'Position block matching the previous registration mark. Give a single solid tap with your fist.',
        instructionTa: 'முந்தைய குறியீட்டுடன் அச்சை நேராக வைத்து கைமுட்டியால் மையத்தில் அழுத்தமாக தட்டவும்.',
        instructionHi: 'पिछले निशान की सीध में ब्लॉक रखें और मुट्ठी से बीच में एक बार दबाएं।',
        proCheck: 'Lift straight up: Motifs look crisp and vibrant.',
        proCheckTa: 'நேராக தூக்குங்கள்: சித்திரம் தெளிவாக இருக்க வேண்டும்.',
        proCheckHi: 'सीधे ऊपर उठाएं: छाप साफ और स्पष्ट बनेगी।',
        image: fabricBlockStampingImg,
        visualAlt: 'Artisan aligning wood stamp along fabric line and tapping with fist',
        visualTags: ['Visual Registration', 'Fist Center Tap', 'Vertical Lift'],
        visualTagsTa: ['நேர்க்கோடு பதிவு', 'மைய கைமுட்டி தட்டு', 'செங்குத்து தூக்கல்'],
        visualTagsHi: ['सीधी सीध', 'हाथ की मुट्ठी से दबाव', 'सीधा उठाना']
      },
      {
        stepNumber: 4,
        title: 'Batch Drying & Final Labeling',
        titleTa: 'வரிசை உலர்த்தலும் பொட்டலமிடுதலும்',
        titleHi: 'सुखाना और सही लेबल लगाना',
        emoji: '🏷️',
        instruction: 'Hang each printed panel on the bamboo rack. Once cured, fold and attach artisan quality tag.',
        instructionTa: 'அச்சிட்ட துணிகளை உலர்த்தி, அழகாக மடித்து கைவினைத்தர முத்திரையிடவும்.',
        instructionHi: 'कपड़ों को सुखाएं, तय करें और कारीगर का प्रामाणिक टैग लगाएं।',
        proCheck: 'Count 10 finished pieces per stack, tag facing forward.',
        proCheckTa: 'ஒவ்வொரு அடுக்கிலும் 10 துணிகள் நேராக அடுக்கி வைக்கவும்.',
        proCheckHi: '10-10 के सेट में टैग को ऊपर रखते हुए रखें।',
        image: fabricDryingRackImg,
        visualAlt: 'Finished printed artisan fabrics hanging on bamboo drying racks',
        visualTags: ['Bamboo Drying Rack', 'Reverse Ironing', 'Artisan Tag Stacks'],
        visualTagsTa: ['மூங்கில் உலர்த்தி', 'பின்புற வெப்பத்தேய்ப்பு', 'கைவினை முத்திரை'],
        visualTagsHi: ['बांस का स्टैंड', 'उल्टी इस्त्री', 'कारीगर टैग']
      }
    ],
    visualSkills: [
      {
        id: 'vs_bp_1',
        title: 'Carved Wood Motif & Pattern Stamping',
        titleTa: 'செதுக்கப்பட்ட மர அச்சுக்கட்டை & உருவ பதிவு',
        titleHi: 'नक्काशीदार लकड़ी के ब्लॉक से सटीक डिज़ाइन छापना',
        desc: 'Hold carved teak wood blocks firmly, align visual registration marks along the fabric grain, and stamp with steady downward pressure for crisp outlines.',
        descTa: 'மரப்பிடியை விரல்களால் உறுதியாகப் பிடித்து, துணியின் நேர்க்கோட்டில் குறியீடுகளை சீரமைத்து தெளிவான வடிவங்களை பதிக்கவும்.',
        descHi: 'ब्लॉक को मजबूती से पकड़ें, पिछले निशान की सीध मिलाएं और दबाकर सुंदर पैटर्न बनाएं।',
        image: fabricBlockStampingImg,
        visualAlt: 'Hand-carved wooden block stamping peacock and floral patterns on cotton fabric',
        visualTags: ['Pattern Alignment', 'Steady Palm Pressure', 'Crisp Outlines'],
        visualTagsTa: ['நேர்க்கோட்டு சீரமைப்பு', 'சமமான அழுத்தம்', 'தெளிவான விளிம்புகள்'],
        visualTagsHi: ['सटीक संरेखण', 'समान दबाव', 'साफ बॉर्डर'],
        emoji: '🪵',
        difficulty: 'Artisan (Level 3)',
        difficultyTa: 'கைவினை நிலை (Level 3)',
        difficultyHi: 'कारीगर स्तर (Level 3)',
        proTip: 'Lift straight vertically without sliding the block to achieve razor-sharp boutique edges.',
        proTipTa: 'அச்சை சறுக்காமல் நேராக மேலே உயர்த்துவது நேர்த்தியான விளிம்புகளை உருவாக்கும்.',
        proTipHi: 'ब्लॉक को सीधा ऊपर उठाएं ताकि रंग के किनारे साफ और स्पष्ट रहें।'
      },
      {
        id: 'vs_bp_2',
        title: 'Two-Tap Ink Sponge Dye Loading',
        titleTa: 'மை பஞ்சில் 2 முறை தொடும் துல்லிய முறை',
        titleHi: 'स्पंज पैड पर 2 बार हल्का थपथपाना',
        desc: 'Lightly tap the carved surface twice against the organic felt ink tray to ensure an even, paper-thin color film with zero pooling in carved grooves.',
        descTa: 'மை தட்டின் மீது அச்சை இருமுறை மென்மையாகத் தட்டி, இடுக்குகளில் மை தேங்காமல் சமமாக படிவதை உறுதி செய்யவும்.',
        descHi: 'रंग ट्रे पर ब्लॉक को केवल दो बार हल्के से थपथपाएं ताकि रंग की पतली और समान परत लगे।',
        image: fabricInkLoadingImg,
        visualAlt: 'Artisan hands tapping block on natural dye sponge tray',
        visualTags: ['Two-Tap Rhythm', 'Zero Ink Bleed', 'Natural Organic Dye'],
        visualTagsTa: ['இரண்டு தட்டு முறை', 'மை வழியாமை', 'இயற்கை மூலிகை மை'],
        visualTagsHi: ['दो बार थपथपाना', 'रंग फैलने से बचाव', 'प्राकृतिक रंग'],
        emoji: '🎨',
        difficulty: 'Medium (Level 2)',
        difficultyTa: 'நடுத்தர நிலை (Level 2)',
        difficultyHi: 'मध्यम स्तर (Level 2)',
        proTip: 'A uniform satin sheen on the wood underside indicates ideal ink saturation.',
        proTipTa: 'அச்சின் அடியில் மெல்லிய மினுமினுப்பு இருந்தாலே போதுமானது.',
        proTipHi: 'हल्की चमक दिखे तो समझें रंग बिल्कुल सही मात्रा में लग गया है।'
      },
      {
        id: 'vs_bp_3',
        title: 'Breeze Drying, Ironing & Boutique Stacks',
        titleTa: 'நிழல் உலர்த்தல், தேய்த்தல் & பூட்டிக் அடுக்கு',
        titleHi: 'छाया में सुखाना, इस्त्री करना और पैकेजिंग',
        desc: 'Hang printed textiles on clean bamboo racks away from direct sun, iron the reverse side after curing, and fold into crisp 5-piece boutique stacks.',
        descTa: 'அச்சிட்ட துணிகளை மூங்கில் கம்பியில் நிழலில் உலர்த்தி, பின்புறம் தேய்த்து நேர்த்தியாக 5 துணிகளாக மடிக்கவும்.',
        descHi: 'कपड़े को हवादार छाया में सुखाएं, उल्टी तरफ से इस्त्री करें और 5-5 के सेट में करीने से मोड़ें।',
        image: fabricDryingRackImg,
        visualAlt: 'Block printed sarees and textiles hanging on bamboo drying racks',
        visualTags: ['Bamboo Drying Rack', 'Reverse Heat Curing', 'Commercial Grade Stacks'],
        visualTagsTa: ['மூங்கில் உலர்த்தி', 'பின்புற வெப்பத்தேய்ப்பு', 'வணிகத் தர அடுக்கு'],
        visualTagsHi: ['बांस का स्टैंड', 'पीछे से इस्त्री', 'व्यावसायिक पैकिंग'],
        emoji: '✨',
        difficulty: 'Gentle (Level 1)',
        difficultyTa: 'எளிய நிலை (Level 1)',
        difficultyHi: 'आसान स्तर (Level 1)',
        proTip: 'Align all folded edges evenly like a book spine for instant customer admiration.',
        proTipTa: 'புத்தகத்தின் அட்டை போல் மடிப்புகளை நேராக அடுக்குவது வாடிக்கையாளர்களை ஈர்க்கும்.',
        proTipHi: 'किताब की तरह सीधी तह लगाने से उत्पाद बहुत आकर्षक दिखता है।'
      }
    ],
    etiquetteRules: [
      {
        id: 'eti_bp_1',
        title: 'Workplace Punctuality & Tools Return',
        titleTa: 'நேரம் தவறாமை & உபகரண பராமரிப்பு',
        titleHi: 'समय की पाबंदी और औजारों की देखभाल',
        emoji: '⏰',
        category: 'time',
        goodHabit: 'Clean wooden blocks with soft brush and return to shelf before leaving.',
        goodHabitTa: 'வேலை முடிந்ததும் அச்சுக்கட்டைகளை தூரிகையால் சுத்தம் செய்து உரிய இடத்தில் வைக்கவும்.',
        goodHabitHi: 'काम के बाद लकड़ी के ब्लॉकों को ब्रश से साफ करके सही जगह रखें।',
        avoidHabit: 'Never leave wet ink blocks soaking in water buckets overnight.',
        avoidHabitTa: 'ஈரமான அச்சுக்கட்டைகளை தண்ணீரில் ஊற வைக்கக் கூடாது.',
        avoidHabitHi: 'ब्लॉकों को रात भर पानी में डूबा न छोड़ें।'
      },
      {
        id: 'eti_bp_2',
        title: 'Client & Supervisor Communication',
        titleTa: 'மேற்பார்வையாளர் மற்றும் வாடிக்கையாளர் தொடர்பு',
        titleHi: 'अधिकारी और ग्राहक से बातचीत',
        emoji: '🗣️',
        category: 'communication',
        goodHabit: 'Say: "Good morning! The 50 cotton napkins batch is ready for inspection."',
        goodHabitTa: '"வணக்கம்! 50 துணிகள் கொண்ட முதல் பகுதி ஆய்வுக்காக தயாராக உள்ளது" என்று பணிவாக கூறவும்.',
        goodHabitHi: '"नमस्ते! 50 रुमालों का पहला सेट जांच के लिए तैयार है।" कहें।',
        avoidHabit: 'Do not hide any accidental ink droplet; ask supervisor how to turn it into an artistic leaf pattern.',
        avoidHabitTa: 'சிறு மை கறையை மறைக்க வேண்டாம்; அதை எவ்வாறு சரிசெய்வது என வழிகாட்டிகளிடம் கேட்கவும்.',
        avoidHabitHi: 'कोई दाग लग जाए तो छिपाएं नहीं, मार्गदर्शक से समाधान पूछें।'
      }
    ],
    struggleCoping: [
      {
        id: 'sc_bp_1',
        struggleTitle: 'Sticky hands or accidental ink smudge',
        struggleTitleTa: 'விரல்களில் மை ஒட்டுதல் அல்லது கறை ஏற்படுதல்',
        struggleTitleHi: 'हाथों में चिपचिपापन या अतिरिक्त रंग लगना',
        emoji: '🫧',
        solutionSteps: [
          {
            en: 'Pause your stamping immediately. Do not touch new fabric with stained fingers.',
            ta: 'உடனே அச்சிடுவதை நிறுத்துங்கள். கறையான கைகளால் புதிய துணியைத் தொடாதீர்கள்.',
            hi: 'तुरंत रुकें। रंग लगे हाथों से नए कपड़े को न छुएं।'
          },
          {
            en: 'Wipe hands with your damp waist towel, then wash with mild soapy water.',
            ta: 'இடுப்பிலுள்ள ஈரத்துண்டால் துடைத்து, சோப்பு நீரில் கைகளை கழுவுங்கள்.',
            hi: 'कमर पर लगे नम तौलिए से हाथ पोंछें और साबुन से धोएं।'
          },
          {
            en: 'Take two deep balloon breaths and resume with a refreshed mind.',
            ta: 'இரண்டு முறை ஆழ்ந்த மூச்சுப் பயிற்சி செய்து அமைதியுடன் மீண்டும் தொடங்குங்கள்.',
            hi: 'दो गहरी सांसें लें और शांत मन से काम फिर शुरू करें।'
          }
        ],
        calmPhrase: {
          en: 'Mistakes are learning steps. Clean hands make clear prints!',
          ta: 'தவறுகள் அனுபவத்தின் படிகள். தூய கைகள் தெளிவான கலையை உருவாக்கும்!',
          hi: 'गलतियाँ सीखने का हिस्सा हैं। साफ हाथों से सुंदर काम होता है!'
        }
      }
    ],
    readinessQuiz: [
      {
        id: 'rq_bp_1',
        question: 'How many times should we gently tap the wooden block on the ink sponge?',
        questionTa: 'மர அச்சை மை பஞ்சின் மீது எத்தனை முறை மெதுவாக தட்ட வேண்டும்?',
        questionHi: 'लकड़ी के ब्लॉक को रंग स्पंज पर कितनी बार हल्के से थपथपाना चाहिए?',
        options: [
          {
            id: 'opt1',
            text: '2 gentle light taps',
            textTa: '2 முறை மென்மையாக தட்டுதல்',
            textHi: '2 बार हल्के से थपथपाना',
            isCorrect: true,
            feedback: 'Spot on! Two light taps provide the ideal thin coat of natural dye.',
            feedbackTa: 'மிகச்சரி! இரண்டு மென்மையான தட்டுகள் துல்லியமான மை பூச்சை தரும்.',
            feedbackHi: 'बिल्कुल सही! दो बार हल्के से थपथपाने से सटीक रंग मिलता है।'
          },
          {
            id: 'opt2',
            text: '15 hard presses',
            textTa: '15 முறை பலமாக அழுத்துதல்',
            textHi: '15 बार जोर से दबाना',
            isCorrect: false,
            feedback: 'Too much pressure causes excessive ink bleeding on fabric.',
            feedbackTa: 'அதிக அழுத்தம் கொடுத்தால் மை துணியில் பரவி கறையாகிவிடும்.',
            feedbackHi: 'ज्यादा दबाने से रंग कपड़े पर फैल सकता है।'
          }
        ]
      }
    ]
  },

  {
    id: 'herbal_candle_soap',
    title: 'Eco-Herbal Candle & Soap Maker',
    titleTa: 'இயற்கை மெழுகுவர்த்தி & சோப் தயாரிப்பாளர்',
    titleHi: 'हर्बल मोमबत्ती और साबुन निर्माता',
    category: 'Artisan & Craft',
    categoryTa: 'கைவினை & கலை',
    categoryHi: 'हस्तशिल्प और कला',
    emoji: '🕯️',
    badgeGradient: 'from-purple-600 via-pink-600 to-rose-600',
    shortDesc: 'Craft fragrant soy wax candles and cold-process coconut oil herbal soaps with natural dried petals and wooden wicks.',
    shortDescTa: 'இயற்கை சோயா மெழுகு, சந்தனம், லாவெண்டர் நறுமண எண்ணெய்கள் மற்றும் மூலிகை சோப் தயாரிக்கும் உன்னத தொழில்.',
    shortDescHi: 'प्राकृतिक सोया मोम, सुगंधित तेल और फूलों की पंखुड़ियों से सुंदर मोमबत्तियाँ और हर्बल साबुन बनाने का कार्य।',
    neurodivergentStrengths: [
      'High sensory appreciation for calming aromas',
      'Disciplined measurement and mold setting',
      'Delicate decorative touch with botanical petals'
    ],
    neurodivergentStrengthsTa: [
      'நறுமணங்களை நுட்பமாக உணரும் நேர்மறை ஆற்றல்',
      'துல்லியமான அளவு மற்றும் வார்ப்பு ஒழுங்கு',
      'பூ இதழ்களை அழகாக அலங்கரிக்கும் கலை நேர்த்தி'
    ],
    neurodivergentStrengthsHi: [
      'सुगंध और रंगों की गहरी समझ',
      'सटीक नाप-तोल और मोल्ड में ढालने का अनुशासन',
      'फूलों की पंखुड़ियों से सजाने की कला'
    ],
    sensoryEnvironment: {
      noiseLevel: 'Quiet (Silent)',
      noiseLevelTa: 'அமைதியானது (சத்தமற்றது)',
      noiseLevelHi: 'बिल्कुल शांत',
      motionPace: 'Gentle & Rhythmic',
      motionPaceTa: 'மெதுவான மற்றும் சீரான வேகம்',
      motionPaceHi: 'धीमी और स्थिर गति',
      tactileType: 'Smooth Paper',
      tactileTypeTa: 'மென்மையான மெழுகு & பூவிதழ்',
      tactileTypeHi: 'मुलायम मोम और पंखुड़ियां',
    },
    videoTutorial: {
      videoTitle: 'Vocational Guide: Safe Soy Candle Pouring & Luxury Packaging',
      videoTitleTa: 'தொழில் பயிற்சி: சோயா மெழுகு வார்த்தல் & பரிசுப் பெட்டி தயாரிப்பு',
      videoTitleHi: 'व्यावसायिक गाइड: सुरक्षित मोमबत्ती निर्माण और आकर्षक पैकेजिंग',
      totalDuration: '09:30',
      visualPreviewTheme: 'from-purple-500 to-pink-700',
      instructorName: 'Aroma Artisan Geetha & Vocational Guide Rajesh',
      instructorRole: 'Certified Aromatherapist & Eco-Craft Coach',
      instructorRoleTa: 'இயற்கை நறுமண கலைஞர் & தொழிற்பயிற்சி ஆலோசகர்',
      instructorRoleHi: 'सुगंध विशेषज्ञ और व्यावसायिक कोच',
      chapters: [
        {
          id: 'cs_ch1',
          title: 'Safety Gear & Scale Zero-Calibration',
          titleTa: 'பாதுகாப்பு உபகரணங்கள் & எடை அளவு பூஜ்ஜியமாக்கல்',
          titleHi: 'सुरक्षा उपकरण और डिजिटल तराजू सेट करना',
          duration: '02:00',
          timestampSec: 0,
          emoji: '⚖️',
          keyLearning: 'Always place your beaker on the scale and press TARE/ZERO before adding wax flakes.',
          keyLearningTa: 'எடைக்கருவியில் குடுவையை வைத்து ZERO பொத்தானை அழுத்திய பின் மெழுகை அளக்க வேண்டும்.',
          keyLearningHi: 'तराजू पर बर्तन रखकर पहले TARE/ZERO दबाएं, फिर मोम डालें।',
          narrationScript: 'Put on your safety glasses and heat-resistant silicone gloves. Place the stainless beaker on the digital scale, press TARE to zero, and weigh exactly 150 grams of natural soy wax flakes.',
          narrationScriptTa: 'கண்ணாடி மற்றும் கை உறைகளை அணியுங்கள். டிஜிட்டல் எடைக் கருவியில் குடுவையை வைத்து 150 கிராம் சோயா மெழுகை துல்லியமாக அளவிடுங்கள்.',
          narrationScriptHi: 'सुरक्षा चश्मा और दस्ताने पहनें। तराजू पर बर्तन रखकर शून्य करें और ठीक 150 ग्राम मोम तौलें।',
          professionalTip: 'Exact weight measurements guarantee even burning and premium retail value.',
          professionalTipTa: 'துல்லியமான எடை சீரான எரிதலை வழங்கி சந்தையில் அதிக நற்பெயரை பெற்றுத்தரும்.',
          professionalTipHi: 'सटीक वजन से मोमबत्ती बराबर जलती है और ग्राहक खुश होते हैं।'
        },
        {
          id: 'cs_ch2',
          title: 'Wick Centering & Gentle Stirring',
          titleTa: 'திரி பொருத்துதல் & மென்மையான கலக்குதல்',
          titleHi: 'बत्ती को बीच में लगाना और धीमी गति से मिलाना',
          duration: '02:30',
          timestampSec: 120,
          emoji: '🕯️',
          keyLearning: 'Fix cotton wick glue dot in the dead center of the glass jar with a centering clip.',
          keyLearningTa: 'கண்ணாடி ஜாடியின் மையத்தில் திரியை ஒட்டி, மையக் கிளிப்பால் அசையாமல் நிறுத்தவும்.',
          keyLearningHi: 'जार के ठीक बीच में बत्ती चिपकाएं और क्लिप से सीधा रखें।',
          narrationScript: 'Stick the wick base at the bottom center. When wax reaches 60 degrees Celsius, add 10 drops of calming lavender oil. Stir slowly clockwise 30 times without splashing.',
          narrationScriptTa: 'ஜாடியின் நடுவில் திரியை ஒட்டுங்கள். மெழுகு உருகியதும் 10 சொட்டு லாவெண்டர் எண்ணெய் சேர்த்து 30 முறை மெதுவாக கலக்குங்கள்.',
          narrationScriptHi: 'बत्ती को बीच में लगाएं। पिघले मोम में सुगंधित तेल की 10 बूंदें डालकर चम्मच से धीरे-धीरे 30 बार मिलाएं।',
          professionalTip: 'Stirring gently prevents air bubbles, creating a glass-smooth candle top.',
          professionalTipTa: 'மெதுவாக கலக்குவது காற்று குமிழ்கள் உருவாவதைத் தடுத்து வழவழப்பான மேற்பரப்பைத் தரும்.',
          professionalTipHi: 'धीमे मिलाने से हवा के बुलबुले नहीं बनते और सतह एकदम चिकनी रहती है।'
        },
        {
          id: 'cs_ch3',
          title: 'Slow Pouring & Dried Botanicals',
          titleTa: 'பொறுமையாக வார்த்தல் & உலர் பூக்கள் தூவுதல்',
          titleHi: 'धीरे से डालना और सूखे फूलों से सजाना',
          duration: '02:45',
          timestampSec: 270,
          emoji: '🌸',
          keyLearning: 'Pour wax slowly in a steady thin stream against the jar rim to avoid splashing.',
          keyLearningTa: 'மெழுகை சிதறாமல் ஜாடியின் ஓரமாக மெதுவாக சீரான தாரையாக ஊற்றுங்கள்.',
          keyLearningHi: 'मोम को जार के किनारे से धीरे-धीरे डालें ताकि छीटें न उड़ें।',
          narrationScript: 'Pour gently until 1 cm below the top rim. Wait 10 minutes until the top turns cloudy, then delicately place dried rose petals and blue cornflower buds around the wick.',
          narrationScriptTa: 'விளிம்புக்கு 1 செ.மீ கீழே வரை ஊற்றுங்கள். மேற்பரப்பு சற்று ஆறியதும் உலர் ரோஜா இதழ்களை திரியைச் சுற்றி அழகாக வையுங்கள்.',
          narrationScriptHi: 'ऊपर से 1 सेमी नीचे तक भरें। थोड़ा ठंडा होने पर ऊपर गुलाब की पंखुड़ियां सजाएं।',
          professionalTip: 'Adding botanicals at the right temperature prevents them from sinking to the bottom.',
          professionalTipTa: 'சரியான வெப்பத்தில் பூக்களை வைப்பது அவை அடியில் மூழ்காமல் அழகாக மிதக்க உதவும்.',
          professionalTipHi: 'सही समय पर फूल सजाने से वे डूबते नहीं और ऊपर चमकते हैं।'
        },
        {
          id: 'cs_ch4',
          title: 'Artisan Kraft Packaging & Labeling',
          titleTa: 'கைவினை அட்டைப் பெட்டி & பெயர் வில்லை ஒட்டுதல்',
          titleHi: 'क्राफ्ट बॉक्स पैकेजिंग और लेबल लगाना',
          duration: '02:15',
          timestampSec: 435,
          emoji: '🎁',
          keyLearning: 'Trim wick to exactly 6mm. Wipe jar clean with alcohol swab and seal in kraft gift box.',
          keyLearningTa: 'திரியை 6 மி.மீ அளவுக்கு வெட்டி, ஜாடியை துடைத்து பரிசுப் பெட்டியில் வையுங்கள்.',
          keyLearningHi: 'बत्ती को 6 मिमी काटें, जार साफ करें और सुंदर गिफ्ट बॉक्स में रखें।',
          narrationScript: 'Trim the wick neatly with wick trimmers. Apply your fragrance label sticker straight on the front. Tie a jute bow around the box. Your boutique candle is ready for the world!',
          narrationScriptTa: 'திரியை கத்தரித்து, நறுமண வில்லை ஒட்டுங்கள். சணல் கயிற்றால் முடிச்சிட்டு பெட்டியை அலங்கரியுங்கள்.',
          narrationScriptHi: 'बत्ती को काटें, आगे लेबल लगाएं और जूट की डोरी से बॉक्स को सुंदर बांधें।',
          professionalTip: 'A straight label and trimmed wick convey premium handmade craftsmanship.',
          professionalTipTa: 'நேரான வில்லையும் நேர்த்தியான திரியும் உயர்தர கைவினைப்பொருள் மதிப்பை உயர்த்தும்.',
          professionalTipHi: 'सीधा लेबल और साफ पैकेजिंग से उत्पाद का मूल्य बढ़ता है।'
        }
      ]
    },
    requiredMaterials: [
      {
        id: 'mat_soy_wax',
        name: 'Natural 100% Pure Soy Wax Flakes',
        nameTa: 'இயற்கை சோயா மெழுகு செதில்கள்',
        nameHi: 'प्राकृतिक 100% सोया मोम',
        emoji: '🕯️',
        purpose: 'Non-toxic, soot-free, eco-friendly candle base.',
        purposeTa: 'புகையற்ற, நச்சுத்தன்மையற்ற இயற்கை மெழுகு அடித்தளம்.',
        purposeHi: 'धुआं-रहित और प्राकृतिक मोमबत्ती आधार।',
        safetyTip: 'Melt only on low-heat wax melters, never directly on open flame.',
        safetyTipTa: 'திறந்த நெருப்பில் நேரடியாக வைக்காமல் குறைந்த வெப்ப மெழுகு அடுப்பில் உருக்குக.',
        safetyTipHi: 'सीधी आंच पर न पिघलाएं, धीमे तापमान पर पिघलाएं।'
      },
      {
        id: 'mat_wick_clips',
        name: 'Cotton Wicks, Glue Tabs & Centering Metal Clips',
        nameTa: 'பருத்தி திரிகள், பசை & மையக் கிளிப்புகள்',
        nameHi: 'कॉटन बत्ती, गोंद और सेंटरिंग क्लिप',
        emoji: '📎',
        purpose: 'Maintains flame at the perfect central axis of the candle.',
        purposeTa: 'சுடர் நடுமையத்தில் எரிய திரியை நிலையாக நிறுத்துகிறது.',
        purposeHi: 'मोमबत्ती के बीच में सीधी आंच बनाए रखने के लिए।',
        safetyTip: 'Always center wick so glass jars do not overheat on one side.',
        safetyTipTa: 'கண்ணாடி சூடாவதை தடுக்க திரியை நடுவில் சரியாக வைக்கவும்.',
        safetyTipHi: 'जार को टूटने से बचाने के लिए बत्ती बीच में ही रखें।'
      },
      {
        id: 'mat_botanical_oils',
        name: 'Organic Lavender & Sandalwood Aroma Oils',
        nameTa: 'இயற்கை லாவெண்டர் & சந்தன நறுமண எண்ணெய்',
        nameHi: 'हर्बल लैवेंडर और चंदन के सुगंधित तेल',
        emoji: '🌿',
        purpose: 'Infuses therapeutic, sensory-soothing natural scents.',
        purposeTa: 'மனதை அமைதிப்படுத்தும் இயற்கை நறுமணத்தை அளிக்கிறது.',
        purposeHi: 'शांत और आरामदायक प्राकृतिक खुशबू के लिए।',
        safetyTip: 'Use dropper bottle to measure exact drops safely.',
        safetyTipTa: 'துளி அளப்பானைப் பயன்படுத்தி சரியான சொட்டுகளை அளக்கவும்.',
        safetyTipHi: 'ड्रॉपर की मदद से सटीक बूंदें डालें।'
      }
    ],
    stepByStepGuidelines: [
      {
        stepNumber: 1,
        title: 'Precision Wax Weighing',
        titleTa: 'துல்லியமாக மெழுகு அளத்தல்',
        titleHi: 'मोम का सटीक वजन करना',
        emoji: '⚖️',
        instruction: 'Zero the digital scale with the pouring beaker on it. Add 150 grams of soy wax flakes.',
        instructionTa: 'எடைக்கருவியில் குடுவையை வைத்து ZERO செய்து, 150 கிராம் சோயா மெழுகை அளக்கவும்.',
        instructionHi: 'तराजू पर बर्तन रखकर शून्य करें और 150 ग्राम मोम तौलें।',
        proCheck: 'Display reads 150g +/- 2g.',
        proCheckTa: 'எடை 150 கிராம் சரியாக இருக்க வேண்டும்.',
        proCheckHi: 'तराजू पर ठीक 150 ग्राम दिखे।',
        image: candleWaxPouringImg,
        visualAlt: 'Artisan wearing safety gloves weighing soy wax flakes on digital scale',
        visualTags: ['Tare Zero Scale', '150g Soy Flakes', 'Low Heat Melt'],
        visualTagsTa: ['பூஜ்ஜிய அளவு திருத்தம்', '150 கிராம் சோயா மெழுகு', 'மித வெப்ப உருக்கல்'],
        visualTagsHi: ['शून्य तराजू', '150 ग्राम मोम', 'धीमी आंच']
      },
      {
        stepNumber: 2,
        title: 'Wick Fastening',
        titleTa: 'திரி பொருத்துதல்',
        titleHi: 'बत्ती लगाना',
        emoji: '🕯️',
        instruction: 'Attach glue dot to wick base, press firmly onto bottom center of glass jar and apply metal centering clip.',
        instructionTa: 'திரியின் அடியில் பசை வைத்து ஜாடியின் நடுவில் அழுத்தி கிளிப்பை மாட்டவும்.',
        instructionHi: 'बत्ती के नीचे गोंद लगाकर जार के बीच में चिपकाएं और क्लिप लगाएं।',
        proCheck: 'Wick stands 100% straight vertically.',
        proCheckTa: 'திரி செங்குத்தாக நேராக நிற்க வேண்டும்.',
        proCheckHi: 'बत्ती बिल्कुल सीधी खड़ी रहे।',
        image: candleBotanicalArtImg,
        visualAlt: 'Centering wick in glass candle jar with metal clip and floral botanicals',
        visualTags: ['Dead Center Wick', 'Glue Dot Anchor', 'Centering Clip'],
        visualTagsTa: ['மைய திரி அமைப்பு', 'பசை பொருத்துதல்', 'மையக் கிளிப்'],
        visualTagsHi: ['बीच में बत्ती', 'गोंद से चिपकाना', 'क्लिप सहारा']
      },
      {
        stepNumber: 3,
        title: 'Slow Temperature Pouring',
        titleTa: 'பக்குவமாக மெழுகு வார்த்தல்',
        titleHi: 'धीमी गति से मोम डालना',
        emoji: '🫗',
        instruction: 'Add 10 drops aroma oil at 60°C. Pour slowly in a continuous thin stream into the prepared jar.',
        instructionTa: '60°C வெப்பத்தில் நறுமண எண்ணெய் சேர்த்து மெதுவாக ஜாடியில் ஊற்றவும்.',
        instructionHi: 'सुगंधित तेल मिलाकर धीरे-धीरे जार में मोम डालें।',
        proCheck: 'Zero bubbles on surface, smooth mirror finish.',
        proCheckTa: 'மேற்பரப்பில் குமிழ்கள் இன்றி வழவழப்பாக இருக்க வேண்டும்.',
        proCheckHi: 'सतह पर कोई बुलबुला न रहे।',
        image: candleWaxPouringImg,
        visualAlt: 'Artisan pouring melted fragrant wax steadily along candle jar rim',
        visualTags: ['60°C Aroma Blend', 'Steady Rim Stream', 'Zero Bubble Finish'],
        visualTagsTa: ['60°C நறுமண எண்ணெய்', 'சீரான விளிம்பு ஊற்றல்', 'குமிழற்ற பரப்பு'],
        visualTagsHi: ['सुगंधित मिश्रण', 'स्थिर बहाव', 'चिकनी सतह']
      },
      {
        stepNumber: 4,
        title: 'Botanical Topping & Gifting Box',
        titleTa: 'பூக்கள் அலங்காரம் & பொட்டலமிடுதல்',
        titleHi: 'फूलों की सजावट और बॉक्स में पैक करना',
        emoji: '🎁',
        instruction: 'Sprinkle dried organic petals when surface turns cloudy. Allow 4 hours cooling, trim wick to 6mm and box.',
        instructionTa: 'மேற்பரப்பு லேசாக இறுகியதும் பூவிதழ்களைத் தூவி, 4 மணி நேரம் ஆறவைத்து பெட்டியில் அடைக்கவும்.',
        instructionHi: 'हल्का जमने पर सूखे फूल सजाएं, 4 घंटे ठंडा होने दें और बॉक्स में रखें।',
        proCheck: 'Artisan seal sticker pasted centered on kraft box.',
        proCheckTa: 'முத்திரை வில்லை பெட்டியின் நடுவில் நேராக ஒட்டப்பட்டிருக்க வேண்டும்.',
        proCheckHi: 'लेबल बॉक्स के बीच में सीधा चिपका हो।',
        image: candlePackagingImg,
        visualAlt: 'Eco-friendly kraft gift box with scented candle, label sticker, and jute bow',
        visualTags: ['Dried Rose Petals', '6mm Wick Trim', 'Kraft Jute Gift Box'],
        visualTagsTa: ['உலர் ரோஜா இதழ்கள்', '6 மி.மீ திரி அளவு', 'கிராஃப்ட் பரிசு பெட்டி'],
        visualTagsHi: ['सूखे गुलाब', '6 मिमी बत्ती कटाई', 'क्राफ्ट गिफ्ट बॉक्स']
      }
    ],
    visualSkills: [
      {
        id: 'vs_hc_1',
        title: 'Digital Scale Precision & Gentle Wax Pouring',
        titleTa: 'டிஜிட்டல் எடை அளவு & சீரான மெழுகு வார்த்தல்',
        titleHi: 'सटीक नाप-तोल और सुरक्षित मोमबत्ती ढलाई',
        desc: 'Tare the digital scale, weigh pure soy wax flakes to exact grams, monitor low-heat melting, and pour along the jar rim in a steady, smooth stream.',
        descTa: 'எடைக்கருவியை பூஜ்யமாக்கி, சோயா மெழுகை கிராம் தவறாமல் அளந்து, கண்ணாடி ஜாடியின் விளிம்போரமாக மெதுவாக ஊற்றவும்.',
        descHi: 'तराजू पर शून्य करके सही मात्रा में मोम तौलें और जार के किनारे से धीरे-धीरे डालें।',
        image: candleWaxPouringImg,
        visualAlt: 'Artisan pouring melted soy wax into glass jar on clean crafting workbench',
        visualTags: ['Tare Zero Calibration', 'Low-Heat Melt', 'Smooth Rim Stream'],
        visualTagsTa: ['பூஜ்ஜிய அளவு திருத்தம்', 'குறைந்த வெப்ப உருக்கல்', 'சீரான மெழுகு ஊற்றல்'],
        visualTagsHi: ['शून्य संतुलन', 'धीमी आंच पर पिघलाना', 'स्थिर बहाव'],
        emoji: '⚖️',
        difficulty: 'Medium (Level 2)',
        difficultyTa: 'நடுத்தர நிலை (Level 2)',
        difficultyHi: 'मध्यम स्तर (Level 2)',
        proTip: 'Pouring slowly against the inside glass wall prevents air bubbles and produces a crystal-smooth top.',
        proTipTa: 'கண்ணாடி சுவரில் படுமாறு ஊற்றுவது காற்று குமிழ்கள் தோன்றுவதை தடுக்கும்.',
        proTipHi: 'जार की दीवार से सटाकर डालने से बुलबुले नहीं बनते और सतह चिकनी रहती है।'
      },
      {
        id: 'vs_hc_2',
        title: 'Centering Wick & Botanical Petal Artistry',
        titleTa: 'மைய திரி அமைப்பு & உலர் மலர் அலங்காரம்',
        titleHi: 'सेंटर्ड बत्ती और फूलों की पंखुड़ियों से सजावट',
        desc: 'Anchor the cotton or wooden wick exactly in the jar center, blend relaxing essential oils, and delicately float dried rose petals on the warm cloudy top.',
        descTa: 'ஜாடியின் மையத்தில் திரியை பொருத்தி, நறுமண எண்ணெய் கலந்து, ஆறிய மேற்பரப்பில் உலர் ரோஜா இதழ்களை நேர்த்தியாக அடுக்கவும்.',
        descHi: 'जार के बीच में बत्ती लगाएं, सुगंधित तेल मिलाएं और ऊपर गुलाब व लैवेंडर की पंखुड़ियां सजाएं।',
        image: candleBotanicalArtImg,
        visualAlt: 'Artisan placing dried rose petals and lavender buds around candle wick',
        visualTags: ['Dead-Center Wick Clip', 'Lavender Aromatherapy', 'Dried Rose & Cornflower'],
        visualTagsTa: ['மைய கிளிப் பிடிப்பு', 'லாவெண்டர் நறுமணம்', 'உலர் ரோஜா இதழ்கள்'],
        visualTagsHi: ['बीच में बत्ती क्लिप', 'लैवेंडर सुगंध', 'सूखे गुलाब کے फूल'],
        emoji: '🌸',
        difficulty: 'Artisan (Level 3)',
        difficultyTa: 'கைவினை நிலை (Level 3)',
        difficultyHi: 'कारीगर स्तर (Level 3)',
        proTip: 'Place botanical petals when wax turns cloudy so they float without sinking.',
        proTipTa: 'மெழுகின் மேல் பகுதி மங்கலாக மாறும்போது பூக்களை வைத்தால் அவை அடியில் மூழ்காது.',
        proTipHi: 'हल्का ठंडा होने पर फूल सजाने से वे सतह पर तैरते रहते हैं।'
      },
      {
        id: 'vs_hc_3',
        title: 'Precision Wick Trim & Jute Bow Packaging',
        titleTa: 'திரி கத்தரித்தல் & சணல் முடிச்சு பரிசு பெட்டி',
        titleHi: 'बत्ती काटना और क्राफ्ट गिफ्ट बॉक्स पैकिंग',
        desc: 'Trim wick cleanly to 6mm, wipe jar with alcohol swab, stick the fragrance label perfectly level, and tie an eco-friendly rustic jute bow.',
        descTa: 'திரியை 6 மி.மீ அளவுக்கு சீராக வெட்டி, நறுமண வில்லையை நேராக ஒட்டி, இயற்கை சணல் கயிற்றால் பரிசுப் பெட்டியை கட்டவும்.',
        descHi: 'बत्ती को 6 मिमी काटें, सीधा लेबल लगाएं और जूट की डोरी से सुंदर गिफ्ट बॉक्स तैयार करें।',
        image: candlePackagingImg,
        visualAlt: 'Handcrafted scented soy candle in kraft box with label and jute twine',
        visualTags: ['6mm Clean Wick Trim', 'Level Brand Sticker', 'Rustic Jute Twine Bow'],
        visualTagsTa: ['6 மி.மீ திரி அளவு', 'நேரான பெயர் வில்லை', 'பாரம்பரிய சணல் முடிச்சு'],
        visualTagsHi: ['6 मिमी बत्ती की कटाई', 'सीधा स्टीकर लेबल', 'जूट की सुंदर डोरी'],
        emoji: '🎁',
        difficulty: 'Gentle (Level 1)',
        difficultyTa: 'எளிய நிலை (Level 1)',
        difficultyHi: 'आसान स्तर (Level 1)',
        proTip: 'A centered, clean label sticker gives handcrafted candles instant 5-star gift boutique appeal.',
        proTipTa: 'நேரான வில்லை கைவினை மெழுகுவர்த்திக்கு அதிக மதிப்பையும் அழகையும் சேர்க்கும்.',
        proTipHi: 'साफ पैकेजिंग से मोमबत्ती किसी भी प्रीमियम गिफ्ट स्टोर जैसी दिखती है।'
      }
    ],
    etiquetteRules: [
      {
        id: 'eti_cs_1',
        title: 'Safe Heat & Spillage Management',
        titleTa: 'வெப்ப பாதுகாப்பு & தூய்மை மேலாண்மை',
        titleHi: 'सुरक्षित तापमान और सफाई',
        emoji: '🧤',
        category: 'safety',
        goodHabit: 'Always wear silicone heat gloves and keep melting pot closed when not in use.',
        goodHabitTa: 'சூடான பாத்திரங்களை கையாளும்போது வெப்ப உறைகளை அணியவும்.',
        goodHabitHi: 'गर्म बर्तन उठाते समय सिलिकॉन दस्ताने हमेशा पहनें।',
        avoidHabit: 'Never leave the wax melting station unattended while switched on.',
        avoidHabitTa: 'மின் அடுப்பு இயங்கும்போது இடத்தை விட்டு விலகிச் செல்லக் கூடாது.',
        avoidHabitHi: 'चालू हीटर को कभी अकेला न छोड़ें।'
      }
    ],
    struggleCoping: [
      {
        id: 'sc_cs_1',
        struggleTitle: 'Fragrance Overwhelm or Strong Scent',
        struggleTitleTa: 'அதிக நறுமணத்தால் உணர்வு அழுத்தம் ஏற்படுதல்',
        struggleTitleHi: 'तेज सुगंध से असहज महसूस होना',
        emoji: '🌬️',
        solutionSteps: [
          {
            en: 'Step into the open balcony or fresh air area for 3 minutes.',
            ta: '3 நிமிடங்களுக்கு வெளிக்காற்று வீசும் பகுதிக்குச் செல்லுங்கள்.',
            hi: '3 मिनट के लिए खुली ताजी हवा में जाएं।'
          },
          {
            en: 'Drink a glass of cool water to refresh your senses.',
            ta: 'குளிர்ந்த நீர் குடித்து உடலையும் மனதையும் புத்துணர்ச்சியாக்குங்கள்.',
            hi: 'एक गिलास ठंडा पानी पिएं।'
          },
          {
            en: 'Wear an activated carbon aroma mask for comfortable breathing.',
            ta: 'நறுமணத்தைத் தணிக்கும் முகக்கவசத்தை அணிந்து பாதுகாப்பாக தொடருங்கள்.',
            hi: 'मास्क पहनकर आराम से काम जारी रखें।'
          }
        ],
        calmPhrase: {
          en: 'Fresh air brings focus. I work at my own peaceful pace.',
          ta: 'வெளிக்காற்று கவனத்தை மீட்கும். நான் அமைதியான வேகத்தில் சாதிப்பேன்.',
          hi: 'ताजी हवा से एकाग्रता आती है। मैं शांति से काम करूंगा।'
        }
      }
    ],
    readinessQuiz: [
      {
        id: 'rq_cs_1',
        question: 'Why do we press TARE/ZERO on the digital scale before measuring wax flakes?',
        questionTa: 'மெழுகை அளக்கும் முன் எடைக் கருவியில் ZERO பொத்தானை ஏன் அழுத்த வேண்டும்?',
        questionHi: 'मोम तौलने से पहले तराजू पर TARE/ZERO क्यों दबाते हैं?',
        options: [
          {
            id: 'opt1',
            text: 'To cancel out the weight of the beaker and measure only the wax',
            textTa: 'குடுவையின் எடையை நீக்கி, மெழுகின் எடையை மட்டும் துல்லியமாக அளக்க',
            textHi: 'बर्तन का वजन हटाकर केवल मोम का सही वजन नापने के लिए',
            isCorrect: true,
            feedback: 'Excellent! Taring ensures you measure the pure wax ingredient accurately.',
            feedbackTa: 'அற்புதம்! இது மூலப்பொருளின் துல்லியமான எடையை மட்டும் அறிய உதவும்.',
            feedbackHi: 'बहुत बढ़िया! इससे सामग्री का एकदम सही वजन मिलता है।'
          },
          {
            id: 'opt2',
            text: 'To make the scale beep louder',
            textTa: 'எடைக்கருவி அதிக சத்தம் போட',
            textHi: 'तराजू की आवाज बढ़ाने के लिए',
            isCorrect: false,
            feedback: 'The tare function sets the current container weight to zero.',
            feedbackTa: 'ZERO பொத்தான் குடுவையின் எடையை பூஜ்யமாக்குகிறது.',
            feedbackHi: 'यह बर्तन के वजन को शून्य करता है।'
          }
        ]
      }
    ]
  },

  {
    id: 'organic_nursery_gardening',
    title: 'Plant Nursery & Organic Garden Caretaker',
    titleTa: 'தாவர நர்சரி & இயற்கை தோட்ட பராமரிப்பாளர்',
    titleHi: 'नर्सरी पौधे की देखभाल और बागवानी',
    category: 'Agriculture & Nature',
    categoryTa: 'வேளாண்மை & இயற்கை',
    categoryHi: 'कृषि और प्रकृति',
    emoji: '🌱',
    badgeGradient: 'from-emerald-600 via-teal-600 to-green-700',
    shortDesc: 'Nurture herbal saplings, prepare potting soils, transplant seedling pots, and manage botanical plant labeling in sensory green gardens.',
    shortDescTa: 'மூலிகை நாற்றுகள் வளர்த்தல், மண் கலவை தயாரித்தல், செடிகளை பராமரித்தல் மற்றும் நர்சரி தாவர மேலாண்மை.',
    shortDescHi: 'औषधीय पौधों की देखभाल, जैविक मिट्टी तैयार करना, गमले बदलना और पौधों पर सुंदर लेबल लगाने का काम।',
    neurodivergentStrengths: [
      'Calming outdoors and grounding nature connection',
      'Gentle repetitive observational care',
      'Consistent daily watering & plant inspection routines'
    ],
    neurodivergentStrengthsTa: [
      'இயற்கையோடு இணைந்த மன அமைதி தரும் சூழல்',
      'செடிகளை கனிவோடு கவனிக்கும் ஆற்றல்',
      'தினசரி தண்ணீர் ஊற்றி நேர்த்தியாக பராமரிக்கும் ஒழுங்கு'
    ],
    neurodivergentStrengthsHi: [
      'प्रकृति के साथ शांत और तनावमुक्त वातावरण',
      'पौधों की कोमलता से देखभाल करने की आदत',
      'नियमित रूप से पानी देने और जांचने का अनुशासन'
    ],
    sensoryEnvironment: {
      noiseLevel: 'Quiet (Silent)',
      noiseLevelTa: 'அமைதியானது (இயற்கை ஒலி)',
      noiseLevelHi: 'प्राकृतिक और शांत',
      motionPace: 'Gentle & Rhythmic',
      motionPaceTa: 'மெதுவான & புத்துணர்ச்சியூட்டும் வேகம்',
      motionPaceHi: 'आरामदायक और ताज़ा गति',
      tactileType: 'Organic Plants',
      tactileTypeTa: 'இயற்கை மண் & செடி இலைகள்',
      tactileTypeHi: 'मिट्टी और हरी पत्तियां',
    },
    videoTutorial: {
      videoTitle: 'Vocational Training: Nursery Potting, Moisture Testing & Customer Greeting',
      videoTitleTa: 'தொழில் பயிற்சி: மண் கலவை, நீர் மேலாண்மை & நர்சரி வழிகாட்டல்',
      videoTitleHi: 'व्यावसायिक प्रशिक्षण: गमले तैयार करना, पानी की जांच और ग्राहकों का स्वागत',
      totalDuration: '08:50',
      visualPreviewTheme: 'from-emerald-500 to-teal-700',
      instructorName: 'Gardener Murugan & Horticulturist Revathi',
      instructorRole: 'Head Botanical Caretaker & Green Skills Mentor',
      instructorRoleTa: 'தலைமை தாவர பராமரிப்பாளர் & பசுமைத் தொழிற்பயிற்சியாளர்',
      instructorRoleHi: 'वरिष्ठ बागवानी विशेषज्ञ और हरित कौशल प्रशिक्षक',
      chapters: [
        {
          id: 'gd_ch1',
          title: 'Morning Garden Walk & Sunlight Check',
          titleTa: 'காலை தோட்ட நடை & சூரிய ஒளி ஆய்வு',
          titleHi: 'सुबह का निरीक्षण और धूप की जांच',
          duration: '01:45',
          timestampSec: 0,
          emoji: '☀️',
          keyLearning: 'Inspect leaf colors: Vibrant green means happy plants; yellowing leaves need gentle trimming.',
          keyLearningTa: 'இலைகளை பாருங்கள்: அடர் பச்சை ஆரோக்கியம்; மஞ்சள் இலைகளை கத்தரிக்க வேண்டும்.',
          keyLearningHi: 'पत्तियों को देखें: हरा रंग स्वस्थ पौधे का प्रतीक है, पीली पत्तियां छांटें।',
          narrationScript: 'Put on your breathable sun hat and soft cotton gloves. Walk through the nursery rows with your clipboard. Check that shade-loving ferns are under the green net and sun-loving roses are in the open.',
          narrationScriptTa: 'தொப்பி மற்றும் தோட்டக் கையுறைகளை அணியுங்கள். நர்சரியை சுற்றி வந்து நிழல் செடிகளும் வெயில் செடிகளும் சரியான இடங்களில் உள்ளதா எனப் பாருங்கள்.',
          narrationScriptHi: 'धूप की टोपी और दस्ताने पहनें। सभी पौधों का निरीक्षण करें कि उन्हें पर्याप्त धूप मिल रही है।',
          professionalTip: 'Daily observation catches pests early, saving 100% of organic plants.',
          professionalTipTa: 'தினசரி கவனிப்பு பூச்சிகளை ஆரம்பத்திலேயே தடுத்து செடிகளை காக்கும்.',
          professionalTipHi: 'रोजाना देखने से पौधों को बीमारियों से बचाया जा सकता है।'
        },
        {
          id: 'gd_ch2',
          title: 'Potting Soil Ratio & Eco-Bags Filling',
          titleTa: 'மண் கலவை விகிதம் & பைகள் நிரப்புதல்',
          titleHi: 'मिट्टी का सही अनुपात और बैग भरना',
          duration: '02:30',
          timestampSec: 105,
          emoji: '🪴',
          keyLearning: 'Mix 1 part red soil, 1 part vermicompost, and 1 part coco peat for optimal drainage.',
          keyLearningTa: '1 பங்கு செம்மண், 1 பங்கு மண்புழு உரம், 1 பங்கு தேங்காய் நாரை சமமாக கலக்கவும்.',
          keyLearningHi: '1 भाग लाल मिट्टी, 1 भाग खाद और 1 भाग कोकोपीट अच्छी तरह मिलाएं।',
          narrationScript: 'Use your hand trowel to blend the potting ingredients evenly. Fill biodegradable seedling grow-bags up to 3/4 depth. Tap the base twice so the soil settles without air voids.',
          narrationScriptTa: 'மண் கரண்டியைப் பயன்படுத்தி நன்கு கலக்குங்கள். மக்கும் பைகளில் முக்கால் பகுதி வரை நிரப்பி தரையில் இருமுறை தட்டி சமப்படுத்துங்கள்.',
          narrationScriptHi: 'खुरपी से मिट्टी मिलाएं। पौधे लगाने वाले बैग में 3/4 भाग तक मिट्टी भरें और हल्का सा थपथपाएं।',
          professionalTip: 'Coco peat keeps roots moist for 48 hours, reducing watering stress.',
          professionalTipTa: 'தேங்காய் நார் ஈரப்பதத்தை தக்கவைத்து வேர்களுக்கு பலம் தரும்.',
          professionalTipHi: 'कोकोपीट से मिट्टी में नमी बनी रहती है।'
        },
        {
          id: 'gd_ch3',
          title: 'Gentle Seedling Transplantation',
          titleTa: 'மென்மையான நாற்று நடுதல்',
          titleHi: 'पौधों को ध्यान से रोपना',
          duration: '02:20',
          timestampSec: 255,
          emoji: '🌱',
          keyLearning: 'Gently squeeze seedling tray cell from underneath. Never pull stems forcefully.',
          keyLearningTa: 'தட்டுகளின் அடியில் மெதுவாக அழுத்தி நாற்றுகளை வேர் சேதமின்றி எடுக்கவும்.',
          keyLearningHi: 'ट्रे के नीचे से हल्का दबाकर पौधा निकालें, तने को जोर से न खींचें।',
          narrationScript: 'Make a 5 cm hole in the center of your soil bag. Lower the baby plant with its intact root ball. Gently press soil around the base with both thumbs.',
          narrationScriptTa: 'மண் பையின் நடுவில் 5 செ.மீ குழி தோண்டி, வேருடன் நாற்றை வைத்து சுற்றிலும் மண்ணை இரு கட்டைவிரல்களால் அழுத்துங்கள்.',
          narrationScriptHi: 'मिट्टी में गड्ढा बनाकर पौधे को जड़ों सहित रखें और दोनों अंगूठों से मिट्टी दबाएं।',
          professionalTip: 'Keeping the root ball whole ensures zero transplant shock.',
          professionalTipTa: 'வேர்களை உடையாமல் நடுவது செடி வாடாமல் செழித்து வளர உதவும்.',
          professionalTipHi: 'जड़ें सुरक्षित रहने से पौधा जल्दी पनपता है।'
        },
        {
          id: 'gd_ch4',
          title: 'Misting & Botanical Plant Tags',
          titleTa: 'நீர் தெளித்தல் & தாவரப் பெயர் பலகை',
          titleHi: 'पानी का छिड़काव और नाम का टैग लगाना',
          duration: '02:15',
          timestampSec: 395,
          emoji: '🏷️',
          keyLearning: 'Use fine shower rose attachment so soil doesn’t wash away. Insert plant care name tag.',
          keyLearningTa: 'மண் அரிக்காமல் இருக்க தூறல் குழாயால் நீர் ஊற்றி, தாவரத்தின் பெயர் அட்டையை செருகவும்.',
          keyLearningHi: 'फुहारे से हल्का पानी दें और पौधे के नाम व देखभाल का टैग लगाएं।',
          narrationScript: 'Water gently around the base until moist. Insert the wooden tag: "Tulsi - Holy Basil (Medicinal)". Place on the organized retail nursery bench ready for visitors.',
          narrationScriptTa: 'அடியில் ஈரம் பாயும் வரை நீர் ஊற்றி, "துளசி - மூலிகை செடி" என்ற பெயர் அட்டையை வையுங்கள்.',
          narrationScriptHi: 'हल्का पानी दें और "तुलसी - औषधीय पौधा" का टैग लगाकर बिक्री के स्टैंड पर रखें।',
          professionalTip: 'Clear labeling and neat rows make garden centers welcoming and easy to shop.',
          professionalTipTa: 'தெளிவான பெயர் பலகைகள் வாடிக்கையாளர்களுக்கு எளிதாக வழிகாட்டும்.',
          professionalTipHi: 'साफ टैग से ग्राहक आसानी से अपनी पसंद का पौधा चुन सकते हैं।'
        }
      ]
    },
    requiredMaterials: [
      {
        id: 'mat_hand_trowel',
        name: 'Ergonomic Garden Hand Trowel & Pruner',
        nameTa: 'தோட்ட மண் கரண்டி & செடி கத்தரிக்கோல்',
        nameHi: 'हल्की खुरपी और छंटाई वाली कैंची',
        emoji: '🪴',
        purpose: 'Digging planting holes and trimming dry twigs.',
        purposeTa: 'மண் தோண்டுவதற்கும் காய்ந்த குச்சிகளை வெட்டுவதற்கும்.',
        purposeHi: 'मिट्टी खोदने और सूखी टहनियां काटने के लिए।',
        safetyTip: 'Carry pruners with closed safety lock pointed toward ground.',
        safetyTipTa: 'கத்தரிக்கோலை பாதுகாப்பு பூட்டுடன் கீழ்நோக்கி பிடித்துச் செல்லவும்.',
        safetyTipHi: 'कैंची को लॉक करके नीचे की तरफ पकड़ें।'
      },
      {
        id: 'mat_potting_soil',
        name: 'Enriched Vermicompost & Coco Peat Bag',
        nameTa: 'மண்புழு உரம் & தேங்காய் நார் உரம்',
        nameHi: 'वर्मीकम्पोस्ट खाद और कोकोपीट',
        emoji: '🌿',
        purpose: 'Provides organic nutrients and water retention for healthy root growth.',
        purposeTa: 'செடிகள் செழித்து வளர ஊட்டச்சத்தும் ஈரப்பதமும் அளிக்கிறது.',
        purposeHi: 'पौधों को पोषण और नमी देने के लिए।',
        safetyTip: 'Store in dry shade to keep beneficial microbes alive.',
        safetyTipTa: 'நுண்ணுயிரிகள் வாழ நிழலான இடத்தில் மூடி வைக்கவும்.',
        safetyTipHi: 'सूखी और छायादार जगह पर रखें।'
      },
      {
        id: 'mat_spray_mister',
        name: 'Soft Rose Water Spray Can & Name Tags',
        nameTa: 'தூறல் நீர் தெளிப்பான் & தாவர பெயர் அட்டைகள்',
        nameHi: 'फुहारा वाटरिंग कैन और प्लांट टैग',
        emoji: '🚿',
        purpose: 'Gentle droplet watering and clear plant identification.',
        purposeTa: 'மென்மையான நீர் ஊற்றுதல் மற்றும் செடிகளின் பெயரை குறித்தல்.',
        purposeHi: 'हल्का पानी देना और पौधे का नाम लिखना।',
        safetyTip: 'Fill watering can only halfway for comfortable arm balance.',
        safetyTipTa: 'சுலபமாக தூக்க வாளியில் பாதி அளவு தண்ணீர் நிரப்பவும்.',
        safetyTipHi: 'आसानी से उठाने के लिए कैन को आधा ही भरें।'
      }
    ],
    stepByStepGuidelines: [
      {
        stepNumber: 1,
        title: 'Moisture Soil Test',
        titleTa: 'மண் ஈரப்பத சோதனை',
        titleHi: 'मिट्टी की नमी की जांच',
        emoji: '🌱',
        instruction: 'Insert finger 2 cm into the pot soil. If cool and moist, no water needed. If dry, water gently.',
        instructionTa: 'மண்ணில் விரலை 2 செ.மீ விட்டு பாருங்கள். ஈரமாக இருந்தால் நீர் தேவையில்லை, காய்ந்திருந்தால் ஊற்றவும்.',
        instructionHi: 'मिट्टी में 2 सेमी उंगली डालकर देखें। सूखी हो तभी पानी दें।',
        proCheck: 'Never over-water; damp like a wrung-out sponge is best.',
        proCheckTa: 'அதிக நீர் தேங்காமல் மிதமான ஈரம் இருக்க வேண்டும்.',
        proCheckHi: 'ज्यादा पानी न भरें, केवल नमी बनी रहे।',
        image: nurseryCareTagsImg,
        visualAlt: 'Organized nursery benches with potted plants and wooden care name tags',
        visualTags: ['2cm Finger Test', 'Observational Care', 'Prevent Root Rot'],
        visualTagsTa: ['2 செ.மீ விரல் சோதனை', 'தினசரி கவனிப்பு', 'வேர் அழுகல் தடுப்பு'],
        visualTagsHi: ['2 सेमी उंगली जांच', 'दैनिक निरीक्षण', 'जड़ों की सुरक्षा']
      },
      {
        stepNumber: 2,
        title: 'Soil Blending & Pot Fill',
        titleTa: 'மண் கலத்தல் & தொட்டி நிரப்புதல்',
        titleHi: 'मिट्टी मिलाना और गमले में भरना',
        emoji: '🪴',
        instruction: 'Mix equal parts red soil, vermicompost, and coco peat. Fill grow bags leaving 2 cm rim at top.',
        instructionTa: 'செம்மண், உரம் மற்றும் தேங்காய் நாரை சமமாக கலந்து பைகளில் நிரப்பவும்.',
        instructionHi: 'मिट्टी, खाद और कोकोपीट मिलाकर बैग में भरें।',
        proCheck: 'Fluffy soil with good drainage.',
        proCheckTa: 'தண்ணீர் வடிந்து ஓடக்கூடிய மென்மையான மண் கலவை.',
        proCheckHi: 'मिट्टी भुरभुरी और हवादार होनी चाहिए।',
        image: nurseryPottingMixImg,
        visualAlt: 'Artisan mixing rich potting soil, vermicompost and coco peat with garden trowel',
        visualTags: ['1:1:1 Equal Ratio', 'Coco Peat Moisture', 'Tap Base Twice'],
        visualTagsTa: ['சமவிகித மண் கலவை', 'தேங்காய் நார் ஈரப்பதம்', 'அடியில் தட்டுதல்'],
        visualTagsHi: ['संतुलित मिट्टी', 'कोकोपीट नमी', 'हल्की थपथपाहट']
      },
      {
        stepNumber: 3,
        title: 'Root-Safe Planting',
        titleTa: 'பாதுகாப்பான செடி நடுதல்',
        titleHi: 'जड़ों को बचाकर रोपण',
        emoji: '🌿',
        instruction: 'Place the sapling in center hole, cover roots with soil and firm lightly around stem.',
        instructionTa: 'செடியை நடுவில் வைத்து வேர்களை மூடி தண்டைச் சுற்றி மென்மையாக அழுத்தவும்.',
        instructionHi: 'पौधे को बीच में रखकर जड़ें ढकें और तने के पास हल्का दबाएं।',
        proCheck: 'Stem stands straight up without leaning.',
        proCheckTa: 'செடி சாயாமல் நேராக நிற்க வேண்டும்.',
        proCheckHi: 'पौधा बिल्कुल सीधा खड़ा रहे।',
        image: nurseryTransplantingImg,
        visualAlt: 'Gentle hands transplanting vibrant green seedling with intact root ball',
        visualTags: ['Intact Root Ball', 'Dual Thumb Firming', 'Zero Transplant Shock'],
        visualTagsTa: ['முழு வேர்க்கொத்து', 'இரு கட்டைவிரல் அழுத்தம்', 'செடி வாடாமை'],
        visualTagsHi: ['सुरक्षित जड़ें', 'अंगूठे से दबाई', 'स्वस्थ रोपण']
      },
      {
        stepNumber: 4,
        title: 'Tagging & Bench Display',
        titleTa: 'பெயர் பலகையும் வரிசை அமைப்பும்',
        titleHi: 'टैग लगाना और लाइन में सजाना',
        emoji: '🏷️',
        instruction: 'Write plant name and care note on wooden tag. Align pots neatly by plant type on display table.',
        instructionTa: 'தாவரத்தின் பெயரை எழுதி, தொட்டிகளை வகைகளின்படி அழகாக வரிசைப்படுத்தி வைக்கவும்.',
        instructionHi: 'टैग पर नाम लिखकर गमलों को सजावट की टेबल पर लाइन से रखें।',
        proCheck: 'Tags face customer walking pathway.',
        proCheckTa: 'வாடிக்கையாளர் பார்க்கும் திசையில் பெயர்கள் இருக்க வேண்டும்.',
        proCheckHi: 'टैग सामने की ओर दिखना चाहिए।',
        image: nurseryCareTagsImg,
        visualAlt: 'Greenhouse nursery bench with organized rows of green herbs and botanical wooden tags',
        visualTags: ['Botanical Wooden Tag', 'Shower Rose Misting', 'Pathway Alignment'],
        visualTagsTa: ['மரப் பெயர் பலகை', 'தூறல் நீர் பாசனம்', 'பாதை நேர்க்கோடு'],
        visualTagsHi: ['लकड़ी का टैग', 'फुहारा पानी', 'सुंदर कतार']
      }
    ],
    visualSkills: [
      {
        id: 'vs_pn_1',
        title: 'Soil Blending & Coco Peat Grow-Bag Settlement',
        titleTa: 'மண் கலவை தயாரித்தல் & பைகள் நிரப்புதல்',
        titleHi: 'जैविक मिट्टी तैयार करना और बैग भरना',
        desc: 'Blend 1:1:1 ratio of red garden soil, rich vermicompost, and airy coco peat with a hand trowel, filling grow bags up to 3/4 depth without air voids.',
        descTa: 'செம்மண், மண்புழு உரம், தேங்காய் நாரை சம அளவில் கலந்து, மக்கும் பைகளில் முக்கால் பகுதி வரை காற்று இடைவெளியின்றி நிரப்பவும்.',
        descHi: 'लाल मिट्टी, केंचुआ खाद और कोकोपीट को बराबर मिलाकर बैग में भरें और हल्का सा थपथपाएं।',
        image: nurseryPottingMixImg,
        visualAlt: 'Gardener preparing potting soil mix with coco peat and rich compost',
        visualTags: ['1:1:1 Soil Ratio', 'Organic Vermicompost', 'Aerated Coco Peat'],
        visualTagsTa: ['சமவிகித மண் கலவை', 'மண்புழு உரம்', 'ஈரப்பதம் காக்கும் தேங்காய் நார்'],
        visualTagsHi: ['संतुलित मिट्टी मिश्रण', 'जैविक खाद', 'कोकोपीट नमी'],
        emoji: '🪴',
        difficulty: 'Medium (Level 2)',
        difficultyTa: 'நடுத்தர நிலை (Level 2)',
        difficultyHi: 'मध्यम स्तर (Level 2)',
        proTip: 'Tap the filled bag base twice on the ground so soil settles firmly around future roots.',
        proTipTa: 'பையை தரையில் இருமுறை தட்டுவது மண் சீராக அமர உதவும்.',
        proTipHi: 'बैग को नीचे हल्का सा थपथपाने से मिट्टी अच्छे से बैठ जाती है।'
      },
      {
        id: 'vs_pn_2',
        title: 'Root-Ball Safe Seedling Transplantation',
        titleTa: 'வேர் சேதமின்றி நாற்று நடுதல்',
        titleHi: 'जड़ों को सुरक्षित रखकर पौधा रोपना',
        desc: 'Gently press tray cell bottoms upward to pop seedlings out intact, place root ball in the soil pocket, and firm soil with gentle dual-thumb pressure.',
        descTa: 'நாற்றுத் தட்டின் அடியில் மெதுவாக அழுத்தி வேருடன் எடுத்து, மண் குழியில் வைத்து இரு கட்டைவிரல்களால் சுற்றிலும் அழுத்தவும்.',
        descHi: 'ट्रे के नीचे से दबाकर पौधा निकालें, गड्ढे में रखें और दोनों अंगूठों से हल्के से दबाएं।',
        image: nurseryTransplantingImg,
        visualAlt: 'Gentle hands transplanting a green sapling into fresh potting soil',
        visualTags: ['Intact Root Ball', 'Zero Transplant Shock', 'Dual-Thumb Anchoring'],
        visualTagsTa: ['முழுமையான வேர்க்கொத்து', 'வாடாத நாற்று நடுதல்', 'கட்டைவிரல் அழுத்தம்'],
        visualTagsHi: ['सुरक्षित जड़ें', 'पौधे को नुकसान से बचाना', 'अंगूठे से हल्की दबाई'],
        emoji: '🌱',
        difficulty: 'Artisan (Level 3)',
        difficultyTa: 'கைவினை நிலை (Level 3)',
        difficultyHi: 'कारीगर स्तर (Level 3)',
        proTip: 'Never yank baby plants by the tender stem; always support the moist root base.',
        proTipTa: 'தண்டுகளை இழுக்காமல் எப்போதும் அடியில் வேர்ப்பகுதியை தாங்கிப் பிடிக்கவும்.',
        proTipHi: 'तने को कभी जोर से न खींचें, हमेशा जड़ों के पास से सहारा दें।'
      },
      {
        id: 'vs_pn_3',
        title: 'Shower Misting & Botanical Plant Tagging',
        titleTa: 'தூறல் நீர் தெளிப்பு & தாவரப் பெயர் பலகை',
        titleHi: 'फुहारे से पानी देना और नाम का टैग लगाना',
        desc: 'Water newly potted herbs with a gentle shower rose to protect topsoil, and push wooden botanical identification tags firmly into the bench display.',
        descTa: 'மண் அரிக்காமல் தூறல் குழாயால் நீர் ஊற்றி, துளசி, புதினா போன்ற மூலிகைப் பெயர் பலகைகளை அழகாக செருகவும்.',
        descHi: 'हल्के फुहारे से पानी दें और पौधे के नाम व उपयोग का लकड़ी का टैग लगाकर स्टैंड पर सजाएं।',
        image: nurseryCareTagsImg,
        visualAlt: 'Artisan gardener arranging labeled potted herbal plants on greenhouse display bench',
        visualTags: ['Fine Shower Rose Mist', 'Botanical Herb Tag', 'Tidy Nursery Benches'],
        visualTagsTa: ['மென் தூறல் நீர் பாசனம்', 'மூலிகைப் பெயர் பலகை', 'ஒழுங்கான நர்சரி வரிசை'],
        visualTagsHi: ['हल्का फुहारा पानी', 'औषधीय पौधे का टैग', 'व्यवस्थित डिस्प्ले'],
        emoji: '🏷️',
        difficulty: 'Gentle (Level 1)',
        difficultyTa: 'எளிய நிலை (Level 1)',
        difficultyHi: 'आसान स्तर (Level 1)',
        proTip: 'Water around the base perimeter rather than directly on delicate crown leaves.',
        proTipTa: 'இலைகளில் நேரடியாக ஊற்றாமல் அடியில் வேரைச் சுற்றி நீர் பாய்ச்சவும்.',
        proTipHi: 'पत्तियों पर सीधा पानी डालने की बजाय जड़ों के पास पानी दें।'
      }
    ],
    etiquetteRules: [
      {
        id: 'eti_gd_1',
        title: 'Greeting Garden Visitors Politely',
        titleTa: 'வாடிக்கையாளர்களை இன்முகத்துடன் வரவேற்றல்',
        titleHi: 'ग्राहकों का विनम्रता से स्वागत करना',
        emoji: '🤝',
        category: 'communication',
        goodHabit: 'Smile and say: "Vanakkam! Welcome to our green nursery. This Tulsi plant loves morning sunlight."',
        goodHabitTa: 'புன்னகையுடன்: "வணக்கம்! எங்கள் நர்சரிக்கு வரவேற்கிறோம். இந்த துளசி செடிக்கு காலை வெயில் மிகவும் பிடிக்கும்" என்று கூறவும்.',
        goodHabitHi: 'मुस्कुराकर कहें: "नमस्ते! हमारी नर्सरी में आपका स्वागत है। इस तुलसी के पौधे को सुबह की धूप पसंद है।"',
        avoidHabit: 'Never ignore a visitor looking for a plant.',
        avoidHabitTa: 'வாடிக்கையாளரை கவனிக்காமல் இருக்கக் கூடாது.',
        avoidHabitHi: 'आए हुए ग्राहक की अनदेखी न करें।'
      }
    ],
    struggleCoping: [
      {
        id: 'sc_gd_1',
        struggleTitle: 'Getting muddy fingers or insect encounter',
        struggleTitleTa: 'கைகளில் மண் ஒட்டுதல் அல்லது பூச்சிகளைக் கண்டு அச்சப்படுதல்',
        struggleTitleHi: 'हाथों में मिट्टी लगना या कीड़े-मकोड़े दिखना',
        emoji: '🐛',
        solutionSteps: [
          {
            en: 'Remember garden earthworms and ladybugs are harmless green helpers.',
            ta: 'மண்புழுக்களும் தோட்ட வண்டுகளும் தாவரங்களுக்கு உதவும் நண்பர்கள் என்பதை நினைவில் கொள்ளுங்கள்.',
            hi: 'याद रखें कि केंचुए और मित्र कीट पौधों के मददगार होते हैं, नुकसान नहीं पहुंचाते।'
          },
          {
            en: 'Wear your garden gloves so fingers stay clean.',
            ta: 'கைகள் தூய்மையாக இருக்க தோட்டக் கையுறைகளை அணியுங்கள்.',
            hi: 'हाथों को साफ रखने के लिए बागवानी दस्ताने पहनें।'
          },
          {
            en: 'Rinse trowel and gloves under the garden tap whenever needed.',
            ta: 'தேவைப்படும் போது தோட்டக் குழாயில் உபகரணங்களை அலசுங்கள்.',
            hi: 'जरूरत पड़ने पर नल के नीचे औजार धो लें।'
          }
        ],
        calmPhrase: {
          en: 'Nature is gentle. Soil helps green leaves blossom!',
          ta: 'இயற்கை மென்மையானது. மண் செடிகளை மலரச் செய்கிறது!',
          hi: 'प्रकृति सुंदर है। मिट्टी से ही नए फूल खिलते हैं!'
        }
      }
    ],
    readinessQuiz: [
      {
        id: 'rq_gd_1',
        question: 'What is the best way to check if a plant needs water?',
        questionTa: 'ஒரு செடிக்கு தண்ணீர் தேவையா என்பதை அறிய சிறந்த வழி எது?',
        questionHi: 'पौधे को पानी की जरूरत है या नहीं, यह जांचने का सबसे अच्छा तरीका क्या है?',
        options: [
          {
            id: 'opt1',
            text: 'Insert finger 2 cm into soil to feel if it is cool and moist or dry',
            textTa: 'மண்ணில் விரலை 2 செ.மீ விட்டு ஈரமாக உள்ளதா அல்லது காய்ந்துள்ளதா என தொட்டுப்பார்த்தல்',
            textHi: 'मिट्टी में 2 सेमी उंगली डालकर देखना कि नमी है या सूखी है',
            isCorrect: true,
            feedback: 'Spot on! The finger moisture test prevents root rot and keeps plants thriving.',
            feedbackTa: 'மிகச்சரி! விரல் ஈரப்பதம் அறியும் முறை செடிகளை அழுகாமல் பாதுகாக்கும்.',
            feedbackHi: 'बिल्कुल सही! इससे पौधे को सही मात्रा में पानी मिलता है।'
          },
          {
            id: 'opt2',
            text: 'Pour 5 buckets of water every hour',
            textTa: 'ஒவ்வொரு மணி நேரமும் 5 வாளி தண்ணீர் ஊற்றுதல்',
            textHi: 'हर घंटे 5 बाल्टी पानी डालना',
            isCorrect: false,
            feedback: 'Too much water drowns plant roots. Always check soil moisture first.',
            feedbackTa: 'அதிக தண்ணீர் வேர்களை அழுக வைத்துவிடும்.',
            feedbackHi: 'ज्यादा पानी से जड़ें खराब हो सकती हैं।'
          }
        ]
      }
    ]
  },

  {
    id: 'bakery_cookie_packaging',
    title: 'Bakery Assistant: Baking & Artisan Packaging',
    titleTa: 'பேக்கரி உதவியாளர்: குக்கீ தயாரிப்பு & பொட்டலமிடுதல்',
    titleHi: 'बेकरी सहायक: कुकीज बनाना और आकर्षक पैकेजिंग',
    category: 'Food & Culinary',
    categoryTa: 'உணவு & சமையற்கலை',
    categoryHi: 'खाद्य और पाक कला',
    emoji: '🍪',
    badgeGradient: 'from-amber-600 via-yellow-600 to-orange-700',
    shortDesc: 'Weigh ingredients on digital scales, shape uniform butter cookies, monitor baking timers, and seal artisan gift pouches with ribbon tags.',
    shortDescTa: 'துல்லியமாக எடையிட்டு வெண்ணெய் குக்கீகள் தயாரித்தல், பேக்கிங் நேரம் கவனித்தல் மற்றும் பரிசுப் பைகளில் அடைத்தல்.',
    shortDescHi: 'डिजिटल तराजू पर सामग्री तौलना, स्वादिष्ट कुकीज बनाना, ओवन टाइमर देखना और सुंदर रिबन वाले पैकेट में पैक करना।',
    neurodivergentStrengths: [
      'High accuracy in ingredient weight measurements',
      'Strict adherence to timed sequences & hygiene rules',
      'Neat aesthetic packaging alignment'
    ],
    neurodivergentStrengthsTa: [
      'பொருட்களை கிராம் தவறாமல் துல்லியமாக அளக்கும் திறன்',
      'நேரக் கட்டுப்பாடு மற்றும் தூய்மை விதிகளை சரியாகப் பின்பற்றுதல்',
      'அழகிய பொட்டலமிடும் கலை நேர்த்தி'
    ],
    neurodivergentStrengthsHi: [
      'सामग्री के वजन में अत्यधिक सटीकता',
      'समय और स्वच्छता के नियमों का पूरा पालन',
      'पैकिंग को साफ और सुंदर बनाने की कला'
    ],
    sensoryEnvironment: {
      noiseLevel: 'Low (Soft)',
      noiseLevelTa: 'குறைவான ஒலி (மென்மையான பேக்கரி சூழல்)',
      noiseLevelHi: 'कम आवाज (सुखद बेकरी वातावरण)',
      motionPace: 'Steady Pace',
      motionPaceTa: 'நிலையான மற்றும் சீரான வேகம்',
      motionPaceHi: 'स्थिर और नियमित गति',
      tactileType: 'Bakery Dough',
      tactileTypeTa: 'மென்மையான மாவு & பேக்கிங் தாள்',
      tactileTypeHi: 'मुलायम आटा और बटर पेपर',
    },
    videoTutorial: {
      videoTitle: 'Vocational Guide: Safe Baking, Hygiene Standards & Heat Sealing',
      videoTitleTa: 'தொழில் பயிற்சி: பேக்கிங் பாதுகாப்பு, தூய்மை தரம் & வெப்ப சீலிங்',
      videoTitleHi: 'व्यावसायिक गाइड: सुरक्षित बेकिंग, स्वच्छता और हीट-सीलिंग पैकेजिंग',
      totalDuration: '10:15',
      visualPreviewTheme: 'from-amber-500 to-orange-700',
      instructorName: 'Chef Aravind & Vocational Trainer Kavitha',
      instructorRole: 'Pastry Chef & Food Skills Vocational Mentor',
      instructorRoleTa: 'பேஸ்ட்ரி செஃப் & உணவுத்தொழில் பயிற்சி ஆலோசகர்',
      instructorRoleHi: 'पेस्ट्री शेफ और खाद्य कौशल प्रशिक्षक',
      chapters: [
        {
          id: 'bk_ch1',
          title: '20-Second Handwash & Hairnet Hygiene',
          titleTa: '20 வினாடி கை கழுவுதல் & தலைக்கவசம் அணிதல்',
          titleHi: '20 सेकंड हाथ धोना और हेयरनेट पहनना',
          duration: '02:00',
          timestampSec: 0,
          emoji: '🧼',
          keyLearning: 'Always wash hands with antibacterial soap up to wrists for 20 seconds before touching food.',
          keyLearningTa: 'உணவைத் தொடும் முன் 20 விநாடிகள் சோப்பு போட்டு மணிக்கட்டு வரை கைகளை கழுவவும்.',
          keyLearningHi: 'खाना छूने से पहले 20 सेकंड तक साबुन से कलाई तक हाथ अच्छी तरह धोएं।',
          narrationScript: 'Step up to the hygiene sink. Lather soap between fingers, backs of hands, and thumbs. Rinse and dry with a single-use paper towel. Put on your chef hairnet and clean cotton apron.',
          narrationScriptTa: 'கைகளை சோப்பால் 20 வினாடிகள் நன்கு தேய்த்து கழுவி காகிதத்தால் துடைக்கவும். தலைக்கவசம் மற்றும் ஏப்ரானை அணியுங்கள்.',
          narrationScriptHi: 'हाथों को साबुन से 20 सेकंड धोएं। हेयरनेट और साफ एप्रन पहनें।',
          professionalTip: 'Hygiene is the #1 rule of food business that wins customer trust and certifications.',
          professionalTipTa: 'உணவுத் தொழிலில் தூய்மையே வாடிக்கையாளர் நம்பிக்கையை வெல்லும் முதன்மை விதியாகும்.',
          professionalTipHi: 'स्वच्छता ही खाद्य उद्योग में ग्राहकों का विश्वास जीतती है।'
        },
        {
          id: 'bk_ch2',
          title: 'Digital Scale Weighing & Tray Spacing',
          titleTa: 'எடை அளத்தல் & தட்டில் இடைவெளி விட்டு அடுக்குதல்',
          titleHi: 'सामग्री तौलना और ट्रे पर बराबर दूरी रखना',
          duration: '02:45',
          timestampSec: 120,
          emoji: '⚖️',
          keyLearning: 'Portion dough balls at exactly 30 grams each and place 5 cm apart on parchment paper.',
          keyLearningTa: 'ஒவ்வொரு குக்கீ மாவையும் 30 கிராம் அளவுக்கு உருட்டி 5 செ.மீ இடைவெளியில் அடுக்கவும்.',
          keyLearningHi: 'हर कुकी का वजन 30 ग्राम रखें और ट्रे पर 5 सेमी की दूरी पर सजाएं।',
          narrationScript: 'Place parchment paper on the aluminum baking sheet. Use the dough scoop to weigh 30 grams. Roll gently into a smooth ball and place on the grid. They will expand evenly during baking.',
          narrationScriptTa: 'பேக்கிங் தட்டில் தாளை விரியுங்கள். 30 கிராம் மாவை உருட்டி சம இடைவெளியில் வையுங்கள். பேக்கிங்கின் போது அவை விரிவடையும்.',
          narrationScriptHi: 'ट्रे पर बटर पेपर लगाएं। 30 ग्राम की लोई बनाकर बराबर दूरी पर रखें।',
          professionalTip: 'Uniform cookie weight ensures all cookies bake to the exact same golden crunch.',
          professionalTipTa: 'சமமான எடை அனைத்து குக்கீகளும் ஒரே பொன்னிறத்தில் வேக உதவும்.',
          professionalTipHi: 'बराबर वजन से सभी कुकीज एक जैसी कुरकुरी और सुनहरी बनती हैं।'
        },
        {
          id: 'bk_ch3',
          title: 'Timer Management & Oven Mitt Safety',
          titleTa: 'டைமர் மேலாண்மை & கையுறை பாதுகாப்பு',
          titleHi: 'टाइमर लगाना और मोटे दस्तानों से ट्रे निकालना',
          duration: '02:30',
          timestampSec: 285,
          emoji: '⏲️',
          keyLearning: 'Set the digital timer for 14 minutes at 170°C. Always wear heavy silicone oven mitts.',
          keyLearningTa: '170°C வெப்பத்தில் 14 நிமிடங்களுக்கு டைமரை வைக்கவும். எப்போதும் தடிமனான கையுறைகளை அணியவும்.',
          keyLearningHi: 'ओवन को 170°C पर 14 मिनट के लिए सेट करें। हमेशा मोटे ओवन दस्ताने पहनें।',
          narrationScript: 'When the timer rings, put on your heat-proof oven mitts with both hands. Pull the rack out gently and transfer the baking sheet to the cooling table wire rack.',
          narrationScriptTa: 'டைமர் ஒலித்ததும் வெப்பக்கவச கையுறைகளை அணிந்து தட்டை வெளியே எடுத்து குளிரூட்டும் கம்பியில் வையுங்கள்.',
          narrationScriptHi: 'टाइमर बजने पर मोटे दस्ताने पहनकर ट्रे को बाहर निकालें और कूलिंग रैक पर रखें।',
          professionalTip: 'Never rush near hot ovens; deliberate two-handed grip prevents burns.',
          professionalTipTa: 'சூடான அடுப்பருகே அவசரப்படாமல் இருகைகளால் உறுதியாகப் பிடியுங்கள்.',
          professionalTipHi: 'गर्म ओवन के पास जल्दबाजी न करें, दोनों हाथों से मजबूती से पकड़ें।'
        },
        {
          id: 'bk_ch4',
          title: 'Heat Sealing & Artisan Packaging',
          titleTa: 'வெப்ப சீலிங் & பரிசுப் பொட்டலமிடுதல்',
          titleHi: 'हीट-सीलिंग और सुंदर रिबन पैकिंग',
          duration: '03:00',
          timestampSec: 435,
          emoji: '🎀',
          keyLearning: 'Place 6 cooled cookies in clear pouch. Press impulse heat sealer for 2 seconds and tie golden ribbon.',
          keyLearningTa: 'ஆறிய 6 குக்கீகளை பையில் வைத்து, சீலரால் 2 விநாடிகள் அடைத்து பொன் நிற ரிப்பனால் கட்டவும்.',
          keyLearningHi: 'ठंडी हुई 6 कुकीज पैकेट में डालें, 2 सेकंड हीट-सील करें और रिबन बांधें।',
          narrationScript: 'Allow cookies to cool for 15 minutes so they turn crispy. Stack 6 cookies into the pouch. Press the heat sealer lever until the light goes off. Attach the ingredient and freshness date sticker.',
          narrationScriptTa: 'குக்கீகளை 15 நிமிடங்கள் ஆறவைத்து 6 குக்கீகளை பையில் அடுக்கி சீல் செய்யவும். தயாரிப்பு தேதி வில்லை ஒட்டவும்.',
          narrationScriptHi: '15 मिनट ठंडा होने पर 6 कुकीज पैकेट में भरें। सील करके तारीख का लेबल लगाएं।',
          professionalTip: 'A hermetic airtight seal keeps handmade cookies crunchy for up to 30 days.',
          professionalTipTa: 'காற்றுப்புகாத சீலிங் குக்கீகளை 30 நாட்கள் வரை மொறுமொறுப்பாக வைத்திருக்கும்.',
          professionalTipHi: 'हवा-बंद सील से कुकीज 30 दिनों तक ताज़ा और कुरकुरी रहती हैं।'
        }
      ]
    },
    requiredMaterials: [
      {
        id: 'mat_digital_scale',
        name: 'Digital Precision Kitchen Gram Scale',
        nameTa: 'டிஜிட்டல் சமையல் எடை அளவீட்டுக் கருவி',
        nameHi: 'डिजिटल किचन तराजू',
        emoji: '⚖️',
        purpose: 'Measures dough, butter, and oat portions to the exact single gram.',
        purposeTa: 'மாவு, வெண்ணெய் பொருட்களை கிராம் அளவில் துல்லியமாக அளக்க.',
        purposeHi: 'आटा, मक्खन और सामग्री को ग्राम में सटीक तौलने के लिए।',
        safetyTip: 'Wipe scale with dry cloth; do not submerge digital electronics in water.',
        safetyTipTa: 'எடைக்கருவியை உலர்ந்த துணியால் துடைக்கவும், தண்ணீரில் நனைக்கக் கூடாது.',
        safetyTipHi: 'तराजू को सूखे कपड़े से पोंछें, पानी में न डालें।'
      },
      {
        id: 'mat_oven_mitts',
        name: 'Heat-Resistant Heavy Silicone Oven Mitts',
        nameTa: 'வெப்பம் தாங்கும் சிலிகான் அடுப்பு கையுறைகள்',
        nameHi: 'गर्मी-रोधी सिलिकॉन ओवन दस्ताने',
        emoji: '🧤',
        purpose: 'Protects fingers and wrists when handling hot baking sheets.',
        purposeTa: 'சூடான தட்டுகளை எடுக்கும் போது கைகளை பாதுகாக்கிறது.',
        purposeHi: 'गर्म ट्रे उठाते समय हाथों को जलने से बचाने के लिए।',
        safetyTip: 'Inspect mitts before use to ensure no tears or wet patches.',
        safetyTipTa: 'கையுறைகளில் ஈரப்பதம் இல்லை என்பதை உறுதி செய்து பயன்படுத்தவும்.',
        safetyTipHi: 'दस्ताने सूखे और बिना कटे-फटे होने चाहिए।'
      },
      {
        id: 'mat_heat_sealer',
        name: 'Impulse Bag Heat Sealer & Stand-Up Pouches',
        nameTa: 'வெப்ப சீலர் இயந்திரம் & பொட்டல பைகள்',
        nameHi: 'हीट सीलर मशीन और फूड पैकेट्स',
        emoji: '📦',
        purpose: 'Creates airtight food-grade barrier to preserve cookie crunch.',
        purposeTa: 'குக்கீகளின் மொறுமொறுப்பை காக்க காற்றுப்புகாமல் சீல் செய்ய.',
        purposeHi: 'कुकीज को कुरकुरा रखने के लिए पैकेट सील करना।',
        safetyTip: 'Touch only the plastic handle, never touch the hot metal heating wire.',
        safetyTipTa: 'பிளாஸ்டிக் பிடியை மட்டுமே தொடவும், சூடான கம்பியைத் தொடக்கூடாது.',
        safetyTipHi: 'हैंडल ही पकड़ें, गर्म तार को हाथ न लगाएं।'
      }
    ],
    stepByStepGuidelines: [
      {
        stepNumber: 1,
        title: 'Hygiene & Clean Uniform',
        titleTa: 'தூய்மை & ஆடை ஒழுங்கு',
        titleHi: 'स्वच्छता और साफ कपड़े',
        emoji: '🧼',
        instruction: 'Wash hands for 20 seconds. Wear hairnet and apron. Clean the stainless steel prep table with sanitizer wipe.',
        instructionTa: '20 விநாடிகள் கை கழுவி, தலைக்கவசம், ஏப்ரன் அணிந்து மேசையை சுத்தப்படுத்தவும்.',
        instructionHi: '20 सेकंड हाथ धोएं, हेयरनेट व एप्रन पहनें और टेबल साफ करें।',
        proCheck: 'No loose hair or wrist jewelry near food table.',
        proCheckTa: 'உணவு மேசையருகே கை நகைகள் எதுவும் இருக்கக் கூடாது.',
        proCheckHi: 'हाथ में कड़ा या अंगूठी न हो, बाल बंधे हों।'
      },
      {
        stepNumber: 2,
        title: 'Exact 30g Dough Balls',
        titleTa: 'சரியாக 30 கிராம் மாவு உருண்டைகள்',
        titleHi: '30 ग्राम की एक समान लोइयां',
        emoji: '🍪',
        instruction: 'Weigh each portion on digital scale to exactly 30g. Space evenly on baking parchment.',
        instructionTa: 'ஒவ்வொரு மாவையும் 30 கிராம் அளவில் எடைபோட்டு இடைவெளியுடன் அடுக்கவும்.',
        instructionHi: 'हर टुकड़े को 30 ग्राम तौलें और बटर पेपर पर बराबर दूरी पर रखें।',
        proCheck: 'Uniform rows of 4x5 on the baking sheet.',
        proCheckTa: 'தட்டில் 4x5 என்ற அளவில் சீராக வரிசையமைக்க வேண்டும்.',
        proCheckHi: 'ट्रे पर 4x5 की सीधी लाइनें बनी हों।'
      },
      {
        stepNumber: 3,
        title: 'Timer-Monitored Baking',
        titleTa: 'டைமர் நேரத்துடன் பேக்கிங்',
        titleHi: 'टाइमर के साथ सही बेकिंग',
        emoji: '⏲️',
        instruction: 'Bake at 170°C for 14 mins. Use heat-proof mitts to transfer trays to the cooling wire rack.',
        instructionTa: '170°C வெப்பத்தில் 14 நிமிடங்கள் பேக் செய்து, கையுறையுடன் குளிரூட்டும் கம்பியில் வைக்கவும்.',
        instructionHi: '170°C पर 14 मिनट बेक करें और दस्ताने पहनकर कूलिंग रैक पर रखें।',
        proCheck: 'Golden brown edges with fragrant aroma.',
        proCheckTa: 'பொன்னிற விளிம்புகளுடன் நறுமணம் வீச வேண்டும்.',
        proCheckHi: 'किनारे सुनहरे और खुशबूदार होने चाहिए।'
      },
      {
        stepNumber: 4,
        title: 'Sealing & Expiry Date Sticker',
        titleTa: 'சீலிங் & காலாவதி தேதி வில்லை',
        titleHi: 'पैकेट सील करना और तारीख लगाना',
        emoji: '🏷️',
        instruction: 'Pack 6 cookies per pouch after cooling. Heat seal top edge and paste batch label with date.',
        instructionTa: 'ஆறிய பின் 6 குக்கீகளை பையில் அடைத்து சீல் செய்து தயாரிப்பு தேதி வில்லை ஒட்டவும்.',
        instructionHi: 'ठंडा होने पर 6 कुकीज भरें, सील करें और तारीख का लेबल लगाएं।',
        proCheck: 'Seal is 100% straight without wrinkles.',
        proCheckTa: 'சீல் எந்த சுருக்கமும் இன்றி நேராக இருக்க வேண்டும்.',
        proCheckHi: 'सील बिल्कुल सीधी और साफ होनी चाहिए।'
      }
    ],
    etiquetteRules: [
      {
        id: 'eti_bk_1',
        title: 'Immediate Clean-as-You-Go Principle',
        titleTa: 'உடனுக்குடன் தூய்மை செய்யும் பழக்கம்',
        titleHi: 'काम के साथ-साथ सफाई की आदत',
        emoji: '✨',
        category: 'hygiene',
        goodHabit: 'Wipe flour spills immediately so the prep area remains spotless all day.',
        goodHabitTa: 'மாவு சிதறினால் உடனே துடைத்து மேசையை எப்போதும் தூய்மையாக வைக்கவும்.',
        goodHabitHi: 'आटा या सामान गिरते ही तुरंत पोंछें ताकि जगह साफ रहे।',
        avoidHabit: 'Never leave dirty mixing bowls sitting in the sink unwashed.',
        avoidHabitTa: 'பயன்படுத்திய பாத்திரங்களை கழுவாமல் அப்படியே வைக்கக் கூடாது.',
        avoidHabitHi: 'गंदे बर्तनों को सिंक में बिना धोए न छोड़ें।'
      }
    ],
    struggleCoping: [
      {
        id: 'sc_bk_1',
        struggleTitle: 'Loud oven buzzer alarm causes sensory discomfort',
        struggleTitleTa: 'அடுப்பு அலாரத்தின் உரத்த ஒலியால் சங்கடம் ஏற்படுதல்',
        struggleTitleHi: 'ओवन के बीप अलार्म की तेज आवाज से परेशानी',
        emoji: '🎧',
        solutionSteps: [
          {
            en: 'Wear comfortable noise-dampening bakery earplugs.',
            ta: 'ஒலியை குறைக்கும் சத்தத்தடுப்பு காதணிகளை அணியுங்கள்.',
            hi: 'आरामदायक ईयरप्लग या हेडफोन पहनें।'
          },
          {
            en: 'Watch the visual digital countdown clock so the sound does not surprise you.',
            ta: 'டைமர் நேரத்தை முன்கூட்டியே கவனித்து திடீர் சத்த அதிர்ச்சியைத் தவிருங்கள்.',
            hi: 'टाइमर की उल्टी गिनती पर नजर रखें ताकि अचानक आवाज से चौंकें नहीं।'
          },
          {
            en: 'Take a calm breath and switch off the buzzer smoothly.',
            ta: 'அமைதியாக மூச்சை வெளிவிட்டு அலாரத்தை அணைக்கவும்.',
            hi: 'शांति से बटन दबाकर अलार्म बंद करें।'
          }
        ],
        calmPhrase: {
          en: 'The timer means delicious fresh cookies are ready! I am in control.',
          ta: 'டைமர் ஒலி சுவையான குக்கீகள் தயாரானதன் அடையாளம்! நான் அமைதியாக உள்ளேன்.',
          hi: 'अलार्म का मतलब है स्वादिष्ट कुकीज तैयार हैं! मैं पूरी तरह शांत हूँ।'
        }
      }
    ],
    readinessQuiz: [
      {
        id: 'rq_bk_1',
        question: 'Why should cookies cool for 15 minutes before packing into plastic pouches?',
        questionTa: 'குக்கீகளை பைகளில் அடைப்பதற்கு முன் 15 நிமிடங்கள் ஏன் ஆறவைக்க வேண்டும்?',
        questionHi: 'कुकीज को पैकेट में भरने से पहले 15 मिनट ठंडा क्यों होने देना चाहिए?',
        options: [
          {
            id: 'opt1',
            text: 'To release steam so trapped moisture does not make the cookies soggy inside the pouch',
            textTa: 'ஆவி வெளியேறி குக்கீகள் பையினுள்ளே நமத்துப்போகாமல் மொறுமொறுப்பாக இருக்க',
            textHi: 'ताकि भाप निकल जाए और पैकेट के अंदर नमी से कुकीज नरम न पड़ें',
            isCorrect: true,
            feedback: 'Spot on! Cooling creates the signature crispy crunch customers love.',
            feedbackTa: 'அற்புதம்! ஆறிய பின் அடைப்பதே குக்கீயின் மொறுமொறுப்பை பாதுகாக்கும்.',
            feedbackHi: 'बिल्कुल सही! ठंडा होने से कुकीज हमेशा कुरकुरी बनी रहती हैं।'
          },
          {
            id: 'opt2',
            text: 'Because cookies like to sleep',
            textTa: 'குக்கீகள் தூங்க விரும்புவதால்',
            textHi: 'क्योंकि कुकीज को आराम चाहिए',
            isCorrect: false,
            feedback: 'Hot cookies produce condensation inside plastic, ruining the crisp texture.',
            feedbackTa: 'சூடான குக்கீகள் பைக்குள் நீராவியை உருவாக்கி மொறுமொறுப்பை கெடுத்துவிடும்.',
            feedbackHi: 'गर्म कुकीज से पैकेट में पानी की बूंदें जम सकती हैं।'
          }
        ]
      }
    ]
  },

  {
    id: 'library_book_cataloging',
    title: 'Library Book Care & Cataloging Specialist',
    titleTa: 'நூலக புத்தக பராமரிப்பு & வரிசைப்படுத்துபவர்',
    titleHi: 'लाइब्रेरी पुस्तक व्यवस्था और देखभाल विशेषज्ञ',
    category: 'Digital & Office',
    categoryTa: 'டிஜிட்டல் & அலுவலகம்',
    categoryHi: 'डिजिटल और कार्यालय',
    emoji: '📚',
    badgeGradient: 'from-blue-600 via-indigo-600 to-cyan-700',
    shortDesc: 'Organize library shelves by Dewey Decimal category stickers, scan barcodes for book returns, repair torn book spines with acid-free tape, and assist visitors quietly.',
    shortDescTa: 'நூலக புத்தகங்களை வண்ண குறியீடுகளின்படி வரிசைப்படுத்துதல், பார்கோடு ஸ்கேனிங் செய்தல் மற்றும் பராமரிப்பு பணி.',
    shortDescHi: 'पुस्तकों को श्रेणियों के अनुसार सजाना, बारकोड स्कैन करना, फटे पन्नों की मरम्मत और पाठकों की सहायता करना।',
    neurodivergentStrengths: [
      'Quiet, predictable, organized workspace atmosphere',
      'High systematic pattern categorization skills',
      'Gentle handling of historic paper & book bindings'
    ],
    neurodivergentStrengthsTa: [
      'அமைதியான, முன்கணிக்கக்கூடிய நேர்த்தியான பணிச்சூழல்',
      'புத்தகங்களை அகரவரிசைப்படி சீரமைக்கும் அபார திறன்',
      'பழமையான தாள்களை கவனமுடன் பராமரிக்கும் நுணுக்கம்'
    ],
    neurodivergentStrengthsHi: [
      'शांत और व्यवस्थित वातावरण में काम करने की रुचि',
      'किताबों को सही क्रम में लगाने की अद्भुत समझ',
      'कागजों और किताबों को कोमलता से संभालने का हुनर'
    ],
    sensoryEnvironment: {
      noiseLevel: 'Quiet (Silent)',
      noiseLevelTa: 'அமைதியானது (முற்றிலும் அமைதியான சூழல்)',
      noiseLevelHi: 'अत्यंत शांत वातावरण',
      motionPace: 'Gentle & Rhythmic',
      motionPaceTa: 'மென்மையான & நிதானமான வேகம்',
      motionPaceHi: 'धीमी और एकाग्र गति',
      tactileType: 'Smooth Paper',
      tactileTypeTa: 'வழவழப்பான தாள்கள் & புத்தக அட்டைகள்',
      tactileTypeHi: 'चिकने पन्ने और किताबों की जिल्द',
    },
    videoTutorial: {
      videoTitle: 'Vocational Training: Quiet Library Etiquette, Barcode Scanning & Mending',
      videoTitleTa: 'தொழில் பயிற்சி: நூலக நெறிமுறைகள், பார்கோடு ஸ்கேனிங் & புத்தக பராமரிப்பு',
      videoTitleHi: 'व्यावसायिक प्रशिक्षण: लाइब्रेरी शिष्टाचार, बारकोड स्कैनिंग और पुस्तक मरम्मत',
      totalDuration: '09:10',
      visualPreviewTheme: 'from-blue-500 to-indigo-700',
      instructorName: 'Chief Librarian Sundar & Digital Trainer Meena',
      instructorRole: 'Head Archivist & Vocational Librarian Coach',
      instructorRoleTa: 'தலைமை நூலகர் & தொழிற்பயிற்சி பயிற்றுநர்',
      instructorRoleHi: 'मुख्य पुस्तकालयाध्यक्ष और डिजिटल ट्रेनर',
      chapters: [
        {
          id: 'lb_ch1',
          title: 'Whisper Voice & Workstation Preparation',
          titleTa: 'மெல்லிய குரல் பேச்சு & பணிமேடை ஒழுங்கு',
          titleHi: 'धीमी आवाज में बात करना और टेबल सजाना',
          duration: '01:50',
          timestampSec: 0,
          emoji: '🤫',
          keyLearning: 'Always speak in a soft level-1 whisper voice to preserve reader concentration.',
          keyLearningTa: 'வாசகர்களின் கவனத்தை கலைக்காமல் மெல்லிய குரலில் (விஸ்பர்) பேச வேண்டும்.',
          keyLearningHi: 'पाठकों की एकाग्रता बनाए रखने के लिए हमेशा धीमी आवाज में फुसफुसाकर बात करें।',
          narrationScript: 'Welcome to the quiet library! Wear your staff identity badge and soft-soled indoor shoes. Keep your returns cart near the circulation desk and prepare your barcode scanner.',
          narrationScriptTa: 'அமைதியான நூலகத்திற்கு வரவேற்கிறோம்! அடையாள அட்டையை அணிந்து, புத்தக தள்ளுவண்டியை மேசையருகே வையுங்கள்.',
          narrationScriptHi: 'लाइब्रेरी में आपका स्वागत है! आईडी कार्ड पहनें और किताबों की ट्रॉली को पास रखें।',
          professionalTip: 'A quiet professional presence helps all readers feel peaceful and supported.',
          professionalTipTa: 'அமைதியான அணுகுமுறை நூலகத்தின் மாண்பை உயர்த்தும்.',
          professionalTipHi: 'शांत व्यवहार से लाइब्रेरी का माहौल बहुत अच्छा रहता है।'
        },
        {
          id: 'lb_ch2',
          title: 'Barcode Scanning & Digital Check-In',
          titleTa: 'பார்கோடு ஸ்கேனிங் & கணினி பதிவு',
          titleHi: 'बारकोड स्कैनिंग और कंप्यूटर में एंट्री',
          duration: '02:30',
          timestampSec: 110,
          emoji: '📱',
          keyLearning: 'Point red laser crosshair squarely at the ISBN barcode until you hear the single chime.',
          keyLearningTa: 'பார்கோடு மீது லேசர் ஒளியை நேராக செலுத்தி மணி ஒலி கேட்கும் வரை ஸ்கேன் செய்யவும்.',
          keyLearningHi: 'बारकोड पर लेजर लाइट सीधी रखें जब तक बीप की आवाज न आए।',
          narrationScript: 'Pick up the returned book. Turn to the back cover. Hold the barcode 10 cm from the scanner lens. When the green checkmark appears on screen, place it on the sorting shelf.',
          narrationScriptTa: 'புத்தகத்தின் பின் அட்டையிலுள்ள பார்கோடை ஸ்கேன் செய்து திரையில் பச்சை நிற குறியீடு வந்ததும் தள்ளுவண்டியில் வையுங்கள்.',
          narrationScriptHi: 'पीछे का बारकोड स्कैन करें और स्क्रीन पर हरा निशान आने पर छंटाई वाली रैक में रखें।',
          professionalTip: 'Scanning every single book accurately prevents misplaced inventory.',
          professionalTipTa: 'ஒவ்வொரு புத்தகத்தையும் துல்லியமாக பதிவு செய்வது நூல்கள் தொலைந்து போவதைத் தடுக்கும்.',
          professionalTipHi: 'सही स्कैनिंग से किताबें खोने का डर नहीं रहता।'
        },
        {
          id: 'lb_ch3',
          title: 'Color-Coded Dewey Decimal Reshelving',
          titleTa: 'வண்ண குறியீட்டுடன் புத்தகங்களை அடுக்கி வைத்தல்',
          titleHi: 'रंग-बिरंगे कोड के अनुसार किताबों को अलमारी में रखना',
          duration: '02:40',
          timestampSec: 260,
          emoji: '🏷️',
          keyLearning: 'Match spine stickers: Blue = Science, Green = Nature, Yellow = History, Pink = Stories.',
          keyLearningTa: 'நீலம் = அறிவியல், பச்சை = இயற்கை, மஞ்சள் = வரலாறு, இளஞ்சிவப்பு = கதைகள்.',
          keyLearningHi: 'नीला = विज्ञान, हरा = प्रकृति, पीला = इतिहास, गुलाबी = कहानियां।',
          narrationScript: 'Wheel your cart to the designated aisle. Match the sticker number on the book spine to the shelf divider tag. Slide the book in gently with the title spine facing outward.',
          narrationScriptTa: 'தள்ளுவண்டியை உரிய பகுதிக்கு எடுத்துச் செல்லுங்கள். புத்தகத்தின் தலைப்பு வெளியே தெரியும்படி அடுக்கவும்.',
          narrationScriptHi: 'किताबों की अलमारी के पास जाएं। नाम वाला हिस्सा बाहर रखते हुए किताब को आराम से रखें।',
          professionalTip: 'Spines facing flush with the shelf front make every book title instantly readable.',
          professionalTipTa: 'புத்தகங்களின் தலைப்புகள் நேராக வெளியே தெரிவது வாசகர்களுக்கு சுலபமாக இருக்கும்.',
          professionalTipHi: 'शीर्षक सामने रखने से पाठक आसानी से किताब ढूंढ सकते हैं।'
        },
        {
          id: 'lb_ch4',
          title: 'Acid-Free Book Spine Mending',
          titleTa: 'புத்தகப் பக்கங்களை பாதுகாப்பாக ஒட்டுதல்',
          titleHi: 'विशेष टेप से फटे पन्नों की मरम्मत',
          duration: '02:10',
          timestampSec: 420,
          emoji: '🩹',
          keyLearning: 'Use archival acid-free transparent tape. Never use yellow household tape on library books.',
          keyLearningTa: 'நூலக புத்தகங்களுக்கு பிரத்யேக ஆசிட் இல்லாத கண்ணாடி டேப்பைப் பயன்படுத்தவும்.',
          keyLearningHi: 'पुस्तकों के लिए विशेष पारदर्शी टेप का ही उपयोग करें।',
          narrationScript: 'If a page has a tear, lay it flat on the repair mat. Cut a piece of archival repair tape slightly longer than the tear. Smooth down with a bone folder tool. The book is preserved for generations!',
          narrationScriptTa: 'கிழிந்த பக்கத்தை மேசையில் விரித்து மெல்லிய டேப்பை ஒட்டி மட்ட பலகையால் தேய்க்கவும்.',
          narrationScriptHi: 'फटे पन्ने को समतल रखें, टेप लगाएं और हल्के से दबाएं।',
          professionalTip: 'Careful book mending preserves historic knowledge for decades.',
          professionalTipTa: 'அன்பான புத்தக பராமரிப்பு பல தலைமுறைகளுக்கு அறிவை கடத்தும்.',
          professionalTipHi: 'सही मरम्मत से किताबें वर्षों तक सुरक्षित रहती हैं।'
        }
      ]
    },
    requiredMaterials: [
      {
        id: 'mat_barcode_scanner',
        name: 'Handheld Laser Barcode Scanner & USB Base',
        nameTa: 'பார்கோடு ஸ்கேனர் கருவி',
        nameHi: 'हैंडहेल्ड बारकोड स्कैनर',
        emoji: '📱',
        purpose: 'Instantly reads ISBN library book codes into catalog software.',
        purposeTa: 'புத்தக பார்கோடுகளை கணினியில் தானாக பதிவு செய்கிறது.',
        purposeHi: 'किताबों के कोड को तुरंत कंप्यूटर में दर्ज करने के लिए।',
        safetyTip: 'Never point scanner red laser directly toward anyone’s eyes.',
        safetyTipTa: 'ஸ்கேனர் லேசர் ஒளியை பிறர் கண்களுக்கு நேராக காட்டக் கூடாது.',
        safetyTipHi: 'लेजर लाइट को किसी की आंखों की तरफ न करें।'
      },
      {
        id: 'mat_archival_tape',
        name: 'Archival Acid-Free Transparent Book Repair Tape',
        nameTa: 'நூலக கண்ணாடி ஒட்டு டேப் & எலும்பு மட்ட பலகை',
        nameHi: 'आर्काइवल बुक रिपेयर टेप और स्मूदर',
        emoji: '🩹',
        purpose: 'Repairs torn paper leaves without yellowing or damaging pages.',
        purposeTa: 'தாள்கள் மஞ்சள் நிறமாக மாறாமல் கிழிந்த பக்கங்களை ஒட்ட உதவுகிறது.',
        purposeHi: 'पन्नों को बिना नुकसान पहुंचाए मजबूती से जोड़ने के लिए।',
        safetyTip: 'Use blunt safety scissors when cutting repair tape strips.',
        safetyTipTa: 'பாதுகாப்பான கத்தரிக்கோலை பயன்படுத்தி டேப்பை வெட்டவும்.',
        safetyTipHi: 'टेप काटते समय गोल नोक वाली कैंची का उपयोग करें।'
      },
      {
        id: 'mat_book_trolley',
        name: 'Rubber-Wheeled Silent Library Book Trolley',
        nameTa: 'சத்தமற்ற ரப்பர் சக்கர புத்தக தள்ளுவண்டி',
        nameHi: 'शांत पहियों वाली बुक ट्रॉली',
        emoji: '🛒',
        purpose: 'Transports up to 50 books smoothly between shelves without heavy lifting.',
        purposeTa: 'அதிக எடையை சுமக்காமல் புத்தகங்களை எளிதாக நகர்த்திச் செல்ல.',
        purposeHi: 'बिना भारी वजन उठाए किताबों को आसानी से एक जगह से दूसरी जगह ले जाना।',
        safetyTip: 'Push cart steadily with both hands; never run or lean on trolley.',
        safetyTipTa: 'தள்ளுவண்டியை இருகைகளால் நிதானமாக தள்ளவும்.',
        safetyTipHi: 'ट्रॉली को दोनों हाथों से आराम से आगे बढ़ाएं।'
      }
    ],
    stepByStepGuidelines: [
      {
        stepNumber: 1,
        title: 'Morning Returns Check-In',
        titleTa: 'காலை புத்தக வரவு பதிவு',
        titleHi: 'सुबह आई किताबों की एंट्री',
        emoji: '📱',
        instruction: 'Scan the barcode on back cover of each returned book. Verify the green checkmark on screen.',
        instructionTa: 'திரும்பி வந்த புத்தகங்களின் பார்கோடை ஸ்கேன் செய்து கணினியில் சரிபார்க்கவும்.',
        instructionHi: 'आई हुई किताबों का बारकोड स्कैन करें और स्क्रीन पर पुष्टि देखें।',
        proCheck: 'Book title on screen matches the physical book in hand.',
        proCheckTa: 'திரையிலுள்ள தலைப்பும் கையிலுள்ள புத்தகமும் ஒன்றாக இருக்க வேண்டும்.',
        proCheckHi: 'स्क्रीन का नाम और किताब का नाम एक ही हो।'
      },
      {
        stepNumber: 2,
        title: 'Spine Category Sorting',
        titleTa: 'வண்ணக் குறியீட்டு வகைப்பிரிப்பு',
        titleHi: 'रंग के आधार पर छंटाई',
        emoji: '🏷️',
        instruction: 'Sort books onto trolley shelves matching sticker colors (Science, Literature, History, Art).',
        instructionTa: 'புத்தகங்களை வண்ண அட்டைகளின்படி (அறிவியல், வரலாறு, கதைகள்) பிரித்து அடுக்கவும்.',
        instructionHi: 'किताबों को उनके रंगीन स्टीकर के अनुसार ट्रॉली में अलग-अलग रखें।',
        proCheck: 'All spines face outward in ascending number order.',
        proCheckTa: 'புத்தக எண்கள் ஏறுவரிசையில் நேராக அடுக்கப்பட்டிருக்க வேண்டும்.',
        proCheckHi: 'नंबर छोटे से बड़े क्रम में जमे हों।'
      },
      {
        stepNumber: 3,
        title: 'Shelf Alignment & Bookend Support',
        titleTa: 'அலமாரி சீரமைப்பும் தாங்கிக் கட்டையும்',
        titleHi: 'अलमारी में लगाना और बुकएंड लगाना',
        emoji: '📚',
        instruction: 'Slide books onto the wooden shelf. Pull bookend metal support snug against the last book so none sag.',
        instructionTa: 'புத்தகங்களை அலமாரியில் அடுக்கி புத்தகத் தாங்கியால் சாயாமல் நேராக நிறுத்தவும்.',
        instructionHi: 'किताबों को अलमारी में रखकर बुकएंड से सहारा दें ताकि वे गिरें नहीं।',
        proCheck: 'Books stand 100% upright like neat soldiers.',
        proCheckTa: 'புத்தகங்கள் சாயாமல் நேராக நிற்க வேண்டும்.',
        proCheckHi: 'किताबें बिल्कुल सीधी खड़ी रहें।'
      },
      {
        stepNumber: 4,
        title: 'Quiet Visitor Assistance',
        titleTa: 'வாசகர்களுக்கு பணிவான வழிகாட்டல்',
        titleHi: 'पाठकों की शांत सहायता',
        emoji: '🤫',
        instruction: 'If a reader looks confused, walk over softly and whisper: "May I help you find the storybook section?"',
        instructionTa: 'வாசகர் தேடினால் மெல்லிய குரலில்: "கதைத் தொகுதியை கண்டுபிடிக்க உதவட்டுமா?" என கேட்கவும்.',
        instructionHi: 'किसी पाठक को जरूरत होने पर धीमी आवाज में पूछें: "क्या मैं किताब ढूंढने में मदद करूं?"',
        proCheck: 'Maintain calm body language and soft whisper.',
        proCheckTa: 'அமைதியான உடல் மொழியையும் மெல்லிய குரலையும் கடைப்பிடிக்கவும்.',
        proCheckHi: 'शांत और मददगार बने रहें।'
      }
    ],
    etiquetteRules: [
      {
        id: 'eti_lb_1',
        title: 'Maintaining Library Silence',
        titleTa: 'நூலக அமைதியை பாதுகாத்தல்',
        titleHi: 'लाइब्रेरी में शांति बनाए रखना',
        emoji: '🤫',
        category: 'communication',
        goodHabit: 'Walk softly and place books on tables with zero banging or clatter.',
        goodHabitTa: 'சத்தமின்றி மெதுவாக நடந்து, புத்தகங்களை ஓசையின்றி மேசையில் வைக்கவும்.',
        goodHabitHi: 'धीरे चलें और किताबों को बिना आवाज किए आराम से रखें।',
        avoidHabit: 'Never shout across the library or slam heavy book covers shut.',
        avoidHabitTa: 'நூலகத்திற்குள் சத்தமாக பேசவோ புத்தகங்களை வீசவோ கூடாது.',
        avoidHabitHi: 'लाइब्रेरी में जोर से न बोलें और किताबें न पटकें।'
      }
    ],
    struggleCoping: [
      {
        id: 'sc_lb_1',
        struggleTitle: 'Misplaced book on the wrong shelf',
        struggleTitleTa: 'புத்தகம் தவறான அலமாரியில் வைக்கப்படுதல்',
        struggleTitleHi: 'किताब का गलत जगह पर रखा जाना',
        emoji: '🔍',
        solutionSteps: [
          {
            en: 'Do not worry. Pick up your shelf scanner to re-read the classification code.',
            ta: 'கவலைப்பட வேண்டாம். பார்கோடு எண்ணை மீண்டும் ஒருமுறை சரிபார்க்கவும்.',
            hi: 'घबराएं नहीं। स्कैनर से किताब का नंबर दोबारा देखें।'
          },
          {
            en: 'Check the shelf divider sign and slide it into its exact numbered slot.',
            ta: 'அலமாரியின் எண் பலகையைப் பார்த்து சரியான வரிசையில் வைக்கவும்.',
            hi: 'अलमारी का नंबर देखकर किताब को सही जगह पर रख दें।'
          },
          {
            en: 'Congratulate yourself for restoring perfect order in the library!',
            ta: 'நூலகத்தை மீண்டும் ஒழுங்குபடுத்தியதற்காக உங்களை நீங்களே பாராட்டிக் கொள்ளுங்கள்!',
            hi: 'किताब को सही जगह रखने के लिए खुद की प्रशंसा करें!'
          }
        ],
        calmPhrase: {
          en: 'Every book has a home. I am the guardian of stories.',
          ta: 'ஒவ்வொரு புத்தகத்திற்கும் ஒரு இடம் உண்டு. நான் நூல்களின் காவலாளி!',
          hi: 'हर किताब का अपना सही स्थान है। मैं ज्ञान का रक्षक हूँ।'
        }
      }
    ],
    readinessQuiz: [
      {
        id: 'rq_lb_1',
        question: 'What type of voice volume should a professional library specialist use when speaking?',
        questionTa: 'ஒரு தொழில்முறை நூலக உதவியாளர் பேசும்போது எந்த குரல் அளவை பயன்படுத்த வேண்டும்?',
        questionHi: 'लाइब्रेरी में बात करते समय आवाज का स्तर कैसा होना चाहिए?',
        options: [
          {
            id: 'opt1',
            text: 'A calm, polite Level-1 whisper voice that does not disturb readers',
            textTa: 'வாசகர்களை தொந்தரவு செய்யாத அமைதியான மெல்லிய கிசுகிசுப்பான குரல் (விஸ்பர்)',
            textHi: 'शांत और धीमी फुसफुसाहट वाली आवाज जिससे किसी को परेशानी न हो',
            isCorrect: true,
            feedback: 'Spot on! Quiet whisper communication keeps the reading environment peaceful.',
            feedbackTa: 'மிகச்சரி! மெல்லிய குரல் நூலகத்தின் அமைதியைக் காக்கும்.',
            feedbackHi: 'बिल्कुल सही! धीमी आवाज से लाइब्रेरी की शांति बनी रहती है।'
          },
          {
            id: 'opt2',
            text: 'A loud stadium megaphone shout',
            textTa: 'விளையாட்டு மைதானத்தில் கத்துவது போல்',
            textHi: 'लाउडस्पीकर की तरह जोर से चिल्लाना',
            isCorrect: false,
            feedback: 'Loud voices disturb readers trying to study.',
            feedbackTa: 'சத்தமான குரல் படிப்பவர்களின் கவனத்தை கலைத்துவிடும்.',
            feedbackHi: 'जोर की आवाज से पाठकों का ध्यान भटकता है।'
          }
        ]
      }
    ]
  },

  {
    id: 'eco_paper_box_craft',
    title: 'Eco-Friendly Paper Bag & Gift Box Maker',
    titleTa: 'சுற்றுச்சூழல் காகிதப்பை & பரிசுப்பெட்டி தயாரிப்பாளர்',
    titleHi: 'इको-फ्रेंडली पेपर बैग और गिफ्ट बॉक्स निर्माता',
    category: 'Packaging & Eco-Products',
    categoryTa: 'பொட்டலமிடுதல் & சுற்றுச்சூழல்',
    categoryHi: 'पैकेजिंग और पर्यावरण उत्पाद',
    emoji: '🛍️',
    badgeGradient: 'from-teal-600 via-emerald-600 to-green-700',
    shortDesc: 'Fold heavy kraft paper along precision score lines, apply non-toxic glue lines, punch eyelets, insert cotton rope handles, and stamp artisan brand seals.',
    shortDescTa: 'மக்கும் காகிதத்தில் கைவினை பைகள் செய்தல், கயிறு கைப்பிடிகள் பொருத்துதல் மற்றும் முத்திரையிட்டு பொட்டலமிடுதல்.',
    shortDescHi: 'मजबूत क्राफ्ट पेपर से सुंदर थैले और गिफ्ट बॉक्स बनाना, रस्सी के हैंडल लगाना और सील लगाना।',
    neurodivergentStrengths: [
      'Crisp geometric crease and fold accuracy',
      'Satisfying step-by-step physical craft output',
      'Environment-friendly green artisan contribution'
    ],
    neurodivergentStrengthsTa: [
      'காகித மடிப்புகளை நேர்க்கோட்டில் துல்லியமாக செய்யும் திறன்',
      'படிபடியான கைவினைப் பொருட்களை உருவாக்கும் மகிழ்ச்சி',
      'சுற்றுச்சூழலை காக்கும் உன்னத பங்களிப்பு'
    ],
    neurodivergentStrengthsHi: [
      'कागज को सीधी रेखा में मोड़ने की सटीकता',
      'सुंदर हस्तनिर्मित उत्पाद तैयार करने की संतुष्टि',
      'पर्यावरण को सुरक्षित रखने में योगदान'
    ],
    sensoryEnvironment: {
      noiseLevel: 'Quiet (Silent)',
      noiseLevelTa: 'அமைதியானது (மென்மையான காகித சலசலப்பு)',
      noiseLevelHi: 'शांत वातावरण (कागज की हल्की आवाज)',
      motionPace: 'Gentle & Rhythmic',
      motionPaceTa: 'சீரான கைவினை லயம்',
      motionPaceHi: 'लयबद्ध और आरामदायक गति',
      tactileType: 'Smooth Paper',
      tactileTypeTa: 'கெட்டியான கிராப்ட் காகிதம் & சணல் கயிறு',
      tactileTypeHi: 'मजबूत क्राफ्ट पेपर और सूती डोरी',
    },
    videoTutorial: {
      videoTitle: 'Vocational Training: Bone Folder Creasing, Eyelet Punching & Stacking',
      videoTitleTa: 'தொழில் பயிற்சி: காகித மடிப்பு, கயிறு கைப்பிடி பொருத்துதல் & அடுக்குதல்',
      videoTitleHi: 'व्यावसायिक प्रशिक्षण: पेपर बैग निर्माण, हैंडल लगाना और पैकिंग',
      totalDuration: '08:40',
      visualPreviewTheme: 'from-teal-500 to-emerald-700',
      instructorName: 'Eco-Craft Master Saravanan & Coach Deepa',
      instructorRole: 'Lead Sustainable Packaging Artisan',
      instructorRoleTa: 'சுற்றுச்சூழல் பொட்டல கைவினை நிபுணர்',
      instructorRoleHi: 'पर्यावरण-अनुकूल पैकेजिंग विशेषज्ञ',
      chapters: [
        {
          id: 'pb_ch1',
          title: 'Sheet Measurement & Scoring Clean Folds',
          titleTa: 'காகித அளவு & நேர்க்கோட்டு மடிப்பு அமைத்தல்',
          titleHi: 'कागज की नाप और सीधी लाइन में मोड़ना',
          duration: '02:00',
          timestampSec: 0,
          emoji: '📏',
          keyLearning: 'Glide the smooth bone folder tool firmly along the ruler to create a permanent fold crease.',
          keyLearningTa: 'அளவுகோலை வைத்து மட்டப்பலகையால் அழுத்தி நேராக மடிப்பு கோடு உருவாக்குங்கள்.',
          keyLearningHi: 'स्केल की सहायता से टूल चलाकर कागज पर सीधी मोड़ने वाली लाइन बनाएं।',
          narrationScript: 'Lay your heavyweight recycled kraft paper on the cutting mat. Align your steel ruler along the 4 cm top collar mark. Run the bone folder across once with steady pressure. Fold over crisply!',
          narrationScriptTa: 'மக்கும் காகிதத்தை மேசையில் விரியுங்கள். அளவுகோலை வைத்து மடிப்பு கருவியால் நேராக அழுத்திக் கீறி மடியுங்கள்.',
          narrationScriptHi: 'कागज को टेबल पर रखें। स्केल से 4 सेमी की दूरी पर लाइन बनाकर सीधा मोड़ें।',
          professionalTip: 'Scoring paper prevents ugly fiber cracks, producing crisp luxury department store bags.',
          professionalTipTa: 'நேராக கீறி மடிப்பது காகிதம் கிழியாமல் வணிகத் தரத்தை அளிக்கும்.',
          professionalTipHi: 'सही तरह मोड़ने से थैले बहुत मजबूत और सुंदर दिखते हैं।'
        },
        {
          id: 'pb_ch2',
          title: 'Thin Glue Applicator & Gusset Side Folds',
          titleTa: 'மெல்லிய பசை பூச்சு & பக்கவாட்டு மடிப்புகள்',
          titleHi: 'गोंद की पतली परत और साइड से मोड़ना',
          duration: '02:20',
          timestampSec: 120,
          emoji: '🖌️',
          keyLearning: 'Apply a continuous 5mm line of non-toxic PVA glue. Press down firmly for 5 seconds.',
          keyLearningTa: '5 மி.மீ அளவுக்கு இயற்கை பசையை தடவி 5 வினாடிகள் அழுத்தி ஒட்டுங்கள்.',
          keyLearningHi: 'गोंद की पतली लाइन लगाएं और 5 सेकंड के लिए दबाकर चिपकाएं।',
          narrationScript: 'Run your glue roller along the side seam. Fold the opposite edge over to meet it exactly. Press down along the entire length with your flat palm. Push the side gusset panels inward to create the 3D bag shape.',
          narrationScriptTa: 'விளிம்பில் பசை தடவி மறுபக்கத்தை நேராக ஒட்டுங்கள். பக்கவாட்டு மடிப்புகளை உள்பக்கமாக அழுத்தி பையின் முப்பரிமாண வடிவத்தை உருவாக்குங்கள்.',
          narrationScriptHi: 'किनारे पर गोंद लगाकर दूसरी तरफ चिपकाएं। दोनों साइड को अंदर दबाकर थैले का रूप दें।',
          professionalTip: 'Thin glue dries clear in 30 seconds without warping the kraft paper.',
          professionalTipTa: 'மெல்லிய பசை சுருக்கங்கள் இன்றி 30 விநாடிகளில் உறுதியாக ஒட்டிக்கொள்ளும்.',
          professionalTipHi: 'कम गोंद लगाने से कागज सिकुड़ता नहीं और जल्दी सूखता है।'
        },
        {
          id: 'pb_ch3',
          title: 'Precision Eyelet Punching & Rope Handles',
          titleTa: 'துளையிடுதல் & கயிறு கைப்பிடிகள் பொருத்துதல்',
          titleHi: 'छेद करना और मजबूत डोरी लगाना',
          duration: '02:10',
          timestampSec: 260,
          emoji: '🛍️',
          keyLearning: 'Align puncher jaws at the guide marks. Insert twisted cotton rope and tie double knots.',
          keyLearningTa: 'குறிக்கப்பட்ட இடத்தில் துளையிட்டு, பருத்தி கயிற்றை நுழைத்து இருபுறமும் முடிச்சிடுங்கள்.',
          keyLearningHi: 'निशान पर छेद करें, डोरी डालें और दोनों सिरों पर मजबूत गांठ लगाएं।',
          narrationScript: 'Position your hand punch over the top reinforcement card. Squeeze firmly to punch two clean holes on front and back. Thread your 30 cm soft cotton rope through each hole and tie a tight secure stopper knot inside.',
          narrationScriptTa: 'மேல் அட்டையில் துளையிடுங்கள். 30 செ.மீ பருத்தி கயிற்றை நுழைத்து உள்பக்கமாக உறுதியாக முடிச்சு போடுங்கள்.',
          narrationScriptHi: 'मशीन से दो छेद करें। 30 सेमी की डोरी डालकर अंदर की तरफ पक्की गांठ बांधें।',
          professionalTip: 'Double inside knots can hold up to 5 kg of retail items securely.',
          professionalTipTa: 'உள்பக்க இரட்டை முடிச்சு 5 கிலோ எடையை கூட தாங்கும் பலத்தை தரும்.',
          professionalTipHi: 'अंदर की मजबूत गांठ से थैला 5 किलो तक का वजन उठा सकता है।'
        },
        {
          id: 'pb_ch4',
          title: 'Artisan Stamp & Stacking in 25s',
          titleTa: 'கைவினை முத்திரை & 25 பைகளாக அடுக்குதல்',
          titleHi: 'कारीगर की सील और 25-25 के सेट में रखना',
          duration: '02:10',
          timestampSec: 390,
          emoji: '🏷️',
          keyLearning: 'Stamp brand seal centered at lower bottom. Bundle in neat flat stacks of 25 with paper band.',
          keyLearningTa: 'அடியில் முத்திரை பதித்து, 25 பைகளாக நேர்த்தியாக அடுக்கி காகிதப் பட்டையால் கட்டுங்கள்.',
          keyLearningHi: 'नीचे सील लगाएं और 25 थैलों का सेट बनाकर पेपर स्ट्रिप से बांधें।',
          narrationScript: 'Ink your brass logo stamp. Press firmly in the lower center. Collapse the bag flat and stack neatly. Once you reach 25 bags, wrap your paper belly band around the bundle ready for shipping.',
          narrationScriptTa: 'முத்திரையை நடுவில் பதிக்கவும். பைகளை மடித்து 25 பைகளாக அடுக்கி காகித பட்டையால் கட்டி அனுப்புங்கள்.',
          narrationScriptHi: 'बीच में सील लगाएं। थैलों को समेटकर 25-25 का बंडल बनाएं।',
          professionalTip: 'Banded stacks of 25 make counting and retail stocking effortless for shop owners.',
          professionalTipTa: '25 பைகளாக கட்டுவது கடைகளில் எண்ணுவதற்கும் விற்பனைக்கும் மிக சுலபமாக இருக்கும்.',
          professionalTipHi: '25 का सेट बनाने से दुकानदारों को गिनती करने में आसानी होती है।'
        }
      ]
    },
    requiredMaterials: [
      {
        id: 'mat_kraft_sheets',
        name: 'Heavyweight 180 GSM Recycled Kraft Paper',
        nameTa: 'மக்கும் கெட்டியான கிராப்ட் காகிதத் தாள்கள்',
        nameHi: 'मजबूत 180 जीएसएम क्राफ्ट पेपर',
        emoji: '📜',
        purpose: 'Durable, tear-resistant, biodegradable foundation for retail bags.',
        purposeTa: 'நீடித்து உழைக்கும், சுற்றுச்சூழலுக்கு உகந்த பைகளுக்கான காகிதம்.',
        purposeHi: 'मजबूत और पर्यावरण-अनुकूल थैले बनाने के लिए।',
        safetyTip: 'Store flat in dry cabinet to avoid humid curling.',
        safetyTipTa: 'சுருளாமல் இருக்க உலர்ந்த அலமாரியில் தட்டையாக அடுக்கவும்.',
        safetyTipHi: 'सीलन से बचाने के लिए समतल जगह पर रखें।'
      },
      {
        id: 'mat_bone_folder',
        name: 'Smooth Bone Folder Creasing Tool & Steel Ruler',
        nameTa: 'மட்டப்பலகை மடிப்பு கருவி & எஃகு அளவுகோல்',
        nameHi: 'क्रीजिंग टूल और स्टील का स्केल',
        emoji: '📏',
        purpose: 'Creates razor-sharp, crack-free fold lines in thick paper.',
        purposeTa: 'காகிதத்தில் நேர்த்தியான மடிப்பு கோடுகளை உருவாக்க.',
        purposeHi: 'कागज पर साफ और सीधी मोड़ने वाली लाइन बनाने के लिए।',
        safetyTip: 'Use plastic bone folders with rounded blunt edges.',
        safetyTipTa: 'வட்ட வடிவ விளிம்புள்ள பாதுகாப்பான கருவிகளைப் பயன்படுத்தவும்.',
        safetyTipHi: 'गोल किनारों वाले सुरक्षित टूल का उपयोग करें।'
      },
      {
        id: 'mat_eyelet_punch',
        name: 'Handheld Eyelet Hole Puncher & Cotton Ropes',
        nameTa: 'துளையிடும் கருவி & பருத்தி கயிறுகள்',
        nameHi: 'छेद करने वाली पंच मशीन और सूती डोरी',
        emoji: '🛍️',
        purpose: 'Punches clean handle holes and provides soft carrying ropes.',
        purposeTa: 'கைப்பிடிக்கான துளையிடவும் மென்மையான கயிறு பொருத்தவும்.',
        purposeHi: 'हैंडल के छेद करने और मजबूत डोरी लगाने के लिए।',
        safetyTip: 'Keep fingers clear of punch jaws when squeezing.',
        safetyTipTa: 'அழுத்தும் போது விரல்கள் கருவிக்குள் படாமல் கவனமாக இருக்கவும்.',
        safetyTipHi: 'पंच करते समय उंगलियों को मशीन के मुंह से दूर रखें।'
      }
    ],
    stepByStepGuidelines: [
      {
        stepNumber: 1,
        title: 'Precision Ruler Scoring',
        titleTa: 'அளவுகோலால் மடிப்பு கோடிடுதல்',
        titleHi: 'स्केल से सीधी क्रीज बनाना',
        emoji: '📏',
        instruction: 'Align steel ruler on 4 cm top and side fold lines. Glide bone folder firmly across once.',
        instructionTa: 'அளவுகோலை வைத்து மடிப்பு கருவியால் உறுதியாக ஒருமுறை கோடு போடவும்.',
        instructionHi: 'स्केल रखकर टूल से सीधी लाइन बनाएं।',
        proCheck: 'Paper folds over effortlessly with zero fiber cracks.',
        proCheckTa: 'காகிதம் கிழியாமல் நேராக மடிய வேண்டும்.',
        proCheckHi: 'कागज बिना फटे आसानी से मुड़े।'
      },
      {
        stepNumber: 2,
        title: 'Side Seam Gluing',
        titleTa: 'பக்கவாட்டு பசை ஒட்டுதல்',
        titleHi: 'किनारे पर गोंद लगाना',
        emoji: '🖌️',
        instruction: 'Apply thin 5mm glue strip along edge. Join with opposite side and press flat with palm.',
        instructionTa: 'விளிம்பில் 5 மி.மீ பசை தடவி மறுபக்கத்துடன் சேர்த்து அழுத்தவும்.',
        instructionHi: 'किनारे पर पतली गोंद लगाकर दूसरी तरफ चिपकाएं।',
        proCheck: 'Seam is completely straight and flush.',
        proCheckTa: 'ஒட்டுப்பகுதி சீராக நேர்க்கோட்டில் இருக்க வேண்டும்.',
        proCheckHi: 'जोड़ बिल्कुल सीधा और मजबूत हो।'
      },
      {
        stepNumber: 3,
        title: 'Hole Punching & Rope Handles',
        titleTa: 'துளையிட்டு கயிறு முடிச்சிடுதல்',
        titleHi: 'छेद करना और डोरी बांधना',
        emoji: '🛍️',
        instruction: 'Punch 2 holes on front and back collars. Thread cotton rope and tie double knots inside.',
        instructionTa: 'இருபுறமும் துளையிட்டு கயிறுகளை நுழைத்து உள்பக்கமாக முடிச்சிடவும்.',
        instructionHi: 'छेद करके डोरी डालें और अंदर मजबूत गांठ लगाएं।',
        proCheck: 'Handles are equal length on both sides.',
        proCheckTa: 'இருபுறமும் கைப்பிடிகள் சம நீளத்தில் இருக்க வேண்டும்.',
        proCheckHi: 'दोनों तरफ हैंडल की लंबाई बराबर हो।'
      },
      {
        stepNumber: 4,
        title: 'Brand Stamping & 25-Bag Bundles',
        titleTa: 'முத்திரையிட்டு 25 பைகளாக கட்டுதல்',
        titleHi: 'सील लगाना और 25 का बंडल बनाना',
        emoji: '🏷️',
        instruction: 'Stamp artisan logo at bottom center. Stack 25 flat folded bags and secure with paper band.',
        instructionTa: 'முத்திரையை பதித்து 25 பைகளாக அடுக்கி காகிதப் பட்டையால் கட்டவும்.',
        instructionHi: 'सील लगाएं और 25 थैलों का बंडल बनाकर सुरक्षित रखें।',
        proCheck: 'Clean stack with corners perfectly aligned.',
        proCheckTa: 'மூலைகள் சமமாக அமைந்த நேர்த்தியான அடுக்கு.',
        proCheckHi: 'बंडल के सभी कोने बिल्कुल सीधे हों।'
      }
    ],
    etiquetteRules: [
      {
        id: 'eti_pb_1',
        title: 'Handling Customer Custom Logo Orders',
        titleTa: 'வாடிக்கையாளர் விருப்பப் பைகளை தயாரித்தல்',
        titleHi: 'ग्राहक के आर्डर के अनुसार काम करना',
        emoji: '🏷️',
        category: 'quality',
        goodHabit: 'Double-check the client stamp orientation on a scrap paper before stamping the main batch.',
        goodHabitTa: 'முக்கிய பைகளில் முத்திரையிடும் முன் மாதிரி தாளில் அடித்து திசையை சரிபார்க்கவும்.',
        goodHabitHi: 'थैले पर सील लगाने से पहले रफ कागज पर लगाकर चेक करें कि सीधी है।',
        avoidHabit: 'Never stamp upside down or with smudged ink.',
        avoidHabitTa: 'தலைகீழாகவோ கறைபடிந்தோ முத்திரையிடக் கூடாது.',
        avoidHabitHi: 'उल्टी या फैली हुई सील न लगाएं।'
      }
    ],
    struggleCoping: [
      {
        id: 'sc_pb_1',
        struggleTitle: 'Sticky glue on fingers during bag assembly',
        struggleTitleTa: 'பைகள் ஒட்டும்போது விரல்களில் பசை ஒட்டுதல்',
        struggleTitleHi: 'थैले बनाते समय उंगलियों में गोंद लगना',
        emoji: '🧽',
        solutionSteps: [
          {
            en: 'Keep a clean moist sponge pad right next to your workstation.',
            ta: 'பணி மேடைக்கு அருகில் ஒரு சிறிய ஈரப்பஞ்சை எப்போதும் வைத்திருங்கள்.',
            hi: 'टेबल के पास एक छोटा गीला स्पंज रखें।'
          },
          {
            en: 'Dab fingertips on the sponge and wipe on your dry cloth towel.',
            ta: 'விரல்களை ஈரப்பஞ்சில் தொட்டு துண்டால் துடைத்து உடனடியாக சுத்தமாக்குங்கள்.',
            hi: 'उंगलियों को स्पंज पर छूकर सूखे तौलिए से पोंछ लें।'
          },
          {
            en: 'Enjoy the smooth feeling and continue your crisp folding with a smile!',
            ta: 'தூய கைகளுடன் புன்னகையோடு உங்கள் கைவினைப் பணியைத் தொடருங்கள்!',
            hi: 'साफ हाथों से मुस्कुराते हुए काम जारी रखें!'
          }
        ],
        calmPhrase: {
          en: 'Clean hands create beautiful eco-bags that protect our earth.',
          ta: 'தூய கைகள் பூமியை காக்கும் அழகிய பைகளை உருவாக்குகின்றன.',
          hi: 'साफ हाथों से बने थैले हमारी धरती को सुंदर बनाते हैं।'
        }
      }
    ],
    readinessQuiz: [
      {
        id: 'rq_pb_1',
        question: 'Why do we tie double knots on the inside of the paper bag rope handles?',
        questionTa: 'காகிதப்பையின் உள்பக்கத்தில் கயிற்றில் இரட்டை முடிச்சு ஏன் போடுகிறோம்?',
        questionHi: 'कागज के थैले की डोरी के अंदर दोहरी गांठ क्यों लगाते हैं?',
        options: [
          {
            id: 'opt1',
            text: 'To securely hold up to 5 kg of shopping weight without slipping through the hole',
            textTa: 'துளையிலிருந்து கயிறு நழுவாமல் 5 கிலோ எடையை கூட உறுதியாக தாங்குவதற்காக',
            textHi: 'ताकि डोरी छेद से बाहर न निकले और 5 किलो तक का वजन संभाल सके',
            isCorrect: true,
            feedback: 'Spot on! Double stopper knots guarantee heavy-duty retail strength.',
            feedbackTa: 'மிகச்சரி! இரட்டை முடிச்சு பைக்கு உறுதியையும் அதிக எடையைத் தாங்கும் பலத்தையும் தரும்.',
            feedbackHi: 'बिल्कुल सही! दोहरी गांठ से थैला बहुत मजबूत बनता है।'
          },
          {
            id: 'opt2',
            text: 'To make the bag look heavier',
            textTa: 'பையை கனமாக காட்ட',
            textHi: 'थैले को भारी दिखाने के लिए',
            isCorrect: false,
            feedback: 'Double knots prevent the rope handle from pulling through.',
            feedbackTa: 'இரட்டை முடிச்சு கயிறு நழுவுவதைத் தடுக்கும்.',
            feedbackHi: 'गांठ से डोरी मजबूती से टिकी रहती है।'
          }
        ]
      }
    ]
  }
];
