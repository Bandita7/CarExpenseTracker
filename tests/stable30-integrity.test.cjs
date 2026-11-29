'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
test('v3.0 stable label and cache',()=>{assert.match(html,/<title>CarExpense Tracker v3\.0 STABLE<\/title>/);assert.match(sw,/carexpense-v3\.0\.0-stable/)});
test('RC1 and STABLE both in release history',()=>{const r=html.split('const RELEASE_NOTES=[')[1].split('];')[0];assert.ok(r.indexOf("['v3.0 STABLE'")>=0);assert.ok(r.indexOf("['v3.0 RC1'")>r.indexOf("['v3.0 STABLE'"))});
test('data schema remains schemaVersion 2, cloud opt-in remains',()=>{assert.match(html,/\"schemaVersion\": 2/);assert.match(html,/function autoSyncEnabled\(\)/)});
