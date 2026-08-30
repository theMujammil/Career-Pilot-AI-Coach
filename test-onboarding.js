require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

async function test() {
  try {
    const user = await db.user.findFirst();
    if (!user) { console.log('NO USER IN DB YET'); process.exit(0); }
    console.log('User found:', user.clerkUserId, '| email:', user.email);

    const skillsRaw = 'python, pandas, matplotlib, sklearn, flask';
    const skillsArray = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);
    console.log('Skills parsed:', skillsArray);

    const updated = await db.user.update({
      where: { id: user.id },
      data: {
        industry: 'technology-data-science-analytics',
        experience: 2,
        bio: 'Junior Data Scientist',
        skills: skillsArray,
      }
    });
    console.log('Profile save: SUCCESS | industry:', updated.industry, '| skills:', updated.skills);

    await db.industryInsight.upsert({
      where: { industry: 'technology-data-science-analytics' },
      update: {},
      create: {
        industry: 'technology-data-science-analytics',
        salaryRanges: [{ role: 'Data Scientist', min: 80000, max: 140000, median: 110000, location: 'US' }],
        growthRate: 15,
        demandLevel: 'High',
        topSkills: ['Python', 'ML', 'SQL'],
        marketOutlook: 'Positive',
        keyTrends: ['AI Integration', 'MLOps'],
        recommendedSkills: ['TensorFlow', 'PyTorch'],
        nextUpdate: new Date(Date.now() + 7*24*60*60*1000),
      }
    });
    console.log('Industry insight upsert: SUCCESS');

    await db.industryInsight.delete({ where: { industry: 'technology-data-science-analytics' } }).catch(()=>{});
    
    // Reset user
    await db.user.update({ where: { id: user.id }, data: { industry: null, experience: null, bio: null, skills: [] } });
    console.log('ALL TESTS PASSED - DB is working correctly');
  } catch(e) {
    console.error('EXACT ERROR:', e.message);
    console.error('CODE:', e.code);
  }
  await db.$disconnect();
}

test();
