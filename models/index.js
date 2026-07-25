const mongoose = require('mongoose');

// Schema for the latest live statistics (general vs kadi)
const LatestSchema = new mongoose.Schema({
  generalTime: { type: String, default: "07:05" },
  generalNumber: { type: String, default: "46" },
  generalRed: { type: Boolean, default: false },
  kadiTime: { type: String, default: "07:15 AM" },
  kadiNumber: { type: String, default: "62" },
  kadiNumberPrev: { type: String, default: "11" },
  kadiRed: { type: Boolean, default: false }
});

// Schema for the individual chart row entries
const ChartRecordSchema = new mongoose.Schema({
  chartType: { type: String, required: true }, // "results", "kadiresults", "old-results"
  year: { type: String, required: true },      // e.g. "2026"
  date: { type: String, required: true },
  day: { type: String, default: "" },
  time: { type: String, required: true },
  number: { type: String, required: true },
  red: { type: Boolean, default: false },
  orderIndex: { type: Number, required: true } // Used to maintain correct sort order
});

// Composite index for fast lookups
ChartRecordSchema.index({ chartType: 1, year: 1, orderIndex: 1 });

// Schema for dynamic site content/settings
const SettingsSchema = new mongoose.Schema({
  siteTitle: { type: String, default: "Bhawani Lottery Result Today | Bhawani Chart 2026 & Updates" },
  metaDescription: { type: String, default: "Bhawani Lottery result today, Bhawani Chart 2026, Starline Result records daily check karein on Bhawanilottery.com." },
  seoTextEn: { type: String, default: "Bhawanilottery.com official website hai jahan users Bhawani Lottery Result Today, Bhawani Chart 2026, Starline Chart 2026 aur Kadi records check kar sakte hain. Latest updates ke liye hamesha official domain visit karein." },
  seoTextHi: { type: String, default: "Bhawanilottery.com आधिकारिक वेबसाइट है जहाँ उपयोगकर्ता भवानी लॉटरी आज का रिजल्ट, भवानी चार्ट 2026, स्टारलाइन चार्ट 2026 और कड़ी रिकॉर्ड चेक कर सकते हैं। नवीनतम अपडेट के लिए हमेशा आधिकारिक डोमेन पर जाएँ।" },
  faqs: [{
    questionEn: String,
    questionHi: String,
    answerEn: String,
    answerHi: String
  }],
  disclaimerEn: { type: String, default: "This website is an independent data aggregation and media portal. We do not conduct, endorse, or promote any form of online real money gaming. The information provided is for archival and journalistic purposes only. All users are responsible for complying with the laws of their respective jurisdictions." },
  disclaimerHi: { type: String, default: "यह वेबसाइट एक स्वतंत्र डेटा एकत्रीकरण और मीडिया पोर्टल है। हम किसी भी प्रकार के ऑनलाइन रियल मनी गेमिंग का संचालन, समर्थन या प्रचार नहीं करते हैं। प्रदान की गई जानकारी केवल अभिलेखीय और पत्रकारिता उद्देश्यों के लिए है। सभी उपयोगकर्ता अपने-अपने क्षेत्राधिकार के कानूनों का पालन करने के लिए जिम्मेदार हैं।" },
  footerEn: { type: String, default: "© 2010-2026 BhawaniLottery.com – Bhawani Lottery Result Hub" },
  footerHi: { type: String, default: "© 2010-2026 BhawaniLottery.com – भवानी लॉटरी रिजल्ट हब" },
  introTextEn: { type: String, default: "Bhawani Lottery website par aapko daily result updates, chart history, aur Kadi records ek hi jagah par milte hain." },
  introTextHi: { type: String, default: "भवानी लॉटरी वेबसाइट पर आपको दैनिक रिजल्ट अपडेट, चार्ट इतिहास और कड़ी रिकॉर्ड एक ही जगह पर मिलते हैं।" },
  autoModeGeneral: { type: Boolean, default: false }
});

const Latest = mongoose.models.Latest || mongoose.model('Latest', LatestSchema);
const ChartRecord = mongoose.models.ChartRecord || mongoose.model('ChartRecord', ChartRecordSchema);
const Settings = mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);

module.exports = {
  Latest,
  ChartRecord,
  Settings
};
