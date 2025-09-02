// Import directly with relative path
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function testDbConnection() {
  console.log('Testing database connection with direct PrismaClient import...');
  
  try {
    // Check if we can connect to the database
    console.log('🔍 Environment variables:');
    console.log(`DATABASE_URL: ${process.env.DATABASE_URL ? 'Set' : 'Not set'}`);
    
    // Try a simple query
    console.log('🔍 Attempting to connect to the database...');
    await prisma.$connect();
    console.log('✅ Successfully connected to database!');
    
    // Try to count records from tables
    try {
      console.log('\n📊 Database record counts:');
      const requisitionCount = await prisma.requisition.count();
      console.log(`- Requisitions: ${requisitionCount}`);
      
      const interviewCount = await prisma.interview.count();
      console.log(`- Interviews: ${interviewCount}`);
      
      const offerCount = await prisma.offer.count();
      console.log(`- Offers: ${offerCount}`);
      
      const candidateCount = await prisma.candidate.count();
      console.log(`- Candidates: ${candidateCount}`);
      
      const analyticsCount = await prisma.requisitionAnalytics.count();
      console.log(`- Analytics: ${analyticsCount}`);
    } catch (queryError) {
      console.error('❌ Error querying tables:', queryError);
    }
    
  } catch (error) {
    console.error('❌ Database connection error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testDbConnection()
  .catch((error) => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });

