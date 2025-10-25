import type { CateringMenu } from "../types";

// Tamil translations for the menu
export const tamilMenuTranslations: Record<string, string> = {
  "Golden yellow kiwi": "தங்க மஞ்சள் கிவி",
  "Australian grapes": "ஆஸ்திரேலிய திராட்சை",
  "American cherry": "அமெரிக்க சேரி",
  "Thai mini pineapple": "தாய் சிறிய அன்னாசி",
  "Crunch pears": "கிரஞ்ச் பேர்ஸ்",
  "Brazilian green grapes": "பிரேசிலிய பச்சை திராட்சை",
  "Bangarpet Paani Puri": "பங்கார்பேட் பானி பூரி",
  "Kangan Chat": "கங்கன் சாட்",
  "Dahi Kumcha": "தயி கும்சா",
  "Mulbagal Masala Dosa + Md Chutney": "முல்பாகல் மசாலா தோசை + மிட்டி சட்னி",
  "Onion Uthappa (M.D)+Chutney": "வெங்காய உத்தப்பம் + சட்னி",
  "Neer Dosa With Kayi Hoorna": "நீர் தோசை காயி ஹூர்ணாவுடன்",
  "Motor Dosa With Green Chutney": "மொட்டார் தோசை பச்சை சட்னியுடன்",
  "Andhra Pesarattu +Shunti Chutney": "ஆந்திர பெசரட்டு + சுண்டி சட்னி",
  "American Corn Rava Idly + Veg Sagoo": "அமெரிக்க கார்ன் ரவை இட்லி + காய்கறி சாகூ",
  "Tamilnadu Sambar in Cups": "தமிழ்நாடு சாம்பார் கப்-இல்",
  "DELHI BREAD KULCHA": "டெல்லி பிரெட் குல்சா",
  "Pulkha": "புல்கா",
  "Veg Hyderabadi": "வெஜ் ஹைதராபாதி",
  "Chole Masala": "சோலை மசாலா",
  "Baby Corn Satte": "பேபி கார்ன் சாட்டே",
  "Spanish chilly paneer manchoorian": "ஸ்பானிஷ் சில்லி பனீர் மஞ்சூரியன்",
  "Veg Biriyani": "வெஜ் பிரியாணி",
  "Raitha": "ரைதா",
  "White Rice": "வெள்ளை சாதம்",
  "Rasam": "ரசம்",
  "Assorted papad counter": "விதவிதமான பப்பட் கவுண்டர்",
  "Curds": "தயிர்",
  "Sugar Free Barfi": "சுகர் ஃப்ரீ பர்ஃபி",
  "Blueberry katli": "புளூபெரி கட்ட்லி",
  "Guava roll": "கொய்யா ரோல்",
  "Litchi Golden Katori": "லிச்சி கோல்டன் கோட்டோரி",
  "Rasagulla Paddu": "ரசகுள்ளா பட்டூ",
  "Dry Fruit Manchuri": "ட்ரை ஃப்ரூட் மஞ்சூரி",
  "Cold stone varieties": "கோல்ட் ஸ்டோன் வகைகள்",
  // 27th Oct Muhurtham Lunch
  "Ade Payasam": "அதே பயசம்",
  "Peni + Badam Milk": "பேனி + பாதாம் பால்",
  "Strawberry Jelly Roll": "ஸ்ட்ராபெர்ரி ஜெல்லி ரோல்",
  "Salt": "உப்பு",
  "Fresh Mix Veg Pickle": "புதிய கலவை காய்கறி ஊறுகாய்",
  "Mix Molake Kosambari": "மிக்ஸ் மொலகே கோசாம்பரி",
  "Ring Kodabele Kosambari": "ரிங் கோடபெளலை கோசாம்பரி",
  "Aloo Vepudi": "உருளைக்கிழங்கு வெப்புடி",
  "Thondekai Cashew Palya": "தொண்டைக்காய் காசு பாள்யா",
  "Thovve": "தோவ்வே",
  "Pineapple Gojju": "அன்னாசி கொஜ்ஜு",
  "Masala Vada": "மசாலா வடை",
  "Rachina Roti": "ராசினா ரொட்டி",
  "Ennegai": "என்னைகை",
  "Pudina Ghee Rice": "புதினா நெய் சாதம்",
  "Drumstick Sambar": "முருங்கைக்காய் சாம்பார்",
  "Majjige Huli": "மஜ்ஜிகே ஹுளி",
  "Curd Chilly": "தயிர் மிளகாய்",
  "Coriander Rasam": "கோத்துமீர்ரசம்",
  "Happala": "ஹப்பலா",
  "Digestive Drink – Amla Drink": "ஜீரணநீர் – நெல்லி பானம்",
  "Maghai Paan": "மகாய் பான்",
  "Fresh Seetaphal Kulfi Slice": "புதிய சீட்டாபல் குல்ஃபி துண்டு",
};

// Tamil translations for wedding names and events
export const tamilWeddingTranslations: Record<string, string> = {
  "M.Obli Surya Prakash & S. S. Jaya Aarthi": "எம்.ஒப்ளி சூர்யா பிரகாஷ் & எஸ். எஸ். ஜெயா ஆர்த்தி",
  "Dinner Buffet": "இரவு உணவு பூஃபே",
  "Muhurtham Lunch": "முகூர்த்தம் மதிய உணவு"
};

export const CateringMenus: CateringMenu[] = [
  {
    weddingName: "M.Obli Surya Prakash & S. S. Jaya Aarthi",
    date: "2025-10-26",
    event: "Dinner Buffet",
    menu: {
      "Exotic Fruits Counter": [
        "Golden yellow kiwi",
        "Australian grapes",
        "American cherry",
        "Thai mini pineapple",
        "Crunch pears",
        "Brazilian green grapes"
      ],
      "Chats": [
        "Bangarpet Paani Puri",
        "Kangan Chat",
        "Dahi Kumcha"
      ],
      "Special Dosa Counter": [
        "Mulbagal Masala Dosa + Md Chutney",
        "Onion Uthappa (M.D)+Chutney",
        "Neer Dosa With Kayi Hoorna",
        "Motor Dosa With Green Chutney",
        "Andhra Pesarattu + Shunti Chutney"
      ],
      "Idly Counter": [
        "American Corn Rava Idly + Veg Sagoo",
        "Tamilnadu Sambar in Cups"
      ],
      "North Bread & Gravies": [
        "DELHI BREAD KULCHA",
        "Pulkha",
        "Veg Hyderabadi",
        "Chole Masala"
      ],
      "Starters": [
        "Baby Corn Satte",
        "Spanish chilly paneer manchoorian"
      ],
      "Main Course": [
        "Veg Biriyani",
        "Raitha",
        "White Rice",
        "Rasam",
        "Assorted papad counter",
        "Curds"
      ],
      "Desserts": [
        "Sugar Free Barfi",
        "Blueberry katli",
        "Guava roll",
        "Litchi Golden Katori",
        "Rasagulla Paddu",
        "Dry Fruit Manchuri",
        "Cold stone varieties"
      ],
      "Paan Counter": []
    }
  },
   {
    weddingName: "M.Obli Surya Prakash & S. S. Jaya Aarthi",
    date: "2025-10-27",
    event: "Muhurtham Lunch",
    menu: {
      "Sweets": [
        "Ade Payasam",
        "Peni + Badam Milk",
        "Strawberry Jelly Roll"
      ],
      "Condiments": [
        "Salt",
        "Fresh Mix Veg Pickle"
      ],
      "Salads": [
        "Mix Molake Kosambari",
        "Ring Kodabele Kosambari"
      ],
      "Vegetable Palya": [
        "Aloo Vepudi",
        "Thondekai Cashew Palya"
      ],
      "Accompaniments": [
        "Thovve",
        "Pineapple Gojju"
      ],
      "Starters": [],
      "Main Course": [
        "Masala Vada",
        "Rachina Roti",
        "Ennegai",
        "Pudina Ghee Rice",
        "Raitha",
        "White Rice",
        "Drumstick Sambar",
        "Majjige Huli",
        "Curd Chilly",
        "Coriander Rasam",
        "Curd",
        "Happala",
        "Digestive Drink – Amla Drink"
      ],
      "Paan Counter": [
        "Maghai Paan"
      ],
      "Desserts": [
        "Fresh Seetaphal Kulfi Slice"
      ]
    }
  }
];


// Helper function to get menu based on language
export function getMenuByLanguage(menu: CateringMenu, language: "en" | "ta") {
  if (language === "en") return menu;
  
  // Tamil translation
  const tamilMenu = { 
    ...menu, 
    weddingName: tamilWeddingTranslations[menu.weddingName] || menu.weddingName,
    event: tamilWeddingTranslations[menu.event] || menu.event,
    menu: {} as typeof menu.menu 
  };
  
  for (const section in menu.menu) {
    tamilMenu.menu[section] = menu.menu[section].map(
      (item) => tamilMenuTranslations[item] || item
    );
  }
  return tamilMenu;
}