import { motion, useInView } from "framer-motion";
import { useRef, useMemo } from "react";
import { CateringMenus, getMenuByLanguage } from "../data/items";
import CateringItemCard from "./CateringItemCard";
import type { CateringItem } from "../types";

const ScrollAnimatedCardGrid = ({ language }: { language: 'en' | 'ta' }) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: "-100px" });

  // 🧠 Determine current or upcoming event
  const { currentMenu, upcomingDate } = useMemo(() => {
    const today = new Date().toLocaleDateString('en-CA');
    const sortedMenus = [...CateringMenus].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const todayMenu = sortedMenus.find(menu => menu.date === today);
    if (todayMenu) return { currentMenu: todayMenu, upcomingDate: null };

    const upcoming = sortedMenus.find(menu => new Date(menu.date) > new Date(today));
    return { currentMenu: null, upcomingDate: upcoming?.date || null };
  }, []);

  // 🍽️ Convert menu object into array of CateringItem objects with language support
  const itemsArray: CateringItem[] = useMemo(() => {
    if (!currentMenu) return [];
    
    // Get menu in selected language
    const menuInLanguage = getMenuByLanguage(currentMenu, language);
    
    const items: CateringItem[] = [];
    Object.entries(menuInLanguage.menu).forEach(([category, names]) => {
      names.forEach((name, idx) => {
        items.push({
          id: `${category}-${idx}`,
          name,
          category,
          description: "",
        });
      });
    });

    // 💬 Add WhatsApp contact card at the end with language support
    items.push({
      id: "whatsapp-contact",
      name: language === 'en' 
        ? "Have questions? Message us on WhatsApp" 
        : "கேள்விகள் உள்ளனவா? WhatsApp-ல் செய்தி அனுப்புங்கள்",
      category: language === 'en' ? "Contact" : "தொடர்பு",
      description: language === 'en' 
        ? "Tap below to reach us instantly!" 
        : "உடனடியாக தொடர்பு கொள்ள கீழே தட்டுங்கள்!",
    });

    return items;
  }, [currentMenu, language]);

  return (
    <motion.div
      ref={gridRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.15 } },
      }}
      className="max-w-6xl mx-auto px-4"
    >
      {currentMenu ? (
        // ✅ Show menu grid
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {itemsArray.map((item, index) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] },
                },
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {item.id === "whatsapp-contact" ? (
                <a
                  href="https://wa.me/919845222522?text=Hello%2C%20I%20want%20to%20inquire%20about%20the%20menu!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-green-500 hover:bg-green-600 text-white text-center px-6 py-10 rounded-lg font-semibold text-lg shadow-md transition-all duration-300"
                >
                  {language === 'en' ? "💬 Message Us on WhatsApp" : "💬 WhatsApp-ல் செய்தி அனுப்புங்கள்"}
                </a>
              ) : (
                <CateringItemCard item={item} index={index} language={language} />
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        // 🚀 Show upcoming event message with language support
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center py-20"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
            {language === 'en' ? "🍽️ No Event Today" : "🍽️ இன்று நிகழ்வு இல்லை"}
          </h2>
          <p className="text-lg text-gray-600">
            {language === 'en' ? "Our next event is on " : "அடுத்த நிகழ்வு "}
            <span className="font-semibold text-green-600">
              {upcomingDate
                ? new Date(upcomingDate).toLocaleDateString(language === 'en' ? "en-IN" : "ta-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : language === 'en' ? "TBA" : "அறிவிக்கப்படும்"}
            </span>
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ScrollAnimatedCardGrid;