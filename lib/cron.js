import { Settings, ChartRecord } from '@/models';
import { timesList } from './constants';

function getTodayISTDate() {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit', month: 'short', year: 'numeric', weekday: 'short'
  });
  const parts = formatter.formatToParts(new Date());
  let d = '', m = '', y = '', wd = '';
  parts.forEach(p => {
    if (p.type === 'day') d = p.value;
    if (p.type === 'month') m = p.value;
    if (p.type === 'year') y = p.value;
    if (p.type === 'weekday') wd = p.value;
  });
  return { dateStr: `${d}-${m}-${y}`, day: wd, year: y };
}

function parseToMins(tStr) {
  const match = tStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return -1;
  let h = parseInt(match[1]);
  let m = parseInt(match[2]);
  let ampm = match[3].toUpperCase();
  if (ampm === 'PM' && h < 12) h += 12;
  if (ampm === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

const redNumbers = ["05","50","16","61","27","72","38","83","49","94","11","22","33","44","55","66","77","88","99","00"];

async function runCronJob() {
  try {
    const settings = await Settings.findOne().lean();
    if (!settings || !settings.autoModeGeneral) return;

    const { dateStr, day, year } = getTodayISTDate();

    const d = new Date();
    const formatterIST = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric', minute: 'numeric', hour12: true
    });
    const currentISTStr = formatterIST.format(d); // e.g. "10:05 AM"
    const currentMins = parseToMins(currentISTStr);

    for (const slot of timesList) {
      const slotMins = parseToMins(slot);
      if (currentMins >= slotMins) {
        // Time has arrived or passed for today
        const exists = await ChartRecord.exists({
          chartType: 'results',
          date: dateStr,
          time: slot
        });

        if (!exists) {
          // Generate unique number for the day
          const todaysRecords = await ChartRecord.find({ chartType: 'results', date: dateStr }).lean();
          const usedNumbers = todaysRecords.map(r => r.number);
          
          let newNumStr = "";
          while (true) {
            let rnd = Math.floor(Math.random() * 100);
            newNumStr = rnd.toString().padStart(2, '0');
            if (!usedNumbers.includes(newNumStr)) break;
          }

          // Save the record
          await ChartRecord.updateMany({ chartType: 'results', year }, { $inc: { orderIndex: 1 } });
          const isRed = redNumbers.includes(newNumStr);
          await ChartRecord.create({
            chartType: 'results',
            year,
            date: dateStr,
            day,
            time: slot,
            number: newNumStr,
            red: isRed,
            orderIndex: 0
          });
          
          console.log(`[Auto Mode] Generated ${newNumStr} for slot ${slot} on ${dateStr}`);
        }
      }
    }
  } catch (e) {
    console.error("[Auto Mode Cron Error]", e);
  }
}

export function startCron() {
  if (global.cronStarted) return;
  global.cronStarted = true;
  console.log("[Auto Mode] Cron started. Checking schedule every 60 seconds.");
  
  // Run immediately once, then every 60 seconds
  runCronJob();
  setInterval(runCronJob, 60 * 1000);
}
