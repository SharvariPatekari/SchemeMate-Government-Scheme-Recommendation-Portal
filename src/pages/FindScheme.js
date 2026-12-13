import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FaSearch } from "react-icons/fa";

export default function FindScheme() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    state: "Maharashtra",
    caste: "",
    beneficiary: "",
  });

  const [loading, setLoading] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Default language = English
  const [language, setLanguage] = useState("en");

  // =========================================================
  // TRANSLATIONS
  // =========================================================

  const voiceText = {
    // -------------------------------------------------------
    // ENGLISH
    // -------------------------------------------------------
    en: {
      welcome:
        "Welcome to SchemeMate. I will help you fill your Find Eligible Schemes form.",

      name:
        "Please tell me your full name.",

      nameAgain:
        "I could not understand your name. Please tell me your full name again.",

      age:
        "Please tell me your age.",

      ageAgain:
        "I could not understand your age. Please tell me your age again.",

      gender:
        "Please tell me your gender. Say Male, Female, or All.",

      genderAgain:
        "I could not understand your gender. Please say Male, Female, or All again.",

      state:
        "Please tell me your state. Say Maharashtra.",

      stateAgain:
        "I could not understand your state. Please say Maharashtra again.",

      category:
        "Please tell me your category. Say General, OBC, SBC, SC, ST, VJNT, NT, or All.",

      categoryAgain:
        "I could not understand your category. Please say your category again.",

      beneficiary:
        "Please tell me your beneficiary type. For example, Student, Farmer, Labourer, Worker, Self Employed, Unemployed, Children, Senior Citizen, General Citizen, Employee, Entrepreneur, Women, Pregnant Women, Person with Disability, or Widow.",

      beneficiaryAgain:
        "I could not understand the beneficiary type. Please say it again.",

      complete:
        "All your details have been filled successfully. Please check your details and click Find Eligible Schemes.",

      voiceNotSupported:
        "Voice recognition is not supported in this browser. Please use Google Chrome.",
    },

    // -------------------------------------------------------
    // MARATHI
    // -------------------------------------------------------
    mr: {
      welcome:
        "स्कीम मेट मध्ये आपले स्वागत आहे. मी तुमचा योजना शोधण्याचा फॉर्म भरण्यास मदत करतो.",

      name:
        "कृपया तुमचे पूर्ण नाव सांगा.",

      nameAgain:
        "मला तुमचे नाव समजले नाही. कृपया तुमचे पूर्ण नाव पुन्हा सांगा.",

      age:
        "कृपया तुमचे वय सांगा.",

      ageAgain:
        "मला तुमचे वय समजले नाही. कृपया तुमचे वय पुन्हा सांगा.",

      gender:
        "कृपया तुमचे लिंग सांगा. पुरुष, महिला किंवा सर्व यापैकी एक सांगा.",

      genderAgain:
        "मला तुमचे लिंग समजले नाही. कृपया पुरुष, महिला किंवा सर्व असे सांगा.",

      state:
        "कृपया तुमचे राज्य सांगा. महाराष्ट्र असे सांगा.",

      stateAgain:
        "मला तुमचे राज्य समजले नाही. कृपया महाराष्ट्र असे पुन्हा सांगा.",

      category:
        "कृपया तुमची श्रेणी सांगा. जनरल, ओबीसी, एसबीसी, एससी, एसटी, व्हीजेएनटी, एनटी किंवा सर्व यापैकी एक सांगा.",

      categoryAgain:
        "मला तुमची श्रेणी समजली नाही. कृपया तुमची श्रेणी पुन्हा सांगा.",

      beneficiary:
        "कृपया तुमचा लाभार्थी प्रकार सांगा. विद्यार्थी, शेतकरी, मजूर, कामगार, स्वयंरोजगार, बेरोजगार, मुले, ज्येष्ठ नागरिक, सामान्य नागरिक, कर्मचारी, उद्योजक, महिला, गर्भवती महिला, दिव्यांग व्यक्ती किंवा विधवा यापैकी एक सांगा.",

      beneficiaryAgain:
        "मला लाभार्थी प्रकार समजला नाही. कृपया लाभार्थी प्रकार पुन्हा सांगा.",

      complete:
        "तुमची सर्व माहिती भरली आहे. कृपया माहिती तपासा आणि योजना शोधण्यासाठी बटन दाबा.",

      voiceNotSupported:
        "या ब्राउझरमध्ये व्हॉइस रिकग्निशन उपलब्ध नाही. कृपया Google Chrome वापरा.",
    },

    // -------------------------------------------------------
    // HINDI
    // -------------------------------------------------------
    hi: {
      welcome:
        "स्कीम मेट में आपका स्वागत है। मैं आपका योजना खोजने का फॉर्म भरने में मदद करूंगा।",

      name:
        "कृपया अपना पूरा नाम बताइए।",

      nameAgain:
        "मुझे आपका नाम समझ नहीं आया। कृपया अपना पूरा नाम फिर से बताइए।",

      age:
        "कृपया अपनी उम्र बताइए।",

      ageAgain:
        "मुझे आपकी उम्र समझ नहीं आई। कृपया अपनी उम्र फिर से बताइए।",

      gender:
        "कृपया अपना लिंग बताइए। पुरुष, महिला या सभी में से एक बताइए।",

      genderAgain:
        "मुझे आपका लिंग समझ नहीं आया। कृपया पुरुष, महिला या सभी फिर से बताइए।",

      state:
        "कृपया अपना राज्य बताइए। महाराष्ट्र बताइए।",

      stateAgain:
        "मुझे आपका राज्य समझ नहीं आया। कृपया महाराष्ट्र फिर से बताइए।",

      category:
        "कृपया अपनी श्रेणी बताइए। जनरल, ओबीसी, एसबीसी, एससी, एसटी, वी जे एन टी, एनटी या सभी में से एक बताइए।",

      categoryAgain:
        "मुझे आपकी श्रेणी समझ नहीं आई। कृपया अपनी श्रेणी फिर से बताइए।",

      beneficiary:
        "कृपया अपना लाभार्थी प्रकार बताइए। विद्यार्थी, किसान, मजदूर, कामगार, स्वयं रोजगार, बेरोजगार, बच्चे, वरिष्ठ नागरिक, सामान्य नागरिक, कर्मचारी, उद्यमी, महिला, गर्भवती महिला, दिव्यांग व्यक्ति या विधवा में से एक बताइए।",

      beneficiaryAgain:
        "मुझे लाभार्थी प्रकार समझ नहीं आया। कृपया लाभार्थी प्रकार फिर से बताइए।",

      complete:
        "आपकी सभी जानकारी भर दी गई है। कृपया जानकारी जांचें और योजना खोजने के लिए बटन दबाएं।",

      voiceNotSupported:
        "इस ब्राउज़र में वॉइस रिकग्निशन उपलब्ध नहीं है। कृपया Google Chrome का उपयोग करें।",
    },
  };

  // =========================================================
  // NORMAL FORM CHANGE
  // =========================================================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================================================
  // SPEAK
  // =========================================================

 const speak = (message) => {
  return new Promise(async (resolve) => {
    try {
      if (!message) {
        resolve();
        return;
      }
 
      console.log("Assistant:", message);
 
      const response = await fetch("http://127.0.0.1:5000/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: message, language: language }),
      });
 
      if (!response.ok) {
        console.error("TTS API error");
        resolve();
        return;
      }
 
      // Audio comes directly from the server (no file URL)
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
 
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);   // free memory
        resolve();
      };
 
      audio.onerror = (error) => {
        console.error("Audio playback error:", error);
        URL.revokeObjectURL(audioUrl);
        resolve();
      };
 
      await audio.play();
    } catch (error) {
      console.error("Speech error:", error);
      resolve();
    }
  });
};
  // =========================================================
  // LISTEN
  // =========================================================

  const listen = () => {
    return new Promise((resolve, reject) => {
      const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        alert(voiceText[language].voiceNotSupported);

        reject("Speech recognition not supported");
        return;
      }

      const recognition = new SpeechRecognition();

      if (language === "mr") {
        recognition.lang = "mr-IN";
      } else if (language === "hi") {
        recognition.lang = "hi-IN";
      } else {
        recognition.lang = "en-IN";
      }

      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);

      recognition.onresult = (event) => {
        const answer =
          event.results[0][0].transcript.trim();

        console.log("Voice Answer:", answer);

        setIsListening(false);

        resolve(answer);
      };

      recognition.onerror = (event) => {
        console.log(
          "Speech Recognition Error:",
          event.error
        );

        setIsListening(false);

        reject(event.error);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    });
  };

  // =========================================================
  // ASK QUESTION
  // =========================================================

  const askQuestion = async (question) => {
    await speak(question);

    // Small pause so user gets time to prepare
    await new Promise((resolve) =>
      setTimeout(resolve, 300)
    );

    return await listen();
  };

  // =========================================================
  // NAME
  // =========================================================

  const getName = async () => {
    while (true) {
      try {
        const answer = await askQuestion(
          voiceText[language].name
        );

        if (answer && answer.trim() !== "") {
          setForm((prev) => ({
            ...prev,
            name: answer.trim(),
          }));

          return;
        }
      } catch (error) {
        console.log("Name error:", error);
      }

      await speak(
        voiceText[language].nameAgain
      );
    }
  };

  // =========================================================
  // AGE
  // =========================================================

  const getAge = async () => {
    while (true) {
      try {
        const answer = await askQuestion(
          voiceText[language].age
        );

        const numberMatch =
          answer.match(/\d+/);

        if (numberMatch) {
          const age = numberMatch[0];

          const ageNumber = Number(age);

          if (
            ageNumber >= 1 &&
            ageNumber <= 120
          ) {
            setForm((prev) => ({
              ...prev,
              age: age,
            }));

            return;
          }
        }

        // English number words
        const englishNumbers = {
          one: 1,
          two: 2,
          three: 3,
          four: 4,
          five: 5,
          six: 6,
          seven: 7,
          eight: 8,
          nine: 9,
          ten: 10,
          eleven: 11,
          twelve: 12,
          thirteen: 13,
          fourteen: 14,
          fifteen: 15,
          sixteen: 16,
          seventeen: 17,
          eighteen: 18,
          nineteen: 19,
          twenty: 20,
          thirty: 30,
          forty: 40,
          fifty: 50,
          sixty: 60,
          seventy: 70,
          eighty: 80,
          ninety: 90,
        };

        const lowerAnswer =
          answer.toLowerCase();

        for (const word in englishNumbers) {
          if (lowerAnswer.includes(word)) {
            setForm((prev) => ({
              ...prev,
              age: String(
                englishNumbers[word]
              ),
            }));

            return;
          }
        }

        // Marathi / Hindi number words
        const ageWords = {
          "दहा": 10,
          "अकरा": 11,
          "बारा": 12,
          "तेरा": 13,
          "चौदा": 14,
          "पंधरा": 15,
          "सोळा": 16,
          "सतरा": 17,
          "अठरा": 18,
          "एकोणीस": 19,
          "वीस": 20,
          "तीस": 30,
          "चाळीस": 40,
          "पन्नास": 50,
          "साठ": 60,
          "सत्तर": 70,
          "ऐंशी": 80,
          "नव्वद": 90,
          "ग्यारह": 11,
          "बारह": 12,
          "तेरह": 13,
          "चौदह": 14,
          "पंद्रह": 15,
          "सोलह": 16,
          "सत्रह": 17,
          "अठारह": 18,
          "उन्नीस": 19,
          "बीस": 20,
          "तीस": 30,
          "चालीस": 40,
          "पचास": 50,
          "साठ": 60,
          "सत्तर": 70,
          "अस्सी": 80,
          "नब्बे": 90,
        };

        for (const word in ageWords) {
          if (answer.includes(word)) {
            setForm((prev) => ({
              ...prev,
              age: String(ageWords[word]),
            }));

            return;
          }
        }
      } catch (error) {
        console.log("Age error:", error);
      }

      await speak(
        voiceText[language].ageAgain
      );
    }
  };

  // =========================================================
  // GENDER
  // =========================================================

  const getGender = async () => {
    while (true) {
      try {
        const answer = await askQuestion(
          voiceText[language].gender
        );

        const value =
          answer.toLowerCase().trim();

        let gender = "";

        // FEMALE FIRST
        if (
          value.includes("female") ||
          value.includes("woman") ||
          value.includes("women") ||
          value.includes("महिला") ||
          value.includes("स्त्री") ||
          value.includes("बाई") ||
          value.includes("मुलगी") ||
          value.includes("लड़की") ||
          value.includes("औरत")
        ) {
          gender = "Female";
        }

        // MALE
        else if (
          value.includes("male") ||
          value.includes("man") ||
          value.includes("पुरुष") ||
          value.includes("आदमी") ||
          value.includes("मुलगा") ||
          value.includes("लड़का")
        ) {
          gender = "Male";
        }

        // ALL
        else if (
          value === "all" ||
          value.includes("सर्व") ||
          value.includes("सभी")
        ) {
          gender = "All";
        }

        if (gender !== "") {
          setForm((prev) => ({
            ...prev,
            gender: gender,
          }));

          return;
        }
      } catch (error) {
        console.log(
          "Gender error:",
          error
        );
      }

      // Only gender repeats
      await speak(
        voiceText[language].genderAgain
      );
    }
  };

  // =========================================================
  // STATE
  // =========================================================

  const getState = async () => {
    while (true) {
      try {
        const answer = await askQuestion(
          voiceText[language].state
        );

        const value =
          answer.toLowerCase().trim();

        if (
          value.includes("maharashtra") ||
          value.includes("महाराष्ट्र")
        ) {
          setForm((prev) => ({
            ...prev,
            state: "Maharashtra",
          }));

          return;
        }
      } catch (error) {
        console.log(
          "State error:",
          error
        );
      }

      await speak(
        voiceText[language].stateAgain
      );
    }
  };

  // =========================================================
  // CATEGORY
  // =========================================================

  const getCategory = async () => {
    while (true) {
      try {
        const answer = await askQuestion(
          voiceText[language].category
        );

        const value =
          answer.toLowerCase().trim();

        let category = "";

        // GENERAL
        if (
          value.includes("general") ||
          value.includes("जनरल") ||
          value.includes("सामान्य") ||
          value.includes("open") ||
          value.includes("ओपन")
        ) {
          category = "GENERAL";
        }

        // OBC
        else if (
          value.includes("obc") ||
          value.includes("o b c") ||
          value.includes("ओबीसी") ||
          value.includes("ओ बी सी")
        ) {
          category = "OBC";
        }

        // SBC
        else if (
          value.includes("sbc") ||
          value.includes("s b c") ||
          value.includes("एसबीसी") ||
          value.includes("एस बी सी")
        ) {
          category = "SBC";
        }

        // VJNT
        else if (
          value.includes("vjnt") ||
          value.includes("v j n t") ||
          value.includes("वीजेएनटी") ||
          value.includes("व्हीजेएनटी") ||
          value.includes("व्ही जे एन टी")
        ) {
          category = "VJNT";
        }

        // SC
        else if (
          value === "sc" ||
          value.includes("sc ") ||
          value.includes("एससी") ||
          value.includes("एस सी") ||
          value.includes("अनुसूचित जाति")
        ) {
          category = "SC";
        }

        // ST
        else if (
          value === "st" ||
          value.includes("st ") ||
          value.includes("एसटी") ||
          value.includes("एस टी") ||
          value.includes("अनुसूचित जनजाति")
        ) {
          category = "ST";
        }

        // NT
        else if (
          value === "nt" ||
          value.includes("nt ") ||
          value.includes("एनटी") ||
          value.includes("एन टी")
        ) {
          category = "NT";
        }

        // ALL
        else if (
          value === "all" ||
          value.includes("all category") ||
          value.includes("सर्व") ||
          value.includes("सभी")
        ) {
          category = "All";
        }

        if (category !== "") {
          setForm((prev) => ({
            ...prev,
            caste: category,
          }));

          return;
        }
      } catch (error) {
        console.log(
          "Category error:",
          error
        );
      }

      // Only category repeats
      await speak(
        voiceText[language].categoryAgain
      );
    }
  };

  // =========================================================
  // BENEFICIARY
  // =========================================================

  const getBeneficiary = async () => {
    while (true) {
      try {
        const answer = await askQuestion(
          voiceText[language].beneficiary
        );

        const value =
          answer.toLowerCase().trim();

        let beneficiary = "";

        // STUDENT
        if (
          value.includes("student") ||
          value.includes("students") ||
          value.includes("विद्यार्थी") ||
          value.includes("विद्यार्थिनी") ||
          value.includes("छात्र") ||
          value.includes("छात्रा")
        ) {
          beneficiary = "Student";
        }

        // FARMER
        else if (
          value.includes("farmer") ||
          value.includes("farmers") ||
          value.includes("किसान") ||
          value.includes("शेतकरी")
        ) {
          beneficiary = "Farmer";
        }

        // LABOURER
        else if (
          value.includes("labourer") ||
          value.includes("labour") ||
          value.includes("labor") ||
          value.includes("मजदूर") ||
          value.includes("मजूर")
        ) {
          beneficiary = "Labourer";
        }

        // WORKER
        else if (
          value.includes("worker") ||
          value.includes("कामगार")
        ) {
          beneficiary = "Worker";
        }

        // SELF EMPLOYED
        else if (
          value.includes("self employed") ||
          value.includes("self-employed") ||
          value.includes("स्वयं रोजगार") ||
          value.includes("स्वयंरोजगार") ||
          value.includes("स्वतःचा व्यवसाय")
        ) {
          beneficiary = "Self Employed";
        }

        // UNEMPLOYED
        else if (
          value.includes("unemployed") ||
          value.includes("बेरोजगार") ||
          value.includes("बेरोजगारी")
        ) {
          beneficiary = "Unemployed";
        }

        // CHILDREN
        else if (
          value.includes("children") ||
          value.includes("child") ||
          value.includes("बच्चे") ||
          value.includes("बच्चा") ||
          value.includes("मुले") ||
          value.includes("मुलं")
        ) {
          beneficiary = "Children";
        }

        // SENIOR CITIZEN
        else if (
          value.includes("senior citizen") ||
          value.includes("senior") ||
          value.includes("ज्येष्ठ नागरिक") ||
          value.includes("वरिष्ठ नागरिक")
        ) {
          beneficiary = "Senior Citizen";
        }

        // GENERAL CITIZEN
        else if (
          value.includes("general citizen") ||
          value.includes("सामान्य नागरिक")
        ) {
          beneficiary = "General Citizen";
        }

        // EMPLOYEE
        else if (
          value.includes("employee") ||
          value.includes("कर्मचारी")
        ) {
          beneficiary = "Employee";
        }

        // ENTREPRENEUR
        else if (
          value.includes("entrepreneur") ||
          value.includes("उद्योजक") ||
          value.includes("उद्यमी")
        ) {
          beneficiary = "Entrepreneur";
        }

        // PREGNANT WOMEN
        else if (
          value.includes("pregnant") ||
          value.includes("गर्भवती")
        ) {
          beneficiary = "Pregnant Women";
        }

        // PERSON WITH DISABILITY
        else if (
          value.includes("person with disability") ||
          value.includes("disability") ||
          value.includes("disabled") ||
          value.includes("दिव्यांग") ||
          value.includes("अपंग") ||
          value.includes("विकलांग")
        ) {
          beneficiary =
            "Person with Disability";
        }

        // WOMEN
        else if (
          value.includes("women") ||
          value.includes("woman") ||
          value.includes("महिला") ||
          value.includes("स्त्री")
        ) {
          beneficiary = "Women";
        }

        // WIDOW
        else if (
          value.includes("widow") ||
          value.includes("विधवा")
        ) {
          beneficiary = "Widow";
        }

        if (beneficiary !== "") {
          setForm((prev) => ({
            ...prev,
            beneficiary: beneficiary,
          }));

          return;
        }
      } catch (error) {
        console.log(
          "Beneficiary error:",
          error
        );
      }

      // Only beneficiary repeats
      await speak(
        voiceText[language].beneficiaryAgain
      );
    }
  };

  // =========================================================
  // START VOICE ASSISTANT
  // =========================================================

  const startVoiceAssistant = async () => {
    try {
      setIsVoiceActive(true);
      setVoiceUsed(true); 
      window.speechSynthesis.cancel();

      // Welcome
      await speak(
        voiceText[language].welcome
      );

      // 1. NAME
      await getName();

      // 2. AGE
      await getAge();

      // 3. GENDER
      await getGender();

      // 4. STATE
      await getState();

      // 5. CATEGORY
      await getCategory();

      // 6. BENEFICIARY
      await getBeneficiary();

      // Complete
      await speak(
        voiceText[language].complete
      );

      setIsVoiceActive(false);
    } catch (error) {
      console.log(
        "Voice Assistant Error:",
        error
      );

      setIsListening(false);
      setIsVoiceActive(false);
    }
  };

  // =========================================================
  // SUBMIT
  // =========================================================
 const getSpokenSchemeName = (scheme) => {
  if (language === "mr" && scheme.scheme_name_mr?.trim()) {
    return scheme.scheme_name_mr.trim();
  }
 
  if (language === "hi" && scheme.scheme_name_hi?.trim()) {
    return scheme.scheme_name_hi.trim();
  }
 
  return scheme.scheme_name;
};
 
// ---------------------------------------------------------------------
// BLOCK 2: the new speakEligibleSchemes
// ---------------------------------------------------------------------
const speakEligibleSchemes = async (schemes) => {
  // ---------- no schemes found ----------
  if (!schemes || schemes.length === 0) {
    if (language === "mr") {
      await speak("तुमच्यासाठी कोणतीही पात्र योजना सापडली नाही.");
    } else if (language === "hi") {
      await speak("आपके लिए कोई पात्र योजना नहीं मिली।");
    } else {
      await speak("No eligible schemes were found for you.");
    }
    return;
  }
 
  // ---------- how many schemes ----------
  if (language === "mr") {
    await speak(`तुमच्यासाठी ${schemes.length} पात्र योजना सापडल्या आहेत.`);
  } else if (language === "hi") {
    await speak(`आपके लिए ${schemes.length} पात्र योजनाएं मिली हैं।`);
  } else {
    await speak(`I found ${schemes.length} eligible schemes for you.`);
  }
 
  // ---------- speak every scheme name ----------
  for (let i = 0; i < schemes.length; i++) {
    const schemeName = getSpokenSchemeName(schemes[i]);
 
    if (!schemeName) {
      continue;
    }
 
    if (language === "mr") {
      await speak(`योजना क्रमांक ${i + 1}. ${schemeName}.`);
    } else if (language === "hi") {
      await speak(`योजना क्रमांक ${i + 1}. ${schemeName}.`);
    } else {
      await speak(`Scheme number ${i + 1}. ${schemeName}.`);
    }
  }
};
 
// Nothing else in findScheme.js needs to change.
// handleSubmit already calls speakEligibleSchemes(data.schemes).
  const [voiceUsed, setVoiceUsed] = useState(false);
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name.trim()) {
    alert("Please enter your name.");
    return;
  }

  if (!form.age) {
    alert("Please enter your age.");
    return;
  }

  if (!form.gender) {
    alert("Please select gender.");
    return;
  }

  if (!form.state) {
    alert("Please select state.");
    return;
  }

  if (!form.caste) {
    alert("Please select category.");
    return;
  }

  if (!form.beneficiary) {
    alert("Please select beneficiary.");
    return;
  }

  try {
    setLoading(true);

    const response = await fetch(
      "http://127.0.0.1:5000/api/recommend",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    console.log("Recommendation response:", data);

    if (response.ok) {

      console.log(
        "Eligible schemes:",
        data.schemes
      );

      // Start speaking without waiting
      // Speak ONLY if the voice assistant was used
if (voiceUsed) {
  speakEligibleSchemes(data.schemes);
}

      // Display schemes immediately
      navigate("/search", {
        state: {
          schemes: data.schemes,
        },
      });

    } else {

      alert(
        data.message ||
        "Unable to find eligible schemes."
      );
    }

  } catch (error) {

    console.error(
      "Recommendation error:",
      error
    );

    alert(
      "Unable to connect to the server."
    );

  } finally {
    setLoading(false);
  }
};
  // =========================================================
  // UI
  // =========================================================

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 pt-32 pb-16">

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-10">

          <h1 className="text-4xl font-bold text-center text-[#0B3C91]">
            Find Eligible Schemes
          </h1>

          <p className="text-center text-gray-500 mt-3 mb-10">
            Fill in your details to discover government schemes you may be eligible for.
          </p>

          {/* ================================================= */}
          {/* FORM */}
          {/* ================================================= */}

          <div className="grid md:grid-cols-2 gap-6">

            {/* NAME */}

            <div>
              <label className="font-semibold">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* AGE */}

            <div>
              <label className="font-semibold">
                Age
              </label>

              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="1"
                max="120"
                step="1"
                className="w-full mt-2 border rounded-xl p-3"
              />
            </div>

            {/* GENDER */}

            <div>
              <label className="font-semibold">
                Gender
              </label>

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              >
                <option value="">
                  Select Gender
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="All">
                  All
                </option>
              </select>
            </div>

            {/* STATE */}

            <div>
              <label className="font-semibold">
                State
              </label>

              <select
                name="state"
                value={form.state}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              >
                <option value="Maharashtra">
                  Maharashtra
                </option>
              </select>
            </div>

            {/* CATEGORY */}

            <div>
              <label className="font-semibold">
                Category
              </label>

              <select
                name="caste"
                value={form.caste}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              >
                <option value="">
                  Select Category
                </option>

                <option value="GENERAL">
                  GENERAL
                </option>

                <option value="OBC">
                  OBC
                </option>

                <option value="SBC">
                  SBC
                </option>

                <option value="SC">
                  SC
                </option>

                <option value="ST">
                  ST
                </option>

                <option value="VJNT">
                  VJNT
                </option>

                <option value="NT">
                  NT
                </option>

                <option value="All">
                  All
                </option>
              </select>
            </div>

            {/* BENEFICIARY */}

            <div>
              <label className="font-semibold">
                Beneficiary Type
              </label>

              <select
                name="beneficiary"
                value={form.beneficiary}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl p-3"
              >
                <option value="">
                  Select Beneficiary
                </option>

                <option value="Student">
                  Student
                </option>

                <option value="Farmer">
                  Farmer
                </option>

                <option value="Labourer">
                  Labourer
                </option>

                <option value="Worker">
                  Worker
                </option>

                <option value="Self Employed">
                  Self Employed
                </option>

                <option value="Unemployed">
                  Unemployed
                </option>

                <option value="Children">
                  Children
                </option>

                <option value="Senior Citizen">
                  Senior Citizen
                </option>

                <option value="General Citizen">
                  General Citizen
                </option>

                <option value="Employee">
                  Employee
                </option>

                <option value="Entrepreneur">
                  Entrepreneur
                </option>

                <option value="Women">
                  Women
                </option>

                <option value="Pregnant Women">
                  Pregnant Women
                </option>

                <option value="Person with Disability">
                  Person with Disability
                </option>

                <option value="Widow">
                  Widow
                </option>
              </select>
            </div>

          </div>

          {/* ================================================= */}
          {/* LANGUAGE */}
          {/* ================================================= */}

          <div className="text-center mt-8">

            <p className="font-semibold text-gray-700 mb-3">
              Choose Voice Language
            </p>

            <div className="flex justify-center gap-3 flex-wrap">

              {/* MARATHI */}

              <button
                type="button"
                onClick={() => setLanguage("mr")}
                disabled={isVoiceActive}
                className={`px-5 py-2 rounded-full border transition ${
                  language === "mr"
                    ? "bg-purple-600 text-white"
                    : "bg-white text-white"
                }`}
              >
                मराठी
              </button>

              {/* HINDI */}

              <button
                type="button"
                onClick={() => setLanguage("hi")}
                disabled={isVoiceActive}
                className={`px-5 py-2 rounded-full border transition ${
                  language === "hi"
                    ? "bg-purple-600 text-white"
                    : "bg-white text-white"
                }`}
              >
                हिंदी
              </button>

              {/* ENGLISH */}

              <button
                type="button"
                onClick={() => setLanguage("en")}
                disabled={isVoiceActive}
                className={`px-5 py-2 rounded-full border transition ${
                  language === "en"
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                English
              </button>

            </div>
          </div>

          {/* ================================================= */}
          {/* VOICE BUTTON */}
          {/* ================================================= */}

          <div className="text-center mt-6">

            <button
              type="button"
              onClick={startVoiceAssistant}
              disabled={
                isVoiceActive || loading
              }
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-full text-lg transition"
            >
              {isListening
                ? "🎙️ Listening..."
                : isVoiceActive
                ? "🔊 Voice Assistant..."
                : "🎤 Fill Details by Voice"}
            </button>

            <p className="text-gray-500 text-sm mt-2">
              {isListening
                ? "Please speak..."
                : isVoiceActive
                ? "Please answer the question..."
                : "Select a language and answer using your voice"}
            </p>

          </div>

          {/* ================================================= */}
          {/* FIND BUTTON */}
          {/* ================================================= */}

          <div className="text-center mt-10">

            <button
              onClick={handleSubmit}
              disabled={
                loading || isVoiceActive
              }
              className="bg-[#0B3C91] hover:bg-blue-800 disabled:bg-gray-400 text-white px-10 py-4 rounded-full text-lg transition mx-auto flex items-center justify-center gap-2"
            >
              {loading ? (
                "Finding Schemes..."
              ) : (
                <>
                  <FaSearch />
                  <span>
                    Find Eligible Schemes
                  </span>
                </>
              )}
            </button>

          </div>

        </div>
      </div>
    </>
  );
}


