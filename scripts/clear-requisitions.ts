import { prisma } from '../src/lib/prisma';

/**
 * Script to clear all requisition data for testing purposes.
 * 
 * This script will:
 * 1. Delete all related records in dependent tables that reference requisitions
 * 2. Delete all requisition records
 * 3. Log confirmation of deleted records count
 */
async function clearRequisitionData() {
  console.log('🧹 Starting requisition data cleanup...');

  try {
    // First, we need to delete related records that depend on requisitions
    // These deletions follow the order of dependencies to avoid foreign key constraint errors

    // 1. Delete interviews related to requisitions
    const deletedInterviews = await prisma.interview.deleteMany({
      where: {} // Delete all interview records
    });
    console.log(`✓ Deleted ${deletedInterviews.count} interview records`);

    // 2. Delete offers related to requisitions
    const deletedOffers = await prisma.offer.deleteMany({
      where: {} // Delete all offer records
    });
    console.log(`✓ Deleted ${deletedOffers.count} offer records`);

    // 3. Delete analytics related to requisitions
    const deletedAnalytics = await prisma.requisitionAnalytics.deleteMany({
      where: {} // Delete all requisition analytics records
    });
    console.log(`✓ Deleted ${deletedAnalytics.count} requisition analytics records`);

    // 4. Handle candidates associated with requisitions (may need special handling)
    // Note: If candidates should be retained but disassociated from requisitions,
    // we would need to update their records instead of deleting them
    const deletedCandidates = await prisma.candidate.deleteMany({
      where: {} // Delete all candidate records
    });
    console.log(`✓ Deleted ${deletedCandidates.count} candidate records`);

    // 5. Finally delete all requisition records
    const deletedRequisitions = await prisma.requisition.deleteMany({
      where: {} // Delete all requisition records
    });
    console.log(`✓ Deleted ${deletedRequisitions.count} requisition records`);

    console.log('🎉 Requisition data cleanup completed successfully!');
    console.log('You now have a clean slate for testing.');
    
  } catch (error) {
    console.error('❌ Error during requisition data cleanup:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Execute the cleanup
clearRequisitionData()
  .catch((error) => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });
