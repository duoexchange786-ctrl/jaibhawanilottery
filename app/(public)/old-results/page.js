import dbConnect from '@/lib/db';
import { ChartRecord, Latest } from '@/models';
import ChartPage from '@/components/ChartPage';

export const dynamic = 'force-dynamic';
import { redirect } from 'next/navigation';

export default async function OldResults({ searchParams }) {
  const { year } = await searchParams;
  
  if (!year || !/^\d{4}$/.test(year)) {
    return <div>Invalid or missing year parameter</div>;
  }

  await dbConnect();
  
  const data = await ChartRecord.find({ chartType: 'old-results', year }).sort({ orderIndex: 1 }).lean();
  const latest = await Latest.findOne().lean() || {};
  const redNumbers = ["05","50","16","61","27","72","38","83","49","94","11","22","33","44","55","66","77","88","99","00"];

  return (
    <ChartPage 
      latestTime={latest.generalTime} 
      latestNumber={latest.generalNumber} 
      latestRed={latest.generalRed} 
      year={year} 
      data={data} 
      redNumbers={redNumbers} 
    />
  );
}
