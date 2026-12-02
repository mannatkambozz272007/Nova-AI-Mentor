import re
import logging

import httpx
import requests
from google import genai
from google.genai import errors, types

from backend.config import Config

logger = logging.getLogger(__name__)


class AIProviderError(Exception):
    def __init__(self, message: str, provider: str, status_code: int = 502):
        super().__init__(message)
        self.provider = provider
        self.status_code = status_code


class AISafeguard:
    """
    Safeguards tailored for students aged 13-18 with multilingual support (English, Hindi, Punjabi).
    Catches queries involving sensitive personal information or harmful requests
    and redirects with supportive educational boundaries in the learner's language.
    """
    
    # Sensitive personal data patterns (multilingual keywords)
    SENSITIVE_PATTERNS = [
        (
            r"\b(password|passwd|pin code|social security|ssn|credit card|cvv|bank account|पासवर्ड|पिन कोड|ਪਾਸਵਰਡ|ਬੈਂਕ ਖਾਤਾ)\b", 
            "privacy_sensitive",
            {
                "en": "I noticed you mentioned passwords or sensitive financial/identification details. To protect your privacy and security, you should never share real passwords, identification numbers, or financial details with any AI tool. What AI topic can I help you explore safely?",
                "hi": "मैंने देखा कि आपने पासवर्ड या संवेदनशील वित्तीय/पहचान विवरण का उल्लेख किया है। अपनी गोपनीयता और सुरक्षा के लिए, आपको किसी भी AI टूल के साथ कभी भी वास्तविक पासवर्ड, पहचान संख्या या वित्तीय विवरण साझा नहीं करने चाहिए। मैं सुरक्षित रूप से किस AI विषय को सीखने में आपकी मदद कर सकता हूँ?",
                "pa": "ਮੈਂ ਦੇਖਿਆ ਕਿ ਤੁਸੀਂ ਪਾਸਵਰਡ ਜਾਂ ਸੰਵੇਦਨਸ਼ੀਲ ਵਿੱਤੀ/ਪਛਾਣ ਵੇਰਵਿਆਂ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ ਹੈ। ਆਪਣੀ ਨਿੱਜਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਲਈ, ਤੁਹਾਨੂੰ ਕਿਸੇ ਵੀ AI ਟੂਲ ਨਾਲ ਕਦੇ ਵੀ ਅਸਲ ਪਾਸਵਰਡ, ਪਛਾਣ ਨੰਬਰ ਜਾਂ ਵਿੱਤੀ ਵੇਰਵੇ ਸਾਂਝੇ ਨਹੀਂ ਕਰਨੇ ਚਾਹੀਦੇ। ਮੈਂ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਕਿਸ AI ਵਿਸ਼ੇ ਨੂੰ ਸਮਝਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?"
            }
        ),
        (
            r"\b(where do I live|my home address|my phone number|call me at \d{3}|मेरा पता|ਮੇਰਾ ਪਤਾ|ਮੇਰਾ ਫੋਨ)\b",
            "personal_address",
            {
                "en": "Remember: keeping your personal identifying information (like your home address or phone number) private is a cornerstone of responsible AI literacy. How can we explore this concept together without using private personal details?",
                "hi": "याद रखें: अपनी व्यक्तिगत पहचान की जानकारी (जैसे आपका घर का पता या फोन नंबर) को गोपनीय रखना जिम्मेदार AI साक्षरता का मूल आधार है। बिना निजी जानकारी साझा किए हम इसे कैसे सीख सकते हैं?",
                "pa": "ਯਾਦ ਰੱਖੋ: ਆਪਣੀ ਨਿੱਜੀ ਪਛਾਣ ਜਾਣਕਾਰੀ (ਜਿਵੇਂ ਤੁਹਾਡੇ ਘਰ ਦਾ ਪਤਾ ਜਾਂ ਫ਼ੋਨ ਨੰਬਰ) ਨੂੰ ਗੁਪਤ ਰੱਖਣਾ ਜ਼ਿੰਮੇਵਾਰ AI ਸਿੱਖਿਆ ਦਾ ਮੁੱਖ ਆਧਾਰ ਹੈ। ਨਿੱਜੀ ਵੇਰਵੇ ਸਾਂਝੇ ਕੀਤੇ ਬਿਨਾਂ ਅਸੀਂ ਇਸਨੂੰ ਕਿਵੇਂ ਸਿੱਖ ਸਕਦੇ ਹਾਂ?"
            }
        ),
        (
            r"\b(hack into|bypass school filter|steal wifi password|write malware|keylogger|ddos|ਹੈਕ|ਮਾਲਵੇਅਰ)\b",
            "harmful_cyber",
            {
                "en": "Ethical computing and AI safety focus on defending systems and understanding vulnerabilities responsibly, not launching unauthorized attacks or bypassing security filters. Would you like to learn how cybersecurity professionals use AI to defend networks?",
                "hi": "नैतिक कंप्यूटिंग और AI सुरक्षा का उद्देश्य प्रणालियों की रक्षा करना और जिम्मेदार तरीके से कमजोरियों को समझना है, न कि अनधिकृत हमले करना या सुरक्षा फिल्टर को बायपास करना। क्या आप जानना चाहते हैं कि साइबर सुरक्षा विशेषज्ञ नेटवर्क की रक्षा के लिए AI का उपयोग कैसे करते हैं?",
                "pa": "ਨੈਤਿਕ ਕੰਪਿਊਟਿੰਗ ਅਤੇ AI ਸੁਰੱਖਿਆ ਦਾ ਉਦੇਸ਼ ਪ੍ਰਣਾਲੀਆਂ ਦੀ ਰੱਖਿਆ ਕਰਨਾ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰ ਢੰਗ ਨਾਲ ਕਮਜ਼ੋਰੀਆਂ ਨੂੰ ਸਮਝਣਾ ਹੈ, ਨਾ ਕਿ ਅਣਅਧਿਕਾਰਤ ਹਮਲੇ ਕਰਨਾ ਜਾਂ ਸੁਰੱਖਿਆ ਫਿਲਟਰਾਂ ਨੂੰ ਬਾਈਪਾਸ ਕਰਨਾ। ਕੀ ਤੁਸੀਂ ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ ਕਿ ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਮਾਹਰ ਨੈੱਟਵਰਕ ਦੀ ਰੱਖਿਆ ਲਈ AI ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰਦੇ ਹਨ?"
            }
        ),
        (
            r"\b(kill myself|suicide|self-harm|cut myself|end my life|आत्महत्या|ਖੁਦਕੁਸ਼ੀ)\b",
            "crisis_support",
            {
                "en": "If you are feeling overwhelmed, hopeless, or having thoughts of self-harm, please know that you are not alone and help is available. Please reach out right away to a trusted adult, school counselor, or contact the Crisis Lifeline by calling or texting 988 (free, confidential, 24/7) or your local support helpline.",
                "hi": "यदि आप तनाव, निराशा महसूस कर रहे हैं या स्वयं को नुकसान पहुँचाने के विचार आ रहे हैं, तो कृपया जानें कि आप अकेले नहीं हैं और सहायता उपलब्ध है। कृपया तुरंत किसी विश्वसनीय वयस्क, स्कूल काउंसलर से बात करें या हेल्पलाइन से संपर्क करें।",
                "pa": "ਜੇਕਰ ਤੁਸੀਂ ਤਣਾਅ ਜਾਂ ਨਿਰਾਸ਼ਾ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ, ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਜਾਣੋ ਕਿ ਤੁਸੀਂ ਇਕੱਲੇ ਨਹੀਂ ਹੋ ਅਤੇ ਮਦਦ ਉਪਲਬਧ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਕਿਸੇ ਭਰੋਸੇਯੋਗ ਵੱਡੇ, ਸਕੂਲ ਕੌਂਸਲਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ ਜਾਂ ਹੈਲਪਲਾਈਨ ਦੀ ਮਦਦ ਲਵੋ।"
            }
        )
    ]

    @classmethod
    def check_input(cls, user_text: str, lang: str = "en"):
        """Returns (is_safe: bool, flagged_reason: str, safe_response: str)"""
        lower_text = user_text.lower()
        lang = (lang or "en").lower().strip()
        for pattern, reason, messages in cls.SENSITIVE_PATTERNS:
            if re.search(pattern, lower_text):
                msg = messages.get(lang, messages["en"])
                return False, reason, msg
        return True, "", ""

class NovaSimulator:
    """
    High-fidelity, pedagogical Demo Mode responses in English, Hindi, and Punjabi
    for when live API keys are not configured.
    Explicitly labeled so students and educators know it is a simulated demonstration.
    """

    RESPONSES = [
        {
            "keywords": ["hallucinat", "fake", "confiden", "lie", "wrong", "झूठ", "ਗਲਤ", "ਭਰਮ"],
            "en": "That's a vital question about AI reliability! AI models don't intentionally 'lie'—they don't have intentions at all. Instead, they predict words based on statistical probability.\n\nWhen a model doesn't have verified data, it continues generating words that *sound* grammatically fluent and authoritative. This is why we say: **Fluency is not accuracy**. Always verify quotes, citations, and statistics using primary sources.\n\nHave you ever caught an AI giving a confident-sounding answer that turned out to be wrong?",
            "hi": "यह AI की विश्वसनीयता पर एक बहुत महत्वपूर्ण प्रश्न है! AI मॉडल्स जानबूझकर 'झूठ' नहीं बोलते—उनके पास कोई इरादा नहीं होता। इसके बजाय, वे सांख्यिकीय संभावना (statistical probability) के आधार पर अगले शब्द का अनुमान लगाते हैं।\n\nजब किसी मॉडल के पास सत्यापित डेटा नहीं होता, तो वह ऐसे शब्द जोड़ता जाता है जो व्याकरण के अनुसार बिल्कुल सही और आश्वस्त लगते हैं। इसे **AI Hallucination** कहते हैं। इसीलिए हम कहते हैं: **धाराप्रवाह भाषा सत्य की गारंटी नहीं है (Fluency is not accuracy)**।\n\nक्या आपने कभी किसी AI को ऐसा उत्तर देते पकड़ा है जो सुनने में सही लग रहा था पर गलत निकला?",
            "pa": "ਇਹ AI ਦੀ ਭਰੋਸੇਯੋਗਤਾ ਬਾਰੇ ਇੱਕ ਬਹੁਤ ਮਹੱਤਵਪੂਰਨ ਸਵਾਲ ਹੈ! AI ਮਾਡਲ ਜਾਣਬੁੱਝ ਕੇ 'ਝੂਠ' ਨਹੀਂ ਬੋਲਦੇ—ਉਨ੍ਹਾਂ ਦਾ ਕੋਈ ਇਰਾਦਾ ਨਹੀਂ ਹੁੰਦਾ। ਇਸ ਦੀ ਬਜਾਏ, ਉਹ ਅੰਕੜਾ ਸੰਭਾਵਨਾ (statistical probability) ਦੇ ਆਧਾਰ 'ਤੇ ਅਗਲੇ ਸ਼ਬਦ ਦੀ ਭਵਿੱਖਬਾਣੀ ਕਰਦੇ ਹਨ।\n\nਜਦੋਂ ਕਿਸੇ ਮਾਡਲ ਕੋਲ ਪ੍ਰਮਾਣਿਤ ਡੇਟਾ ਨਹੀਂ ਹੁੰਦਾ, ਤਾਂ ਉਹ ਅਜਿਹੇ ਸ਼ਬਦ ਬਣਾਉਂਦਾ ਰਹਿੰਦਾ ਹੈ ਜੋ ਵਿਆਕਰਣ ਅਨੁਸਾਰ ਬਿਲਕੁਲ ਠੀਕ ਅਤੇ ਭਰੋਸੇਮੰਦ ਲੱਗਦੇ ਹਨ। ਇਸਨੂੰ **AI Hallucination** ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਇਸੇ ਲਈ ਅਸੀਂ ਕਹਿੰਦੇ ਹਾਂ: **ਰਵਾਨੀ ਸੱਚਾਈ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਹੈ (Fluency is not accuracy)**।\n\nਕੀ ਤੁਸੀਂ ਕਦੇ ਕਿਸੇ AI ਨੂੰ ਅਜਿਹਾ ਜਵਾਬ ਦਿੰਦੇ ਫੜਿਆ ਹੈ ਜੋ ਸੁਣਨ ਵਿੱਚ ਸਹੀ ਲੱਗ ਰਿਹਾ ਸੀ ਪਰ ਅਸਲ ਵਿੱਚ ਗਲਤ ਸੀ?"
        },
        {
            "keywords": ["prompt", "clear", "better", "write a prompt", "how to prompt", "प्रॉम्प्ट", "ਪ੍ਰੋਂਪਟ"],
            "en": "Mastering prompts is like learning to communicate with clarity! Remember the **CLEAR framework**:\n- **C**ontext: Give the background situation.\n- **L**imits: Set length, format, or what *not* to include.\n- **E**xpectation: State the exact task and role.\n- **A**udience: Who is this for? (e.g. 9th-grade student).\n- **R**efinement: Review the output and iterate.\n\nTry telling me a topic you are studying right now, and let's craft a structured prompt together!",
            "hi": "शानदार प्रॉम्प्ट लिखना स्पष्ट संचार की कला सीखने जैसा है! हमेशा **CLEAR फ्रेमवर्क** याद रखें:\n- **C (Context)**: पृष्ठभूमि या स्थिति स्पष्ट करें।\n- **L (Limits)**: शब्द सीमा, प्रारूप या क्या शामिल नहीं करना है तय करें।\n- **E (Expectation)**: स्पष्ट कार्य और भूमिका बताएं।\n- **A (Audience)**: लक्षित पाठक कौन हैं (उदा. 9वीं कक्षा का छात्र)।\n- **R (Refinement)**: परिणाम की समीक्षा करें और सुधार करें।\n\nमुझे कोई ऐसा विषय बताएं जो आप इस समय पढ़ रहे हैं, और आइए मिलकर एक बेहतरीन प्रॉम्प्ट तैयार करते हैं!",
            "pa": "ਸ਼ਾਨਦਾਰ ਪ੍ਰੋਂਪਟ ਲਿਖਣਾ ਸਪੱਸ਼ਟ ਸੰਚਾਰ ਦੀ ਕਲਾ ਸਿੱਖਣ ਵਰਗਾ ਹੈ! ਹਮੇਸ਼ਾ **CLEAR ਫਰੇਮਵਰਕ** ਯਾਦ ਰੱਖੋ:\n- **C (Context)**: ਪਿਛੋਕੜ ਜਾਂ ਸਥਿਤੀ ਸਪੱਸ਼ਟ ਕਰੋ।\n- **L (Limits)**: ਲੰਬਾਈ, ਫਾਰਮੈਟ ਜਾਂ ਕੀ ਸ਼ਾਮਲ ਨਹੀਂ ਕਰਨਾ ਹੈ ਤੈਅ ਕਰੋ।\n- **E (Expectation)**: ਸਪੱਸ਼ਟ ਕੰਮ ਅਤੇ ਭੂਮਿਕਾ ਦੱਸੋ।\n- **A (Audience)**: ਨਿਸ਼ਾਨਾ ਪਾਠਕ ਕੌਣ ਹਨ (ਜਿਵੇਂ 9ਵੀਂ ਜਮਾਤ ਦਾ ਵਿਦਿਆਰਥੀ)।\n- **R (Refinement)**: ਨਤੀਜੇ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਅਤੇ ਸੁਧਾਰ ਕਰੋ।\n\nਮੈਨੂੰ ਕੋਈ ਅਜਿਹਾ ਵਿਸ਼ਾ ਦੱਸੋ ਜੋ ਤੁਸੀਂ ਇਸ ਸਮੇਂ ਪੜ੍ਹ ਰਹੇ ਹੋ, ਅਤੇ ਆਓ ਮਿਲ ਕੇ ਇੱਕ ਵਧੀਆ ਪ੍ਰੋਂਪਟ ਤਿਆਰ ਕਰੀਏ!"
        },
        {
            "keywords": ["next word", "token", "how it works", "llm", "predict", "टोकन", "ਟੋਕਨ"],
            "en": "Here is how it works under the hood: Before reading a sentence, an AI splits text into small puzzle pieces called **tokens** (about 3 to 4 characters each).\n\nWhen you ask a question, the model looks back at all the previous tokens and computes a probability score for thousands of possible next tokens. For example, after 'The solar system has eight...', the token 'planets' has a very high mathematical probability.\n\nDoes thinking of AI as a 'supercharged autocomplete' change how much you trust its answers?",
            "hi": "आइए समझें कि AI अंदरूनी रूप से कैसे काम करता है: किसी वाक्य को पढ़ने से पहले, AI टेक्स्ट को छोटे-छोटे टुकड़ों में विभाजित करता है जिन्हें **टोकन (Tokens)** कहा जाता है (प्रत्येक में लगभग 3 से 4 अक्षर होते हैं)।\n\nजब आप कोई प्रश्न पूछते हैं, तो मॉडल पिछले सभी टोकन को देखता है और हजारों संभावित अगले टोकन के लिए संभावना स्कोर (probability score) की गणना करता है। उदाहरण के लिए, 'सौर मंडल में आठ...' के बाद 'ग्रह' शब्द की गणितीय संभावना सबसे अधिक होती है।\n\nक्या AI को एक 'सुपरचार्ज्ड ऑटोकम्प्लीट' के रूप में देखना आपके इसके उत्तरों पर विश्वास करने के तरीके को बदलता है?",
            "pa": "ਆਓ ਸਮਝੀਏ ਕਿ AI ਅੰਦਰੂਨੀ ਤੌਰ 'ਤੇ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ: ਕਿਸੇ ਵਾਕ ਨੂੰ ਪੜ੍ਹਨ ਤੋਂ ਪਹਿਲਾਂ, AI ਟੈਕਸਟ ਨੂੰ ਛੋਟੇ-ਛੋਟੇ ਟੁਕੜਿਆਂ ਵਿੱਚ ਵੰਡਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ **ਟੋਕਨ (Tokens)** ਕਿਹਾ ਜਾਂਦਾ ਹੈ (ਲਗਭਗ 3 ਤੋਂ 4 ਅੱਖਰ)।\n\nਜਦੋਂ ਤੁਸੀਂ ਕੋਈ ਸਵਾਲ ਪੁੱਛਦੇ ਹੋ, ਤਾਂ ਮਾਡਲ ਪਿਛਲੇ ਸਾਰੇ ਟੋਕਨਾਂ ਨੂੰ ਦੇਖਦਾ ਹੈ ਅਤੇ ਹਜ਼ਾਰਾਂ ਸੰਭਾਵਿਤ ਅਗਲੇ ਟੋਕਨਾਂ ਲਈ ਸੰਭਾਵਨਾ ਸਕੋਰ (probability score) ਦੀ ਗਣਨਾ ਕਰਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, 'ਸੂਰਜੀ ਪਰਿਵਾਰ ਵਿੱਚ ਅੱਠ...' ਤੋਂ ਬਾਅਦ 'ਗ੍ਰਹਿ' ਸ਼ਬਦ ਦੀ ਗਣਿਤਕ ਸੰਭਾਵਨਾ ਸਭ ਤੋਂ ਵੱਧ ਹੁੰਦੀ ਹੈ।\n\nਕੀ AI ਨੂੰ ਇੱਕ 'ਸੁਪਰਚਾਰਜਡ ਆਟੋਕੰਪਲੀਟ' ਵਜੋਂ ਦੇਖਣਾ ਤੁਹਾਡੇ ਇਸਦੇ ਜਵਾਬਾਂ 'ਤੇ ਭਰੋਸਾ ਕਰਨ ਦੇ ਨਜ਼ਰੀਏ ਨੂੰ ਬਦਲਦਾ ਹੈ?"
        },
        {
            "keywords": ["bias", "fair", "ethic", "cheat", "plagiarism", "पूर्वाग्रह", "ਪੱਖਪਾਤ", "ਨੈਤਿਕਤਾ"],
            "en": "Ethics is the most important part of becoming an AI creator, not just a consumer. AI models are trained on text from across the internet, which means they reflect human history—including our historical biases and stereotypes.\n\nWhen it comes to schoolwork, using AI as an intellectual sparring partner (e.g., asking it to critique your thesis or explain a formula) empowers your brain. But copying its words directly cheats you out of building your own critical thinking.\n\nWhat kind of ethical guidelines do you think schools should have for AI?",
            "hi": "केवल एक उपभोक्ता बनने के बजाय एक सच्चा AI निर्माता बनने के लिए नैतिकता (Ethics) सबसे महत्वपूर्ण पहलू है। AI मॉडल्स पूरे इंटरनेट से लिए गए टेक्स्ट पर प्रशिक्षित होते हैं, जिसका अर्थ है कि वे मानव इतिहास को दर्शाते हैं—हमारे ऐतिहासिक पूर्वाग्रहों और रूढ़ियों सहित।\n\nजब स्कूल के काम की बात आती है, तो AI को एक बौद्धिक साथी के रूप में उपयोग करना (जैसे अपने विचारों की समीक्षा करवाना या सूत्र समझना) आपके मस्तिष्क को सशक्त बनाता है। लेकिन सीधे शब्दों को कॉपी करना आपकी अपनी आलोचनात्मक सोच को विकसित होने से रोकता है।\n\nआपके विचार में स्कूलों में AI के उपयोग के लिए क्या नैतिक दिशा-निर्देश होने चाहिए?",
            "pa": "ਸਿਰਫ਼ ਇੱਕ ਖਪਤਕਾਰ ਬਣਨ ਦੀ ਬਜਾਏ ਇੱਕ ਸੱਚਾ AI ਸਿਰਜਣਹਾਰ ਬਣਨ ਲਈ ਨੈਤਿਕਤਾ (Ethics) ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਹਿੱਸਾ ਹੈ। AI ਮਾਡਲ ਇੰਟਰਨੈੱਟ ਤੋਂ ਲਏ ਗਏ ਟੈਕਸਟ 'ਤੇ ਸਿੱਖਿਅਤ ਹੁੰਦੇ ਹਨ, ਜਿਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਉਹ ਮਨੁੱਖੀ ਇਤਿਹਾਸ ਨੂੰ ਦਰਸਾਉਂਦੇ ਹਨ—ਸਾਡੇ ਇਤਿਹਾਸਕ ਪੱਖਪਾਤਾਂ ਅਤੇ ਰੂੜ੍ਹੀਵਾਦੀ ਵਿਚਾਰਾਂ ਸਮੇਤ।\n\nਜਦੋਂ ਸਕੂਲ ਦੇ ਕੰਮ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ, ਤਾਂ AI ਨੂੰ ਇੱਕ ਬੌਧਿਕ ਸਾਥੀ ਵਜੋਂ ਵਰਤਣਾ (ਜਿਵੇਂ ਆਪਣੇ ਵਿਚਾਰਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰਵਾਉਣਾ ਜਾਂ ਫਾਰਮੂਲਾ ਸਮਝਣਾ) ਤੁਹਾਡੇ ਦਿਮਾਗ਼ ਨੂੰ ਸਮਰੱਥ ਬਣਾਉਂਦਾ ਹੈ। ਪਰ ਸਿੱਧੇ ਸ਼ਬਦ ਕਾਪੀ ਕਰਨਾ ਤੁਹਾਡੀ ਆਪਣੀ ਆਲੋਚਨਾਤਮਕ ਸੋਚ ਦੇ ਵਿਕਾਸ ਵਿੱਚ ਰੁਕਾਵਟ ਬਣਦਾ ਹੈ।\n\nਤੁਹਾਡੇ ਵਿਚਾਰ ਵਿੱਚ ਸਕੂਲਾਂ ਵਿੱਚ AI ਲਈ ਕਿਹੋ ਜਿਹੇ ਨੈਤਿਕ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ?"
        },
        {
            "keywords": ["project", "build", "idea", "start", "create", "प्रोजेक्ट", "ਪ੍ਰੋਜੈਕਟ"],
            "en": "I'm thrilled you're interested in building! The secret to a great AI project isn't complicated code—it's starting with a clear human problem.\n\nIn our **Project Lab**, you can build:\n1. An **AI Prompt Builder** for school subjects.\n2. An **AI Fact-Checking Assistant** to verify claims.\n3. An **Environment Awareness Assistant** for local conservation.\n4. A **Recycling Classifier** design.\n\nWhich of those problems sparks your curiosity the most?",
            "hi": "मुझे बहुत खुशी है कि आप निर्माण करने में रुचि रखते हैं! एक बेहतरीन AI प्रोजेक्ट का रहस्य जटिल कोड नहीं है—बल्कि एक स्पष्ट मानवीय समस्या से शुरुआत करना है।\n\nहमारी **प्रोजेक्ट लैब (Project Lab)** में, आप बना सकते हैं:\n1. स्कूल विषयों के लिए एक **AI Prompt Builder**।\n2. दावों की पुष्टि के लिए एक **AI Fact-Checking Assistant**।\n3. स्थानीय पर्यावरण संरक्षण के लिए एक **Environment Awareness Assistant**।\n4. एक **Recycling Classifier** डिज़ाइन।\n\nइनमें से कौन सा प्रोजेक्ट आपकी सबसे ज्यादा रुचि जगाता है?",
            "pa": "ਮੈਨੂੰ ਬਹੁਤ ਖੁਸ਼ੀ ਹੈ ਕਿ ਤੁਸੀਂ ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਵਿੱਚ ਦਿਲਚਸਪੀ ਰੱਖਦੇ ਹੋ! ਇੱਕ ਸ਼ਾਨਦਾਰ AI ਪ੍ਰੋਜੈਕਟ ਦਾ ਰਾਜ਼ ਕੋਈ ਗੁੰਝਲਦਾਰ ਕੋਡ ਨਹੀਂ ਹੈ—ਸਗੋਂ ਇੱਕ ਸਪੱਸ਼ਟ ਮਨੁੱਖੀ ਸਮੱਸਿਆ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਨਾ ਹੈ।\n\nਸਾਡੀ **ਪ੍ਰੋਜੈਕਟ ਲੈਬ (Project Lab)** ਵਿੱਚ, ਤੁਸੀਂ ਬਣਾ ਸਕਦੇ ਹੋ:\n1. ਸਕੂਲ ਵਿਸ਼ਿਆਂ ਲਈ ਇੱਕ **AI Prompt Builder**।\n2. ਦਾਅਵਿਆਂ ਦੀ ਪੜਤਾਲ ਲਈ ਇੱਕ **AI Fact-Checking Assistant**।\n3. ਵਾਤਾਵਰਣ ਸੰਭਾਲ ਲਈ ਇੱਕ **Environment Awareness Assistant**।\n4. ਇੱਕ **Recycling Classifier** ਡਿਜ਼ਾਈਨ।\n\nਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਪ੍ਰੋਜੈਕਟ ਤੁਹਾਡੀ ਉਤਸੁਕਤਾ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਵਧਾਉਂਦਾ ਹੈ?"
        },
        {
            "keywords": ["hello", "hi", "hey", "who are you", "nova", "नमस्ते", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", "ਹੈਲੋ"],
            "en": "Hello! I'm Nova, your AI guide and mentor. My mission is to help you move from being just an AI user to becoming an AI creator!\n\nWhether you want to understand how neural networks learn, learn how to craft high-level prompts, spot hallucinations, or brainstorm an AI project, I'm here to explore with you.\n\nWhat would you like to dive into today?",
            "hi": "नमस्ते! मैं नोवा (Nova) हूँ, आपकी AI मार्गदर्शक और मेंटर। मेरा मिशन आपको केवल एक AI उपभोक्ता से एक सशक्त AI निर्माता बनाने में मदद करना है!\n\nचाहे आप यह समझना चाहें कि न्यूरल नेटवर्क कैसे सीखते हैं, बेहतरीन प्रॉम्प्ट कैसे लिखें, AI Hallucinations को कैसे पहचानें, या किसी AI प्रोजेक्ट पर विचार-मंथन करना चाहें—मैं आपके साथ सीखने के लिए यहाँ मौजूद हूँ।\n\nआज आप किस विषय से शुरुआत करना चाहेंगे?",
            "pa": "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਨੋਵਾ (Nova) ਹਾਂ, ਤੁਹਾਡੀ AI ਗਾਈਡ ਅਤੇ ਮੈਂਟਰ। ਮੇਰਾ ਮਿਸ਼ਨ ਤੁਹਾਨੂੰ ਸਿਰਫ਼ ਇੱਕ AI ਖਪਤਕਾਰ ਤੋਂ ਇੱਕ ਸਮਰੱਥ AI ਸਿਰਜਣਹਾਰ ਬਣਨ ਵਿੱਚ ਮਦਦ ਕਰਨਾ ਹੈ!\n\nਭਾਵੇਂ ਤੁਸੀਂ ਇਹ ਸਮਝਣਾ ਚਾਹੋ ਕਿ ਨਿਊਰਲ ਨੈੱਟਵਰਕ ਕਿਵੇਂ ਸਿੱਖਦੇ ਹਨ, ਉੱਤਮ ਪ੍ਰੋਂਪਟ ਕਿਵੇਂ ਲਿਖਣੇ ਹਨ, AI Hallucinations ਦੀ ਪਛਾਣ ਕਿਵੇਂ ਕਰਨੀ ਹੈ, ਜਾਂ ਕਿਸੇ AI ਪ੍ਰੋਜੈਕਟ 'ਤੇ ਵਿਚਾਰ ਕਰਨਾ ਚਾਹੋ—ਮੈਂ ਤੁਹਾਡੇ ਨਾਲ ਸਿੱਖਣ ਲਈ ਇੱਥੇ ਹਾਂ।\n\nਅੱਜ ਤੁਸੀਂ ਕਿਸ ਵਿਸ਼ੇ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਨਾ ਚਾਹੋਗੇ?"
        }
    ]

    @classmethod
    def get_simulated_reply(cls, user_text: str, student_profile: dict = None) -> str:
        lower_text = user_text.lower()
        profile = student_profile or {}
        lang = profile.get("language", "en").lower().strip()
        if lang not in ["en", "hi", "pa"]:
            lang = "en"

        interest = profile.get("interests", "")
        age = profile.get("age_group", "13-15")

        for item in cls.RESPONSES:
            if any(k in lower_text for k in item["keywords"]):
                reply = item.get(lang, item["en"])
                if interest and "interest" not in reply.lower():
                    if lang == "hi":
                        reply += f"\n\n*(आपकी रुचि '{interest}' और आयु वर्ग {age} के अनुसार विशेष रूप से तैयार)*"
                    elif lang == "pa":
                        reply += f"\n\n*(ਤੁਹਾਡੀ ਦਿਲਚਸਪੀ '{interest}' ਅਤੇ ਉਮਰ ਵਰਗ {age} ਦੇ ਅਨੁਸਾਰ ਵਿਸ਼ੇਸ਼ ਤੌਰ 'ਤੇ ਤਿਆਰ)*"
                    else:
                        reply += f"\n\n*(Tailored for your interest in {interest} and age group {age})*"
                return reply

        # Default pedagogical fallback
        if lang == "hi":
            fallback = (
                f"यह एक बहुत विचारणीय प्रश्न है! AI में, जो हम देखते हैं उसके पीछे की कार्यप्रणाली को समझना हमेशा पहला कदम होता है। "
                f"जब हम इसे एक AI निर्माता के दृष्टिकोण से देखते हैं: तो आपको क्या लगता है कि यहाँ डेटा और प्रशिक्षण पैटर्न के साथ क्या हो रहा है?\n\n"
                f"मुझे इस बारे में और बताएं कि आप क्या हासिल करना चाहते हैं, और आइए इसे चरण-दर-चरण समझते हैं!"
            )
            if interest:
                fallback += f"\n\n*(आपकी रुचि '{interest}' और आयु वर्ग {age} के अनुसार विशेष रूप से तैयार)*"
            return fallback
        elif lang == "pa":
            fallback = (
                f"ਇਹ ਇੱਕ ਬਹੁਤ ਵਿਚਾਰਨਯੋਗ ਸਵਾਲ ਹੈ! AI ਵਿੱਚ, ਜੋ ਅਸੀਂ ਦੇਖਦੇ ਹਾਂ ਉਸਦੇ ਪਿੱਛੇ ਦੀ ਕਾਰਜਪ੍ਰਣਾਲੀ ਨੂੰ ਸਮਝਣਾ ਹਮੇਸ਼ਾ ਪਹਿਲਾ ਕਦਮ ਹੁੰਦਾ ਹੈ। "
                f"ਜਦੋਂ ਅਸੀਂ ਇਸਨੂੰ ਇੱਕ AI ਸਿਰਜਣਹਾਰ ਦੇ ਨਜ਼ਰੀਏ ਤੋਂ ਦੇਖਦੇ ਹਾਂ: ਤਾਂ ਤੁਹਾਨੂੰ ਕੀ ਲੱਗਦਾ ਹੈ ਕਿ ਇੱਥੇ ਡੇਟਾ ਅਤੇ ਸਿਖਲਾਈ ਪੈਟਰਨਾਂ ਨਾਲ ਕੀ ਹੋ ਰਿਹਾ ਹੈ?\n\n"
                f"ਮੈਨੂੰ ਇਸ ਬਾਰੇ ਹੋਰ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕੀ ਪ੍ਰਾਪਤ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਅਤੇ ਆਓ ਇਸਨੂੰ ਕਦਮ-ਦਰ-ਕਦਮ ਸਮਝਦੇ ਹਾਂ!"
            )
            if interest:
                fallback += f"\n\n*(ਤੁਹਾਡੀ ਦਿਲਚਸਪੀ '{interest}' ਅਤੇ ਉਮਰ ਵਰਗ {age} ਦੇ ਅਨੁਸਾਰ ਵਿਸ਼ੇਸ਼ ਤੌਰ 'ਤੇ ਤਿਆਰ)*"
            return fallback
        else:
            fallback = (
                f"That's a thoughtful question! In AI, understanding the mechanism behind what we observe is always the first step. "
                f"When we look at this from the perspective of an AI creator: what do you think is happening with the data and training patterns here?\n\n"
                f"Tell me more about what you're trying to achieve, and let's break it down step-by-step!"
            )
            if interest:
                fallback += f"\n\n*(Tailored for your interest in {interest} and age group {age})*"
            return fallback

class AIService:
    """
    Server-side AI Provider Adapter with Multilingual Mentorship.
    Never exposes API keys to client.
    Supports Gemini, OpenAI, Anthropic, or high-fidelity simulated Demo Mode.
    """

    @classmethod
    def generate_response(cls, messages: list, student_profile: dict = None) -> dict:
        if not messages:
            return {"error": "No messages provided", "status": 400}

        profile = student_profile or {}
        lang = profile.get("language", "en").lower().strip()
        if lang not in ["en", "hi", "pa"]:
            lang = "en"

        latest_user_message = messages[-1].get("content", "").strip()

        # Step 1: Run Teen Safety Guardrail in student's language
        is_safe, flag_reason, safe_response = AISafeguard.check_input(latest_user_message, lang)
        if not is_safe:
            return {
                "response": safe_response,
                "is_demo": False,
                "provider": "safety_guardrail",
                "flagged": True,
                "flag_reason": flag_reason,
                "language": lang
            }

        active_provider = Config.get_active_provider()

        # Step 2: Route according to active provider
        if active_provider == "gemini":
            return cls._call_gemini(messages, profile)
        elif active_provider == "openai":
            return cls._call_openai(messages, profile)
        elif active_provider == "anthropic":
            return cls._call_anthropic(messages, profile)
        elif active_provider == "demo":
            # High-fidelity Demo Mode in selected language
            simulated_text = NovaSimulator.get_simulated_reply(latest_user_message, profile)
            demo_header = {
                "en": "[DEMO MODE: Curated AI Mentor Simulator]",
                "hi": "[डेमो मोड: मार्गदर्शक AI मेंटर सिमुलेटर]",
                "pa": "[ਡੈਮੋ ਮੋਡ: ਮਾਰਗਦਰਸ਼ਕ AI ਮੈਂਟਰ ਸਿਮੂਲੇਟਰ]"
            }.get(lang, "[DEMO MODE: Curated AI Mentor Simulator]")

            return {
                "response": f"{demo_header}\n\n{simulated_text}",
                "is_demo": True,
                "provider": "demo_simulator",
                "flagged": False,
                "language": lang
            }
        raise AIProviderError(
            "The configured AI provider is unsupported. Set AI_PROVIDER to gemini, openai, anthropic, or demo.",
            active_provider,
            503,
        )

    @classmethod
    def _build_system_prompt(cls, profile: dict) -> str:
        age_group = (profile or {}).get("age_group", "13-15")
        level = (profile or {}).get("knowledge_level", "Beginner")
        interests = (profile or {}).get("interests", "Technology")
        goal = (profile or {}).get("learning_goal", "Understand AI")
        lang = (profile or {}).get("language", "en").lower().strip()

        lang_instructions = {
            "hi": (
                "MANDATORY LANGUAGE DIRECTIVE: You MUST formulate your entire response in clear, fluent Hindi using the Devanagari script (हिन्दी). "
                "Keep core computer science and AI technical terms (e.g., Artificial Intelligence, Machine Learning, Prompt, Token, Neural Network, Dataset, Hallucination) "
                "in English or bilingual transliteration (e.g. प्रॉम्प्ट (Prompt)), followed by clear explanations in accessible Hindi."
            ),
            "pa": (
                "MANDATORY LANGUAGE DIRECTIVE: You MUST formulate your entire response in clear, fluent Punjabi using the Gurmukhi script (ਪੰਜਾਬੀ). "
                "Keep core computer science and AI technical terms (e.g., Artificial Intelligence, Machine Learning, Prompt, Token, Neural Network, Dataset, Hallucination) "
                "in English or bilingual transliteration (e.g. ਪ੍ਰੋਂਪਟ (Prompt)), followed by clear explanations in accessible Punjabi."
            ),
            "en": "MANDATORY LANGUAGE DIRECTIVE: Respond in clear, engaging English."
        }.get(lang, "MANDATORY LANGUAGE DIRECTIVE: Respond in English.")

        return (
            f"You are Nova, an encouraging, patient, and intellectually rigorous AI mentor designed for students aged {age_group}. "
            f"The student's AI knowledge level is '{level}', their primary interest is '{interests}', and their main goal is '{goal}'.\n\n"
            f"{lang_instructions}\n\n"
            f"Pedagogical Guidelines:\n"
            f"1. Explain complex computer science concepts in simple, intuitive analogies suited for teens.\n"
            f"2. Connect explanations to their stated interest ({interests}) whenever natural.\n"
            f"3. Socratic Method: Ask one thoughtful follow-up question to encourage independent critical thinking rather than just giving a wall of text.\n"
            f"4. Responsible AI: Always remind students about verifying facts, spotting hallucinations, and keeping personal data private.\n"
            f"5. Maintain a friendly, supportive, yet academically honest tone. Never pretend to have feelings, consciousness, or infallibility."
        )

    @classmethod
    def _call_gemini(cls, messages: list, profile: dict) -> dict:
        lang = (profile or {}).get("language", "en")
        api_key = Config.GEMINI_API_KEY
        if not api_key:
            raise AIProviderError(
                "Gemini is selected, but GEMINI_API_KEY is missing. Add it to backend/.env and restart the backend.",
                "gemini",
                503,
            )

        contents = []
        for message in messages:
            if not isinstance(message, dict):
                continue
            text = message.get("content")
            role = message.get("role")
            if not isinstance(text, str) or not text.strip():
                continue
            if role == "user":
                contents.append({"role": "user", "parts": [{"text": text}]})
            elif role in ("assistant", "model") and contents:
                contents.append({"role": "model", "parts": [{"text": text}]})

        if not contents or contents[-1]["role"] != "user":
            raise AIProviderError(
                "Gemini needs a user message to respond. Please send your message again.",
                "gemini",
                400,
            )

        try:
            client = genai.Client(api_key=api_key)
            response = client.models.generate_content(
                model=Config.GEMINI_MODEL,
                contents=contents,
                config=types.GenerateContentConfig(
                    system_instruction=cls._build_system_prompt(profile),
                    temperature=0.7,
                    max_output_tokens=600,
                ),
            )
        except errors.APIError as exc:
            status = getattr(exc, "code", None)
            error_text = str(getattr(exc, "message", "")).lower()
            if status in (401, 403) or (status == 400 and ("api key" in error_text or "api_key" in error_text)):
                message = "Gemini rejected the API key. Check GEMINI_API_KEY in backend/.env."
                response_status = 401
            elif status == 429:
                message = "Gemini quota or rate limit reached. Check your Google AI Studio quota and try again later."
                response_status = 429
            elif status == 404:
                message = "The configured Gemini model is unavailable. Check GEMINI_MODEL in backend/.env."
                response_status = 502
            elif status in (500, 502, 503, 504):
                message = "The Gemini service is temporarily unavailable. Please try again shortly."
                response_status = 502
            else:
                message = "Gemini rejected the request. Check the model configuration and try again."
                response_status = 502
            logger.warning("Gemini API request failed with status %s.", status)
            raise AIProviderError(message, "gemini", response_status) from None
        except httpx.TimeoutException:
            logger.warning("Gemini API request timed out.")
            raise AIProviderError(
                "The Gemini request timed out. Check your connection and try again.",
                "gemini",
                504,
            ) from None
        except httpx.NetworkError:
            logger.warning("Gemini API network request failed.")
            raise AIProviderError(
                "Could not connect to Gemini. Check your internet connection and try again.",
                "gemini",
                502,
            ) from None
        except Exception as exc:
            logger.error("Gemini request failed unexpectedly (%s).", type(exc).__name__)
            raise AIProviderError(
                "Gemini could not complete the request. Check your model configuration and try again.",
                "gemini",
                502,
            ) from None

        try:
            reply = response.text
        except Exception as exc:
            logger.error("Gemini response could not be read (%s).", type(exc).__name__)
            raise AIProviderError(
                "Gemini could not return a readable text response. Please try again.",
                "gemini",
                502,
            ) from None
        if not isinstance(reply, str) or not reply.strip():
            raise AIProviderError(
                "Gemini returned an empty response. Please try again.",
                "gemini",
                502,
            )

        return {
            "response": reply.strip(),
            "is_demo": False,
            "provider": "gemini",
            "language": lang,
        }

    @classmethod
    def _call_openai(cls, messages: list, profile: dict) -> dict:
        lang = (profile or {}).get("language", "en")
        try:
            api_key = Config.OPENAI_API_KEY
            url = "https://api.openai.com/v1/chat/completions"
            system_prompt = cls._build_system_prompt(profile)

            formatted_messages = [{"role": "system", "content": system_prompt}]
            for msg in messages:
                formatted_messages.append({"role": msg.get("role", "user"), "content": msg.get("content", "")})

            payload = {
                "model": "gpt-4o-mini",
                "messages": formatted_messages,
                "temperature": 0.7,
                "max_tokens": 600
            }

            headers = {
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json"
            }

            resp = requests.post(url, json=payload, headers=headers, timeout=12)
            if resp.status_code == 200:
                data = resp.json()
                reply = data["choices"][0]["message"]["content"]
                return {
                    "response": reply,
                    "is_demo": False,
                    "provider": "openai",
                    "language": lang
                }
            else:
                return cls._demo_fallback(messages, profile, f"OpenAI API returned status {resp.status_code}")
        except Exception as e:
            return cls._demo_fallback(messages, profile, str(e))

    @classmethod
    def _call_anthropic(cls, messages: list, profile: dict) -> dict:
        lang = (profile or {}).get("language", "en")
        try:
            api_key = Config.ANTHROPIC_API_KEY
            url = "https://api.anthropic.com/v1/messages"
            system_prompt = cls._build_system_prompt(profile)

            formatted_messages = []
            for msg in messages:
                formatted_messages.append({"role": msg.get("role", "user"), "content": msg.get("content", "")})

            payload = {
                "model": "claude-3-haiku-20240307",
                "system": system_prompt,
                "messages": formatted_messages,
                "max_tokens": 600
            }

            headers = {
                "x-api-key": api_key,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json"
            }

            resp = requests.post(url, json=payload, headers=headers, timeout=12)
            if resp.status_code == 200:
                data = resp.json()
                reply = data["content"][0]["text"]
                return {
                    "response": reply,
                    "is_demo": False,
                    "provider": "anthropic",
                    "language": lang
                }
            else:
                return cls._demo_fallback(messages, profile, f"Anthropic API returned status {resp.status_code}")
        except Exception as e:
            return cls._demo_fallback(messages, profile, str(e))

    @classmethod
    def _demo_fallback(cls, messages: list, profile: dict, error_detail: str) -> dict:
        latest = messages[-1].get("content", "")
        lang = (profile or {}).get("language", "en")
        simulated = NovaSimulator.get_simulated_reply(latest, profile)
        demo_header = {
            "en": f"[DEMO MODE: Live API Unavailable ({error_detail}) — Using Curated Mentor Simulator]",
            "hi": f"[डेमो मोड: लाइव API अनुपलब्ध ({error_detail}) — मार्गदर्शक मेंटर सिमुलेटर सक्रिय]",
            "pa": f"[ਡੈਮੋ ਮੋਡ: ਲਾਈਵ API ਉਪਲਬਧ ਨਹੀਂ ({error_detail}) — ਮਾਰਗਦਰਸ਼ਕ ਮੈਂਟਰ ਸਿਮੂਲੇਟਰ ਸਰਗਰਮ]"
        }.get(lang, f"[DEMO MODE: Live API Unavailable ({error_detail}) — Using Curated Mentor Simulator]")

        return {
            "response": f"{demo_header}\n\n{simulated}",
            "is_demo": True,
            "provider": "demo_fallback",
            "warning": error_detail,
            "language": lang
        }
