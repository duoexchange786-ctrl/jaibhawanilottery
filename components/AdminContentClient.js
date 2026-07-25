'use client';
import { useState } from 'react';
import { updateContentAction, logoutAction } from '@/app/(admin)/admin/actions';

export default function AdminContentClient({ settings }) {
  const [faqs, setFaqs] = useState(settings.faqs || []);

  const addFaq = () => {
    setFaqs([...faqs, { questionEn: '', questionHi: '', answerEn: '', answerHi: '' }]);
  };

  const removeFaq = (indexToRemove) => {
    setFaqs(faqs.filter((_, i) => i !== indexToRemove));
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        :root { --bg: #09090b; --primary: #f5cc02; --accent: #ff007f; --card-bg: rgba(30, 41, 59, 0.4); --border: rgba(255, 255, 255, 0.08); --text: #f8fafc; --text-muted: #94a3b8; --success: #10b981; --error: #ef4444; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Outfit', sans-serif; background: radial-gradient(circle at 50% 50%, #1e1b4b, #09090b); color: var(--text); min-height: 100vh; padding-bottom: 60px; }
        .navbar { background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); padding: 18px 40px; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3); }
        .navbar h1 { font-size: 20px; font-weight: 800; color: var(--primary); }
        .nav-actions { display: flex; align-items: center; gap: 20px; }
        .btn-logout { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 8px; color: #f87171; padding: 8px 16px; font-size: 14px; font-weight: 600; text-decoration: none; transition: all 0.2s ease;}
        .btn-logout:hover { background: var(--error); color: #000; border-color: var(--error); }
        .btn-back { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; color: #fff; padding: 8px 16px; font-size: 14px; text-decoration: none; transition: all 0.2s ease;}
        .btn-back:hover { background: rgba(255,255,255,0.2); }
        .main-container { max-width: 900px; margin: 40px auto 0; padding: 0 20px; }
        .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 16px; padding: 30px; margin-bottom: 30px; backdrop-filter: blur(10px); box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3); }
        .card h2 { font-size: 20px; font-weight: 700; margin-bottom: 24px; border-left: 4px solid var(--primary); padding-left: 12px; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 14px; font-weight: 600; color: var(--text-muted); margin-bottom: 8px; }
        .form-control { width: 100%; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; color: var(--text); font-family: inherit; font-size: 14px; transition: all 0.2s; }
        textarea.form-control { resize: vertical; min-height: 80px; }
        .form-control:focus { outline: none; border-color: var(--primary); background: rgba(255, 255, 255, 0.08); box-shadow: 0 0 0 3px rgba(245, 204, 2, 0.15); }
        .faq-item { border: 1px solid var(--border); padding: 15px; border-radius: 10px; margin-bottom: 15px; background: rgba(0,0,0,0.2); }
        .faq-item h4 { margin-bottom: 15px; color: var(--primary); }
        .btn-publish { width: 100%; background: linear-gradient(135deg, var(--primary), #eab308); color: #000; border: none; border-radius: 10px; padding: 12px; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(245, 204, 2, 0.2); transition: all 0.2s; }
        .btn-publish:hover { transform: translateY(-1px); box-shadow: 0 6px 15px rgba(245, 204, 2, 0.3); }
        .add-faq-btn { background: rgba(255,255,255,0.05); color: var(--text-muted); border: 1px dashed var(--border); padding: 10px; width: 100%; border-radius: 10px; cursor: pointer; font-weight: 600; margin-bottom: 20px; transition: all 0.2s; }
        .add-faq-btn:hover { background: rgba(255,255,255,0.1); color: var(--text); }
        .remove-faq { color: #f87171; cursor: pointer; float: right; font-size: 13px; font-weight: normal; }
      `}} />

      <nav className="navbar">
        <h1>Bhawani Lottery</h1>
        <div className="nav-actions">
          <a href="/admin" className="btn-back">Back to Dashboard</a>
          <button onClick={() => logoutAction()} className="btn-logout" style={{ cursor: 'pointer', background: 'transparent', border: '1px solid rgba(239, 68, 68, 0.2)' }}>Logout</button>
        </div>
      </nav>

      <div className="main-container">
        <form action={updateContentAction}>
          
          <div className="card">
            <h2>Basic Site Info</h2>
            <div className="form-group">
              <label>Site Title</label>
              <input type="text" name="siteTitle" className="form-control" defaultValue={settings.siteTitle} />
            </div>
            <div className="form-group">
              <label>Meta Description</label>
              <textarea name="metaDescription" className="form-control" defaultValue={settings.metaDescription}></textarea>
            </div>
            <div className="form-group">
              <label>Introduction Text (English)</label>
              <textarea name="introTextEn" className="form-control" defaultValue={settings.introTextEn}></textarea>
            </div>
            <div className="form-group">
              <label>Introduction Text (Hindi)</label>
              <textarea name="introTextHi" className="form-control" defaultValue={settings.introTextHi}></textarea>
            </div>
          </div>

          <div className="card">
            <h2>SEO & Disclaimers</h2>
            <div className="form-group">
              <label>SEO Box Text (English)</label>
              <textarea name="seoTextEn" className="form-control" style={{ minHeight: '120px' }} defaultValue={settings.seoTextEn}></textarea>
            </div>
            <div className="form-group">
              <label>SEO Box Text (Hindi)</label>
              <textarea name="seoTextHi" className="form-control" style={{ minHeight: '120px' }} defaultValue={settings.seoTextHi}></textarea>
            </div>
            <div className="form-group">
              <label>Disclaimer (English)</label>
              <textarea name="disclaimerEn" className="form-control" defaultValue={settings.disclaimerEn}></textarea>
            </div>
            <div className="form-group">
              <label>Disclaimer (Hindi)</label>
              <textarea name="disclaimerHi" className="form-control" defaultValue={settings.disclaimerHi}></textarea>
            </div>
            <div className="form-group">
              <label>Footer Text (English)</label>
              <input type="text" name="footerEn" className="form-control" defaultValue={settings.footerEn} />
            </div>
            <div className="form-group">
              <label>Footer Text (Hindi)</label>
              <input type="text" name="footerHi" className="form-control" defaultValue={settings.footerHi} />
            </div>
          </div>

          <div className="card">
            <h2>Frequently Asked Questions</h2>
            <div id="faq-container">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={index}>
                  <h4>FAQ #{index + 1} <span className="remove-faq" onClick={() => removeFaq(index)}>Remove</span></h4>
                  <div className="form-group">
                    <label>Question (English)</label>
                    <input type="text" name={`questionEn_${index}`} className="form-control" defaultValue={faq.questionEn} />
                  </div>
                  <div className="form-group">
                    <label>Question (Hindi)</label>
                    <input type="text" name={`questionHi_${index}`} className="form-control" defaultValue={faq.questionHi} />
                  </div>
                  <div className="form-group">
                    <label>Answer (English)</label>
                    <textarea name={`answerEn_${index}`} className="form-control" defaultValue={faq.answerEn}></textarea>
                  </div>
                  <div className="form-group">
                    <label>Answer (Hindi)</label>
                    <textarea name={`answerHi_${index}`} className="form-control" defaultValue={faq.answerHi}></textarea>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className="add-faq-btn" onClick={addFaq}>+ Add New FAQ</button>
          </div>

          <button type="submit" className="btn-publish" style={{ marginBottom: '50px', fontSize: '18px' }}>Save All Content Changes</button>
        </form>
      </div>
    </>
  );
}
