import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palette, 
  Sparkles, 
  RotateCcw, 
  Download, 
  Trash2, 
  Eraser, 
  Volume2, 
  HelpCircle, 
  CheckCircle2, 
  Shapes, 
  Puzzle, 
  Brain, 
  Award,
  Circle,
  Square,
  Triangle,
  Star,
  RefreshCw,
  Lightbulb,
  ArrowRight,
  Menu
} from 'lucide-react';
import { AppLanguage, CartoonBuddy } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speakText, playGentleChime } from '../utils/audio';

interface DrawingAndPuzzlesViewProps {
  buddy: CartoonBuddy;
  language: AppLanguage;
  speechRate?: number;
  onEarnStars?: (count: number) => void;
  onToggleMenu?: () => void;
}

type ActivityTab = 'whiteboard' | 'stencils' | 'dragdrop' | 'logic';

// 12 Kid-Friendly Sensory Colors
const PALETTE_COLORS = [
  { name: 'Cherry Red', hex: '#EF4444', label: '🔴' },
  { name: 'Orange Carrot', hex: '#F97316', label: '🟠' },
  { name: 'Sunny Yellow', hex: '#EAB308', label: '🟡' },
  { name: 'Leaf Green', hex: '#22C55E', label: '🟢' },
  { name: 'Sky Blue', hex: '#0EA5E9', label: '🔵' },
  { name: 'Royal Purple', hex: '#8B5CF6', label: '🟣' },
  { name: 'Candy Pink', hex: '#EC4899', label: '🌸' },
  { name: 'Warm Brown', hex: '#854D0E', label: '🟤' },
  { name: 'Teal Ocean', hex: '#14B8A6', label: '🌊' },
  { name: 'Midnight Navy', hex: '#1E293B', label: '🌌' },
  { name: 'Charcoal Black', hex: '#334155', label: '⚫' },
  { name: 'Snow White', hex: '#FFFFFF', label: '⚪' },
];

const STAMPS = ['⭐', '🌸', '🐱', '🐶', '🚀', '🏰', '☀️', '🎈', '👑', '🍎', '🦋', '🚗'];

// Stencil Picture Data
interface StencilSection {
  id: string;
  name: string;
  defaultColor: string;
  pathD?: string;
  cx?: number;
  cy?: number;
  r?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  points?: string;
  type: 'path' | 'rect' | 'circle' | 'polygon';
}

interface StencilPicture {
  id: string;
  title: string;
  titleTa: string;
  titleHi: string;
  emoji: string;
  desc: string;
  descTa: string;
  descHi: string;
  viewBox: string;
  sections: StencilSection[];
}

const STENCIL_PICTURES: StencilPicture[] = [
  {
    id: 'castle',
    title: 'Royal Castle & Roof',
    titleTa: 'அழகான கோட்டையும் கூரையும்',
    titleHi: 'शाही महल और छत',
    emoji: '🏰',
    desc: 'Pop the triangular roof, castle walls, and windows with bright colors!',
    descTa: 'கோபுர கூரைக்கும் சுவர்களுக்கும் பிரகாசமான வண்ணங்களை பூசுங்கள்!',
    descHi: 'महल की त्रिकोणीय छत, दीवारों और खिड़कियों में सुंदर रंग भरें!',
    viewBox: '0 0 400 320',
    sections: [
      // Left Tower Roof (Triangle)
      { id: 'left_roof', name: 'Left Roof 🔺', defaultColor: '#FEE2E2', type: 'polygon', points: '60,120 100,50 140,120' },
      // Right Tower Roof (Triangle)
      { id: 'right_roof', name: 'Right Roof 🔺', defaultColor: '#FEE2E2', type: 'polygon', points: '260,120 300,50 340,120' },
      // Main Center Tower Roof
      { id: 'center_roof', name: 'Center Tower Roof 🔺', defaultColor: '#FEF3C7', type: 'polygon', points: '150,90 200,20 250,90' },
      // Left Tower Wall
      { id: 'left_tower', name: 'Left Tower Wall', defaultColor: '#E2E8F0', type: 'rect', x: 70, y: 120, width: 60, height: 160 },
      // Right Tower Wall
      { id: 'right_tower', name: 'Right Tower Wall', defaultColor: '#E2E8F0', type: 'rect', x: 270, y: 120, width: 60, height: 160 },
      // Main Castle Body
      { id: 'castle_body', name: 'Castle Main Body', defaultColor: '#F1F5F9', type: 'rect', x: 130, y: 140, width: 140, height: 140 },
      // Center Tower Upper Body
      { id: 'center_body', name: 'Center High Tower', defaultColor: '#E2E8F0', type: 'rect', x: 160, y: 90, width: 80, height: 50 },
      // Castle Gate Door (Arch / Rect)
      { id: 'gate_door', name: 'Castle Gate Door 🚪', defaultColor: '#FED7AA', type: 'rect', x: 175, y: 210, width: 50, height: 70 },
      // Left Window (Circle)
      { id: 'left_window', name: 'Left Window 🟡', defaultColor: '#BAE6FD', type: 'circle', cx: 100, cy: 170, r: 14 },
      // Right Window (Circle)
      { id: 'right_window', name: 'Right Window 🟡', defaultColor: '#BAE6FD', type: 'circle', cx: 300, cy: 170, r: 14 },
      // Center High Window
      { id: 'center_window', name: 'Center Star Window ⭐', defaultColor: '#FEF08A', type: 'circle', cx: 200, cy: 120, r: 12 },
    ]
  },
  {
    id: 'flower',
    title: 'Blooming Garden Flower',
    titleTa: 'மலரும் தோட்டத்துப் பூ',
    titleHi: 'खिलता हुआ सुंदर फूल',
    emoji: '🌸',
    desc: 'Color the center circle, round petals, and gentle green stem!',
    descTa: 'நடுவட்டம், மலரின் இதழ்கள் மற்றும் தண்டுக்கு வண்ணமிடுங்கள்!',
    descHi: 'फूल के गोल केंद्र, पंखुड़ियों और पत्तियों में रंग भरें!',
    viewBox: '0 0 400 320',
    sections: [
      // Flower Stem
      { id: 'stem', name: 'Green Stem', defaultColor: '#BBF7D0', type: 'rect', x: 192, y: 160, width: 16, height: 140 },
      // Left Leaf
      { id: 'left_leaf', name: 'Left Leaf 🍃', defaultColor: '#DCFCE7', type: 'polygon', points: '192,230 120,200 150,250' },
      // Right Leaf
      { id: 'right_leaf', name: 'Right Leaf 🍃', defaultColor: '#DCFCE7', type: 'polygon', points: '208,210 280,180 250,230' },
      // Petal Top
      { id: 'petal_top', name: 'Top Petal', defaultColor: '#FCE7F3', type: 'circle', cx: 200, cy: 60, r: 35 },
      // Petal Bottom
      { id: 'petal_bottom', name: 'Bottom Petal', defaultColor: '#FCE7F3', type: 'circle', cx: 200, cy: 170, r: 35 },
      // Petal Left
      { id: 'petal_left', name: 'Left Petal', defaultColor: '#FCE7F3', type: 'circle', cx: 145, cy: 115, r: 35 },
      // Petal Right
      { id: 'petal_right', name: 'Right Petal', defaultColor: '#FCE7F3', type: 'circle', cx: 255, cy: 115, r: 35 },
      // Petal Top-Left
      { id: 'petal_tl', name: 'Top-Left Petal', defaultColor: '#FDF2F8', type: 'circle', cx: 160, cy: 75, r: 32 },
      // Petal Top-Right
      { id: 'petal_tr', name: 'Top-Right Petal', defaultColor: '#FDF2F8', type: 'circle', cx: 240, cy: 75, r: 32 },
      // Center Core
      { id: 'flower_center', name: 'Flower Sun Core 🟡', defaultColor: '#FEF08A', type: 'circle', cx: 200, cy: 115, r: 30 },
    ]
  },
  {
    id: 'house',
    title: 'Cozy Shape House',
    titleTa: 'எளிய வடிவ வீடு',
    titleHi: 'प्यारा आकृतियों का घर',
    emoji: '🏠',
    desc: 'Roof triangle, square walls, circle attic, and door!',
    descTa: 'கூரை முக்கோணம், சுவர்கள், வட்ட ஜன்னல் மற்றும் கதவு!',
    descHi: 'त्रिकोण छत, चौकोर दीवारें, गोल खिड़की और दरवाजा!',
    viewBox: '0 0 400 320',
    sections: [
      // Chimney
      { id: 'chimney', name: 'Chimney', defaultColor: '#E2E8F0', type: 'rect', x: 270, y: 50, width: 30, height: 60 },
      // Roof (Triangle)
      { id: 'roof', name: 'Roof Triangle 🔺', defaultColor: '#FECDD3', type: 'polygon', points: '80,130 200,30 320,130' },
      // House Wall (Square)
      { id: 'wall', name: 'House Wall 🟦', defaultColor: '#F1F5F9', type: 'rect', x: 100, y: 130, width: 200, height: 150 },
      // Attic Window (Circle)
      { id: 'attic_window', name: 'Attic Window 🟡', defaultColor: '#BAE6FD', type: 'circle', cx: 200, cy: 90, r: 18 },
      // Door
      { id: 'door', name: 'Front Door 🚪', defaultColor: '#FED7AA', type: 'rect', x: 175, y: 190, width: 50, height: 90 },
      // Window Left
      { id: 'win_left', name: 'Left Window 🪟', defaultColor: '#E0F2FE', type: 'rect', x: 120, y: 160, width: 35, height: 40 },
      // Window Right
      { id: 'win_right', name: 'Right Window 🪟', defaultColor: '#E0F2FE', type: 'rect', x: 245, y: 160, width: 35, height: 40 },
    ]
  },
  {
    id: 'sun_butterfly',
    title: 'Smiling Sun & Butterfly',
    titleTa: 'சிரிக்கும் சூரியனும் பட்டாம்பூச்சியும்',
    titleHi: 'मुस्कुराता सूरज और तितली',
    emoji: '🦋',
    desc: 'Golden sun rays, round face, and colorful butterfly wings!',
    descTa: 'சூரிய கதிர்கள், முகம் மற்றும் பட்டாம்பூச்சி சிறகுகள்!',
    descHi: 'सूरज की किरणें और तितली के रंग-बिरंगे पंख!',
    viewBox: '0 0 400 320',
    sections: [
      // Sun Rays
      { id: 'sun_rays', name: 'Sun Rays', defaultColor: '#FEF08A', type: 'polygon', points: '100,20 120,70 140,20 140,80 180,40 150,90 200,80 150,110 190,140 130,120 150,170 110,130 90,180 80,120 30,150 70,100 20,80 70,80 40,40 80,70' },
      // Sun Center
      { id: 'sun_core', name: 'Smiling Sun Face ☀️', defaultColor: '#FDE047', type: 'circle', cx: 110, cy: 100, r: 40 },
      // Butterfly Left Upper Wing
      { id: 'bf_wing_lu', name: 'Butterfly Left Wing', defaultColor: '#DDD6FE', type: 'circle', cx: 260, cy: 170, r: 35 },
      // Butterfly Right Upper Wing
      { id: 'bf_wing_ru', name: 'Butterfly Right Wing', defaultColor: '#DDD6FE', type: 'circle', cx: 330, cy: 170, r: 35 },
      // Butterfly Left Lower Wing
      { id: 'bf_wing_ll', name: 'Lower Left Wing', defaultColor: '#FBCFE8', type: 'circle', cx: 270, cy: 230, r: 25 },
      // Butterfly Right Lower Wing
      { id: 'bf_wing_rl', name: 'Lower Right Wing', defaultColor: '#FBCFE8', type: 'circle', cx: 320, cy: 230, r: 25 },
      // Butterfly Body
      { id: 'bf_body', name: 'Butterfly Body', defaultColor: '#94A3B8', type: 'rect', x: 290, y: 150, width: 10, height: 90 },
    ]
  }
];

// Drag & Drop Shape Piece Definition
interface PuzzlePiece {
  id: string;
  name: string;
  nameTa: string;
  nameHi: string;
  shapeType: 'triangle' | 'square' | 'circle' | 'rect' | 'star';
  color: string;
  emoji: string;
  targetSlotId: string;
}

interface TargetSlot {
  id: string;
  name: string;
  shapeType: 'triangle' | 'square' | 'circle' | 'rect' | 'star';
  x: number; // percentage
  y: number;
  width: number;
  height: number;
  hintLabel: string;
}

const CASTLE_SLOTS: TargetSlot[] = [
  { id: 'slot_roof_main', name: 'Center Roof', shapeType: 'triangle', x: 38, y: 10, width: 24, height: 20, hintLabel: '🔺 Roof Triangle' },
  { id: 'slot_roof_left', name: 'Left Roof', shapeType: 'triangle', x: 12, y: 25, width: 20, height: 18, hintLabel: '🔺 Left Roof' },
  { id: 'slot_roof_right', name: 'Right Roof', shapeType: 'triangle', x: 68, y: 25, width: 20, height: 18, hintLabel: '🔺 Right Roof' },
  { id: 'slot_tower_left', name: 'Left Tower', shapeType: 'rect', x: 14, y: 44, width: 16, height: 42, hintLabel: '🟦 Left Tower' },
  { id: 'slot_tower_right', name: 'Right Tower', shapeType: 'rect', x: 70, y: 44, width: 16, height: 42, hintLabel: '🟦 Right Tower' },
  { id: 'slot_main_wall', name: 'Castle Wall', shapeType: 'square', x: 34, y: 32, width: 32, height: 54, hintLabel: '🧱 Main Wall' },
  { id: 'slot_window_left', name: 'Left Window', shapeType: 'circle', x: 18, y: 55, width: 8, height: 10, hintLabel: '🟡 Window' },
  { id: 'slot_window_right', name: 'Right Window', shapeType: 'circle', x: 74, y: 55, width: 8, height: 10, hintLabel: '🟡 Window' },
  { id: 'slot_gate', name: 'Arch Gate', shapeType: 'rect', x: 44, y: 64, width: 12, height: 22, hintLabel: '🚪 Door' },
  { id: 'slot_flag_star', name: 'Top Star Flag', shapeType: 'star', x: 46, y: 2, width: 8, height: 8, hintLabel: '⭐ Star' },
];

const INITIAL_PIECES: PuzzlePiece[] = [
  { id: 'p_roof_main', name: 'Main Roof', nameTa: 'நடுக் கூரை', nameHi: 'मुख्य छत', shapeType: 'triangle', color: '#EF4444', emoji: '🔺', targetSlotId: 'slot_roof_main' },
  { id: 'p_roof_left', name: 'Left Roof', nameTa: 'இடது கூரை', nameHi: 'बाईं छत', shapeType: 'triangle', color: '#F97316', emoji: '🔺', targetSlotId: 'slot_roof_left' },
  { id: 'p_roof_right', name: 'Right Roof', nameTa: 'வலது கூரை', nameHi: 'दाईं छत', shapeType: 'triangle', color: '#F97316', emoji: '🔺', targetSlotId: 'slot_roof_right' },
  { id: 'p_tower_left', name: 'Left Tower', nameTa: 'இடது கோபுரம்', nameHi: 'बायां बुर्ज', shapeType: 'rect', color: '#64748B', emoji: '🏢', targetSlotId: 'slot_tower_left' },
  { id: 'p_tower_right', name: 'Right Tower', nameTa: 'வலது கோபுரம்', nameHi: 'दायां बुर्ज', shapeType: 'rect', color: '#64748B', emoji: '🏢', targetSlotId: 'slot_tower_right' },
  { id: 'p_main_wall', name: 'Main Castle Wall', nameTa: 'முக்கிய சுவர்', nameHi: 'महल की दीवार', shapeType: 'square', color: '#94A3B8', emoji: '🧱', targetSlotId: 'slot_main_wall' },
  { id: 'p_window_left', name: 'Left Window', nameTa: 'இடது ஜன்னல்', nameHi: 'बाईं खिड़की', shapeType: 'circle', color: '#38BDF8', emoji: '🟡', targetSlotId: 'slot_window_left' },
  { id: 'p_window_right', name: 'Right Window', nameTa: 'வலது ஜன்னல்', nameHi: 'दाईं खिड़की', shapeType: 'circle', color: '#38BDF8', emoji: '🟡', targetSlotId: 'slot_window_right' },
  { id: 'p_gate', name: 'Golden Gate', nameTa: 'தங்கக் கதவு', nameHi: 'सुनहरा दरवाजा', shapeType: 'rect', color: '#F59E0B', emoji: '🚪', targetSlotId: 'slot_gate' },
  { id: 'p_flag_star', name: 'Top Star', nameTa: 'உச்சி நட்சத்திரம்', nameHi: 'शीर्ष तारा', shapeType: 'star', color: '#EAB308', emoji: '⭐', targetSlotId: 'slot_flag_star' },
];

// Logic & Brain Puzzles
interface LogicPuzzle {
  id: string;
  type: 'pattern' | 'sorting' | 'shadow' | 'sequence';
  title: string;
  titleTa: string;
  titleHi: string;
  instruction: string;
  instructionTa: string;
  instructionHi: string;
  visualItems: { id: string; label: string; emoji: string; category?: string }[];
  options: { id: string; label: string; emoji: string; isCorrect: boolean }[];
  explanation: string;
  explanationTa: string;
  explanationHi: string;
}

const LOGIC_PUZZLES: LogicPuzzle[] = [
  {
    id: 'pattern_1',
    type: 'pattern',
    title: 'Shape Rhythm: Circle & Square',
    titleTa: 'வடிவ வரிசை: வட்டம் மற்றும் சதுரம்',
    titleHi: 'आकृति पैटर्न: वृत्त और वर्ग',
    instruction: 'Look at the pattern: 🟡 Circle, 🟦 Square, 🟡 Circle... What comes next?',
    instructionTa: 'வரிசையை பாருங்கள்: 🟡 வட்டம், 🟦 சதுரம், 🟡 வட்டம்... அடுத்து என்ன வரும்?',
    instructionHi: 'पैटर्न देखें: 🟡 वृत्त, 🟦 वर्ग, 🟡 वृत्त... आगे क्या आएगा?',
    visualItems: [
      { id: 'v1', label: 'Circle', emoji: '🟡' },
      { id: 'v2', label: 'Square', emoji: '🟦' },
      { id: 'v3', label: 'Circle', emoji: '🟡' },
      { id: 'v4', label: '?', emoji: '❓' },
    ],
    options: [
      { id: 'opt_sq', label: 'Square 🟦', emoji: '🟦', isCorrect: true },
      { id: 'opt_tri', label: 'Triangle 🔺', emoji: '🔺', isCorrect: false },
      { id: 'opt_star', label: 'Star ⭐', emoji: '⭐', isCorrect: false },
    ],
    explanation: 'Great job! The pattern alternates: Circle, Square, Circle, Square!',
    explanationTa: 'அருமை! இந்த அமைப்பு வட்டம், சதுரம் என மாறி மாறி வருகிறது!',
    explanationHi: 'बहुत बढ़िया! यह पैटर्न बदलता है: वृत्त, वर्ग, वृत्त, वर्ग!',
  },
  {
    id: 'pattern_2',
    type: 'pattern',
    title: 'Nature Growth Pattern',
    titleTa: 'இயற்கை மலர் வரிசை',
    titleHi: 'फूल और पत्ती पैटर्न',
    instruction: '🌸 Flower, 🍃 Leaf, 🌸 Flower... What comes next?',
    instructionTa: '🌸 பூ, 🍃 இலை, 🌸 பூ... அடுத்து என்ன வரும்?',
    instructionHi: '🌸 फूल, 🍃 पत्ती, 🌸 फूल... आगे क्या आएगा?',
    visualItems: [
      { id: 'v1', label: 'Flower', emoji: '🌸' },
      { id: 'v2', label: 'Leaf', emoji: '🍃' },
      { id: 'v3', label: 'Flower', emoji: '🌸' },
      { id: 'v4', label: '?', emoji: '❓' },
    ],
    options: [
      { id: 'opt_leaf', label: 'Leaf 🍃', emoji: '🍃', isCorrect: true },
      { id: 'opt_sun', label: 'Sun ☀️', emoji: '☀️', isCorrect: false },
      { id: 'opt_apple', label: 'Apple 🍎', emoji: '🍎', isCorrect: false },
    ],
    explanation: 'Super! Flower, Leaf, Flower, Leaf!',
    explanationTa: 'சிறப்பு! பூ, இலை, பூ, இலை என சரியாக தொடர்கிறது!',
    explanationHi: 'शाबाश! फूल, पत्ती, फूल, पत्ती!',
  },
  {
    id: 'shadow_1',
    type: 'shadow',
    title: 'Cute Animal Silhouette Match',
    titleTa: 'விலங்கு நிழல் பொருத்தம்',
    titleHi: 'पशु छाया मिलान',
    instruction: 'Which friendly animal matches this elephant silhouette: 👤🐘 ?',
    instructionTa: 'இந்த யானை நிழலுக்குப் பொருந்தும் விலங்கு எது: 👤🐘 ?',
    instructionHi: 'इस हाथी की परछाई से कौन सा जानवर मेल खाता है: 👤🐘 ?',
    visualItems: [
      { id: 's1', label: 'Big Ears & Trunk Silhouette', emoji: '🐘' },
    ],
    options: [
      { id: 'opt_ele', label: 'Elephant 🐘', emoji: '🐘', isCorrect: true },
      { id: 'opt_cat', label: 'Cat 🐱', emoji: '🐱', isCorrect: false },
      { id: 'opt_dog', label: 'Dog 🐶', emoji: '🐶', isCorrect: false },
    ],
    explanation: 'Spot on! The big ears and long trunk match the elephant!',
    explanationTa: 'சரியான விடை! பெரிய காதுகளும் தும்பிக்கையும் யானைக்குரியவை!',
    explanationHi: 'बिल्कुल सही! बड़े कान और लंबी सूंड हाथी से मेल खाते हैं!',
  },
  {
    id: 'sequence_1',
    type: 'sequence',
    title: 'How a Flower Grows',
    titleTa: 'ஒரு செடி எப்படி வளர்கிறது?',
    titleHi: 'पौधा कैसे बढ़ता है?',
    instruction: 'We planted a Seed 🌱 and gave Water 💧. What happens next?',
    instructionTa: 'விதை நட்டு 🌱 தண்ணீர் ஊற்றினோம் 💧. அடுத்து என்ன நடக்கும்?',
    instructionHi: 'हमने बीज बोया 🌱 और पानी दिया 💧। आगे क्या होगा?',
    visualItems: [
      { id: 'seq_1', label: '1. Seed 🌱', emoji: '🌱' },
      { id: 'seq_2', label: '2. Water 💧', emoji: '💧' },
      { id: 'seq_3', label: '3. ?', emoji: '❓' },
    ],
    options: [
      { id: 'opt_sprout', label: 'Sprout & Blooming Flower 🌸', emoji: '🌸', isCorrect: true },
      { id: 'opt_ice', label: 'Ice Cube 🧊', emoji: '🧊', isCorrect: false },
      { id: 'opt_car', label: 'Car 🚗', emoji: '🚗', isCorrect: false },
    ],
    explanation: 'Awesome! Water and sunlight help the seed grow into a blooming flower!',
    explanationTa: 'அற்புதம்! தண்ணீரும் சூரிய ஒளியும் விதையை அழகான பூவாக மலரச் செய்கிறது!',
    explanationHi: 'अद्भुत! पानी और धूप से बीज सुंदर फूल बन जाता है!',
  },
];

export const DrawingAndPuzzlesView: React.FC<DrawingAndPuzzlesViewProps> = ({
  buddy,
  language,
  speechRate = 0.85,
  onEarnStars,
  onToggleMenu,
}) => {
  const t = TRANSLATIONS[language];
  const dt = t.drawingPuzzlesUI;

  // Active Tab: 'whiteboard' | 'stencils' | 'dragdrop' | 'logic'
  const [activeTab, setActiveTab] = useState<ActivityTab>('whiteboard');

  // Whiteboard Canvas State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('#EF4444');
  const [brushSize, setBrushSize] = useState<number>(8);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [undoHistory, setUndoHistory] = useState<string[]>([]);
  const [showTutorHint, setShowTutorHint] = useState<boolean>(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Stencils Coloring State
  const [selectedStencilId, setSelectedStencilId] = useState<string>('castle');
  const [stencilColors, setStencilColors] = useState<Record<string, string>>({});

  // Drag & Drop Shape Builder State
  const [placedPieceIds, setPlacedPieceIds] = useState<Record<string, string>>({}); // slotId -> pieceId
  const [draggedPiece, setDraggedPiece] = useState<PuzzlePiece | null>(null);
  const [dragDropCompleted, setDragDropCompleted] = useState<boolean>(false);

  // Logic Puzzles State
  const [currentLogicIndex, setCurrentLogicIndex] = useState<number>(0);
  const [selectedLogicOption, setSelectedLogicOption] = useState<string | null>(null);
  const [logicSolved, setLogicSolved] = useState<boolean>(false);

  // Initialize Canvas
  useEffect(() => {
    if (activeTab === 'whiteboard' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx && undoHistory.length === 0) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        saveCanvasState();
      }
    }
  }, [activeTab]);

  const saveCanvasState = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL();
    setUndoHistory(prev => [...prev.slice(-15), dataUrl]);
  };

  // Canvas Drawing Handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isEraser ? '#FFFFFF' : selectedColor;
    ctx.lineWidth = brushSize;
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveCanvasState();
    }
  };

  // Pop Shape onto Canvas
  const addShapeToCanvas = (shape: 'circle' | 'square' | 'triangle' | 'star') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    playGentleChime('click');
    const centerX = canvas.width / 2 + (Math.random() * 80 - 40);
    const centerY = canvas.height / 2 + (Math.random() * 60 - 30);
    const size = 60;

    ctx.fillStyle = selectedColor;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;

    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(centerX, centerY, size / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'square') {
      ctx.fillRect(centerX - size / 2, centerY - size / 2, size, size);
      ctx.strokeRect(centerX - size / 2, centerY - size / 2, size, size);
    } else if (shape === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - size / 2);
      ctx.lineTo(centerX + size / 2, centerY + size / 2);
      ctx.lineTo(centerX - size / 2, centerY + size / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === 'star') {
      drawStar(ctx, centerX, centerY, 5, size / 2, size / 4, selectedColor);
    }

    saveCanvasState();
    const phrase = language === 'ta' ? `அழகான வடிவம் சேர்க்கப்பட்டது!` : language === 'hi' ? `सुंदर आकार जोड़ा गया!` : `Added a cheerful ${shape}!`;
    speakText(phrase, { lang: language, rate: speechRate });
  };

  // Draw Star Helper
  const drawStar = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    spikes: number,
    outerRadius: number,
    innerRadius: number,
    color: string
  ) => {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
  };

  // Add Stamp Sticker to Canvas
  const addStampToCanvas = (stamp: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    playGentleChime('click');
    const centerX = canvas.width / 2 + (Math.random() * 100 - 50);
    const centerY = canvas.height / 2 + (Math.random() * 80 - 40);

    ctx.font = '48px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(stamp, centerX, centerY);

    saveCanvasState();
  };

  // Undo Canvas
  const handleUndo = () => {
    if (undoHistory.length <= 1) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    playGentleChime('click');
    const newHistory = [...undoHistory];
    newHistory.pop(); // remove current
    const previousState = newHistory[newHistory.length - 1];
    setUndoHistory(newHistory);

    const img = new Image();
    img.src = previousState;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
  };

  // Clear Canvas
  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    playGentleChime('click');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveCanvasState();
  };

  // Save / Celebrate Drawing
  const handleSaveDrawing = () => {
    playGentleChime('success');
    if (onEarnStars) onEarnStars(10);

    const praise = language === 'ta' 
      ? `${buddy.name} உங்கள் ஓவியத்தை மிகவும் ரசிக்கிறார்! 10 நட்சத்திரங்கள்! ⭐` 
      : language === 'hi' 
      ? `${buddy.name} को आपकी कलाकृति बहुत पसंद आई! 10 सितारे मिले! ⭐` 
      : `${buddy.name} loves your masterpiece! 10 Stars earned! ⭐`;
    
    setFeedbackBanner(praise);
    speakText(praise, { lang: language, rate: speechRate });
    setTimeout(() => setFeedbackBanner(null), 4000);
  };

  // Handle Stencil Section Tap
  const handleStencilSectionClick = (sectionId: string, sectionName: string) => {
    playGentleChime('encourage');
    setStencilColors(prev => ({
      ...prev,
      [sectionId]: selectedColor,
    }));

    const praise = language === 'ta'
      ? `${sectionName} பகுதிக்கு அழகான நிறம்!`
      : language === 'hi'
      ? `${sectionName} में सुंदर रंग भरा!`
      : `Colored ${sectionName}!`;
    
    speakText(praise, { lang: language, rate: speechRate });
  };

  // Handle Drag & Drop Placement
  const handleDropOnSlot = (slotId: string) => {
    if (!draggedPiece) return;

    if (draggedPiece.targetSlotId === slotId) {
      playGentleChime('success');
      const updated = {
        ...placedPieceIds,
        [slotId]: draggedPiece.id,
      };
      setPlacedPieceIds(updated);
      setDraggedPiece(null);

      const pieceName = language === 'ta' ? draggedPiece.nameTa : language === 'hi' ? draggedPiece.nameHi : draggedPiece.name;
      speakText(`${pieceName}!`, { lang: language, rate: speechRate });

      // Check if all pieces placed
      if (Object.keys(updated).length === INITIAL_PIECES.length) {
        setDragDropCompleted(true);
        if (onEarnStars) onEarnStars(10);
        const victory = language === 'ta' 
          ? `அற்புதம்! அழகான கோட்டை தயாராகிவிட்டது! 10 நட்சத்திரங்கள்! ⭐` 
          : language === 'hi' 
          ? `अद्भुत! पूरा महल बनकर तैयार हो गया! 10 सितारे मिले! ⭐` 
          : `Hooray! Castle completely built! You earned 10 Stars! ⭐`;
        setFeedbackBanner(victory);
        speakText(victory, { lang: language, rate: speechRate });
      }
    } else {
      playGentleChime('encourage');
      const tryHint = language === 'ta' ? 'இங்கு வேறு வடிவம் வரும், மீண்டும் முயற்சிப்போம்!' : language === 'hi' ? 'यहाँ दूसरा आकार आएगा, फिर से प्रयास करें!' : 'Try matching the shape outline!';
      speakText(tryHint, { lang: language, rate: speechRate });
    }
  };

  // Logic Puzzle Selection
  const currentPuzzle = LOGIC_PUZZLES[currentLogicIndex];
  const handleSelectLogicOption = (optId: string, isCorrect: boolean) => {
    setSelectedLogicOption(optId);
    if (isCorrect) {
      playGentleChime('success');
      setLogicSolved(true);
      if (onEarnStars) onEarnStars(10);

      const exp = language === 'ta' ? currentPuzzle.explanationTa : language === 'hi' ? currentPuzzle.explanationHi : currentPuzzle.explanation;
      setFeedbackBanner(exp);
      speakText(exp, { lang: language, rate: speechRate });
    } else {
      playGentleChime('encourage');
      const hint = language === 'ta' ? 'அமைப்பை மீண்டும் ஒருமுறை கவனிப்போம்!' : language === 'hi' ? 'पैटर्न को एक बार फिर ध्यान से देखें!' : 'Let’s look at the pattern together!';
      speakText(hint, { lang: language, rate: speechRate });
    }
  };

  const handleNextLogicPuzzle = () => {
    setSelectedLogicOption(null);
    setLogicSolved(false);
    setFeedbackBanner(null);
    setCurrentLogicIndex((prev) => (prev + 1) % LOGIC_PUZZLES.length);
  };

  // Voice Guidance for Active Tab
  const speakTabTutorHelp = () => {
    let msg = '';
    if (activeTab === 'whiteboard') {
      msg = language === 'ta' 
        ? `${buddy.name} வழிகாட்டல்: உங்களுக்கு பிடித்த வண்ணத்தை தொட்டு பலகையில் வரையுங்கள். வட்டம், சதுரம் அல்லது கூரை வடிவங்களை வைக்கலாம்!`
        : language === 'hi'
        ? `${buddy.name} मार्गदर्शन: अपना मनपसंद रंग चुनें और व्हाइटबोर्ड पर चित्र बनाएं। आप वृत्त या त्रिकोण छत भी जोड़ सकते हैं!`
        : `${buddy.name} Guide: Pick any color and draw freely! Tap Circle, Square, Triangle or roof shapes to pop them on the whiteboard!`;
    } else if (activeTab === 'stencils') {
      msg = language === 'ta'
        ? `${buddy.name} வழிகாட்டல்: கீழே உள்ள கிரேயான் நிறத்தை தேர்ந்தெடுத்து கோட்டையின் கூரை அல்லது மலரின் மீது தொட்டு வண்ணம் பூசுங்கள்!`
        : language === 'hi'
        ? `${buddy.name} मार्गदर्शन: नीचे से क्रेयॉन रंग चुनें और महल की छत या फूल को छूकर सुंदर रंग भरें!`
        : `${buddy.name} Guide: Choose a crayon color below and tap the castle roof or flower petals to pop vibrant colors!`;
    } else if (activeTab === 'dragdrop') {
      msg = language === 'ta'
        ? `${buddy.name} வழிகாட்டல்: ஒவ்வொரு வடிவத்தையும் இழுத்து கோட்டையின் சரியான இடத்தில் வையுங்கள்!`
        : language === 'hi'
        ? `${buddy.name} मार्गदर्शन: प्रत्येक टुकड़े को खींचकर महल की रूपरेखा में सही जगह पर रखें!`
        : `${buddy.name} Guide: Drag the roof triangle, square walls, and round windows onto the castle blueprint!`;
    } else {
      msg = language === 'ta'
        ? `${buddy.name} வழிகாட்டல்: இந்த அமைப்பை கவனித்து அடுத்து வரும் சரியான பதிலை தொடுங்கள்!`
        : language === 'hi'
        ? `${buddy.name} मार्गदर्शन: इस पैटर्न को देखें और आगे आने वाले सही विकल्प को स्पर्श करें!`
        : `${buddy.name} Guide: Look closely at the pattern or silhouette and choose what comes next!`;
    }
    speakText(msg, { lang: language, rate: speechRate });
  };

  const selectedStencil = STENCIL_PICTURES.find(s => s.id === selectedStencilId) || STENCIL_PICTURES[0];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-5">
      {/* Subtopic Banner Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl p-5 sm:p-6 shadow-xl border-3 border-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-4 text-center sm:text-left">
          {onToggleMenu && (
            <button
              type="button"
              onClick={onToggleMenu}
              className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/40 text-white font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
              title="Open Categories Menu"
            >
              <Menu className="w-4 h-4 text-white" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-3xl sm:text-4xl shadow-inner border border-white/40 shrink-0">
            🎨
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-black uppercase tracking-wider mb-1">
              <span>{buddy.emoji} {buddy.name} AI Tutor</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black">{dt.title}</h1>
            <p className="text-xs sm:text-sm text-amber-100 max-w-xl">{dt.subtitle}</p>
          </div>
        </div>

        {/* Tutor Voice Guide Button */}
        <button
          type="button"
          onClick={() => {
            playGentleChime('click');
            speakTabTutorHelp();
          }}
          className="px-4 py-2.5 rounded-2xl bg-white text-slate-800 hover:bg-amber-50 font-black text-xs sm:text-sm flex items-center gap-2 shadow-md hover:scale-105 transition-all cursor-pointer shrink-0"
        >
          <Volume2 className="w-4 h-4 text-amber-600 animate-pulse" />
          <span>{buddy.name} Voice Hint 💡</span>
        </button>
      </div>

      {/* 4 Interactive Activity Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <button
          type="button"
          onClick={() => {
            playGentleChime('click');
            setActiveTab('whiteboard');
          }}
          className={`py-3 px-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'whiteboard'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-50 text-slate-700 hover:bg-amber-50'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>{dt.tabWhiteboard}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playGentleChime('click');
            setActiveTab('stencils');
          }}
          className={`py-3 px-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'stencils'
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
              : 'bg-slate-50 text-slate-700 hover:bg-rose-50'
          }`}
        >
          <Shapes className="w-4 h-4" />
          <span>{dt.tabStencils}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playGentleChime('click');
            setActiveTab('dragdrop');
          }}
          className={`py-3 px-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'dragdrop'
              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
              : 'bg-slate-50 text-slate-700 hover:bg-teal-50'
          }`}
        >
          <Puzzle className="w-4 h-4" />
          <span>{dt.tabDragDrop}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playGentleChime('click');
            setActiveTab('logic');
          }}
          className={`py-3 px-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeTab === 'logic'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
              : 'bg-slate-50 text-slate-700 hover:bg-purple-50'
          }`}
        >
          <Brain className="w-4 h-4" />
          <span>{dt.tabLogicPuzzles}</span>
        </button>
      </div>

      {/* Global Star Celebration Notification Banner */}
      <AnimatePresence>
        {feedbackBanner && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-emerald-500 text-white font-black text-center shadow-lg flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-yellow-200 fill-yellow-200 animate-spin" />
            <span>{feedbackBanner}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* TAB 1: SENSORY WHITEBOARD & FREE DRAWING */}
      {/* ========================================================================= */}
      {activeTab === 'whiteboard' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Whiteboard Canvas */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-4 border-2 border-slate-200 shadow-sm flex flex-col items-center">
            {/* Top Canvas Controls Bar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEraser(false)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
                    !isEraser ? 'bg-amber-500 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Brush</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsEraser(true)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
                    isEraser ? 'bg-slate-800 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>{dt.eraser}</span>
                </button>

                {/* Line Thickness */}
                <div className="flex items-center gap-1.5 ml-2">
                  <span className="text-[11px] font-bold text-slate-500">{dt.brushSize}:</span>
                  {[4, 8, 16, 24].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setBrushSize(size)}
                      className={`w-6 h-6 rounded-full flex items-center justify-center cursor-pointer ${
                        brushSize === size ? 'bg-amber-500 text-white font-black text-[10px]' : 'bg-slate-200'
                      }`}
                    >
                      <div 
                        className="rounded-full bg-current" 
                        style={{ width: `${Math.min(16, size / 1.5 + 2)}px`, height: `${Math.min(16, size / 1.5 + 2)}px` }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Undo & Clear & Save */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={undoHistory.length <= 1}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
                  title={dt.undo}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleClearCanvas}
                  className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                  title={dt.clearCanvas}
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleSaveDrawing}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-yellow-300" />
                  <span>{dt.saveDrawing}</span>
                </button>
              </div>
            </div>

            {/* The Drawing Canvas */}
            <div className="w-full relative touch-none bg-white rounded-2xl border border-slate-300 overflow-hidden shadow-inner flex items-center justify-center min-h-[340px] sm:min-h-[420px]">
              <canvas
                ref={canvasRef}
                width={700}
                height={460}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-full cursor-crosshair block"
              />
            </div>

            {/* Quick Crayon Color Palette Selector */}
            <div className="w-full mt-3 pt-3 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-500 mb-2 flex items-center gap-1.5">
                <span>{dt.crayonsAndColors}</span>
                <span className="text-[10px] text-slate-400">(Tap any crayon to switch color)</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PALETTE_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => {
                      setSelectedColor(c.hex);
                      setIsEraser(false);
                    }}
                    className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer relative flex items-center justify-center ${
                      selectedColor === c.hex && !isEraser ? 'scale-120 border-slate-800 shadow-md ring-2 ring-amber-400' : 'border-slate-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColor === c.hex && !isEraser && (
                      <div className="w-2 h-2 rounded-full bg-white shadow-xs" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sensory Shapes & Stickers Drawer */}
          <div className="bg-amber-50/60 rounded-3xl p-4 border-2 border-amber-200/80 space-y-4 flex flex-col justify-between">
            {/* Pop Shapes on Whiteboard */}
            <div className="space-y-2.5">
              <div className="text-xs font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                <Shapes className="w-4 h-4 text-amber-600" />
                <span>{dt.shapesHeading}</span>
              </div>
              <p className="text-[11px] text-amber-800">
                Tap any geometric shape to pop it directly onto your canvas with chosen crayon color!
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => addShapeToCanvas('circle')}
                  className="p-2.5 rounded-2xl bg-white hover:bg-amber-100 border border-amber-200 text-slate-800 font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-all hover:scale-105 shadow-xs"
                >
                  <Circle className="w-6 h-6 text-amber-500 fill-amber-200" />
                  <span>{dt.addCircle}</span>
                </button>

                <button
                  type="button"
                  onClick={() => addShapeToCanvas('square')}
                  className="p-2.5 rounded-2xl bg-white hover:bg-amber-100 border border-amber-200 text-slate-800 font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-all hover:scale-105 shadow-xs"
                >
                  <Square className="w-6 h-6 text-blue-500 fill-blue-200" />
                  <span>{dt.addSquare}</span>
                </button>

                <button
                  type="button"
                  onClick={() => addShapeToCanvas('triangle')}
                  className="p-2.5 rounded-2xl bg-white hover:bg-amber-100 border border-amber-200 text-slate-800 font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-all hover:scale-105 shadow-xs"
                >
                  <Triangle className="w-6 h-6 text-rose-500 fill-rose-200" />
                  <span>{dt.addTriangle}</span>
                </button>

                <button
                  type="button"
                  onClick={() => addShapeToCanvas('star')}
                  className="p-2.5 rounded-2xl bg-white hover:bg-amber-100 border border-amber-200 text-slate-800 font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-all hover:scale-105 shadow-xs"
                >
                  <Star className="w-6 h-6 text-yellow-500 fill-yellow-200" />
                  <span>{dt.addStar}</span>
                </button>
              </div>
            </div>

            {/* Stamp Stickers */}
            <div className="space-y-2 pt-2 border-t border-amber-200/60">
              <div className="text-xs font-black text-amber-900 uppercase tracking-wider">
                {dt.stampsHeading}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {STAMPS.map((stamp) => (
                  <button
                    key={stamp}
                    type="button"
                    onClick={() => addStampToCanvas(stamp)}
                    className="p-2 rounded-xl bg-white hover:bg-amber-100 border border-amber-200 text-xl flex items-center justify-center transition-all hover:scale-115 cursor-pointer shadow-xs"
                  >
                    {stamp}
                  </button>
                ))}
              </div>
            </div>

            {/* Buddy Cheer Box */}
            <div className="p-3 rounded-2xl bg-white border border-amber-200 flex items-center gap-3">
              <div className="text-3xl">{buddy.emoji}</div>
              <div className="text-xs">
                <div className="font-black text-slate-800">{buddy.name} Says:</div>
                <div className="text-slate-600">{buddy.encouragePhrase}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PICTURE COLORING STENCILS (Castle Roof, Flower Garden, House) */}
      {/* ========================================================================= */}
      {activeTab === 'stencils' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Stencil Viewer */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-5 border-2 border-slate-200 shadow-sm space-y-4">
            {/* Stencil Title & Instructions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                  <span>{selectedStencil.emoji}</span>
                  <span>{language === 'ta' ? selectedStencil.titleTa : language === 'hi' ? selectedStencil.titleHi : selectedStencil.title}</span>
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {language === 'ta' ? selectedStencil.descTa : language === 'hi' ? selectedStencil.descHi : selectedStencil.desc}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStencilColors({})}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{dt.resetPuzzle}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveDrawing}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-yellow-300" />
                  <span>{dt.saveDrawing}</span>
                </button>
              </div>
            </div>

            {/* Interactive SVG Stencil with Clickable Regions */}
            <div className="w-full bg-slate-50/70 rounded-2xl p-4 border border-slate-200 flex items-center justify-center min-h-[320px] sm:min-h-[380px]">
              <svg
                viewBox={selectedStencil.viewBox}
                className="w-full max-w-md h-auto max-h-[360px] drop-shadow-sm select-none"
              >
                {selectedStencil.sections.map((sec) => {
                  const fillColor = stencilColors[sec.id] || sec.defaultColor;

                  if (sec.type === 'polygon' && sec.points) {
                    return (
                      <polygon
                        key={sec.id}
                        points={sec.points}
                        fill={fillColor}
                        stroke="#1E293B"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        onClick={() => handleStencilSectionClick(sec.id, sec.name)}
                        className="cursor-pointer hover:opacity-85 transition-colors"
                      />
                    );
                  }
                  if (sec.type === 'rect' && sec.x !== undefined && sec.y !== undefined) {
                    return (
                      <rect
                        key={sec.id}
                        x={sec.x}
                        y={sec.y}
                        width={sec.width}
                        height={sec.height}
                        fill={fillColor}
                        stroke="#1E293B"
                        strokeWidth="3"
                        rx="4"
                        onClick={() => handleStencilSectionClick(sec.id, sec.name)}
                        className="cursor-pointer hover:opacity-85 transition-colors"
                      />
                    );
                  }
                  if (sec.type === 'circle' && sec.cx !== undefined && sec.cy !== undefined) {
                    return (
                      <circle
                        key={sec.id}
                        cx={sec.cx}
                        cy={sec.cy}
                        r={sec.r}
                        fill={fillColor}
                        stroke="#1E293B"
                        strokeWidth="3"
                        onClick={() => handleStencilSectionClick(sec.id, sec.name)}
                        className="cursor-pointer hover:opacity-85 transition-colors"
                      />
                    );
                  }
                  return null;
                })}
              </svg>
            </div>

            {/* Crayon Color Bar */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-700 mb-2">
                {dt.tapToColor}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PALETTE_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setSelectedColor(c.hex)}
                    className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-115 cursor-pointer relative flex items-center justify-center ${
                      selectedColor === c.hex ? 'scale-120 border-slate-900 shadow-md ring-2 ring-rose-400' : 'border-slate-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColor === c.hex && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white shadow-xs" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Stencil Picture Gallery Drawer */}
          <div className="bg-rose-50/60 rounded-3xl p-4 border-2 border-rose-200/80 space-y-4">
            <div className="text-xs font-black text-rose-900 uppercase tracking-wider flex items-center gap-1.5">
              <Shapes className="w-4 h-4 text-rose-600" />
              <span>{dt.selectStencil}</span>
            </div>

            <div className="space-y-2">
              {STENCIL_PICTURES.map((stencil) => {
                const isSelected = selectedStencilId === stencil.id;
                return (
                  <button
                    key={stencil.id}
                    type="button"
                    onClick={() => {
                      playGentleChime('click');
                      setSelectedStencilId(stencil.id);
                      setStencilColors({});
                    }}
                    className={`w-full p-3 rounded-2xl border-2 text-left flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-rose-500 shadow-md shadow-rose-500/20 ring-1 ring-rose-300'
                        : 'bg-white/70 border-rose-100 hover:bg-white hover:border-rose-300'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-2xl shrink-0">
                      {stencil.emoji}
                    </div>
                    <div className="overflow-hidden">
                      <div className="font-black text-xs text-slate-800 truncate">
                        {language === 'ta' ? stencil.titleTa : language === 'hi' ? stencil.titleHi : stencil.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {stencil.sections.length} Color Sections
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Prompt Box */}
            <div className="p-3 rounded-2xl bg-white border border-rose-200 text-xs space-y-1">
              <div className="font-black text-rose-800">💡 Coloring Tip:</div>
              <p className="text-slate-600 leading-relaxed">{dt.castleRoofPrompt}</p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: SHAPE CASTLE BUILDER (DRAG AND DROP) */}
      {/* ========================================================================= */}
      {activeTab === 'dragdrop' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Blueprint Board (Drop Targets) */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-5 border-2 border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                  <span>🏰</span>
                  <span>Geometric Castle Blueprint</span>
                </h3>
                <p className="text-xs text-slate-500">{dt.dragDropPrompt}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  playGentleChime('click');
                  setPlacedPieceIds({});
                  setDragDropCompleted(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{dt.resetPuzzle}</span>
              </button>
            </div>

            {/* Blueprint Grid Canvas */}
            <div className="w-full relative bg-slate-800 rounded-2xl p-6 min-h-[380px] sm:min-h-[440px] border-4 border-slate-700 shadow-2xl overflow-hidden flex items-center justify-center">
              {/* Castle Blueprint Slots Container */}
              <div className="relative w-full max-w-md h-[340px] bg-slate-900/60 rounded-xl border border-slate-700">
                {CASTLE_SLOTS.map((slot) => {
                  const placedPieceId = placedPieceIds[slot.id];
                  const placedPiece = INITIAL_PIECES.find(p => p.id === placedPieceId);
                  const isHovered = draggedPiece?.targetSlotId === slot.id;

                  return (
                    <div
                      key={slot.id}
                      onClick={() => handleDropOnSlot(slot.id)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropOnSlot(slot.id)}
                      style={{
                        position: 'absolute',
                        left: `${slot.x}%`,
                        top: `${slot.y}%`,
                        width: `${slot.width}%`,
                        height: `${slot.height}%`,
                      }}
                      className={`rounded-lg border-2 flex items-center justify-center cursor-pointer transition-all ${
                        placedPiece
                          ? 'border-white/80 shadow-lg shadow-black/40'
                          : isHovered
                          ? 'border-amber-400 bg-amber-500/30 animate-pulse'
                          : 'border-dashed border-slate-600 hover:border-amber-300/80 bg-slate-800/40'
                      }`}
                    >
                      {placedPiece ? (
                        <div 
                          className="w-full h-full rounded-md flex items-center justify-center font-black text-xs text-white shadow-inner animate-scale-in"
                          style={{ backgroundColor: placedPiece.color }}
                        >
                          <span className="text-base sm:text-lg">{placedPiece.emoji}</span>
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-400 font-bold text-center px-1">
                          {slot.hintLabel}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Victory Splash Overlay */}
              {dragDropCompleted && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white space-y-3 animate-fade-in z-20">
                  <div className="text-6xl animate-bounce">🏰✨</div>
                  <h4 className="text-2xl font-black text-amber-300">{dt.puzzleSolved}</h4>
                  <p className="text-sm text-slate-200 max-w-sm">
                    {language === 'ta' ? 'அனைத்து வடிவங்களையும் சரியாக பொருத்திவிட்டீர்கள்!' : language === 'hi' ? 'आपने सभी आकारों को सही स्थान पर जोड़ दिया!' : 'You placed every geometric roof, tower, and door perfectly!'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPlacedPieceIds({});
                      setDragDropCompleted(false);
                    }}
                    className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm shadow-lg cursor-pointer"
                  >
                    Build Castle Again 🔄
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Parts Tray Drawer */}
          <div className="bg-teal-50/60 rounded-3xl p-4 border-2 border-teal-200/80 space-y-4">
            <div className="text-xs font-black text-teal-900 uppercase tracking-wider flex items-center gap-1.5">
              <Puzzle className="w-4 h-4 text-teal-600" />
              <span>Shapes Tray ({INITIAL_PIECES.length - Object.keys(placedPieceIds).length} left)</span>
            </div>

            <p className="text-[11px] text-teal-800">
              Tap or drag any shape piece, then tap its matching spot on the blueprint!
            </p>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {INITIAL_PIECES.map((piece) => {
                const isPlaced = Object.values(placedPieceIds).includes(piece.id);
                const isSelected = draggedPiece?.id === piece.id;

                if (isPlaced) return null;

                return (
                  <button
                    key={piece.id}
                    type="button"
                    draggable
                    onDragStart={() => setDraggedPiece(piece)}
                    onClick={() => {
                      playGentleChime('click');
                      setDraggedPiece(piece);
                      const name = language === 'ta' ? piece.nameTa : language === 'hi' ? piece.nameHi : piece.name;
                      speakText(name, { lang: language, rate: speechRate });
                    }}
                    className={`w-full p-2.5 rounded-2xl border-2 text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-teal-500 text-white border-teal-700 shadow-md scale-102 ring-2 ring-teal-300'
                        : 'bg-white text-slate-800 border-teal-200 hover:bg-teal-100/50'
                    }`}
                  >
                    <div 
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-xl text-white shrink-0 shadow-xs"
                      style={{ backgroundColor: piece.color }}
                    >
                      {piece.emoji}
                    </div>
                    <div className="overflow-hidden">
                      <div className="font-black text-xs truncate">
                        {language === 'ta' ? piece.nameTa : language === 'hi' ? piece.nameHi : piece.name}
                      </div>
                      <div className={`text-[10px] truncate ${isSelected ? 'text-teal-100' : 'text-slate-500'}`}>
                        {piece.shapeType.toUpperCase()}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: EASY AUTISM LOGIC & THINKING PUZZLES */}
      {/* ========================================================================= */}
      {activeTab === 'logic' && (
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm space-y-6">
          {/* Header with Puzzle Counter */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-black uppercase tracking-wider mb-1">
                <span>Puzzle {currentLogicIndex + 1} of {LOGIC_PUZZLES.length}</span>
              </div>
              <h3 className="text-xl font-black text-slate-800">
                {language === 'ta' ? currentPuzzle.titleTa : language === 'hi' ? currentPuzzle.titleHi : currentPuzzle.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleNextLogicPuzzle}
              className="px-4 py-2 rounded-2xl bg-purple-100 hover:bg-purple-200 text-purple-800 font-black text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all"
            >
              <span>Next Puzzle</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Visual Sequence Display Cards */}
          <div className="p-6 rounded-3xl bg-purple-50/60 border-2 border-purple-200 text-center space-y-4">
            <p className="text-base sm:text-lg font-black text-purple-950">
              {language === 'ta' ? currentPuzzle.instructionTa : language === 'hi' ? currentPuzzle.instructionHi : currentPuzzle.instruction}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
              {currentPuzzle.visualItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-white border-2 border-purple-300 shadow-md flex flex-col items-center justify-center gap-2 p-2 animate-scale-in"
                >
                  <span className="text-3xl sm:text-4xl">{item.emoji}</span>
                  <span className="text-[11px] font-bold text-slate-700 truncate w-full text-center">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Option Answer Choices */}
          <div className="space-y-3">
            <div className="text-xs font-black text-slate-600 uppercase tracking-wider text-center">
              Tap the correct answer:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentPuzzle.options.map((opt) => {
                const isSelected = selectedLogicOption === opt.id;
                let btnStyle = 'bg-white border-slate-200 hover:border-purple-400 text-slate-800';

                if (isSelected) {
                  btnStyle = opt.isCorrect
                    ? 'bg-emerald-500 text-white border-emerald-600 shadow-lg scale-102 ring-4 ring-emerald-200'
                    : 'bg-rose-500 text-white border-rose-600 shadow-lg';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectLogicOption(opt.id, opt.isCorrect)}
                    className={`p-4 rounded-2xl border-3 text-center flex flex-col items-center justify-center gap-2 font-black text-sm transition-all cursor-pointer shadow-xs ${btnStyle}`}
                  >
                    <span className="text-3xl">{opt.emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tutor Feedback Box */}
          {logicSolved && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
            >
              <div className="flex items-center gap-3">
                <div className="text-4xl">{buddy.emoji}</div>
                <div>
                  <div className="font-black text-emerald-900 text-sm">{buddy.name} Says:</div>
                  <div className="text-xs text-emerald-700">
                    {language === 'ta' ? currentPuzzle.explanationTa : language === 'hi' ? currentPuzzle.explanationHi : currentPuzzle.explanation}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextLogicPuzzle}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-md cursor-pointer shrink-0"
              >
                Play Next Logic Puzzle ➡️
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
