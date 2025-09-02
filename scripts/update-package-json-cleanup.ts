import * as fs from 'fs';
import * as path from 'path';

// Path to the package.json file
const packageJsonPath = path.join(process.cwd(), 'package.json');

try {
  // Read the current package.json
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  
  // Update the clear-requisitions script to use our new direct script
  packageJson.scripts['clear-requisitions'] = 'ts-node scripts/clear-data-direct.ts';
  
  // Also add a direct clean command for clarity
  packageJson.scripts['clean-data'] = 'ts-node scripts/clear-data-direct.ts';
  
  // Write the updated package.json back to disk
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2), 'utf8');
  
  console.log('✅ Successfully updated package.json with new cleanup scripts.');
  
} catch (error) {
  console.error('❌ Failed to update package.json:', error);
  process.exit(1);
}

