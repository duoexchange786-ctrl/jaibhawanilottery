import dbConnect from '@/lib/db';
import { Latest, ChartRecord, Settings } from '@/models';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  await dbConnect();
  
  let latest = await Latest.findOne().lean();
  if (!latest) {
    latest = {};
  }
  
  const rYears = await ChartRecord.distinct('year', { chartType: 'results' });
  const kYears = await ChartRecord.distinct('year', { chartType: 'kadiresults' });
  const oYears = await ChartRecord.distinct('year', { chartType: 'old-results' });
  const yearsSet = new Set([...rYears, ...kYears, ...oYears]);
  let years = Array.from(yearsSet).sort((a, b) => b - a);
  if(years.length === 0) {
    years = ['2026', '2025', '2024'];
  }
  
  const recentRecords = await ChartRecord.find().sort({ _id: -1 }).limit(20).lean();
  let settings = await Settings.findOne().lean() || {};

  const { timesList } = require('@/lib/constants');

  latest = JSON.parse(JSON.stringify(latest));
  const parsedRecords = JSON.parse(JSON.stringify(recentRecords));

  return (
    <AdminDashboardClient 
      latest={latest} 
      years={years} 
      recentRecords={parsedRecords} 
      timesList={timesList}
      autoModeGeneral={settings.autoModeGeneral || false}
    />
  );
}
