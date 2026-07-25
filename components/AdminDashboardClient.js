'use client';

import { useEffect, useTransition } from 'react';
import { publishLatestAction, addChartRecordAction, deleteRecordAction, toggleAutoModeAction } from '@/app/(admin)/admin/actions';

export default function AdminDashboardClient({ latest, years, recentRecords, timesList, autoModeGeneral }) {
  const [isPending, startTransition] = useTransition();

  // We can just use the actions directly. Next.js handles form submissions.
  // The autofill date script is run in a useEffect.
  
  useEffect(() => {
    const dateInput = document.getElementById("date");
    const dayInput = document.getElementById("day");
    if (dateInput && dayInput && !dateInput.value) {
      const today = new Date();
      const optionsDate = { day: '2-digit', month: 'short', year: 'numeric' };
      const formattedDate = today.toLocaleDateString('en-GB', optionsDate).replace(/ /g, '-');
      const optionsDay = { weekday: 'short' };
      const formattedDay = today.toLocaleDateString('en-GB', optionsDay);
      dateInput.value = formattedDate;
      dayInput.value = formattedDay;
    }
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --bg: #09090b;
          --primary: #f5cc02;
          --accent: #ff007f;
          --card-bg: rgba(30, 41, 59, 0.4);
          --border: rgba(255, 255, 255, 0.08);
          --text: #f8fafc;
          --text-muted: #94a3b8;
          --success: #10b981;
          --error: #ef4444;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: 'Outfit', sans-serif;
          background: radial-gradient(circle at 50% 50%, #1e1b4b, #09090b);
          color: var(--text);
          min-height: 100vh;
          padding-bottom: 60px;
        }
        .navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          padding: 18px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3);
        }
        .navbar h1 { font-size: 20px; font-weight: 800; letter-spacing: 0.5px; color: var(--primary); }
        .nav-actions { display: flex; align-items: center; gap: 20px; }
        .btn-logout {
          background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 8px; color: #f87171; padding: 8px 16px; font-size: 14px; font-weight: 600; text-decoration: none; transition: all 0.2s ease;
        }
        .btn-logout:hover { background: var(--error); color: #000; border-color: var(--error); }
        .main-container { max-width: 1100px; margin: 40px auto 0; padding: 0 20px; }
        .dashboard-grid { display: grid; grid-template-columns: 1fr; gap: 30px; }
        @media (min-width: 768px) { .dashboard-grid { grid-template-columns: 1fr 1fr; } }
        .card {
          background: var(--card-bg); border: 1px solid var(--border); border-radius: 16px; padding: 30px;
          backdrop-filter: blur(10px); box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
        }
        .card h2 { font-size: 20px; font-weight: 700; margin-bottom: 24px; color: var(--text); border-left: 4px solid var(--primary); padding-left: 12px; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 14px; font-weight: 600; color: var(--text-muted); margin-bottom: 8px; }
        .form-control {
          width: 100%; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border); border-radius: 10px;
          padding: 12px 14px; color: var(--text); font-family: inherit; font-size: 14px; transition: all 0.2s ease;
        }
        .form-control:focus { outline: none; border-color: var(--primary); background: rgba(255, 255, 255, 0.08); box-shadow: 0 0 0 3px rgba(245, 204, 2, 0.15); }
        select.form-control { cursor: pointer; }
        select.form-control option { background-color: #0f172a; color: var(--text); }
        .form-row { display: flex; gap: 15px; }
        .form-row .form-group { flex: 1; }
        .checkbox-group { display: flex; align-items: center; gap: 10px; margin-top: 10px; cursor: pointer; }
        .checkbox-group input { width: 18px; height: 18px; cursor: pointer; accent-color: var(--primary); }
        .checkbox-group label { margin-bottom: 0; cursor: pointer; color: var(--text); font-weight: 500; }
        .btn-publish {
          width: 100%; background: linear-gradient(135deg, var(--primary), #eab308); color: #000; border: none; border-radius: 10px;
          padding: 12px; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.2s ease; box-shadow: 0 4px 12px rgba(245, 204, 2, 0.2);
        }
        .btn-publish:hover { transform: translateY(-1px); box-shadow: 0 6px 15px rgba(245, 204, 2, 0.3); }
      `}} />

      <nav className="navbar">
        <h1>Bhawani Lottery</h1>
        <div className="nav-actions">
          <a href="/admin/content" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Manage Content</a>
          <form action="/admin/actions" method="POST" style={{ display: 'none' }} id="logoutForm"></form>
          <button onClick={() => {
            // Import logoutAction and call it. But simpler to use a server action directly:
            import('@/app/(admin)/admin/actions').then(m => m.logoutAction());
          }} className="btn-logout" style={{ cursor: 'pointer', background: 'transparent', border: '1px solid rgba(239, 68, 68, 0.2)' }}>Logout</button>
        </div>
      </nav>

      <div className="main-container">
        {latest.success && (
          <div className="alert alert-success" style={{ borderRadius: '12px', padding: '16px 20px', fontSize: '15px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#34d399' }}>
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
            {latest.success}
          </div>
        )}
        
        {latest.error && (
          <div className="alert alert-error" style={{ borderRadius: '12px', padding: '16px 20px', fontSize: '15px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#f87171' }}>
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            {latest.error}
          </div>
        )}
        <div className="dashboard-grid">
          <div className="card">
            <h2>Publish Live Numbers</h2>
            <form action={publishLatestAction}>
              <div style={{ marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--primary)' }}>General Lottery (भवानी गली)</h3>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: autoModeGeneral ? 'var(--success)' : 'var(--text-muted)' }}>
                      Auto Mode: {autoModeGeneral ? 'ON' : 'OFF'}
                    </span>
                    <div onClick={() => {
                      startTransition(async () => {
                        await toggleAutoModeAction(!autoModeGeneral);
                      });
                    }} style={{ position: 'relative', display: 'inline-block', width: '36px', height: '20px', cursor: 'pointer', opacity: isPending ? 0.5 : 1 }}>
                      <span style={{
                        position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: autoModeGeneral ? 'var(--success)' : 'rgba(255,255,255,0.2)',
                        transition: '.4s', borderRadius: '34px'
                      }}></span>
                      <span style={{
                        position: 'absolute', content: '""', height: '14px', width: '14px',
                        left: autoModeGeneral ? '19px' : '3px', bottom: '3px',
                        backgroundColor: 'white', transition: '.4s', borderRadius: '50%'
                      }}></span>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="generalTime">Time</label>
                    <select id="generalTime" name="generalTime" className="form-control" defaultValue={latest.generalTime} required>
                      {timesList.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="generalNumber">Number (e.g. 46)</label>
                    <input type="text" id="generalNumber" name="generalNumber" className="form-control" defaultValue={latest.generalNumber} required />
                  </div>
                </div>
                <div className="form-group checkbox-group" style={{ marginBottom: '20px' }}>
                  <input type="checkbox" id="generalRed" name="generalRed" value="true" defaultChecked={latest.generalRed} />
                  <label htmlFor="generalRed">Highlight record in Red text (Danger/Warning status)</label>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--primary)', marginBottom: '15px' }}>Kadi Lottery (भवानी कड़ी)</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="kadiTime">Time (e.g. 07:15 AM)</label>
                    <input type="text" id="kadiTime" name="kadiTime" className="form-control" defaultValue={latest.kadiTime} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="kadiNumber">Number (e.g. 62)</label>
                    <input type="text" id="kadiNumber" name="kadiNumber" className="form-control" defaultValue={latest.kadiNumber} required />
                  </div>
                </div>
                <div className="form-group checkbox-group" style={{ marginBottom: '20px' }}>
                  <input type="checkbox" id="kadiRed" name="kadiRed" value="true" defaultChecked={latest.kadiRed} />
                  <label htmlFor="kadiRed">Highlight record in Red text (Danger/Warning status)</label>
                </div>
              </div>
              <button type="submit" className="btn-publish">Publish Numbers Now</button>
            </form>
          </div>

          <div className="card">
            <h2>Add Chart Record</h2>
            <form action={addChartRecordAction}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="chartType">Chart Type</label>
                  <select id="chartType" name="chartType" className="form-control" required>
                    <option value="results">General (results)</option>
                    <option value="kadiresults">Kadi (kadiresults)</option>
                    <option value="old-results">Old (old-results)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="year">Year</label>
                  <input type="text" id="year" name="year" className="form-control" list="yearList" required placeholder="e.g. 2026" />
                  <datalist id="yearList">
                    {years.map(y => <option key={y} value={y} />)}
                  </datalist>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date (e.g. 18-Jun-2026)</label>
                  <input type="text" id="date" name="date" className="form-control" placeholder="18-Jun-2026" required />
                </div>
                <div className="form-group">
                  <label htmlFor="day">Day (e.g. Thu)</label>
                  <input type="text" id="day" name="day" className="form-control" placeholder="Thu" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="time">Time</label>
                  <select id="time" name="time" className="form-control" required>
                    {timesList.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="number">Number (e.g. 99)</label>
                  <input type="text" id="number" name="number" className="form-control" placeholder="99" required />
                </div>
              </div>

              <div className="form-group checkbox-group">
                <input type="checkbox" id="red" name="red" value="true" />
                <label htmlFor="red">Highlight record in Red text (Danger/Warning status)</label>
              </div>

              <button type="submit" className="btn-publish">Add to Top of Chart</button>
            </form>
          </div>

          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <h2>Manage Recent Records</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '10px', color: 'var(--text-muted)' }}>Type</th>
                    <th style={{ padding: '10px', color: 'var(--text-muted)' }}>Year</th>
                    <th style={{ padding: '10px', color: 'var(--text-muted)' }}>Date</th>
                    <th style={{ padding: '10px', color: 'var(--text-muted)' }}>Time</th>
                    <th style={{ padding: '10px', color: 'var(--text-muted)' }}>Number</th>
                    <th style={{ padding: '10px', color: 'var(--text-muted)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRecords.map(record => (
                    <tr key={record._id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px' }}>{record.chartType}</td>
                      <td style={{ padding: '10px' }}>{record.year}</td>
                      <td style={{ padding: '10px' }}>{record.date}</td>
                      <td style={{ padding: '10px' }}>{record.time}</td>
                      <td style={{ padding: '10px', fontWeight: 'bold', color: record.red ? 'var(--error)' : 'inherit' }}>{record.number}</td>
                      <td style={{ padding: '10px', display: 'flex', gap: '10px' }}>
                        <a href={`/admin/edit-record/${record._id}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>Edit</a>
                        <form action={async () => {
                          if (window.confirm('Are you sure you want to delete this record?')) {
                            await deleteRecordAction(record._id);
                          }
                        }} style={{ display: 'inline' }}>
                          <button type="submit" style={{ background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer', fontSize: '16px' }}>Delete</button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
