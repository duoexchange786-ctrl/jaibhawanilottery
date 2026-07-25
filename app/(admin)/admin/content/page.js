import dbConnect from '@/lib/db';
import { Settings } from '@/models';
import AdminContentClient from '@/components/AdminContentClient';

export const dynamic = 'force-dynamic';

export default async function AdminContent() {
  await dbConnect();
  
  let settings = await Settings.findOne().lean();
  if (!settings) {
    settings = {};
  }
  
  // Safe stringification for passing to client component
  settings = JSON.parse(JSON.stringify(settings));

  return <AdminContentClient settings={settings} />;
}
