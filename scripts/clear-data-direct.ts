import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Script to clear all requisition data for testing purposes.
 * This version directly uses PrismaClient instead of importing from src/lib/prisma.
 */
async function clearRequisitionData() {
  console.log('🧹 Starting requisition data cleanup...');

  try {
    console.log('Connecting to database...');
    await prisma.$connect();
    console.log('Successfully connected to database.');

    // Follow the correct order of deletions to avoid foreign key constraint errors
    console.log('Deleting data in the correct order to avoid constraint errors...');

    try {
      // 1. First delete InterviewFeedback (depends on Interview)
      const deletedFeedback = await prisma.interviewFeedback.deleteMany({});
      console.log(`✓ Deleted ${deletedFeedback.count} interview feedback records`);
    } catch (error) {
      console.log('Error deleting interview feedback:', error.message);
    }

    try {
      // 2. Delete InterviewPanel (depends on Interview)
      const deletedPanel = await prisma.interviewPanel.deleteMany({});
      console.log(`✓ Deleted ${deletedPanel.count} interview panel records`);
    } catch (error) {
      console.log('Error deleting interview panel:', error.message);
    }

    try {
      // 3. Delete Interviews
      const deletedInterviews = await prisma.interview.deleteMany({});
      console.log(`✓ Deleted ${deletedInterviews.count} interview records`);
    } catch (error) {
      console.log('Error deleting interviews:', error.message);
    }

    try {
      // 4. Delete Offers
      const deletedOffers = await prisma.offer.deleteMany({});
      console.log(`✓ Deleted ${deletedOffers.count} offer records`);
    } catch (error) {
      console.log('Error deleting offers:', error.message);
    }

    try {
      // 5. Delete StageHistory (depends on Candidate)
      const deletedStageHistory = await prisma.stageHistory.deleteMany({});
      console.log(`✓ Deleted ${deletedStageHistory.count} stage history records`);
    } catch (error) {
      console.log('Error deleting stage history:', error.message);
    }

    try {
      // 6. Delete Communications (depends on Candidate)
      const deletedCommunications = await prisma.communication.deleteMany({});
      console.log(`✓ Deleted ${deletedCommunications.count} communication records`);
    } catch (error) {
      console.log('Error deleting communications:', error.message);
    }

    try {
      // 7. Delete CandidateFeedback (depends on Candidate)
      const deletedCandidateFeedback = await prisma.candidateFeedback.deleteMany({});
      console.log(`✓ Deleted ${deletedCandidateFeedback.count} candidate feedback records`);
    } catch (error) {
      console.log('Error deleting candidate feedback:', error.message);
    }

    try {
      // 8. Delete ResumeAnalysis (depends on Candidate)
      const deletedResumeAnalysis = await prisma.resumeAnalysis.deleteMany({});
      console.log(`✓ Deleted ${deletedResumeAnalysis.count} resume analysis records`);
    } catch (error) {
      console.log('Error deleting resume analysis:', error.message);
    }

    try {
      // 9. Delete Candidates
      const deletedCandidates = await prisma.candidate.deleteMany({});
      console.log(`✓ Deleted ${deletedCandidates.count} candidate records`);
    } catch (error) {
      console.log('Error deleting candidates:', error.message);
    }

    try {
      // 10. Delete RequisitionAnalytics
      const deletedAnalytics = await prisma.requisitionAnalytics.deleteMany({});
      console.log(`✓ Deleted ${deletedAnalytics.count} requisition analytics records`);
    } catch (error) {
      console.log('Error deleting requisition analytics:', error.message);
    }

    try {
      // 11. Finally delete all Requisition records
      const deletedRequisitions = await prisma.requisition.deleteMany({});
      console.log(`✓ Deleted ${deletedRequisitions.count} requisition records`);
    } catch (error) {
      console.log('Error deleting requisitions:', error.message);
    }

    try {
      // 12. Clear notifications
      const deletedNotifications = await prisma.notification.deleteMany({});
      console.log(`✓ Deleted ${deletedNotifications.count} notification records`);
    } catch (error) {
      console.log('Error deleting notifications:', error.message);
    }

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

