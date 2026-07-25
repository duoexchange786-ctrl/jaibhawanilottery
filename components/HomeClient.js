'use client';
import { useState, useEffect } from 'react';
import Script from 'next/script';

export default function HomeClient({ latest, settings, resultsYears, kadiYears, todaysResults, redNumbers }) {
  const [lang, setLang] = useState('hi');

  // To prevent hydration mismatch due to default hindi, we might just render both and use CSS like the original
  // The original uses classes `lang-en` and `lang-hi hide-lang` initially, then a script runs to set it.
  // We can just use the React state to dynamically assign the `hide-lang` class.

  const isHi = lang === 'hi';
  const isEn = lang === 'en';

  const hiClass = isHi ? 'lang-hi' : 'lang-hi hide-lang';
  const enClass = isEn ? 'lang-en' : 'lang-en hide-lang';

  // Helper to check if a number should be red
  const isRed = (num, forcedRed) => forcedRed || redNumbers.includes(num);

  // Helper to replace \n with <br/> for dangerouslySetInnerHTML
  const nl2br = (str) => {
    if (!str) return '';
    return str.replace(/\n/g, '<br/>');
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        :root{--bg:#0b1020;--panel:#101a30;--panel2:#152342;--gold:#f6c945;--gold2:#ffdd73;--teal:#18b7a8;--pink:#d63384;--text:#f7f1d0;--muted:#c9d3e8;--border:#d4af37;--red:#ff4d5e;--yellow:#ffe36d;}
        body{background:radial-gradient(circle at top,#18294f 0%,#0b1020 48%,#070a12 100%);color:#fff;font-family:Arial,sans-serif;}
        .wrapper{max-width:1140px;margin:auto;padding:10px;}
        .center-header{background:linear-gradient(135deg,#0c1428,#172a52,#0c1428);border:3px solid var(--gold);border-radius:20px;margin:10px auto;max-width:1140px;text-align:center;position:relative;overflow:hidden;box-shadow:0 0 14px rgba(246,201,69,.9),0 0 34px rgba(24,183,168,.25);padding:8px 10px;}

        .center-header-inner{display:grid;grid-template-columns:190px 1fr 190px;align-items:center;gap:8px;min-height:105px;}
        .header-logo{width:100px;height:100px;object-fit:contain;display:block;margin:auto;padding:0;border:0 !important;outline:0 !important;box-shadow:none !important;background:transparent !important;border-radius:14px;filter:drop-shadow(0 0 8px rgba(246,201,69,.35));}
        .header-logo-left{justify-self:start; margin-left: 10px;}
        .header-logo-right{justify-self:end; margin-right: 10px;}
        .center-header-title{display:flex;align-items:center;justify-content:center;min-height:95px;padding:8px 6px;color:#ffdf77;font-weight:900;font-size:clamp(22px,4vw,36px);letter-spacing:.5px;text-shadow:0 2px 0 rgba(0,0,0,.45);background:transparent !important;border:0 !important;outline:0 !important;box-shadow:none !important;}

        @media(max-width:768px){
          .center-header{border-radius:14px;margin:8px auto;padding:5px;}
          .center-header-inner{grid-template-columns:88px 1fr 88px;gap:3px;min-height:72px;}
          .header-logo{width:66px;height:66px;}
          .center-header-title{min-height:66px;padding:3px;font-size:clamp(15px,18vw,20px);line-height:1.15;}
        }

        .section-box{background:linear-gradient(135deg,#0e1d38,#123d55,#d4af37);border:2px solid var(--gold);border-radius:12px;padding:2px;margin-bottom:8px;box-shadow:0 8px 20px rgba(0,0,0,.25);max-width:1140px;margin-left:auto;margin-right:auto;}
        .kadi-premium,.latest-premium{background:linear-gradient(135deg,#0b1020,#172a52,#0b1020);border:3px solid var(--gold);border-radius:20px;padding:25px;box-shadow:0 0 15px rgba(246,201,69,.85);text-align:center;position:relative;overflow:hidden;}
        .kadi-title,.latest-title{color:#ffdf77;font-weight:900;font-size:clamp(20px,5vw,32px);}
        .kadi-time,.latest-time{color:#b7fff7;font-size:22px;font-weight:bold;margin:5px 0;}
        .kadi-result-box{background:#081120;border:2px dashed var(--gold2);border-radius:15px;padding:10px;width:300px;max-width:100%;margin:0 auto;display:block;}
        .kadi-result-box span{font-weight:700;font-size:28px;}
        .latest-number{font-weight:900;font-size:42px;color:var(--yellow);}
        .yellow-text{color:#ffe36d !important;font-weight:bold;}
        .chart-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;}
        .table-dark{--bs-table-bg:#0e172b;--bs-table-color:#f7f1d0;--bs-table-border-color:#34456a;}
        .table-danger th{background:#22345c !important;color:#ffdf77 !important;border-color:#d4af37 !important;}
        .chart-box{background:linear-gradient(180deg,#101a30,#0b1020);border:2px solid var(--gold);border-radius:14px;padding:12px;margin:12px auto;max-width:1140px;box-shadow:0 8px 20px rgba(0,0,0,.25);}
        .btn-warning{background:linear-gradient(90deg,#f6c945,#ffdf77);border-color:#d4af37;color:#111827;font-weight:900;}
        .btn-warning:hover{filter:brightness(1.06);color:#111827;}
        .seo-wrap{background:linear-gradient(180deg,#0b162e 0%,#122347 100%);border:2px solid #d4af37;border-radius:16px;color:#f7f1d0;padding:16px;max-width:1140px;margin:0 auto 12px;box-shadow:0 8px 22px rgba(0,0,0,.28);}
        .seo-title{background:linear-gradient(90deg,#f5c542,#ffdf77,#f5c542);border-radius:10px;color:#1d1604;font-size:18px;font-weight:900;margin-bottom:12px;padding:10px;text-align:center;}
        .seo-card{background:rgba(255,255,255,.06);border:1px solid rgba(212,175,55,.35);border-radius:10px;line-height:1.8;padding:12px;}
        .footer{background:#0b1020;border-top:2px solid var(--gold);color:#f7f1d0;text-align:center;padding:12px;border-radius:10px;max-width:1140px;margin:10px auto;}
        .faq-item{background:rgba(255,255,255,0.06);border:1px solid rgba(212,175,55,0.35);border-radius:8px;padding:15px;margin-bottom:10px;text-align:left;}
        .faq-item h3{color:#ffdf77;font-size:18px;}
        .disclaimer-section{background:#101a30;border-top:2px solid #d4af37;padding:20px;text-align:center;font-size:13px;color:#c9d3e8;line-height:1.6;margin-top:20px;border-radius:10px;max-width:1140px;margin-left:auto;margin-right:auto;}
        @media (max-width:768px){.kadi-title,.latest-title,.kadi-time,.latest-time{font-size:20px;}.latest-number{font-size:34px;}.kadi-result-box span{font-size:24px;}}

        /* language toggle buttons - added without changing original design */
        .lang-toggle {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin: 12px 0 16px;
          flex-wrap: wrap;
        }
        .lang-btn {
          background: #1f2a4a;
          border: 2px solid var(--gold);
          color: #ffe36d;
          font-weight: bold;
          padding: 6px 28px;
          border-radius: 40px;
          cursor: pointer;
          transition: 0.2s;
          font-size: 1rem;
        }
        .lang-btn.active {
          background: var(--gold);
          color: #0b1020;
          border-color: #fff;
        }
        .lang-btn:hover {
          filter: brightness(1.2);
        }
        .hide-lang {
          display: none !important;
        }
      `}} />
      <div className="container mt-2">
        <div className="container-fluid mt-2 px-2">
          <div className="center-header">
            <div className="center-header-inner">
              <img className="header-logo header-logo-left" src="img/laxmi2.gif" alt="Bhawani Lottery Logo" />
              <div className="center-header-title">Bhawani Lottery</div>
              <img className="header-logo header-logo-right" src="img/laxmi2.gif" alt="Bhawani Lottery Logo" />
            </div>
          </div>
        </div>

        <div className="lang-toggle">
          <button className={`lang-btn ${isEn ? 'active' : ''}`} onClick={() => setLang('en')}>English</button>
          <button className={`lang-btn ${isHi ? 'active' : ''}`} onClick={() => setLang('hi')}>हिन्दी</button>
        </div>

        <h1 className="text-center text-warning mt-2 fw-bold" style={{ fontSize: 'clamp(20px,5vw,32px)' }}>
          <span className={enClass}>Bhawani Lottery Result Today & Chart</span>
          <span className={hiClass}>भवानी लॉटरी आज का रिजल्ट और चार्ट</span>
        </h1>
        
        <p style={{ textAlign: 'center', color: '#bbb', fontSize: '14px' }}>
          <span className={enClass}>{settings.introTextEn}</span>
          <span className={hiClass}>{settings.introTextHi}</span>
        </p>

        <main id="main-content">
          <div className="section-box">
            <div className="kadi-premium">
              <div className="kadi-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-bullseye" viewBox="0 0 16 16" style={{ verticalAlign: 'text-bottom', marginRight: '5px' }}>
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                  <path d="M8 13A5 5 0 1 1 8 3a5 5 0 0 1 0 10zm0 1A6 6 0 1 0 8 2a6 6 0 0 0 0 12z"/>
                  <path d="M8 11A3 3 0 1 1 8 5a3 3 0 0 1 0 6zm0 1A4 4 0 1 0 8 4a4 4 0 0 0 0 8z"/>
                  <path d="M9.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
                </svg>
                <span className={enClass}>Kadi Updates</span>
                <span className={hiClass}>कड़ी अपडेट</span>
              </div>
              <div className="kadi-time">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-alarm" viewBox="0 0 16 16" style={{ verticalAlign: 'text-bottom', marginRight: '5px' }}>
                  <path d="M8.5 5.5a.5.5 0 0 0-1 0v3.362l-1.429 2.38a.5.5 0 1 0 .858.515l1.5-2.5A.5.5 0 0 0 8.5 9V5.5z"/>
                  <path d="M6.5 0a.5.5 0 0 0 0 1H7v1.07a7.001 7.001 0 0 0-3.273 12.474l-.602.602a.5.5 0 0 0 .707.708l.746-.746A6.97 6.97 0 0 0 8 16a6.97 6.97 0 0 0 3.422-.892l.746.746a.5.5 0 0 0 .707-.708l-.601-.602A7.001 7.001 0 0 0 9 2.07V1h.5a.5.5 0 0 0 0-1h-3zm1.038 3.018a6.093 6.093 0 0 1 .924 0 6 6 0 1 1-.924 0zM0 3.5c0 .753.333 1.429.86 1.887A8.035 8.035 0 0 1 4.387 1.86 2.5 2.5 0 0 0 0 3.5zM13.5 1c-.753 0-1.429.333-1.887.86a8.035 8.035 0 0 1 3.527 3.527A2.5 2.5 0 0 0 13.5 1z"/>
                </svg>
                <span className={enClass}>Time: {latest.kadiTime}</span>
                <span className={hiClass}>समय: {latest.kadiTime}</span>
              </div>
              <div className="kadi-result-box">
                <span className="yellow-text" style={{ fontSize: '30px' }}>[{latest.kadiNumberPrev || '11'}] ➜ </span>
                <span className={isRed(latest.kadiNumber, latest.kadiRed) ? 'text-danger' : 'yellow-text'}>
                  <span className={enClass}>New </span>
                  <span className={hiClass}>नया </span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-bullseye" viewBox="0 0 16 16" style={{ verticalAlign: 'text-bottom', margin: '0 5px' }}>
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M8 13A5 5 0 1 1 8 3a5 5 0 0 1 0 10zm0 1A6 6 0 1 0 8 2a6 6 0 0 0 0 12z"/>
                    <path d="M8 11A3 3 0 1 1 8 5a3 3 0 0 1 0 6zm0 1A4 4 0 1 0 8 4a4 4 0 0 0 0 8z"/>
                    <path d="M9.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
                  </svg>
                  {latest.kadiNumber}
                </span>
              </div>
            </div>
          </div>

          <div className="section-box">
            <div style={{ background: 'linear-gradient(180deg,#0b162e 0%,#122347 100%)', borderRadius: '16px', border: '2px solid #d4af37', color: '#f7f1d0', fontFamily: 'Arial,Helvetica,sans-serif', marginBottom: '16px', marginLeft: 'auto', marginRight: 'auto', marginTop: '16px', padding: '16px', textAlign: 'center' }}>
              <div style={{ background: 'linear-gradient(90deg,#f5c542,#ffdf77,#f5c542)', borderRadius: '10px', color: '#1d1604', fontSize: '18px', fontWeight: 900, marginBottom: '12px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                  <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline>
                  <line x1="13" y1="19" x2="19" y2="13"></line>
                  <line x1="16" y1="16" x2="20" y2="20"></line>
                  <line x1="19" y1="21" x2="21" y2="19"></line>
                  <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"></polyline>
                  <line x1="5" y1="14" x2="9" y2="10"></line>
                  <line x1="4" y1="16" x2="8" y2="20"></line>
                  <line x1="3" y1="19" x2="5" y2="21"></line>
                </svg> 
                <span className={enClass}>BHAWANI LOTTERY RESULT</span>
                <span className={hiClass}>भवानी लॉटरी रिजल्ट</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
                  <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline>
                  <line x1="13" y1="19" x2="19" y2="13"></line>
                  <line x1="16" y1="16" x2="20" y2="20"></line>
                  <line x1="19" y1="21" x2="21" y2="19"></line>
                  <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"></polyline>
                  <line x1="5" y1="14" x2="9" y2="10"></line>
                  <line x1="4" y1="16" x2="8" y2="20"></line>
                  <line x1="3" y1="19" x2="5" y2="21"></line>
                </svg>
              </div>
              <div className="seo-card">
                <span className={enClass} dangerouslySetInnerHTML={{ __html: nl2br(settings.seoTextEn) }}></span>
                <span className={hiClass} dangerouslySetInnerHTML={{ __html: nl2br(settings.seoTextHi) }}></span>
              </div>
            </div>
          </div>

          <div className="section-box">
            <div className="latest-premium">
              <div className="latest-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-trophy" viewBox="0 0 16 16" style={{ verticalAlign: 'text-bottom', marginRight: '5px' }}>
                  <path d="M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5c0 .538-.012 1.05-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.3 15.1a.5.5 0 0 1-.3.9H3a.5.5 0 0 1-.3-.9l1.838-1.379c.16-.12.343-.207.537-.255L6.5 13.11v-2.173c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 1 1-1.132-5.89A33.076 33.076 0 0 1 2.5.5zm.099 2.54a2 2 0 0 0 .72 3.935c-.333-1.05-.588-2.346-.72-3.935zm10.083 3.935a2 2 0 0 0 .72-3.935c-.133 1.59-.388 2.885-.72 3.935zM3.504 1c.007.517.026 1.006.056 1.469.13 2.028.457 3.546.87 4.667C5.294 9.48 6.484 10 8 10s2.706-.52 3.57-2.864c.413-1.12.74-2.64.87-4.667.03-.463.049-.952.056-1.469H3.504z"/>
                </svg>
                <span className={enClass}>Bhawani Latest Result</span>
                <span className={hiClass}>भवानी ताज़ा रिजल्ट</span>
              </div>
              <div className="latest-time">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-alarm" viewBox="0 0 16 16" style={{ verticalAlign: 'text-bottom', marginRight: '5px' }}>
                  <path d="M8.5 5.5a.5.5 0 0 0-1 0v3.362l-1.429 2.38a.5.5 0 1 0 .858.515l1.5-2.5A.5.5 0 0 0 8.5 9V5.5z"/>
                  <path d="M6.5 0a.5.5 0 0 0 0 1H7v1.07a7.001 7.001 0 0 0-3.273 12.474l-.602.602a.5.5 0 0 0 .707.708l.746-.746A6.97 6.97 0 0 0 8 16a6.97 6.97 0 0 0 3.422-.892l.746.746a.5.5 0 0 0 .707-.708l-.601-.602A7.001 7.001 0 0 0 9 2.07V1h.5a.5.5 0 0 0 0-1h-3zm1.038 3.018a6.093 6.093 0 0 1 .924 0 6 6 0 1 1-.924 0zM0 3.5c0 .753.333 1.429.86 1.887A8.035 8.035 0 0 1 4.387 1.86 2.5 2.5 0 0 0 0 3.5zM13.5 1c-.753 0-1.429.333-1.887.86a8.035 8.035 0 0 1 3.527 3.527A2.5 2.5 0 0 0 13.5 1z"/>
                </svg>
                <span className={enClass}>Time: {latest.generalTime}</span>
                <span className={hiClass}>समय: {latest.generalTime}</span>
              </div>
              <div className={`latest-number ${isRed(latest.generalNumber, latest.generalRed) ? 'text-danger' : 'yellow-text'}`}>{latest.generalNumber}</div>
            </div>
          </div>

          <div className="text-center mt-3 mb-2">
            <a href="/results?year=2026" className="btn btn-warning w-100 w-md-auto fw-bold px-3 py-2" style={{ maxWidth: '400px' }} title="Bhawani Chart 2026">
              <span className={enClass}>Bhawani Chart 2026</span>
              <span className={hiClass}>भवानी चार्ट 2026</span>
            </a>
          </div>

          <div className="section-box" style={{ background: '#101a30', border: '2px solid var(--gold)', borderRadius: '12px', padding: '15px' }}>
            <h2 className="text-center text-warning h5 pt-2">
              <span className={enClass}>Today’s Bhawani Lottery Result</span>
              <span className={hiClass}>आज का भवानी लॉटरी रिजल्ट</span>
            </h2>
            <div className="table-responsive">
              <table className="table table-dark table-bordered text-center mt-3">
                <tbody>
                  <tr className="table-danger">
                    <th><span className={enClass}>Date</span><span className={hiClass}>तारीख</span></th>
                    <th><span className={enClass}>Time</span><span className={hiClass}>समय</span></th>
                    <th><span className={enClass}>Number</span><span className={hiClass}>नंबर</span></th>
                  </tr>
                  {todaysResults && todaysResults.length > 0 ? (
                    todaysResults.map((row, i) => (
                      <tr key={i}>
                        <td className="yellow-text">{row.date}</td>
                        <td className="yellow-text">{row.time}</td>
                        <td className={`${isRed(row.number, row.red) ? 'text-danger' : 'yellow-text'} fw-bold`}>{row.number}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="3" className="text-center">No results available yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="seo-wrap text-center">
            <h2 className="seo-title">
              <span className={enClass}>Bhawani Lottery FAQs</span>
              <span className={hiClass}>भवानी लॉटरी सामान्य प्रश्न</span>
            </h2>
            
            {settings.faqs && settings.faqs.length > 0 && settings.faqs.map((faq, i) => (
              <div className="faq-item" key={i}>
                  <h3>
                    <span className={enClass}>{faq.questionEn}</span>
                    <span className={hiClass}>{faq.questionHi}</span>
                  </h3>
                  <p>
                    <span className={enClass} dangerouslySetInnerHTML={{ __html: nl2br(faq.answerEn) }}></span>
                    <span className={hiClass} dangerouslySetInnerHTML={{ __html: nl2br(faq.answerHi) }}></span>
                  </p>
              </div>
            ))}
          </div>

          <div className="chart-box text-center">
            <h2 className="text-warning h5">
              <span className={enClass}>Bhawani Lottery Chart History</span>
              <span className={hiClass}>भवानी लॉटरी चार्ट इतिहास</span>
            </h2>
            <div className="chart-grid mt-3">
              {resultsYears && resultsYears.length > 0 ? (
                resultsYears.map(y => (
                  <a href={`/results?year=${y}`} key={y} className="btn btn-warning">Bhawani Chart {y}</a>
                ))
              ) : (
                <p className="text-muted">No charts available.</p>
              )}
            </div>
          </div>

          <div className="chart-box text-center">
            <h2 className="text-warning h5">
              <span className={enClass}>Kadi Chart History</span>
              <span className={hiClass}>कड़ी चार्ट इतिहास</span>
            </h2>
            <div className="chart-grid mt-3">
              {kadiYears && kadiYears.length > 0 ? (
                kadiYears.map(y => (
                  <a href={`/kadiresults?year=${y}`} key={y} className="btn btn-warning">Kadi Chart {y}</a>
                ))
              ) : (
                <p className="text-muted">No charts available.</p>
              )}
            </div>
          </div>
        </main>

        <div style={{ textAlign: 'center', margin: '15px', fontSize: '14px' }}>
          <a href="/" style={{ color: 'gold', fontWeight: 'bold' }}>Bhawani Lottery</a> |{' '}
          <a href="/results?year=2026" style={{ color: 'gold', fontWeight: 'bold' }} title="Bhawani Chart 2026">
            <span className={enClass}>Bhawani Chart 2026</span>
            <span className={hiClass}>भवानी चार्ट 2026</span>
          </a> |{' '}
          <a href="/kadiresults?year=2026" style={{ color: 'gold', fontWeight: 'bold' }}>
            <span className={enClass}>Hariom Kadi Chart</span>
            <span className={hiClass}>हरिओम कड़ी चार्ट</span>
          </a>
        </div>

        <div className="disclaimer-section">
            <span className={enClass}><strong>Disclaimer:</strong> {settings.disclaimerEn}</span>
            <span className={hiClass}><strong>अस्वीकरण:</strong> {settings.disclaimerHi}</span>
        </div>

        <div className="footer">
          <span className={enClass}>{settings.footerEn}</span>
          <span className={hiClass}>{settings.footerHi}</span>
        </div>
      </div>
      <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" strategy="lazyOnload" />
    </>
  );
}
