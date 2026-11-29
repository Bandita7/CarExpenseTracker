const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
test('v3.1 diagnostic has read-only entry point',()=>{assert.match(html,/toolButton\('Tárhely- és mentésleltár \(csak olvasás\)',storageInventory\)/);assert.match(html,/id="storage-inventory-result"/);assert.match(html,/async function storageInventory\(\)/)});
test('v3.1 inventory lists all Drive pages and requests metadata only',()=>{const body=html.split('async function inventoryDriveBackupStats(){')[1].split('async function storageInventory(){')[0];assert.match(body,/nextPageToken/);assert.match(body,/pageToken/);assert.match(body,/fields:'nextPageToken,files\(id,name,createdTime,size\)'/);assert.match(body,/driveFetch\('\/drive\/v3\/files\?/);assert.doesNotMatch(body,/method:'(?:POST|PATCH|DELETE)'/)});
test('v3.1 local inventory does not persist, sync, or overwrite',()=>{const body=html.split('async function storageInventory(){')[1].split('function renderSettings(){')[0];assert.match(body,/navigator\.storage\?\.estimate/);assert.match(body,/syncBaseRead\(\)/);assert.match(body,/inventoryByteSize/);assert.doesNotMatch(body,/\b(?:persist|syncNow|driveSave|driveRestore|restoreCommit)\s*\(/)});
