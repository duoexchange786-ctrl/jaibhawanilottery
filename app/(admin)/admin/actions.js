'use server';

import { createSession, deleteSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/db';
import { Latest, ChartRecord, Settings } from '@/models';

const redNumbers = ["05","50","16","61","27","72","38","83","49","94","11","22","33","44","55","66","77","88","99","00"];

export async function loginAction(previousState, formData) {
  const username = formData.get('username');
  const password = formData.get('password');
  
  const expectedUser = process.env.ADMIN_USER || 'admin';
  const expectedPass = process.env.ADMIN_PASS || 'BhawaniAdmin2026';

  if (username === expectedUser && password === expectedPass) {
    await createSession();
    redirect('/admin');
  } else {
    return { error: 'Invalid username or password' };
  }
}

export async function logoutAction() {
  await deleteSession();
  redirect('/');
}

function getISTDateParts() {
  const date = new Date();
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit', month: 'short', year: 'numeric', weekday: 'short'
  });
  const parts = formatter.formatToParts(date);
  let d = '', m = '', y = '', wd = '';
  parts.forEach(p => {
    if(p.type === 'day') d = p.value;
    if(p.type === 'month') m = p.value;
    if(p.type === 'year') y = p.value;
    if(p.type === 'weekday') wd = p.value;
  });
  return { date: `${d}-${m}-${y}`, day: wd, year: y };
}

async function addAutoChartRecord(chartType, time, number, isManualRed) {
  if(!time || !number) return;
  const { date, day, year } = getISTDateParts();
  const topRecord = await ChartRecord.findOne({ chartType, year }).sort({ orderIndex: 1 });
  if (topRecord && topRecord.time === time && topRecord.number === number && topRecord.date === date) {
    return;
  }
  await ChartRecord.updateMany({ chartType, year }, { $inc: { orderIndex: 1 } });
  const isRed = isManualRed === 'true' || redNumbers.includes(number);

  await ChartRecord.create({
    chartType, year, date, day, time, number, red: isRed, orderIndex: 0
  });
}

export async function publishLatestAction(formData) {
  await dbConnect();
  const generalTime = formData.get('generalTime');
  const generalNumber = formData.get('generalNumber');
  const generalRed = formData.get('generalRed');
  const kadiTime = formData.get('kadiTime');
  const kadiNumber = formData.get('kadiNumber');
  const kadiRed = formData.get('kadiRed');

  let latest = await Latest.findOne();
  if (!latest) {
    latest = new Latest();
  }

  if (generalTime !== latest.generalTime || generalNumber !== latest.generalNumber) {
    await addAutoChartRecord('results', generalTime, generalNumber, generalRed);
  }
  if (kadiTime !== latest.kadiTime || kadiNumber !== latest.kadiNumber) {
    await addAutoChartRecord('kadiresults', kadiTime, kadiNumber, kadiRed);
  }
  
  if (kadiNumber !== latest.kadiNumber) {
    latest.kadiNumberPrev = latest.kadiNumber;
  }

  latest.generalTime = generalTime;
  latest.generalNumber = generalNumber;
  latest.generalRed = generalRed === 'true';
  latest.kadiTime = kadiTime;
  latest.kadiNumber = kadiNumber;
  latest.kadiRed = kadiRed === 'true';
  await latest.save();

  redirect('/admin');
}

export async function addChartRecordAction(formData) {
  await dbConnect();
  let chartType = formData.get('chartType');
  let year = formData.get('year');
  let date = formData.get('date');
  let day = formData.get('day') || '';
  let time = formData.get('time');
  let number = formData.get('number');
  let red = formData.get('red');

  if (!chartType || !year || !date || !time || !number) {
    return { error: 'Missing required fields' };
  }
  
  year = year.trim();

  await ChartRecord.updateMany({ chartType, year }, { $inc: { orderIndex: 1 } });

  const isRed = red === 'true' || redNumbers.includes(number);

  await ChartRecord.create({
    chartType,
    year,
    date,
    day,
    time,
    number,
    red: isRed,
    orderIndex: 0
  });

  redirect('/admin');
}

export async function updateContentAction(formData) {
  await dbConnect();
  let settings = await Settings.findOne();
  if (!settings) {
    settings = new Settings();
  }
  
  settings.siteTitle = formData.get('siteTitle');
  settings.metaDescription = formData.get('metaDescription');
  settings.seoTextEn = formData.get('seoTextEn');
  settings.seoTextHi = formData.get('seoTextHi');
  settings.disclaimerEn = formData.get('disclaimerEn');
  settings.disclaimerHi = formData.get('disclaimerHi');
  settings.footerEn = formData.get('footerEn');
  settings.footerHi = formData.get('footerHi');
  settings.introTextEn = formData.get('introTextEn');
  settings.introTextHi = formData.get('introTextHi');
  
  let faqs = [];
  let index = 0;
  while(formData.has(`questionEn_${index}`)) {
    faqs.push({
      questionEn: formData.get(`questionEn_${index}`),
      questionHi: formData.get(`questionHi_${index}`),
      answerEn: formData.get(`answerEn_${index}`),
      answerHi: formData.get(`answerHi_${index}`)
    });
    index++;
  }
  
  settings.faqs = faqs;
  await settings.save();
  
  return { success: 'Content updated successfully!' };
}

export async function editRecordAction(id, formData) {
  await dbConnect();
  let chartType = formData.get('chartType');
  let year = formData.get('year');
  let date = formData.get('date');
  let day = formData.get('day') || '';
  let time = formData.get('time');
  let number = formData.get('number');
  let red = formData.get('red');
  
  const isRed = red === 'true' || redNumbers.includes(number);
  
  await ChartRecord.findByIdAndUpdate(id, {
    chartType,
    year: year.trim(),
    date,
    day,
    time,
    number,
    red: isRed
  });
  
  redirect('/admin');
}

export async function deleteRecordAction(id) {
  await dbConnect();
  await ChartRecord.findByIdAndDelete(id);
  redirect('/admin');
}

export async function toggleAutoModeAction(isEnabled) {
  await dbConnect();
  let settings = await Settings.findOne();
  if (!settings) {
    settings = new Settings();
  }
  settings.autoModeGeneral = isEnabled;
  await settings.save();
  revalidatePath('/admin');
}

