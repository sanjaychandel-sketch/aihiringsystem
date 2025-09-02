import * as fs from 'fs';
import * as path from 'path';

// Path to the package.json file
const packageJsonPath = path.join(process.cwd(), 'package.json');

try {
  // Read the current package.json
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  
  // Update the verify-cleanup script to use our new simplified script
  packageJson.scripts['verify-cleanup'] = 'ts-node scripts/verify-simple.ts';
  
  // Write the updated package.json back to disk
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2), 'utf8');
  
  console.log('✅ Successfully updated package.json to use the simplified verification script.');
  
} catch (error) {
  console.error('❌ Failed to update package.json:', error);
  process.exit(1);
}

