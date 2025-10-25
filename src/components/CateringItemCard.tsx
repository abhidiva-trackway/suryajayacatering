import { motion } from 'framer-motion';
import type { CateringItem } from '../types';

interface CateringItemCardProps {
  item: CateringItem;
  index: number;
  language: 'en' | 'ta';
}

const CateringItemCard = ({ item, index, language }: CateringItemCardProps) => {
  const direction = index % 2 === 0 ? -1 : 1;
  
  const categoryIcons = {
    "welcome drink": "🥂",
    "starters": "🍢",
    "chats": "🥙",
    "live continental counter": "🍕",
    "live barbeque counter": "🔥",
    "beverage counter": "🥤",
    "soups": "🍲",
    "north breads & gravies": "🍞",
    "live dal counter": "🫘",
    "live tawa subzi": "🥘",
    "south breads & accompaniments": "🍛",
    "main course": "🍱",
    "salads": "🥗",
    "dessert": "🍨",
    "fruits counter": "🍇",
    "sweets": "🍬",
    "condiments": "🧂",
    "vegetable palya": "🥕",
    "accompaniments": "🥄",
    "drink": "🥤",
    "paan": "🌿",
    "tambulam": "🥥",
    "contact": language === 'en' ? "📞" : "📞",
    "exotic fruits counter": "🍓",
    "special dosa counter": "🥞",
    "idly counter": "🍥",
    "north bread & gravies": "🍞"
  };

  // Tamil translations for categories
  const tamilCategories: Record<string, string> = {
    "welcome drink": "வரவேற்பு பானம்",
    "starters": "ஆரம்ப உணவுகள்",
    "chats": "சாட் உணவுகள்",
    "live continental counter": "நேரடி கான்டினென்டல் கவுண்டர்",
    "live barbeque counter": "நேரடி பார்பிக்யூ கவுண்டர்",
    "beverage counter": "பான கவுண்டர்",
    "soups": "சூப்",
    "north breads & gravies": "வட இந்திய ரொட்டிகள் & குழம்புகள்",
    "live dal counter": "நேரடி தால் கவுண்டர்",
    "live tawa subzi": "நேரடி தவா சப்ஜி",
    "south breads & accompaniments": "தென் இந்திய ரொட்டிகள் & உடன் உணவுகள்",
    "main course": "முதன்மை உணவு",
    "salads": "சாலட்",
    "dessert": "இனிப்பு",
    "fruits counter": "பழ கவுண்டர்",
    "sweets": "இனிப்புகள்",
    "condiments": "தாளிப்புகள்",
    "vegetable palya": "காய்கறி பல்யா",
    "accompaniments": "உடன் உணவுகள்",
    "drink": "பானம்",
    "paan": "பான்",
    "tambulam": "தாம்பூலம்",
    "contact": "தொடர்பு",
    "exotic fruits counter": "வினோத பழ கவுண்டர்",
    "special dosa counter": "சிறப்பு தோசை கவுண்டர்",
    "idly counter": "இட்லி கவுண்டர்",
    "north bread & gravies": "வட இந்திய ரொட்டி & குழம்புகள்"
  };

  function capitalizeWords(input: string): string {
    return input
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  const getCategoryIcon = () => {
    const lowerCategory = item.category.toLowerCase();
    //@ts-ignore
    return categoryIcons[lowerCategory] || '🍽️';
  };

  const getTranslatedCategory = () => {
    if (language === 'en') {
      return item.category;
    }
    return tamilCategories[item.category.toLowerCase()] || item.category;
  };

  // Animation variants for better performance
  const cardVariants = {
    initial: {
      x: direction * 40,
      opacity: 0,
      scale: 0.96
    },
    animate: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 15,
        delay: index * 0.05
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: '0 20px 25px -10px rgba(180, 83, 9, 0.25)',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 15,
        mass: 0.5
      }
    }
  };

  const overlayVariants = {
    initial: { opacity: 0 },
    hover: { 
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  const contentVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={cardVariants as any}
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="relative bg-gradient-to-br from-amber-50 to-white rounded-xl overflow-hidden shadow-sm border border-amber-100/50 will-change-transform"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute -right-8 -top-8 w-16 h-16 rotate-45 bg-amber-200/20"></div>
        </div>
        <div className="absolute bottom-0 left-0 w-24 h-24 overflow-hidden">
          <div className="absolute -left-12 -bottom-12 w-24 h-24 rotate-45 bg-amber-200/10"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10">
        <div className="mb-5">
          <div className="flex items-start justify-between">
            <div>
              <motion.h3 
                variants={contentVariants}
                transition={{ delay: 0.2 }}
                className={`text-2xl font-bold text-amber-900 font-serif tracking-tight ${
                  language === 'ta' ? 'font-tamil' : ''
                }`}
                style={
                  language === 'ta' 
                    ? { fontFamily: "'Noto Sans Tamil', 'Arial Unicode MS', sans-serif" }
                    : {}
                }
              >
                {capitalizeWords(item.name)}
              </motion.h3>
              <motion.div 
                className="h-[2px] bg-gradient-to-r from-amber-300 to-amber-500 rounded-full mt-2 w-12"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ 
                  delay: 0.3, 
                  duration: 0.6,
                  type: 'spring',
                  stiffness: 200,
                  damping: 15
                }}
              />
            </div>
            <motion.span 
              className="text-3xl ml-4"
              animate={{ 
                rotate: [0, 5, -5, 0],
                y: [0, -3, 0],
                transition: {
                  duration: 4,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut'
                }
              }}
            >
              {getCategoryIcon()}
            </motion.span>
          </div>
        </div>

        <motion.div 
          className="flex justify-between items-center pt-4 border-t border-amber-100/50"
          variants={contentVariants}
          transition={{ delay: 0.5 }}
        >
          <span className="text-sm font-medium text-amber-600/90 flex items-center">
            <motion.span 
              className="inline-block mr-2"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0],
                transition: {
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }
              }}
            >
              {getCategoryIcon()}
            </motion.span>
            <span 
              className="text-xs uppercase tracking-wider"
              style={
                language === 'ta' 
                  ? { 
                      fontFamily: "'Noto Sans Tamil', 'Arial Unicode MS', sans-serif",
                      textTransform: 'none',
                      letterSpacing: '0.5px'
                    } 
                  : {}
              }
            >
              {getTranslatedCategory()}
            </span>
          </span>
        </motion.div>
      </div>

      {/* Hover overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-amber-200/10 pointer-events-none"
        variants={overlayVariants as any}
        initial="initial"
      />

      {/* Language indicator badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute top-3 left-3"
      >
        <div className={`text-xs px-2 py-1 rounded-full ${
          language === 'en' 
            ? 'bg-blue-100 text-blue-800 border border-blue-200' 
            : 'bg-green-100 text-green-800 border border-green-200'
        }`}>
          {language === 'en' ? 'EN' : 'தமிழ்'}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CateringItemCard;