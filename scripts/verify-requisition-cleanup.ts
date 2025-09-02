import { prisma } from '../src/lib/prisma';

/**
 * Script to verify that all requisition data has been successfully removed.
 * 
 * This script will:
 * 1. Check if there are any requisition records left
 * 2. Check if there are any related records in dependent tables
 * 3. Log the results
 */
async function verifyRequisitionCleanup() {
  console.log('🔍 Verifying requisition data cleanup...');

  try {
    // Check all related tables
    const requisitionCount = await prisma.requisition.count();
    const interviewCount = await prisma.interview.count();
    const offerCount = await prisma.offer.count();
    const analyticsCount = await prisma.requisitionAnalytics.count();
    const candidateCount = await prisma.candidate.count();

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
      console.log('✅ Verification successful! All requisition data has been removed.');
    } else {
      console.log('⚠️ Some data remains. You may need to run the cleanup script again.');
    }
    
  } catch (error) {
    console.error('❌ Error during verification:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Execute the verification
verifyRequisitionCleanup()
  .catch((error) => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });
