// Cron Job Service for Automatic Data Updates
import cron from 'node-cron';
import { runDataUpdates } from './realtimeData';

// Mock functions for weekend updates
const updateMutualFunds = async () => {
  console.log('📊 Updating mutual fund data...');
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('✅ Mutual funds updated');
};

const updateSukukYields = async () => {
  console.log('🏦 Updating sukuk yields...');
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('✅ Sukuk yields updated');
};

// Schedule updates during market hours
export const startDataScheduler = () => {
  console.log('🚀 Starting BLUBLUB Data Scheduler...');
  
  // Update every minute during market hours (9:00 AM - 4:00 PM)
  cron.schedule('* * 9-15 * 1-5', async () => {
    console.log('📈 Market hours - Updating data...');
    await runDataUpdates();
  }, {
    timezone: 'Asia/Jakarta'
  });
  
  // Pre-market update at 8:55 AM
  cron.schedule('55 8 * * 1-5', async () => {
    console.log('🌅 Pre-market update...');
    await runDataUpdates();
  }, {
    timezone: 'Asia/Jakarta'
  });
  
  // Post-market update at 4:05 PM
  cron.schedule('5 16 * * 1-5', async () => {
    console.log('🌆 Post-market update...');
    await runDataUpdates();
  }, {
    timezone: 'Asia/Jakarta'
  });
  
  // Weekend cleanup - update mutual funds and sukuk
  cron.schedule('0 10 * * 6,0', async () => {
    console.log('🧹 Weekend update - Mutual funds & Sukuk...');
    // Update mutual funds and sukuk (they can change on weekends)
    await updateMutualFunds();
    await updateSukukYields();
  }, {
    timezone: 'Asia/Jakarta'
  });
  
  console.log('✅ Data scheduler started successfully!');
  console.log('📅 Schedule:');
  console.log('  - Every minute: 9:00 AM - 4:00 PM (Mon-Fri)');
  console.log('  - Pre-market: 8:55 AM (Mon-Fri)');
  console.log('  - Post-market: 4:05 PM (Mon-Fri)');
  console.log('  - Weekend: 10:00 AM (Sat-Sun)');
};
