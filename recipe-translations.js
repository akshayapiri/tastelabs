// Recipe translations for all languages
const recipeTranslations = {
    "Fried Rice": {
        en: {
            name: "Fried Rice",
            description: "Classic Asian dish with rice, vegetables, eggs, and savory seasonings.",
            ingredients: ["rice", "eggs", "carrots", "peas", "soy sauce", "oil"],
            tip: "Use day-old cold rice for the best texture!",
            instructions: [
                "Heat oil in a large pan or wok over high heat.",
                "Scramble eggs and set aside.",
                "Add vegetables (carrots, peas) and stir-fry for 2 minutes.",
                "Add cold cooked rice and break up any clumps.",
                "Add soy sauce and mix well.",
                "Return scrambled eggs to the pan and mix.",
                "Season with salt and pepper. Serve hot."
            ]
        },
        bn: {
            name: "ভাত ভাজা",
            description: "চাল, সবজি, ডিম এবং সুস্বাদু মশলা দিয়ে তৈরি ক্লাসিক এশিয়ান খাবার।",
            ingredients: ["চাল", "ডিম", "গাজর", "মটরশুটি", "সয়া সস", "তেল"],
            tip: "সেরা টেক্সচারের জন্য একদিন পুরানো ঠান্ডা চাল ব্যবহার করুন!",
            instructions: [
                "একটি বড় প্যান বা ওকে উচ্চ তাপে তেল গরম করুন।",
                "ডিম ভেঙে রাখুন এবং আলাদা করে রাখুন।",
                "সবজি (গাজর, মটরশুটি) যোগ করুন এবং ২ মিনিটের জন্য ভাজুন।",
                "ঠান্ডা রান্না করা চাল যোগ করুন এবং যেকোনো গুচ্ছ ভেঙে দিন।",
                "সয়া সস যোগ করুন এবং ভালোভাবে মিশিয়ে নিন।",
                "ভাজা ডিম প্যানে ফিরিয়ে আনুন এবং মিশিয়ে নিন।",
                "লবণ এবং গোলমরিচ দিয়ে মশলা দিন। গরম গরম পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "फ्राइड राइस",
            description: "चावल, सब्जियां, अंडे और स्वादिष्ट मसालों के साथ क्लासिक एशियाई व्यंजन।",
            ingredients: ["चावल", "अंडे", "गाजर", "मटर", "सोया सॉस", "तेल"],
            tip: "सबसे अच्छी बनावट के लिए एक दिन पुराना ठंडा चावल उपयोग करें!",
            instructions: [
                "एक बड़े पैन या वोक में तेल को तेज आंच पर गरम करें।",
                "अंडे को तोड़ें और अलग रख दें।",
                "सब्जियां (गाजर, मटर) डालें और 2 मिनट तक भूनें।",
                "ठंडे पके हुए चावल डालें और किसी भी गांठ को तोड़ दें।",
                "सोया सॉस डालें और अच्छी तरह मिलाएं।",
                "तले हुए अंडे को पैन में वापस डालें और मिलाएं।",
                "नमक और काली मिर्च से सीज़न करें। गरमागरम परोसें।"
            ]
        },
        ta: {
            name: "வறுத்த அரிசி",
            description: "அரிசி, காய்கறிகள், முட்டைகள் மற்றும் சுவையான மசாலாக்களுடன் கூடிய கிளாசிக் ஆசிய உணவு।",
            ingredients: ["அரிசி", "முட்டைகள்", "கேரட்", "பட்டாணி", "சோயா சாஸ்", "எண்ணெய்"],
            tip: "சிறந்த அமைப்புக்கு ஒரு நாள் பழைய குளிர்ந்த அரிசியைப் பயன்படுத்துங்கள்!",
            instructions: [
                "ஒரு பெரிய பானில் அல்லது வோக்கில் எண்ணெயை உயர் வெப்பத்தில் சூடாக்கவும்।",
                "முட்டைகளை நொறுக்கி ஒதுக்கி வைக்கவும்।",
                "காய்கறிகள் (கேரட், பட்டாணி) சேர்த்து 2 நிமிடங்கள் வறுக்கவும்।",
                "குளிர்ந்த சமைத்த அரிசியை சேர்த்து எந்த குழுக்களையும் உடைக்கவும்।",
                "சோயா சாஸ் சேர்த்து நன்றாக கலக்கவும்।",
                "நொறுக்கப்பட்ட முட்டைகளை பானில் திரும்பச் சேர்த்து கலக்கவும்।",
                "உப்பு மற்றும் கருமிளகு கொண்டு சுவைக்கவும்। சூடாக பரிமாறவும்।"
            ]
        },
        te: {
            name: "వేపిన అన్నం",
            description: "బియ్యం, కూరగాయలు, గుడ్లు మరియు రుచికరమైన మసాలాలతో క్లాసిక్ ఆసియన్ వంటకం।",
            ingredients: ["బియ్యం", "గుడ్లు", "క్యారెట్", "బఠానీలు", "సోయా సాస్", "నూనె"],
            tip: "ఉత్తమమైన ఆకృతికి ఒక రోజు పాత చల్లని బియ్యాన్ని ఉపయోగించండి!",
            instructions: [
                "ఒక పెద్ద పాన్ లేదా వోక్ లో ఎత్తైన వేడికి నూనెను వేడి చేయండి।",
                "గుడ్లను గిలక్కొట్టి పక్కన పెట్టండి।",
                "కూరగాయలు (క్యారెట్, బఠానీలు) జోడించి 2 నిమిషాల పాటు వేయండి।",
                "చల్లని వేయించిన బియ్యాన్ని జోడించి ఏదైనా గుట్టలను విడదీయండి।",
                "సోయా సాస్ జోడించి బాగా కలపండి।",
                "గిలక్కొట్టిన గుడ్లను పాన్ లోకి తిరిగి జోడించి కలపండి।",
                "ఉప్పు మరియు మిరియాలతో రుచి చేయండి। వేడిగా వడ్డించండి।"
            ]
        },
        kn: {
            name: "ಬೇಯಿಸಿದ ಅಕ್ಕಿ",
            description: "ಅಕ್ಕಿ, ತರಕಾರಿಗಳು, ಮೊಟ್ಟೆಗಳು ಮತ್ತು ರುಚಿಕರವಾದ ಮಸಾಲೆಗಳೊಂದಿಗೆ ಕ್ಲಾಸಿಕ್ ಏಷ್ಯನ್ ಖಾದ್ಯ।",
            ingredients: ["ಅಕ್ಕಿ", "ಮೊಟ್ಟೆಗಳು", "ಕ್ಯಾರೆಟ್", "ಬಟಾಣಿ", "ಸೋಯಾ ಸಾಸ್", "ಎಣ್ಣೆ"],
            tip: "ಉತ್ತಮ ಟೆಕ್ಸ್ಚರ್‌ಗಾಗಿ ಒಂದು ದಿನದ ಹಳೆಯ ತಂಪಾದ ಅಕ್ಕಿಯನ್ನು ಬಳಸಿ!",
            instructions: [
                "ಒಂದು ದೊಡ್ಡ ಪ್ಯಾನ್ ಅಥವಾ ವೋಕ್‌ನಲ್ಲಿ ಎಣ್ಣೆಯನ್ನು ಹೆಚ್ಚು ಶಾಖದಲ್ಲಿ ಬಿಸಿ ಮಾಡಿ।",
                "ಮೊಟ್ಟೆಗಳನ್ನು ಮೊಟ್ಟೆ ಮಾಡಿ ಬದಿಗಿಡಿ।",
                "ತರಕಾರಿಗಳು (ಕ್ಯಾರೆಟ್, ಬಟಾಣಿ) ಸೇರಿಸಿ ಮತ್ತು 2 ನಿಮಿಷಗಳ ಕಾಲ ಬೇಯಿಸಿ।",
                "ತಂಪಾದ ಬೇಯಿಸಿದ ಅಕ್ಕಿಯನ್ನು ಸೇರಿಸಿ ಮತ್ತು ಯಾವುದೇ ಗುಂಪುಗಳನ್ನು ಮುರಿಯಿರಿ।",
                "ಸೋಯಾ ಸಾಸ್ ಸೇರಿಸಿ ಮತ್ತು ಚೆನ್ನಾಗಿ ಮಿಶ್ರಣ ಮಾಡಿ।",
                "ಮೊಟ್ಟೆ ಮಾಡಿದ ಮೊಟ್ಟೆಗಳನ್ನು ಪ್ಯಾನ್‌ಗೆ ಹಿಂತಿರುಗಿ ಮತ್ತು ಮಿಶ್ರಣ ಮಾಡಿ।",
                "ಉಪ್ಪು ಮತ್ತು ಮೆಣಸಿನಿಂದ ಸೀಸನ್ ಮಾಡಿ। ಬಿಸಿಯಾಗಿ ಬಡಿಸಿ।"
            ]
        },
        ml: {
            name: "വറുത്ത അരി",
            description: "അരി, പച്ചക്കറികൾ, മുട്ടകൾ, രുചികരമായ മസാലകൾ എന്നിവയുള്ള ക്ലാസിക് ഏഷ്യൻ വിഭവം।",
            ingredients: ["അരി", "മുട്ടകൾ", "കാരറ്റ്", "പയർ", "സോയ സോസ്", "എണ്ണ"],
            tip: "മികച്ച ടെക്സ്‌ചറിനായി ഒരു ദിവസം പഴയ തണുത്ത അരി ഉപയോഗിക്കുക!",
            instructions: [
                "ഒരു വലിയ പാൻ അല്ലെങ്കിൽ വോക്കിൽ എണ്ണ ഉയർന്ന ചൂടിൽ ചൂടാക്കുക।",
                "മുട്ടകൾ പൊട്ടിച്ച് മാറ്റി വയ്ക്കുക।",
                "പച്ചക്കറികൾ (കാരറ്റ്, പയർ) ചേർത്ത് 2 മിനിറ്റ് വറുക്കുക।",
                "തണുത്ത വേവിച്ച അരി ചേർത്ത് ഏതെങ്കിലും കൂട്ടുകളെ തകർക്കുക।",
                "സോയ സോസ് ചേർത്ത് നന്നായി കലർത്തുക।",
                "പൊട്ടിച്ച മുട്ടകൾ പാൻ‌യിലേക്ക് തിരികെ ചേർത്ത് കലർത്തുക।",
                "ഉപ്പും കുരുമുളകും ഉപയോഗിച്ച് സീസൺ ചെയ്യുക। ചൂടായി സേവിക്കുക।"
            ]
        },
        mr: {
            name: "तळलेला भात",
            description: "तांदूळ, भाज्या, अंडी आणि चवदार मसाले असलेले क्लासिक आशियाई पक्वान्न।",
            ingredients: ["तांदूळ", "अंडी", "गाजर", "वाटाणे", "सोया सॉस", "तेल"],
            tip: "सर्वोत्तम बनावटीसाठी एक दिवस जुना थंड तांदूळ वापरा!",
            instructions: [
                "मोठ्या पॅन किंवा वोकमध्ये तेल जास्त आचेवर गरम करा।",
                "अंडी फोडून बाजूला ठेवा।",
                "भाज्या (गाजर, वाटाणे) टाका आणि 2 मिनिटे परत करा।",
                "थंड शिजवलेले तांदूळ टाका आणि कोणत्याही गुच्छांना तोडा।",
                "सोया सॉस टाका आणि चांगले मिसळा।",
                "फोडलेली अंडी पॅनमध्ये परत टाका आणि मिसळा।",
                "मीठ आणि मिरपूड सह सीझन करा. गरम सर्व्ह करा।"
            ]
        },
        gu: {
            name: "તળેલું ચોખા",
            description: "ચોખા, શાકભાજી, ઇંડા અને સ્વાદિષ્ટ મસાલા સાથે ક્લાસિક એશિયન વાનગી।",
            ingredients: ["ચોખા", "ઇંડા", "ગાજર", "મટર", "સોયા સોસ", "તેલ"],
            tip: "શ્રેષ્ઠ બનાવટ માટે એક દિવસ જૂના ઠંડા ચોખા વાપરો!",
            instructions: [
                "મોટા પાન અથવા વોકમાં તેલ ઊંચા તાપમાને ગરમ કરો।",
                "ઇંડા તોડીને બાજુમાં મૂકો।",
                "શાકભાજી (ગાજર, મટર) ઉમેરો અને 2 મિનિટ માટે ફ્રાય કરો।",
                "ઠંડા રાંધેલા ચોખા ઉમેરો અને કોઈપણ ગુચ્છાં તોડી નાખો।",
                "સોયા સોસ ઉમેરો અને સારી રીતે મિક્સ કરો।",
                "તોડેલા ઇંડા પાનમાં પાછા ઉમેરો અને મિક્સ કરો।",
                "મીઠું અને મરી સાથે સીસન કરો. ગરમ સર્વ કરો।"
            ]
        },
        pa: {
            name: "ਤਲੇ ਹੋਏ ਚੌਲ",
            description: "ਚਾਵਲ, ਸਬਜ਼ੀਆਂ, ਅੰਡੇ ਅਤੇ ਸੁਆਦੀ ਮਸਾਲੇ ਨਾਲ ਕਲਾਸਿਕ ਏਸ਼ੀਆਈ ਪਕਵਾਨ।",
            ingredients: ["ਚਾਵਲ", "ਅੰਡੇ", "ਗਾਜਰ", "ਮਟਰ", "ਸੋਇਆ ਸਾਸ", "ਤੇਲ"],
            tip: "ਸਭ ਤੋਂ ਵਧੀਆ ਟੈਕਸਚਰ ਲਈ ਇੱਕ ਦਿਨ ਪੁਰਾਣਾ ਠੰਡਾ ਚਾਵਲ ਵਰਤੋ!",
            instructions: [
                "ਇੱਕ ਵੱਡੇ ਪੈਨ ਜਾਂ ਵੋਕ ਵਿੱਚ ਤੇਲ ਨੂੰ ਉੱਚੀ ਗਰਮੀ 'ਤੇ ਗਰਮ ਕਰੋ।",
                "ਅੰਡੇ ਫੋਡ ਕੇ ਪਾਸੇ ਰੱਖੋ।",
                "ਸਬਜ਼ੀਆਂ (ਗਾਜਰ, ਮਟਰ) ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ 2 ਮਿੰਟ ਲਈ ਫਰਾਈ ਕਰੋ।",
                "ਠੰਡੇ ਪਕਾਏ ਚਾਵਲ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਕਿਸੇ ਵੀ ਗੁੱਛੇ ਨੂੰ ਤੋੜੋ।",
                "ਸੋਇਆ ਸਾਸ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਕਸ ਕਰੋ।",
                "ਫੋਡੇ ਹੋਏ ਅੰਡੇ ਨੂੰ ਪੈਨ ਵਿੱਚ ਵਾਪਸ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਮਿਕਸ ਕਰੋ।",
                "ਲੂਣ ਅਤੇ ਕਾਲੀ ਮਿਰਚ ਨਾਲ ਸੀਜ਼ਨ ਕਰੋ। ਗਰਮ ਸਰਵ ਕਰੋ।"
            ]
        },
        fr: {
            name: "Riz Frit",
            description: "Plat asiatique classique avec du riz, des légumes, des œufs et des assaisonnements savoureux.",
            ingredients: ["riz", "œufs", "carottes", "petits pois", "sauce soja", "huile"],
            tip: "Utilisez du riz froid de la veille pour la meilleure texture!",
            instructions: [
                "Faites chauffer l'huile dans une grande poêle ou un wok à feu vif.",
                "Battez les œufs et réservez.",
                "Ajoutez les légumes (carottes, petits pois) et faites sauter 2 minutes.",
                "Ajoutez le riz cuit froid et cassez les grumeaux.",
                "Ajoutez la sauce soja et mélangez bien.",
                "Remettez les œufs brouillés dans la poêle et mélangez.",
                "Assaisonnez avec du sel et du poivre. Servez chaud."
            ]
        },
        es: {
            name: "Arroz Frito",
            description: "Plato asiático clásico con arroz, verduras, huevos y condimentos sabrosos.",
            ingredients: ["arroz", "huevos", "zanahorias", "guisantes", "salsa de soja", "aceite"],
            tip: "¡Usa arroz frío del día anterior para la mejor textura!",
            instructions: [
                "Calienta el aceite en una sartén grande o wok a fuego alto.",
                "Revuelve los huevos y reserva.",
                "Añade las verduras (zanahorias, guisantes) y sofríe 2 minutos.",
                "Añade el arroz cocido frío y deshaz los grumos.",
                "Añade la salsa de soja y mezcla bien.",
                "Vuelve a añadir los huevos revueltos a la sartén y mezcla.",
                "Sazona con sal y pimienta. Sirve caliente."
            ]
        },
        de: {
            name: "Gebratener Reis",
            description: "Klassisches asiatisches Gericht mit Reis, Gemüse, Eiern und würzigen Gewürzen.",
            ingredients: ["Reis", "Eier", "Karotten", "Erbsen", "Sojasoße", "Öl"],
            tip: "Verwenden Sie kalten Reis vom Vortag für die beste Textur!",
            instructions: [
                "Öl in einer großen Pfanne oder Wok bei hoher Hitze erhitzen.",
                "Eier verquirlen und beiseite stellen.",
                "Gemüse (Karotten, Erbsen) hinzufügen und 2 Minuten braten.",
                "Kalten gekochten Reis hinzufügen und Klumpen auflösen.",
                "Sojasoße hinzufügen und gut mischen.",
                "Verquirlte Eier zurück in die Pfanne geben und mischen.",
                "Mit Salz und Pfeffer würzen. Heiß servieren."
            ]
        },
        it: {
            name: "Riso Fritto",
            description: "Piatto asiatico classico con riso, verdure, uova e condimenti saporiti.",
            ingredients: ["riso", "uova", "carote", "piselli", "salsa di soia", "olio"],
            tip: "Usa riso freddo del giorno precedente per la migliore consistenza!",
            instructions: [
                "Scalda l'olio in una padella grande o wok a fuoco alto.",
                "Sbatti le uova e metti da parte.",
                "Aggiungi le verdure (carote, piselli) e fai saltare per 2 minuti.",
                "Aggiungi il riso cotto freddo e rompi eventuali grumi.",
                "Aggiungi la salsa di soia e mescola bene.",
                "Rimetti le uova strapazzate nella padella e mescola.",
                "Condisci con sale e pepe. Servi caldo."
            ]
        },
        ja: {
            name: "チャーハン",
            description: "米、野菜、卵、香ばしい調味料を使ったクラシックなアジア料理。",
            ingredients: ["米", "卵", "にんじん", "エンドウ豆", "醤油", "油"],
            tip: "最高の食感のために、前日の冷たいご飯を使用してください！",
            instructions: [
                "大きなフライパンまたは中華鍋で油を強火で熱します。",
                "卵をかき混ぜて置いておきます。",
                "野菜（にんじん、エンドウ豆）を加えて2分間炒めます。",
                "冷たいご飯を加えて塊を崩します。",
                "醤油を加えてよく混ぜます。",
                "かき混ぜた卵をフライパンに戻して混ぜます。",
                "塩とコショウで味付けします。熱いうちに提供します。"
            ]
        },
        ko: {
            name: "볶음밥",
            description: "쌀, 야채, 달걀, 맛있는 조미료로 만든 클래식 아시아 요리.",
            ingredients: ["쌀", "달걀", "당근", "완두콩", "간장", "기름"],
            tip: "최고의 질감을 위해 하루 전날의 차가운 밥을 사용하세요!",
            instructions: [
                "큰 팬이나 웍에 기름을 강불로 가열합니다.",
                "달걀을 풀어서 따로 둡니다.",
                "야채(당근, 완두콩)를 넣고 2분간 볶습니다.",
                "차가운 밥을 넣고 덩어리를 부숩니다.",
                "간장을 넣고 잘 섞습니다.",
                "풀어둔 달걀을 팬에 다시 넣고 섞습니다.",
                "소금과 후추로 간을 맞춥니다. 뜨겁게 서빙합니다."
            ]
        },
        mr: {
            name: "तळलेला भात",
            description: "तांदूळ, भाज्या, अंडी आणि चवदार मसाले असलेले क्लासिक आशियाई पक्वान्न।",
            ingredients: ["तांदूळ", "अंडी", "गाजर", "वाटाणे", "सोया सॉस", "तेल"],
            tip: "सर्वोत्तम बनावटीसाठी एक दिवस जुना थंड तांदूळ वापरा!",
            instructions: [
                "मोठ्या पॅन किंवा वोकमध्ये तेल जास्त आचेवर गरम करा।",
                "अंडी फोडून बाजूला ठेवा।",
                "भाज्या (गाजर, वाटाणे) टाका आणि 2 मिनिटे परत करा।",
                "थंड शिजवलेले तांदूळ टाका आणि कोणत्याही गुच्छांना तोडा।",
                "सोया सॉस टाका आणि चांगले मिसळा।",
                "फोडलेली अंडी पॅनमध्ये परत टाका आणि मिसळा।",
                "मीठ आणि मिरपूड सह सीझन करा. गरम सर्व्ह करा।"
            ]
        },
        gu: {
            name: "તળેલું ચોખા",
            description: "ચોખા, શાકભાજી, ઇંડા અને સ્વાદિષ્ટ મસાલા સાથે ક્લાસિક એશિયન વાનગી।",
            ingredients: ["ચોખા", "ઇંડા", "ગાજર", "મટર", "સોયા સોસ", "તેલ"],
            tip: "શ્રેષ્ઠ બનાવટ માટે એક દિવસ જૂના ઠંડા ચોખા વાપરો!",
            instructions: [
                "મોટા પાન અથવા વોકમાં તેલ ઊંચા તાપમાને ગરમ કરો।",
                "ઇંડા તોડીને બાજુમાં મૂકો।",
                "શાકભાજી (ગાજર, મટર) ઉમેરો અને 2 મિનિટ માટે ફ્રાય કરો।",
                "ઠંડા રાંધેલા ચોખા ઉમેરો અને કોઈપણ ગુચ્છાં તોડી નાખો।",
                "સોયા સોસ ઉમેરો અને સારી રીતે મિક્સ કરો।",
                "તોડેલા ઇંડા પાનમાં પાછા ઉમેરો અને મિક્સ કરો।",
                "મીઠું અને મરી સાથે સીસન કરો. ગરમ સર્વ કરો।"
            ]
        },
        pa: {
            name: "ਤਲੇ ਹੋਏ ਚੌਲ",
            description: "ਚਾਵਲ, ਸਬਜ਼ੀਆਂ, ਅੰਡੇ ਅਤੇ ਸੁਆਦੀ ਮਸਾਲੇ ਨਾਲ ਕਲਾਸਿਕ ਏਸ਼ੀਆਈ ਪਕਵਾਨ।",
            ingredients: ["ਚਾਵਲ", "ਅੰਡੇ", "ਗਾਜਰ", "ਮਟਰ", "ਸੋਇਆ ਸਾਸ", "ਤੇਲ"],
            tip: "ਸਭ ਤੋਂ ਵਧੀਆ ਟੈਕਸਚਰ ਲਈ ਇੱਕ ਦਿਨ ਪੁਰਾਣਾ ਠੰਡਾ ਚਾਵਲ ਵਰਤੋ!",
            instructions: [
                "ਇੱਕ ਵੱਡੇ ਪੈਨ ਜਾਂ ਵੋਕ ਵਿੱਚ ਤੇਲ ਨੂੰ ਉੱਚੀ ਗਰਮੀ 'ਤੇ ਗਰਮ ਕਰੋ।",
                "ਅੰਡੇ ਫੋਡ ਕੇ ਪਾਸੇ ਰੱਖੋ।",
                "ਸਬਜ਼ੀਆਂ (ਗਾਜਰ, ਮਟਰ) ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ 2 ਮਿੰਟ ਲਈ ਫਰਾਈ ਕਰੋ।",
                "ਠੰਡੇ ਪਕਾਏ ਚਾਵਲ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਕਿਸੇ ਵੀ ਗੁੱਛੇ ਨੂੰ ਤੋੜੋ।",
                "ਸੋਇਆ ਸਾਸ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਚੰਗੀ ਤਰ੍ਹਾਂ ਮਿਕਸ ਕਰੋ।",
                "ਫੋਡੇ ਹੋਏ ਅੰਡੇ ਨੂੰ ਪੈਨ ਵਿੱਚ ਵਾਪਸ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਮਿਕਸ ਕਰੋ।",
                "ਲੂਣ ਅਤੇ ਕਾਲੀ ਮਿਰਚ ਨਾਲ ਸੀਜ਼ਨ ਕਰੋ। ਗਰਮ ਸਰਵ ਕਰੋ।"
            ]
        }
    },
    "Paneer Butter Masala": {
        en: {
            name: "Paneer Butter Masala",
            description: "Creamy and rich Indian curry with paneer in a tomato-based sauce.",
            ingredients: ["paneer", "tomatoes", "onion", "cream", "spices"],
            tip: "Fry the paneer cubes first for a better texture!",
            instructions: [
                "Heat oil in a pan and fry paneer cubes until golden brown. Set aside.",
                "In the same pan, sauté onions until translucent.",
                "Add tomatoes and cook until soft and mushy.",
                "Add spices (turmeric, red chili powder, garam masala) and cook for 2 minutes.",
                "Blend the mixture into a smooth paste.",
                "Return to pan, add cream and bring to a gentle simmer.",
                "Add fried paneer cubes and cook for 5 minutes.",
                "Garnish with fresh cilantro and serve hot with naan or rice."
            ]
        },
        bn: {
            name: "পনির বাটার মশলা",
            description: "টমেটো-ভিত্তিক সসে পনির সহ ক্রিমি এবং সমৃদ্ধ ভারতীয় তরকারি।",
            ingredients: ["পনির", "টমেটো", "পেঁয়াজ", "ক্রিম", "মশলা"],
            tip: "ভাল টেক্সচারের জন্য প্রথমে পনিরের কিউবগুলি ভাজুন!",
            instructions: [
                "একটি প্যানে তেল গরম করুন এবং পনিরের কিউবগুলি সোনালি বাদামী হওয়া পর্যন্ত ভাজুন। পাশে রাখুন।",
                "একই প্যানে পেঁয়াজ স্বচ্ছ হওয়া পর্যন্ত ভাজুন।",
                "টমেটো যোগ করুন এবং নরম এবং মশলাদার হওয়া পর্যন্ত রান্না করুন।",
                "মশলা (হলুদ, লাল মরিচ গুঁড়ো, গরম মসলা) যোগ করুন এবং ২ মিনিট রান্না করুন।",
                "মিশ্রণটি একটি মসৃণ পেস্টে ব্লেন্ড করুন।",
                "প্যানে ফিরে যান, ক্রিম যোগ করুন এবং একটি মৃদু ফুটন্ত অবস্থায় আনুন।",
                "ভাজা পনিরের কিউব যোগ করুন এবং ৫ মিনিট রান্না করুন।",
                "তাজা ধনিয়া দিয়ে সাজিয়ে গরম গরম নান বা ভাতের সাথে পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "पनीर बटर मसाला",
            description: "टमाटर-आधारित सॉस में पनीर के साथ मलाईदार और समृद्ध भारतीय करी।",
            ingredients: ["पनीर", "टमाटर", "प्याज", "क्रीम", "मसाले"],
            tip: "बेहतर बनावट के लिए पहले पनीर के क्यूब्स को भूनें!",
            instructions: [
                "एक पैन में तेल गरम करें और पनीर के क्यूब्स को सुनहरा भूरा होने तक भूनें। अलग रख दें।",
                "उसी पैन में, प्याज को पारदर्शी होने तक भूनें।",
                "टमाटर डालें और नरम और मसीले होने तक पकाएं।",
                "मसाले (हल्दी, लाल मिर्च पाउडर, गरम मसाला) डालें और 2 मिनट तक पकाएं।",
                "मिश्रण को एक चिकनी पेस्ट में ब्लेंड करें।",
                "पैन में वापस आएं, क्रीम डालें और हल्की उबाल आने दें।",
                "भुने हुए पनीर के क्यूब्स डालें और 5 मिनट तक पकाएं।",
                "ताजा धनिया से गार्निश करें और नान या चावल के साथ गरमागरम परोसें।"
            ]
        },
        ta: {
            name: "பன்னீர் பட்டர் மசாலா",
            description: "தக்காளி சாஸில் பன்னீருடன் கூடிய கிரீமி மற்றும் பணக்கார இந்திய கறி।",
            ingredients: ["பன்னீர்", "தக்காளி", "வெங்காயம்", "கிரீம்", "மசாலா"],
            tip: "சிறந்த அமைப்புக்கு முதலில் பன்னீர் க்யூப்களை வறுக்கவும்!",
            instructions: [
                "ஒரு பானில் எண்ணெயை சூடாக்கி பன்னீர் க்யூப்களை பொன்னிறமாக வறுக்கவும்। ஒதுக்கி வைக்கவும்।",
                "அதே பானில், வெங்காயங்களை வெளுத்துவரும் வரை வறுக்கவும்।",
                "தக்காளிகளை சேர்த்து மென்மையாகவும் மசியும் வரை சமைக்கவும்।",
                "மசாலாக்கள் (மஞ்சள், சிவப்பு மிளகாய் பொடி, கரம் மசாலா) சேர்த்து 2 நிமிடங்கள் சமைக்கவும்।",
                "மিশ্রத்தை மென்மையான பேஸ்ட்டாக பிளெண்ட் செய்யவும்।",
                "பானுக்கு திரும்பி, கிரீம் சேர்த்து மென்மையான கொதிப்புக்கு கொண்டு வரவும்।",
                "வறுத்த பன்னீர் க்யூப்களை சேர்த்து 5 நிமிடங்கள் சமைக்கவும்।",
                "புதிய கொத்தமல்லி கொண்டு அலங்கரித்து நான் அல்லது சோற்றுடன் சூடாக பரிமாறவும்।"
            ]
        },
        te: {
            name: "పనీర్ బట్టర్ మసాలా",
            description: "టమాటో-ఆధారిత సాస్‌లో పనీర్‌తో కూడిన క్రీమీ మరియు సమృద్ధ భారతీయ కర్రీ।",
            ingredients: ["పనీర్", "టమాటోలు", "ఉల్లిపాయ", "క్రీమ్", "మసాలా"],
            tip: "ఉత్తమమైన ఆకృతికి మొదట పనీర్ క్యూబ్‌లను వేయండి!",
            instructions: [
                "ఒక పాన్‌లో నూనెను వేడి చేసి పనీర్ క్యూబ్‌లను బంగారు గోధుమ రంగు వరకు వేయండి। పక్కన పెట్టండి।",
                "అదే పాన్‌లో, ఉల్లిపాయలను పారదర్శకంగా వేయండి।",
                "టమాటోలను జోడించి మృదువుగా మరియు మశూలి వరకు వండండి।",
                "మసాలా (పసుపు, ఎరుపు మిరప పొడి, గరం మసాలా) జోడించి 2 నిమిషాల పాటు వండండి।",
                "మిశ్రమాన్ని మృదువైన పేస్ట్‌గా బ్లెండ్ చేయండి।",
                "పాన్‌కు తిరిగి వచ్చి, క్రీమ్ జోడించి మృదువైన మరుగుతున్న స్థితికి తీసుకురండి।",
                "వేయించిన పనీర్ క్యూబ్‌లను జోడించి 5 నిమిషాల పాటు వండండి।",
                "తాజా కొత్తిమీరతో అలంకరించి నాన్ లేదా బియ్యంతో వేడిగా వడ్డించండి।"
            ]
        },
        kn: {
            name: "ಪನೀರ್ ಬಟರ್ ಮಸಾಲಾ",
            description: "ಟೊಮೆಟೊ-ಆಧಾರಿತ ಸಾಸ್‌ನಲ್ಲಿ ಪನೀರ್‌ನೊಂದಿಗೆ ಕ್ರೀಮಿ ಮತ್ತು ಸಮೃದ್ಧ ಭಾರತೀಯ ಕರ್ರಿ।",
            ingredients: ["ಪನೀರ್", "ಟೊಮೆಟೊಗಳು", "ಈರುಳ್ಳಿ", "ಕ್ರೀಮ್", "ಮಸಾಲೆಗಳು"],
            tip: "ಉತ್ತಮ ಟೆಕ್ಸ್ಚರ್‌ಗಾಗಿ ಮೊದಲು ಪನೀರ್ ಕ್ಯೂಬ್‌ಗಳನ್ನು ಹುರಿಯಿರಿ!",
            instructions: [
                "ಒಂದು ಪ್ಯಾನ್‌ನಲ್ಲಿ ಎಣ್ಣೆಯನ್ನು ಬಿಸಿ ಮಾಡಿ ಪನೀರ್ ಕ್ಯೂಬ್‌ಗಳನ್ನು ಚಿನ್ನದ ಬಣ್ಣಕ್ಕೆ ಹುರಿಯಿರಿ। ಬದಿಗಿಡಿ।",
                "ಅದೇ ಪ್ಯಾನ್‌ನಲ್ಲಿ, ಈರುಳ್ಳಿಗಳನ್ನು ಪಾರದರ್ಶಕವಾಗುವವರೆಗೆ ಹುರಿಯಿರಿ।",
                "ಟೊಮೆಟೊಗಳನ್ನು ಸೇರಿಸಿ ಮೃದುವಾಗಿ ಮತ್ತು ಮಶೂಲಿ ವರೆಗೆ ಬೇಯಿಸಿ।",
                "ಮಸಾಲೆಗಳು (ಹಳದಿ, ಕೆಂಪು ಮೆಣಸಿನ ಪುಡಿ, ಗರಂ ಮಸಾಲಾ) ಸೇರಿಸಿ 2 ನಿಮಿಷಗಳ ಕಾಲ ಬೇಯಿಸಿ।",
                "ಮಿಶ್ರಣವನ್ನು ಮೃದುವಾದ ಪೇಸ್ಟ್‌ಗೆ ಬ್ಲೆಂಡ್ ಮಾಡಿ।",
                "ಪ್ಯಾನ್‌ಗೆ ಹಿಂತಿರುಗಿ, ಕ್ರೀಮ್ ಸೇರಿಸಿ ಮತ್ತು ಮೃದುವಾದ ಕುದಿಯುವ ಸ್ಥಿತಿಗೆ ತರಿ।",
                "ಹುರಿದ ಪನೀರ್ ಕ್ಯೂಬ್‌ಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತು 5 ನಿಮಿಷಗಳ ಕಾಲ ಬೇಯಿಸಿ।",
                "ತಾಜಾ ಕೊತ್ತಂಬರಿ ಹೂವಿನಿಂದ ಅಲಂಕರಿಸಿ ನಾನ್ ಅಥವಾ ಅಕ್ಕಿಯೊಂದಿಗೆ ಬಿಸಿಯಾಗಿ ಬಡಿಸಿ।"
            ]
        },
        ml: {
            name: "പനീർ ബട്ടർ മസാല",
            description: "തക്കാളി-ആധാരമാക്കിയ സോസിൽ പനീറിനൊപ്പം ക്രീമിയും സമ്പന്നമായ ഇന്ത്യൻ കറി।",
            ingredients: ["പനീർ", "തക്കാളി", "ഉള്ളി", "ക്രീം", "മസാലകൾ"],
            tip: "മികച്ച ടെക്സ്‌ചറിനായി ആദ്യം പനീർ ക്യൂബുകൾ വറുക്കുക!",
            instructions: [
                "ഒരു പാൻ‌യിൽ എണ്ണ ചൂടാക്കി പനീർ ക്യൂബുകൾ ഗോൾഡൻ തവിട്ട് വരെ വറുക്കുക। മാറ്റി വയ്ക്കുക।",
                "അതേ പാൻ‌യിൽ, ഉള്ളികൾ അർദ്ധസുതാര്യമാകുന്നതുവരെ വറുക്കുക।",
                "തക്കാളി ചേർത്ത് മൃദുവും മശൂലിയും ആകുന്നതുവരെ വേവിക്കുക।",
                "മസാലകൾ (മഞ്ഞൾ, ചുവന്ന മുളക് പൊടി, ഗരം മസാല) ചേർത്ത് 2 മിനിറ്റ് വേവിക്കുക।",
                "മിശ്രണം മൃദുവായ പേസ്റ്റാക്കി ബ്ലെൻഡ് ചെയ്യുക।",
                "പാൻ‌യിലേക്ക് തിരികെ എത്തി, ക്രീം ചേർത്ത് മൃദുവായ തിളപ്പിക്കലിലേക്ക് കൊണ്ടുവരിക।",
                "വറുത്ത പനീർ ക്യൂബുകൾ ചേർത്ത് 5 മിനിറ്റ് വേവിക്കുക।",
                "പുതിയ കൊത്തമ്പുളി ഉപയോഗിച്ച് അലങ്കരിച്ച് നാൻ അല്ലെങ്കിൽ അരി ഉപയോഗിച്ച് ചൂടായി സേവിക്കുക।"
            ]
        },
        mr: {
            name: "पनीर बटर मसाला",
            description: "टोमॅटो-आधारित सॉसमध्ये पनीरसह क्रीमी आणि समृद्ध भारतीय करी।",
            ingredients: ["पनीर", "टोमॅटो", "कांदा", "मलई", "मसाले"],
            tip: "चांगल्या बनावटीसाठी प्रथम पनीरचे क्यूब्स परत करा!",
            instructions: [
                "पॅनमध्ये तेल गरम करा आणि पनीरचे क्यूब्स सोनेरी तपकिरी होईपर्यंत परत करा. बाजूला ठेवा।",
                "त्याच पॅनमध्ये, कांदा पारदर्शक होईपर्यंत परत करा।",
                "टोमॅटो टाका आणि मऊ आणि मशूली होईपर्यंत शिजवा।",
                "मसाले (हळद, लाल मिरची पूड, गरम मसाला) टाका आणि 2 मिनिटे शिजवा।",
                "मिश्रण एक गुळगुळीत पेस्टमध्ये ब्लेंड करा।",
                "पॅनकडे परत या, मलई टाका आणि हलके उकळण्यास आणा।",
                "तळलेले पनीरचे क्यूब्स टाका आणि 5 मिनिटे शिजवा।",
                "ताज्या कोथंबीरने सजवा आणि नान किंवा तांदूळसह गरम सर्व्ह करा।"
            ]
        },
        gu: {
            name: "પનીર બટર મસાલા",
            description: "ટમેટા-આધારિત સોસમાં પનીર સાથે ક્રીમી અને સમૃદ્ધ ભારતીય કરી।",
            ingredients: ["પનીર", "ટમેટા", "ડુંગળી", "ક્રીમ", "મસાલા"],
            tip: "શ્રેષ્ઠ બનાવટ માટે પહેલા પનીરના ક્યુબ્સ ફ્રાય કરો!",
            instructions: [
                "પાનમાં તેલ ગરમ કરો અને પનીરના ક્યુબ્સને સોનેરી ભૂરા રંગ સુધી ફ્રાય કરો. બાજુમાં મૂકો।",
                "તે જ પાનમાં, ડુંગળીને અર્ધપારદર્શક થાય ત્યાં સુધી ફ્રાય કરો।",
                "ટમેટા ઉમેરો અને મળમળીતા અને મશૂલી થાય ત્યાં સુધી રાંધો।",
                "મસાલા (હળદર, લાલ મરચાં પાવડર, ગરમ મસાલા) ઉમેરો અને 2 મિનિટ રાંધો।",
                "મિશ્રણને સરળ પેસ્ટમાં બ્લેન્ડ કરો।",
                "પાન પર પાછા આવો, ક્રીમ ઉમેરો અને હળવા ઉકાળવા આવો।",
                "ફ્રાય કરેલા પનીરના ક્યુબ્સ ઉમેરો અને 5 મિનિટ રાંધો।",
                "તાજા ધાણા જીરુથી સજાવો અને નાન અથવા ચોખા સાથે ગરમ સર્વ કરો।"
            ]
        },
        pa: {
            name: "ਪਨੀਰ ਬਟਰ ਮਸਾਲਾ",
            description: "ਟਮਾਟਰ-ਅਧਾਰਿਤ ਸਾਸ ਵਿੱਚ ਪਨੀਰ ਦੇ ਨਾਲ ਕਰੀਮੀ ਅਤੇ ਅਮੀਰ ਭਾਰਤੀ ਕਰੀ।",
            ingredients: ["ਪਨੀਰ", "ਟਮਾਟਰ", "ਪਿਆਜ਼", "ਕਰੀਮ", "ਮਸਾਲੇ"],
            tip: "ਬਿਹਤਰ ਟੈਕਸਚਰ ਲਈ ਪਹਿਲਾਂ ਪਨੀਰ ਦੇ ਕਿਊਬਸ ਫਰਾਈ ਕਰੋ!",
            instructions: [
                "ਇੱਕ ਪੈਨ ਵਿੱਚ ਤੇਲ ਗਰਮ ਕਰੋ ਅਤੇ ਪਨੀਰ ਦੇ ਕਿਊਬਸ ਨੂੰ ਸੋਨੇਰਾ ਭੂਰਾ ਰੰਗ ਹੋਣ ਤੱਕ ਫਰਾਈ ਕਰੋ। ਪਾਸੇ ਰੱਖੋ।",
                "ਉਸੇ ਪੈਨ ਵਿੱਚ, ਪਿਆਜ਼ ਨੂੰ ਅਰਧ-ਪਾਰਦਰਸ਼ੀ ਹੋਣ ਤੱਕ ਫਰਾਈ ਕਰੋ।",
                "ਟਮਾਟਰ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਨਰਮ ਅਤੇ ਮਸ਼ੂਲੀ ਹੋਣ ਤੱਕ ਪਕਾਓ।",
                "ਮਸਾਲੇ (ਹਲਦੀ, ਲਾਲ ਮਿਰਚ ਪਾਊਡਰ, ਗਰਮ ਮਸਾਲਾ) ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ 2 ਮਿੰਟ ਪਕਾਓ।",
                "ਮਿਸ਼ਰਣ ਨੂੰ ਇੱਕ ਸੁਚੱਜੀ ਪੇਸਟ ਵਿੱਚ ਬਲੈਂਡ ਕਰੋ।",
                "ਪੈਨ ਵਿੱਚ ਵਾਪਸ ਆਓ, ਕਰੀਮ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਹਲਕੇ ਉਬਾਲੇ ਲਿਆਓ।",
                "ਫਰਾਈ ਕੀਤੇ ਪਨੀਰ ਦੇ ਕਿਊਬਸ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ 5 ਮਿੰਟ ਪਕਾਓ।",
                "ਤਾਜ਼ੇ ਧਨੀਆ ਨਾਲ ਗਾਰਨਿਸ਼ ਕਰੋ ਅਤੇ ਨਾਨ ਜਾਂ ਚਾਵਲ ਦੇ ਨਾਲ ਗਰਮ ਸਰਵ ਕਰੋ।"
            ]
        },
        fr: {
            name: "Paneer au Beurre Masala",
            description: "Curry indien crémeux et riche avec du paneer dans une sauce à base de tomates.",
            ingredients: ["paneer", "tomates", "oignon", "crème", "épices"],
            tip: "Faites d'abord frire les cubes de paneer pour une meilleure texture!",
            instructions: [
                "Chauffez l'huile dans une poêle et faites frire les cubes de paneer jusqu'à ce qu'ils soient dorés. Réservez.",
                "Dans la même poêle, faites revenir les oignons jusqu'à ce qu'ils soient translucides.",
                "Ajoutez les tomates et faites cuire jusqu'à ce qu'elles soient molles et réduites en purée.",
                "Ajoutez les épices (curcuma, poudre de piment rouge, garam masala) et faites cuire 2 minutes.",
                "Mixez le mélange en une pâte lisse.",
                "Remettez dans la poêle, ajoutez la crème et portez à ébullition douce.",
                "Ajoutez les cubes de paneer frits et faites cuire 5 minutes.",
                "Garnissez de coriandre fraîche et servez chaud avec du naan ou du riz."
            ]
        },
        es: {
            name: "Paneer Mantequilla Masala",
            description: "Curry indio cremoso y rico con paneer en una salsa a base de tomate.",
            ingredients: ["paneer", "tomates", "cebolla", "nata", "especias"],
            tip: "¡Fríe primero los cubos de paneer para una mejor textura!",
            instructions: [
                "Calienta aceite en una sartén y fríe los cubos de paneer hasta que estén dorados. Reserva.",
                "En la misma sartén, saltea las cebollas hasta que estén translúcidas.",
                "Añade los tomates y cocina hasta que estén blandos y reducidos a puré.",
                "Añade las especias (cúrcuma, pimentón rojo, garam masala) y cocina 2 minutos.",
                "Tritura la mezcla hasta obtener una pasta suave.",
                "Vuelve a la sartén, añade la nata y lleva a fuego lento.",
                "Añade los cubos de paneer fritos y cocina 5 minutos.",
                "Adorna con cilantro fresco y sirve caliente con naan o arroz."
            ]
        },
        de: {
            name: "Paneer Butter Masala",
            description: "Cremiges und reiches indisches Curry mit Paneer in einer tomatenbasierten Soße.",
            ingredients: ["Paneer", "Tomaten", "Zwiebel", "Sahne", "Gewürze"],
            tip: "Braten Sie zuerst die Paneer-Würfel für eine bessere Textur!",
            instructions: [
                "Erhitzen Sie Öl in einer Pfanne und braten Sie die Paneer-Würfel goldbraun. Beiseite stellen.",
                "In derselben Pfanne Zwiebeln anbraten, bis sie durchscheinend sind.",
                "Tomaten hinzufügen und kochen, bis sie weich und matschig sind.",
                "Gewürze (Kurkuma, rotes Chilipulver, Garam Masala) hinzufügen und 2 Minuten kochen.",
                "Die Mischung zu einer glatten Paste mixen.",
                "Zurück in die Pfanne, Sahne hinzufügen und zum Kochen bringen.",
                "Gebratene Paneer-Würfel hinzufügen und 5 Minuten kochen.",
                "Mit frischem Koriander garnieren und heiß mit Naan oder Reis servieren."
            ]
        },
        it: {
            name: "Paneer Burro Masala",
            description: "Curry indiano cremoso e ricco con paneer in una salsa a base di pomodoro.",
            ingredients: ["paneer", "pomodori", "cipolla", "panna", "spezie"],
            tip: "Friggi prima i cubetti di paneer per una migliore consistenza!",
            instructions: [
                "Scalda l'olio in una padella e friggi i cubetti di paneer fino a dorarli. Metti da parte.",
                "Nella stessa padella, fai appassire le cipolle fino a renderle traslucide.",
                "Aggiungi i pomodori e cuoci fino a renderli morbidi e ridotti in poltiglia.",
                "Aggiungi le spezie (curcuma, peperoncino rosso in polvere, garam masala) e cuoci 2 minuti.",
                "Frulla il composto in una pasta liscia.",
                "Torna nella padella, aggiungi la panna e porta a ebollizione dolce.",
                "Aggiungi i cubetti di paneer fritti e cuoci 5 minuti.",
                "Guarnisci con coriandolo fresco e servi caldo con naan o riso."
            ]
        },
        ja: {
            name: "パニールバターマサラ",
            description: "トマトベースのソースでパニールを使ったクリーミーで豊かなインドカレー。",
            ingredients: ["パニール", "トマト", "玉ねぎ", "クリーム", "スパイス"],
            tip: "より良い食感のために、まずパニールのキューブを揚げてください！",
            instructions: [
                "フライパンに油を熱し、パニールのキューブを黄金色になるまで揚げます。置いておきます。",
                "同じフライパンで、玉ねぎを半透明になるまで炒めます。",
                "トマトを加えて柔らかくマッシュ状になるまで調理します。",
                "スパイス（ターメリック、赤唐辛子パウダー、ガラムマサラ）を加えて2分調理します。",
                "混合物を滑らかなペーストにブレンドします。",
                "フライパンに戻し、クリームを加えて軽く沸騰させます。",
                "揚げたパニールのキューブを加えて5分調理します。",
                "新鮮なコリアンダーで飾り、ナーンまたはご飯と一緒に温かく提供します。"
            ]
        },
        ko: {
            name: "파니르 버터 마살라",
            description: "토마토 기반 소스에 파니르를 넣은 크리미하고 풍부한 인도 카레.",
            ingredients: ["파니르", "토마토", "양파", "크림", "향신료"],
            tip: "더 나은 질감을 위해 먼저 파니르 큐브를 튀기세요!",
            instructions: [
                "팬에 기름을 데우고 파니르 큐브를 금색이 될 때까지 튀깁니다。 따로 둡니다。",
                "같은 팬에서 양파를 반투명해질 때까지 볶습니다。",
                "토마토를 넣고 부드럽고 으깨질 때까지 요리합니다。",
                "향신료(강황, 고춧가루, 가람 마살라)를 넣고 2분간 요리합니다。",
                "혼합물을 부드러운 페이스트로 블렌드합니다。",
                "팬에 다시 넣고, 크림을 넣어 부드럽게 끓입니다。",
                "튀긴 파니르 큐브를 넣고 5분간 요리합니다。",
                "신선한 코리앤더로 장식하고 난 또는 밥과 함께 뜨겁게 서빙합니다。"
            ]
        }
    },
    "Lemon Rice": {
        en: {
            name: "Lemon Rice",
            description: "Tangy and aromatic South Indian rice dish with lemon and spices.",
            ingredients: ["rice", "lemon", "oil", "mustard seeds", "curry leaves"],
            tip: "Add lemon juice at the end to preserve its fresh flavor!",
            instructions: [
                "Cook rice and let it cool completely.",
                "Heat oil in a pan and add mustard seeds. Let them pop.",
                "Add curry leaves, peanuts, and green chilies. Sauté for 2 minutes.",
                "Add turmeric powder and mix well.",
                "Add the cooled rice and mix gently to coat with spices.",
                "Add salt and lemon juice. Mix well.",
                "Garnish with fresh cilantro and serve hot."
            ]
        },
        bn: {
            name: "লেবু ভাত",
            description: "লেবু এবং মশলা দিয়ে তৈরি ট্যানজি এবং সুগন্ধযুক্ত দক্ষিণ ভারতীয় ভাতের খাবার।",
            ingredients: ["ভাত", "লেবু", "তেল", "সরিষা", "কারি পাতা"],
            tip: "তার তাজা স্বাদ সংরক্ষণ করতে শেষে লেবুর রস যোগ করুন!",
            instructions: [
                "ভাত রান্না করুন এবং সম্পূর্ণ ঠান্ডা হতে দিন।",
                "একটি প্যানে তেল গরম করুন এবং সরিষা যোগ করুন। সেগুলো ফোটানো যাক।",
                "কারি পাতা, চিনাবাদাম এবং সবুজ মরিচ যোগ করুন। ২ মিনিট ভাজুন।",
                "হলুদ গুঁড়ো যোগ করুন এবং ভালোভাবে মিশিয়ে নিন।",
                "ঠান্ডা ভাত যোগ করুন এবং মশলায় আচ্ছাদিত করার জন্য আলতোভাবে মিশিয়ে নিন।",
                "লবণ এবং লেবুর রস যোগ করুন। ভালোভাবে মিশিয়ে নিন।",
                "তাজা ধনিয়া দিয়ে সাজিয়ে গরম গরম পরিবেশন করুন।"
            ]
        }
    },
    "Paneer Tikka": {
        en: {
            name: "Paneer Tikka",
            description: "Marinated paneer cubes grilled to perfection with spices.",
            ingredients: ["paneer", "tomatoes", "onion", "peppers", "yogurt"],
            tip: "Marinate the paneer for at least 2 hours for maximum flavor!",
            instructions: [
                "Cut paneer, tomatoes, onions, and peppers into cubes.",
                "Mix yogurt with spices, ginger-garlic paste, and lemon juice.",
                "Add paneer and vegetables to the marinade and mix well.",
                "Let it marinate for at least 2 hours in the refrigerator.",
                "Thread the marinated pieces onto skewers.",
                "Grill or bake in oven at 200°C for 15-20 minutes, turning halfway.",
                "Serve hot with mint chutney and lemon wedges."
            ]
        },
        bn: {
            name: "পনির টিক্কা",
            description: "মশলা দিয়ে নিখুঁতভাবে গ্রিল করা ম্যারিনেট করা পনিরের কিউব।",
            ingredients: ["পনির", "টমেটো", "পেঁয়াজ", "মরিচ", "দই"],
            tip: "সর্বোচ্চ স্বাদের জন্য কমপক্ষে ২ ঘন্টা পনির ম্যারিনেট করুন!",
            instructions: [
                "পনির, টমেটো, পেঁয়াজ এবং মরিচ কাটা কিউব করে কাটুন।",
                "দই, মশলা, আদা-রসুনের পেস্ট এবং লেবুর রস দিয়ে মিশিয়ে নিন।",
                "ম্যারিনেটে পনির এবং সবজি যোগ করুন এবং ভালোভাবে মিশিয়ে নিন।",
                "রেফ্রিজারেটরে কমপক্ষে ২ ঘন্টা ম্যারিনেট হতে দিন।",
                "ম্যারিনেট করা টুকরাগুলি সিক কোরে গেঁথুন।",
                "২০০°সে তাপমাত্রায় ১৫-২০ মিনিটের জন্য গ্রিল করুন বা ওভেনে বেক করুন, অর্ধেক পথে ঘুরিয়ে দিন।",
                "পুদিনা চাটনি এবং লেবুর টুকরো দিয়ে গরম গরম পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "पनीर टिक्का",
            description: "मसालों के साथ निर्मल रूप से ग्रिल किए गए मैरिनेट किए गए पनीर के क्यूब्स।",
            ingredients: ["पनीर", "टमाटर", "प्याज", "मिर्च", "दही"],
            tip: "अधिकतम स्वाद के लिए पनीर को कम से कम 2 घंटे तक मैरिनेट करें!",
            instructions: [
                "पनीर, टमाटर, प्याज और मिर्च को क्यूब्स में काटें।",
                "दही को मसालों, अदरक-लहसुन पेस्ट और नींबू के रस के साथ मिलाएं।",
                "मैरिनेड में पनीर और सब्जियां जोड़ें और अच्छी तरह मिलाएं।",
                "इसे रेफ्रिजरेटर में कम से कम 2 घंटे तक मैरिनेट होने दें।",
                "मैरिनेट किए गए टुकड़ों को स्केवर पर रखें।",
                "200°C पर 15-20 मिनट के लिए ग्रिल करें या ओवन में बेक करें, बीच में घुमाएं।",
                "पुदीना चटनी और नींबू के वेज के साथ गरमागरम परोसें।"
            ]
        }
    },
    "Greek Salad": {
        en: {
            name: "Greek Salad",
            description: "Crisp and refreshing Mediterranean salad with fresh vegetables and feta.",
            ingredients: ["tomatoes", "cucumber", "olives", "feta cheese", "olive oil"],
            tip: "Chill the vegetables before serving for extra crispness!",
            instructions: [
                "Wash and cut tomatoes into wedges.",
                "Slice cucumber into rounds.",
                "Cut red onion into thin slices.",
                "Place vegetables in a large bowl.",
                "Add olives and feta cheese cubes.",
                "Drizzle with olive oil and lemon juice.",
                "Season with salt, pepper, and oregano. Toss gently and serve."
            ]
        },
        hi: {
            name: "ग्रीक सलाद",
            description: "ताज़ी सब्जियों और फेटा के साथ कुरकुरा और ताज़गी भरा भूमध्यसागरीय सलाद।",
            ingredients: ["टमाटर", "खीरा", "जैतून", "फेटा चीज़", "जैतून का तेल"],
            tip: "अतिरिक्त कुरकुरेपन के लिए परोसने से पहले सब्जियों को ठंडा करें!",
            instructions: [
                "टमाटर को धोकर वेज में काटें।",
                "खीरे को गोल स्लाइस में काटें।",
                "लाल प्याज को पतली स्लाइस में काटें।",
                "सब्जियों को एक बड़े कटोरे में रखें।",
                "जैतून और फेटा चीज़ के क्यूब्स जोड़ें।",
                "जैतून के तेल और नींबू के रस से सजाएं।",
                "नमक, काली मिर्च और ओरेगैनो से सीज़न करें। हल्के से टॉस करें और परोसें।"
            ]
        },
        bn: {
            name: "গ্রিক স্যালাড",
            description: "তাজা সবজি এবং ফেটা সহ কুরকুরে এবং সতেজ ভূমধ্যসাগরীয় স্যালাড।",
            ingredients: ["টমেটো", "শসা", "জলপাই", "ফেটা পনির", "জলপাই তেল"],
            tip: "অতিরিক্ত কুরকুরে হওয়ার জন্য পরিবেশন করার আগে সবজিগুলো ঠান্ডা করুন!",
            instructions: [
                "টমেটো ধুয়ে ওয়েজে কাটুন।",
                "শসা গোল স্লাইসে কাটুন।",
                "লাল পেঁয়াজ পাতলা স্লাইসে কাটুন।",
                "সবজিগুলো একটি বড় বাটিতে রাখুন।",
                "জলপাই এবং ফেটা পনিরের কিউব যোগ করুন।",
                "জলপাই তেল এবং লেবুর রস দিয়ে ছিটিয়ে দিন।",
                "লবণ, গোলমরিচ এবং ওরেগানো দিয়ে মশলা দিন। আলতোভাবে টস করুন এবং পরিবেশন করুন।"
            ]
        }
    },
    "Lemon Herb Rice": {
        en: {
            name: "Lemon Herb Rice",
            description: "Flavorful rice dish with fresh lemon, herbs, and olive oil.",
            ingredients: ["rice", "lemon", "olive oil", "herbs", "garlic"],
            tip: "Zest the lemon before juicing for extra flavor!",
            instructions: [
                "Cook rice according to package directions and let cool slightly.",
                "Heat olive oil in a pan and sauté garlic until fragrant.",
                "Add lemon zest and fresh herbs (parsley, dill).",
                "Add the cooked rice and mix gently.",
                "Add lemon juice and season with salt and pepper.",
                "Mix well and serve warm."
            ]
        },
        bn: {
            name: "লেবু ভেষজ ভাত",
            description: "তাজা লেবু, ভেষজ এবং জলপাই তেল দিয়ে তৈরি সুস্বাদু ভাতের খাবার।",
            ingredients: ["ভাত", "লেবু", "জলপাই তেল", "ভেষজ", "রসুন"],
            tip: "অতিরিক্ত স্বাদের জন্য রস বের করার আগে লেবুর খোসা দিন!",
            instructions: [
                "প্যাকেজ নির্দেশ অনুযায়ী ভাত রান্না করুন এবং কিছুটা ঠান্ডা হতে দিন।",
                "একটি প্যানে জলপাই তেল গরম করুন এবং রসুন সুগন্ধি হওয়া পর্যন্ত ভাজুন।",
                "লেবুর খোসা এবং তাজা ভেষজ (পার্সলে, ডিল) যোগ করুন।",
                "রান্না করা ভাত যোগ করুন এবং আলতোভাবে মিশিয়ে নিন।",
                "লেবুর রস যোগ করুন এবং লবণ এবং গোলমরিচ দিয়ে মশলা দিন।",
                "ভালোভাবে মিশিয়ে নিন এবং গরম গরম পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "नींबू जड़ी बूटी चावल",
            description: "ताज़े नींबू, जड़ी-बूटियों और जैतून के तेल के साथ स्वादिष्ट चावल का व्यंजन।",
            ingredients: ["चावल", "नींबू", "जैतून का तेल", "जड़ी बूटी", "लहसुन"],
            tip: "अतिरिक्त स्वाद के लिए रस निकालने से पहले नींबू का छिलका जोड़ें!",
            instructions: [
                "पैकेज निर्देशों के अनुसार चावल पकाएं और थोड़ा ठंडा होने दें।",
                "एक पैन में जैतून का तेल गरम करें और लहसुन को सुगंधित होने तक भूनें।",
                "नींबू का छिलका और ताज़ी जड़ी-बूटियां (अजमोद, सोआ) जोड़ें।",
                "पके हुए चावल जोड़ें और धीरे से मिलाएं।",
                "नींबू का रस जोड़ें और नमक और काली मिर्च से सीज़न करें।",
                "अच्छी तरह मिलाएं और गरम परोसें।"
            ]
        }
    },
    "Chicken Teriyaki": {
        en: {
            name: "Chicken Teriyaki",
            description: "Sweet and savory Japanese-style chicken glazed with teriyaki sauce.",
            ingredients: ["chicken", "soy sauce", "ginger", "garlic", "rice"],
            tip: "Let the sauce reduce until it's thick and glossy!",
            instructions: [
                "Cut chicken into bite-sized pieces and season with salt and pepper.",
                "Mix soy sauce, sugar, ginger, and garlic for teriyaki sauce.",
                "Heat oil in a pan and cook chicken until golden brown.",
                "Add the teriyaki sauce and bring to a boil.",
                "Reduce heat and simmer until sauce thickens and coats the chicken.",
                "Serve over steamed rice with steamed vegetables."
            ]
        },
        bn: {
            name: "চিকেন টেরিয়াকি",
            description: "টেরিয়াকি সস দিয়ে গ্লেজ করা মিষ্টি এবং সুস্বাদু জাপানি স্টাইলের মুরগি।",
            ingredients: ["মুরগি", "সয়া সস", "আদা", "রসুন", "ভাত"],
            tip: "সস ঘন এবং চকচকে হওয়া পর্যন্ত কমিয়ে দিন!",
            instructions: [
                "মুরগি কামড়ের আকারে কাটুন এবং লবণ এবং গোলমরিচ দিয়ে মশলা দিন।",
                "টেরিয়াকি সসের জন্য সয়া সস, চিনি, আদা এবং রসুন মিশিয়ে নিন।",
                "একটি প্যানে তেল গরম করুন এবং মুরগি সোনালি বাদামী হওয়া পর্যন্ত রান্না করুন।",
                "টেরিয়াকি সস যোগ করুন এবং ফুটন্ত অবস্থায় আনুন।",
                "তাপ কমিয়ে দিন এবং সস ঘন হয়ে মুরগিতে আচ্ছাদিত হওয়া পর্যন্ত সিদ্ধ করুন।",
                "ভাপানো ভাত এবং ভাপানো সবজির সাথে পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "चिकन टेरियाकी",
            description: "टेरियाकी सॉस के साथ ग्लेज़ किया गया मीठा और स्वादिष्ट जापानी शैली का चिकन।",
            ingredients: ["चिकन", "सोया सॉस", "अदरक", "लहसुन", "चावल"],
            tip: "सॉस को गाढ़ा और चमकदार होने तक कम करें!",
            instructions: [
                "चिकन को काटने के आकार में काटें और नमक और काली मिर्च से सीज़न करें।",
                "टेरियाकी सॉस के लिए सोया सॉस, चीनी, अदरक और लहसुन मिलाएं।",
                "एक पैन में तेल गरम करें और चिकन को सुनहरा भूरा होने तक पकाएं।",
                "टेरियाकी सॉस जोड़ें और उबाल लाएं।",
                "गर्मी कम करें और सॉस को गाढ़ा होने और चिकन को कोट करने तक उबालें।",
                "उबले हुए चावल और उबली हुई सब्जियों के साथ परोसें।"
            ]
        }
    },
    "Pasta Carbonara": {
        en: {
            name: "Pasta Carbonara",
            description: "Traditional Roman pasta with eggs, cheese, pancetta, and black pepper.",
            ingredients: ["pasta", "eggs", "cheese", "bacon", "black pepper"],
            tip: "Toss the pasta off the heat to prevent the eggs from scrambling!",
            instructions: [
                "Cook pasta in salted boiling water until al dente. Reserve pasta water.",
                "In a pan, cook bacon until crispy. Remove and set aside.",
                "In a bowl, whisk eggs and grated cheese together.",
                "Drain pasta and add to the pan with bacon (off heat).",
                "Quickly add the egg mixture and toss, adding pasta water as needed.",
                "Add black pepper and more cheese. Toss until creamy.",
                "Serve immediately with extra cheese and pepper."
            ]
        },
        bn: {
            name: "পাস্তা কার্বোনারা",
            description: "ডিম, পনির, প্যানসেটা এবং কালো মরিচ সহ ঐতিহ্যবাহী রোমান পাস্তা।",
            ingredients: ["পাস্তা", "ডিম", "পনির", "বেকন", "কালো মরিচ"],
            tip: "ডিমের স্ক্র্যাম্বলিং প্রতিরোধ করতে তাপ থেকে দূরে পাস্তা টস করুন!",
            instructions: [
                "লবণাক্ত ফুটন্ত জলে পাস্তা আল ডেন্টে হওয়া পর্যন্ত রান্না করুন। পাস্তা জল সংরক্ষণ করুন।",
                "একটি প্যানে, বেকন কুরকুরে হওয়া পর্যন্ত রান্না করুন। সরিয়ে রাখুন।",
                "একটি বাটিতে, ডিম এবং ক grated পনির একসাথে হুইস্ক করুন।",
                "পাস্তা ড্রেন করুন এবং বেকন সহ প্যানে যোগ করুন (তাপ বন্ধ)।",
                "দ্রুত ডিমের মিশ্রণ যোগ করুন এবং টস করুন, প্রয়োজনে পাস্তা জল যোগ করুন।",
                "কালো মরিচ এবং আরও পনির যোগ করুন। ক্রিমি হওয়া পর্যন্ত টস করুন।",
                "অতিরিক্ত পনির এবং মরিচ দিয়ে অবিলম্বে পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "पास्ता कार्बोनारा",
            description: "अंडे, पनीर, पैनसेटा और काली मिर्च के साथ पारंपरिक रोमन पास्ता।",
            ingredients: ["पास्ता", "अंडे", "पनीर", "बेकन", "काली मिर्च"],
            tip: "अंडे के स्क्रैम्बलिंग को रोकने के लिए गर्मी से दूर पास्ता को टॉस करें!",
            instructions: [
                "नमकीन उबलते पानी में पास्ता को अल डेंटे होने तक पकाएं। पास्ता पानी रखें।",
                "एक पैन में, बेकन को कुरकुरा होने तक पकाएं। निकालें और अलग रख दें।",
                "एक कटोरे में, अंडे और कद्दूकस किया हुआ पनीर को एक साथ फेंटें।",
                "पास्ता को निकालें और बेकन के साथ पैन में जोड़ें (गर्मी बंद)।",
                "जल्दी से अंडे का मिश्रण जोड़ें और टॉस करें, आवश्यकतानुसार पास्ता पानी जोड़ें।",
                "काली मिर्च और अधिक पनीर जोड़ें। मलाईदार होने तक टॉस करें।",
                "अतिरिक्त पनीर और काली मिर्च के साथ तुरंत परोसें।"
            ]
        }
    },
    "Creamy Tomato Pasta": {
        en: {
            name: "Creamy Tomato Pasta",
            description: "Rich and comforting pasta dish with a velvety tomato sauce.",
            ingredients: ["tomatoes", "pasta", "cream", "garlic", "onion"],
            tip: "Save some pasta water to add to your sauce for creaminess!",
            instructions: [
                "Cook pasta in salted boiling water until al dente. Reserve 1 cup pasta water.",
                "Heat olive oil and sauté garlic and onions until soft.",
                "Add tomatoes and cook until they break down.",
                "Add cream and bring to a gentle simmer.",
                "Add reserved pasta water as needed for consistency.",
                "Toss cooked pasta with the sauce.",
                "Garnish with fresh basil and serve immediately."
            ]
        },
        bn: {
            name: "ক্রিমি টমেটো পাস্তা",
            description: "মখমলি টমেটো সস সহ সমৃদ্ধ এবং আরামদায়ক পাস্তা খাবার।",
            ingredients: ["টমেটো", "পাস্তা", "ক্রিম", "রসুন", "পেঁয়াজ"],
            tip: "ক্রিমিনেসের জন্য আপনার সসে যোগ করার জন্য কিছু পাস্তা জল সংরক্ষণ করুন!",
            instructions: [
                "লবণাক্ত ফুটন্ত জলে পাস্তা আল ডেন্টে হওয়া পর্যন্ত রান্না করুন। ১ কাপ পাস্তা জল সংরক্ষণ করুন।",
                "জলপাই তেল গরম করুন এবং রসুন এবং পেঁয়াজ নরম হওয়া পর্যন্ত ভাজুন।",
                "টমেটো যোগ করুন এবং সেগুলো ভেঙে যাওয়া পর্যন্ত রান্না করুন।",
                "ক্রিম যোগ করুন এবং একটি মৃদু ফুটন্ত অবস্থায় আনুন।",
                "সামঞ্জস্যের জন্য প্রয়োজন অনুযায়ী সংরক্ষিত পাস্তা জল যোগ করুন।",
                "রান্না করা পাস্তা সসের সাথে টস করুন।",
                "তাজা বেসিল দিয়ে সাজিয়ে অবিলম্বে পরিবেশন করুন।"
            ]
        },
        hi: {
            name: "क्रीमी टमाटर पास्ता",
            description: "मखमली टमाटर सॉस के साथ समृद्ध और आरामदायक पास्ता व्यंजन।",
            ingredients: ["टमाटर", "पास्ता", "क्रीम", "लहसुन", "प्याज"],
            tip: "क्रीमिनेस के लिए अपने सॉस में जोड़ने के लिए कुछ पास्ता पानी बचाएं!",
            instructions: [
                "नमकीन उबलते पानी में पास्ता को अल डेंटे होने तक पकाएं। 1 कप पास्ता पानी रखें।",
                "जैतून का तेल गरम करें और लहसुन और प्याज को नरम होने तक भूनें।",
                "टमाटर जोड़ें और उन्हें टूटने तक पकाएं।",
                "क्रीम जोड़ें और हल्की उबाल आने दें।",
                "स्थिरता के लिए आवश्यकतानुसार संरक्षित पास्ता पानी जोड़ें।",
                "पके हुए पास्ता को सॉस के साथ टॉस करें।",
                "ताज़े तुलसी से गार्निश करें और तुरंत परोसें।"
            ]
        }
    }
    // More recipes can be added here - falling back to English if translation not available
};

