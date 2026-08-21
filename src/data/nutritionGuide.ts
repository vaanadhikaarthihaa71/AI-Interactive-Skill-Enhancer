import { NutritionCategory } from '../types';

export const NUTRITION_CATEGORIES: NutritionCategory[] = [
  {
    id: 'omega3',
    title: 'Omega-3 & DHA (Brain & Focus Maturation)',
    icon: 'Brain',
    purpose: 'Promotes synaptic plasticity, emotional stability, speech development, and reduces neuro-inflammation.',
    importanceForASD: 'Children on the autism spectrum frequently exhibit lower levels of EPA/DHA essential fatty acids. Adequate intake supports neuronal membrane fluidity and self-regulation.',
    recommendedFoods: [
      {
        name: 'Wild Salmon & Mild White Fish',
        emoji: '🐟',
        nutrient: 'High DHA & EPA Omega-3, High Protein',
        sensoryTip: 'Bake in parchment with mild olive oil or blend into soft fish cakes for sensory-sensitive chewers.',
        servingIdea: 'Flaked salmon over soft warm jasmine rice or mashed sweet potato.'
      },
      {
        name: 'Chia Seeds & Ground Flaxseeds',
        emoji: '🌱',
        nutrient: 'Plant ALA Omega-3, Soluble Fiber',
        sensoryTip: 'Ground finely into powder so there are no noticeable seeds or gritty texture.',
        servingIdea: 'Mix 1 teaspoon into warm morning oatmeal, pancake batter, or fruit smoothies.'
      },
      {
        name: 'Pasture-Raised Eggs (Omega-3 Enriched)',
        emoji: '🥚',
        nutrient: 'Choline (neurotransmitter support), Lutein, Protein',
        sensoryTip: 'Scramble softly with butter for a gentle, uniform texture without crunch or grain.',
        servingIdea: 'Warm scrambled egg bowls or mild French toast with cinnamon.'
      },
      {
        name: 'Walnuts & Pumpkin Seeds',
        emoji: '🌰',
        nutrient: 'Zinc, Magnesium, Healthy Fats',
        sensoryTip: 'Blend into creamy seed butter (sunflower/pumpkin butter) for school-safe allergen spreading.',
        servingIdea: 'Smooth seed butter spread on banana slices or gluten-free toast.'
      }
    ],
    foodsToLimit: [
      {
        name: 'Ultra-Processed Seed Oils (Hydrogenated / Trans fats)',
        reason: 'Increases systemic inflammation and competes with healthy Omega-3 cell absorption.'
      },
      {
        name: 'Fried Fast Foods',
        reason: 'Harder to digest, may trigger gut motility distress and sensory discomfort.'
      }
    ]
  },
  {
    id: 'gut_microbiome',
    title: 'Gut-Brain Axis & Probiotics (Digestion & Mood)',
    icon: 'HeartPulse',
    purpose: 'Balances microbiome bacteria, synthesizes 90% of bodily serotonin, and reduces GI discomfort.',
    importanceForASD: 'GI issues (constipation, reflux, bloating) occur in up to 70% of children with ASD/ID. Calming the gut directly soothes behavioral distress and sensory overload.',
    recommendedFoods: [
      {
        name: 'Plain Greek Yogurt / Coconut Kefir',
        emoji: '🥛',
        nutrient: 'Active Live Probiotic Cultures, Calcium',
        sensoryTip: 'Naturally sweeten with pure mashed banana or blueberry puree rather than artificial syrups.',
        servingIdea: 'Cool, soothing yogurt parfait with pureed strawberries.'
      },
      {
        name: 'Bananas & Green Plantains',
        emoji: '🍌',
        nutrient: 'Prebiotic Fructooligosaccharides (FOS), Vitamin B6',
        sensoryTip: 'Predictable smooth texture, universally comforting and easy to peel.',
        servingIdea: 'Frozen banana slices or warm banana oat pancakes.'
      },
      {
        name: 'Whole Rolled Oats & Steamed Quinoa',
        emoji: '🥣',
        nutrient: 'Beta-glucan prebiotic fiber, Complex Carbohydrates',
        sensoryTip: 'Cook thoroughly with almond or oat milk until very creamy and smooth.',
        servingIdea: 'Warm cinnamon breakfast porridge with a drizzle of honey.'
      },
      {
        name: 'Bone Broth / Mild Veggie Broth',
        emoji: '🍲',
        nutrient: 'Gelatin, Collagen, Amino Acids (Glutamine)',
        sensoryTip: 'Warm, clear liquid that is comforting and easy to sip from a favorite cup.',
        servingIdea: 'Use as cooking base for rice, noodles, or sip as a calming warm soup.'
      }
    ],
    foodsToLimit: [
      {
        name: 'High Fructose Corn Syrup & Refined Cane Sugars',
        reason: 'Feeds opportunistic intestinal yeast and causes rapid energy/mood spikes and crashes.'
      },
      {
        name: 'Carbonated Sugary Sodas',
        reason: 'Causes gas bloating, stomach cramps, and sensory discomfort.'
      }
    ]
  },
  {
    id: 'magnesium_minerals',
    title: 'Magnesium, Zinc & B6 (Nervous System Calming)',
    icon: 'Sparkles',
    purpose: 'Assists GABA neurotransmitter production, supports restorative sleep cycles, and relaxes muscle tension.',
    importanceForASD: 'Magnesium and Vitamin B6 co-factors help the brain transition into rest states, mitigating motor restlessness and emotional overarousal.',
    recommendedFoods: [
      {
        name: 'Avocado',
        emoji: '🥑',
        nutrient: 'Magnesium, Potassium, Monounsaturated Healthy Fats',
        sensoryTip: 'Mild flavor and buttery texture that easily blends into puddings, spreads, or smoothies.',
        servingIdea: 'Mashed guacamole with mild sea salt, or chocolate-avocado smoothie.'
      },
      {
        name: 'Baby Spinach & Steamed Zucchini',
        emoji: '🥬',
        nutrient: 'Folate (L-methylfolate), Magnesium, Iron',
        sensoryTip: 'Puree finely into pasta marinara sauce or green fruit smoothies where color is masked by berries.',
        servingIdea: 'Homemade mild tomato-spinach pasta sauce over gluten-free penne.'
      },
      {
        name: 'Sweet Potatoes & Carrots',
        emoji: '🍠',
        nutrient: 'Beta-Carotene (Vitamin A), Vitamin C, Potassium',
        sensoryTip: 'Naturally sweet and can be served as soft mash or crispy oven-baked baked fries.',
        servingIdea: 'Baked sweet potato wedges with a pinch of cinnamon and olive oil.'
      },
      {
        name: 'Organic Lentils & Mild Chickpeas',
        emoji: '🧆',
        nutrient: 'Zinc, Plant Iron, Folate',
        sensoryTip: 'Blend into silky hummus dip with a uniform texture.',
        servingIdea: 'Smooth hummus with soft pita bread strips or cucumber sticks.'
      }
    ],
    foodsToLimit: [
      {
        name: 'Artificial Food Dyes (Red #40, Yellow #5, Blue #1)',
        reason: 'Linked in clinical studies to hyperactivity, sensory agitation, and sleep disruptions.'
      },
      {
        name: 'Artificial Preservatives (Sodium Benzoate, MSG)',
        reason: 'May overstimulate sensitive neurological pathways.'
      }
    ]
  },
  {
    id: 'antioxidants',
    title: 'Antioxidants & Hydration (Cellular Protection)',
    icon: 'ShieldCheck',
    purpose: 'Shields growing brain cells from oxidative stress and ensures optimal cellular hydration.',
    importanceForASD: 'Many individuals with ASD demonstrate higher oxidative stress markers. Deep colorful fruits and vegetables provide polyphenols for neuro-protection.',
    recommendedFoods: [
      {
        name: 'Wild Blueberries & Blackberries',
        emoji: '🫐',
        nutrient: 'Anthocyanins, Vitamin C, Polyphenols',
        sensoryTip: 'Sweet, bite-sized, or blended frozen into refreshing popsicles.',
        servingIdea: 'Homemade 2-ingredient blueberry-coconut ice pops.'
      },
      {
        name: 'Apples & Pears (Peeled if sensitive)',
        emoji: '🍎',
        nutrient: 'Quercetin, Gentle Soluble Pectin Fiber',
        sensoryTip: 'Peel skin off if the skin texture causes tactile mouth sensitivity.',
        servingIdea: 'Warm stewed apples with a dash of cinnamon.'
      },
      {
        name: 'Filtered Water with Lemon / Cucumber Slice',
        emoji: '💧',
        nutrient: 'Essential Hydration, Electrolytes',
        sensoryTip: 'Serve at the child’s preferred temperature in their favorite sensory straw cup.',
        servingIdea: 'Chilled water infused with fresh cucumber slices.'
      }
    ],
    foodsToLimit: [
      {
        name: 'Caffeine & Energy Drinks',
        reason: 'Elevates cortisol, increases sensory anxiety, and disrupts delicate circadian rhythms.'
      }
    ]
  }
];

export const DAILY_SAMPLE_MEAL_PLAN = [
  {
    meal: 'Breakfast (Brain Spark & Calm Focus)',
    time: '7:30 AM - 8:30 AM',
    items: [
      'Warm rolled oatmeal cooked with oat milk, mashed banana, and 1 tsp ground chia seeds',
      'One soft-scrambled pasture-raised egg with a pinch of sea salt',
      'Small cup of warm chamomile or water with lemon'
    ],
    benefit: 'Sustained low-glycemic energy, choline for focus, prebiotic gut support.'
  },
  {
    meal: 'Morning Sensory Snack',
    time: '10:30 AM',
    items: [
      'Blueberry & coconut milk smoothie popsicle',
      'Small handful of pumpkin seed butter on soft rice crackers'
    ],
    benefit: 'Antioxidants and magnesium to calm midday sensory overload.'
  },
  {
    meal: 'Lunch (Gentle Digestion & Protein)',
    time: '12:30 PM - 1:30 PM',
    items: [
      'Mild baked wild salmon or shredded chicken breast',
      'Steamed jasmine rice cooked in gentle vegetable/bone broth',
      'Oven-baked sweet potato rounds with olive oil'
    ],
    benefit: 'Omega-3 fatty acids, clean amino acids, and high-digestibility carbohydrates.'
  },
  {
    meal: 'Afternoon Calming Snack',
    time: '4:00 PM',
    items: [
      'Creamy avocado slices with mild sea salt, or smooth chickpea hummus with cucumber sticks',
      'Filtered water in favorite straw cup'
    ],
    benefit: 'Potassium and healthy fats to stabilize mood before evening transitions.'
  },
  {
    meal: 'Dinner (Sleep & Nervous System Relaxation)',
    time: '6:30 PM - 7:30 PM',
    items: [
      'Warm turkey meatballs or lentil soup with hidden pureed spinach & carrots',
      'Mashed cauliflower or soft steamed zucchini with grass-fed butter',
      'Warm water or small glass of fortified coconut milk'
    ],
    benefit: 'Tryptophan and magnesium to encourage natural melatonin and restorative sleep.'
  }
];
