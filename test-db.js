import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🔄 Starting Database Integrations Test...')
  let testUserId;

  try {
    // 1. Create a Test User
    console.log('Testing User Creation...')
    const user = await prisma.user.create({
      data: {
        clerkUserId: 'test_clerk_user_' + Date.now(),
        email: `testuser_${Date.now()}@example.com`,
        name: 'Test CareerPilot User',
        bio: 'Testing the system',
        experience: 5
      }
    })
    testUserId = user.id
    console.log('✅ User created successfully:', user.id)

    // 2. Test Resume Builder
    console.log('Testing Resume Creation...')
    const resume = await prisma.resume.create({
      data: {
        userId: testUserId,
        content: '# Test Resume\n\nExperience:\n- Test Job',
        atsScore: 85,
        feedback: 'Good test resume.'
      }
    })
    console.log('✅ Resume created successfully:', resume.id)

    // 3. Test Interview Logs
    console.log('Testing Interview Assessment Saving...')
    const assessment = await prisma.assessment.create({
      data: {
        userId: testUserId,
        quizScore: 90.5,
        category: 'Technical',
        improvementTip: 'Great mock interview.',
        questions: [{ question: 'What is Node.js?', answer: 'A runtime', userAnswer: 'A runtime', isCorrect: true }]
      }
    })
    console.log('✅ Assessment created successfully:', assessment.id)

    // 4. Verify Reads
    console.log('Testing Database Read Consistency...')
    const userWithRelations = await prisma.user.findUnique({
      where: { id: testUserId },
      include: { resume: true, assessments: true }
    })
    if(userWithRelations.resume && userWithRelations.assessments.length > 0) {
      console.log('✅ Relational queries are fully functional.')
    } else {
      throw new Error("Relational query failed to fetch nested records.")
    }

  } catch (error) {
    console.error('❌ Database Test Failed:', error)
    process.exit(1)
  } finally {
    // Cleanup
    if(testUserId) {
        console.log('Cleaning up test data...')
        await prisma.assessment.deleteMany({ where: { userId: testUserId }})
        await prisma.resume.deleteMany({ where: { userId: testUserId }})
        await prisma.user.delete({ where: { id: testUserId }})
        console.log('✅ Test data cleaned up successfully.')
    }
    await prisma.$disconnect()
    console.log('🎉 All Database tests passed successfully!')
  }
}

main()
