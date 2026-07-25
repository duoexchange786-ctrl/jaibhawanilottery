import dbConnect from '@/lib/db';
import { Latest, Settings, ChartRecord } from '@/models';
import HomeClient from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

function getTodayISTDate() {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit', month: 'short', year: 'numeric'
  });
  const parts = formatter.formatToParts(new Date());
  let d = '', m = '', y = '';
  parts.forEach(p => {
    if (p.type === 'day') d = p.value;
    if (p.type === 'month') m = p.value;
    if (p.type === 'year') y = p.value;
  });
  return `${d}-${m}-${y}`;
}

export default async function HomePage() {
  await dbConnect();

  let latest = await Latest.findOne().lean() || {};
  let settings = await Settings.findOne().lean();
  
  if (!settings) {
    settings = {
      siteTitle: "Bhawani Lottery Result Today | Bhawani Chart 2026 & Updates",
      metaDescription: "Bhawani Lottery result today, Bhawani Chart 2026, Starline Result records daily check karein on Bhawanilottery.com.",
      seoTextEn: "Bhawanilottery.com official website hai jahan users Bhawani Lottery Result Today, Bhawani Chart 2026, Starline Chart 2026 aur Kadi records check kar sakte hain. Latest updates ke liye hamesha official domain visit karein.",
      seoTextHi: "Bhawanilottery.com आधिकारिक वेबसाइट है जहाँ उपयोगकर्ता भवानी लॉटरी आज का रिजल्ट, भवानी चार्ट 2026, स्टारलाइन चार्ट 2026 और कड़ी रिकॉर्ड चेक कर सकते हैं। नवीनतम अपडेट के लिए हमेशा आधिकारिक डोमेन पर जाएँ।",
      faqs: [],
      disclaimerEn: "This website is an independent data aggregation and media portal. We do not conduct, endorse, or promote any form of online real money gaming. The information provided is for archival and journalistic purposes only. All users are responsible for complying with the laws of their respective jurisdictions.",
      disclaimerHi: "यह वेबसाइट एक स्वतंत्र डेटा एकत्रीकरण और मीडिया पोर्टल है। हम किसी भी प्रकार के ऑनलाइन रियल मनी गेमिंग का संचालन, समर्थन या प्रचार नहीं करते हैं। प्रदान की गई जानकारी केवल अभिलेखीय और पत्रकारिता उद्देश्यों के लिए है। सभी उपयोगकर्ता अपने-अपने क्षेत्राधिकार के कानूनों का पालन करने के लिए जिम्मेदार हैं।",
      footerEn: "© 2010-2026 BhawaniLottery.com – Bhawani Lottery Result Hub",
      footerHi: "© 2010-2026 BhawaniLottery.com – भवानी लॉटरी रिजल्ट हब",
      introTextEn: "Bhawani Lottery website par aapko daily result updates, chart history, aur Kadi records ek hi jagah par milte hain.",
      introTextHi: "भवानी लॉटरी वेबसाइट पर आपको दैनिक रिजल्ट अपडेट, चार्ट इतिहास और कड़ी रिकॉर्ड एक ही जगह पर मिलते हैं।"
    };
  }

  const resultsYears = (await ChartRecord.distinct('year', { chartType: 'results' })).sort((a,b) => b - a);
  const kadiYears = (await ChartRecord.distinct('year', { chartType: 'kadiresults' })).sort((a,b) => b - a);
  
  const todayDateStr = getTodayISTDate();
  const todaysResults = await ChartRecord.find({ chartType: 'results', date: todayDateStr }).sort({ orderIndex: 1 }).lean();

  const redNumbers = ["05","50","16","61","27","72","38","83","49","94","11","22","33","44","55","66","77","88","99","00"];

  // Convert ObjectIds to strings to pass to Client Component safely
  latest = JSON.parse(JSON.stringify(latest));
  settings = JSON.parse(JSON.stringify(settings));
  const todaysResultsParsed = JSON.parse(JSON.stringify(todaysResults));

  return (
    <HomeClient 
      latest={latest} 
      settings={settings} 
      resultsYears={resultsYears} 
      kadiYears={kadiYears} 
      todaysResults={todaysResultsParsed} 
      redNumbers={redNumbers} 
    />
  );
}
