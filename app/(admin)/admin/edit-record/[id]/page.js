import dbConnect from '@/lib/db';
import { ChartRecord } from '@/models';
import { editRecordAction, logoutAction } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function AdminEditRecord({ params }) {
  const { id } = await params;
  
  await dbConnect();
  const record = await ChartRecord.findById(id).lean();
  
  if (!record) {
    return <div>Record not found</div>;
  }
  
  const updateWithId = editRecordAction.bind(null, id);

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
        .main-container { max-width: 600px; margin: 40px auto 0; padding: 0 20px; }
        .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 16px; padding: 30px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3); backdrop-filter: blur(10px); }
        .card h2 { font-size: 20px; font-weight: 700; margin-bottom: 24px; border-left: 4px solid var(--primary); padding-left: 12px; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 14px; font-weight: 600; color: var(--text-muted); margin-bottom: 8px; }
        .form-control { width: 100%; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; color: var(--text); font-family: inherit; font-size: 14px; transition: all 0.2s; }
        .form-control:focus { outline: none; border-color: var(--primary); background: rgba(255, 255, 255, 0.08); box-shadow: 0 0 0 3px rgba(245, 204, 2, 0.15); }
        select.form-control { cursor: pointer; }
        select.form-control option { background-color: #0f172a; color: var(--text); }
        .form-row { display: flex; gap: 15px; }
        .form-row .form-group { flex: 1; }
        .checkbox-group { display: flex; align-items: center; gap: 10px; margin-top: 10px; cursor: pointer; color: var(--text); font-weight: 500;}
        .checkbox-group input { width: 18px; height: 18px; accent-color: var(--primary); }
        .btn-publish { width: 100%; background: linear-gradient(135deg, var(--primary), #eab308); color: #000; border: none; border-radius: 10px; padding: 12px; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 12px rgba(245, 204, 2, 0.2); }
        .btn-publish:hover { transform: translateY(-1px); box-shadow: 0 6px 15px rgba(245, 204, 2, 0.3); }
      `}} />

      <nav className="navbar">
        <h1>Bhawani Lottery</h1>
        <div className="nav-actions">
          <a href="/admin" className="btn-back">Back to Dashboard</a>
          <form action={logoutAction} style={{ display: 'inline' }}>
            <button type="submit" className="btn-logout" style={{ cursor: 'pointer', background: 'transparent', border: '1px solid rgba(239, 68, 68, 0.2)' }}>Logout</button>
          </form>
        </div>
      </nav>

      <div className="main-container">
        <div className="card">
          <h2>Edit Chart Record</h2>
          <form action={updateWithId}>
            <div className="form-row">
              <div className="form-group">
                <label>Chart Type</label>
                <select name="chartType" className="form-control" defaultValue={record.chartType} required>
                  <option value="results">General</option>
                  <option value="kadiresults">Kadi</option>
                  <option value="old-results">Old</option>
                </select>
              </div>
              <div className="form-group">
                <label>Year</label>
                <input type="text" name="year" className="form-control" defaultValue={record.year} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input type="text" name="date" className="form-control" defaultValue={record.date} required />
              </div>
              <div className="form-group">
                <label>Day</label>
                <input type="text" name="day" className="form-control" defaultValue={record.day} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Time</label>
                <input type="text" name="time" className="form-control" defaultValue={record.time} required />
              </div>
              <div className="form-group">
                <label>Number</label>
                <input type="text" name="number" className="form-control" defaultValue={record.number} required />
              </div>
            </div>

            <div className="form-group checkbox-group">
              <input type="checkbox" id="red" name="red" value="true" defaultChecked={record.red} />
              <label htmlFor="red">Highlight record in Red text</label>
            </div>

            <button type="submit" className="btn-publish">Update Record</button>
          </form>
        </div>
      </div>
    </>
  );
}
