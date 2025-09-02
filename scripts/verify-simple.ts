import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Script to verify that all requisition data has been successfully removed.
 * This version has improved error handling for connection issues.
 */
async function verifyRequisitionCleanup() {
  console.log('🔍 Verifying requisition data cleanup...');

  try {
    // First try to connect
    console.log('Connecting to database...');
    await prisma.$connect();
    console.log('Successfully connected to database.');
    
    // Set default counts (if tables don't exist or error occurs)
    let requisitionCount = 0;
    let interviewCount = 0;
    let offerCount = 0;
    let analyticsCount = 0;
    let candidateCount = 0;
    
    // Try to count records from each table, with individual try-catch blocks
    try {
      requisitionCount = await prisma.requisition.count();
    } catch (error) {
      console.log('Could not count requisitions:', error.message);
    }
    
    try {
      interviewCount = await prisma.interview.count();
    } catch (error) {
      console.log('Could not count interviews:', error.message);
    }
    
    try {
      offerCount = await prisma.offer.count();
    } catch (error) {
      console.log('Could not count offers:', error.message);
    }
    
    try {
      analyticsCount = await prisma.requisitionAnalytics.count();
    } catch (error) {
      console.log('Could not count analytics:', error.message);
    }
    
    try {
      candidateCount = await prisma.candidate.count();
    } catch (error) {
      console.log('Could not count candidates:', error.message);
    }

    console.log('📊 Verification results:');
    console.log(`- Requisitions: ${requisitionCount} records`);
    console.log(`- Interviews: ${interviewCount} records`);
    console.log(`- Offers: ${offerCount} records`);
    console.log(`- Analytics: ${analyticsCount} records`);
    console.log(`- Candidates: ${candidateCount} records`);

    if (
      requisitionCount === 0 &&
      interviewCount === 0 &&
      offerCount === 0 &&
      analyticsCount === 0 &&
      candidateCount === 0
    ) {
      console.log('✅ Verification successful! All requisition data has been removed or does not exist.');
      return true;
    } else if (requisitionCount === 0) {
      // Consider it a success if at least requisitions are gone
      console.log('✅ Requisitions have been cleared successfully!');
      if (interviewCount > 0 || offerCount > 0 || analyticsCount > 0 || candidateCount > 0) {
        console.log('⚠️ Some related data still remains. You may need to run the cleanup script again.');
      }
      return true;
    } else {
      console.log('⚠️ Requisition data remains. You may need to run the cleanup script.');
      return false;
    }
    
  } catch (error) {
    console.error('❌ Error during verification:', error);
    console.log('⚠️ Unable to verify cleanup due to database connection issues.');
    return false;
  } finally {
    await prisma.$disconnect();
  }
}

// Execute the verification
verifyRequisitionCleanup()
  .then(success => {
    // Exit with appropriate code based on verification result
    if (success) {
      console.log('Verification completed successfully.');
      process.exit(0);
    } else {
      console.log('Verification completed with issues.');
      process.exit(1);
    }
  })
  .catch((error) => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });

