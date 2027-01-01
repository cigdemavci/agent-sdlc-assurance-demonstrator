'use strict';
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const ROOT=path.resolve(__dirname,'..');
let browser, server, origin;
before(async()=>{
  const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
  server=http.createServer((req,res)=>{
    let file; try{file=path.resolve(ROOT,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(file!==ROOT&&!file.startsWith(ROOT+path.sep))throw Error('outside root');if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{res.writeHead(404);res.end('not found')}
  });
  await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok)});
  origin='http://127.0.0.1:'+server.address().port;
  let executablePath=process.env.CHROMIUM_PATH;
  if(!executablePath && fs.existsSync('/usr/bin/chromium'))executablePath='/usr/bin/chromium';
  browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
});
after(async()=>{if(browser)await browser.close();if(server)await new Promise(ok=>server.close(ok))});
function scenario(name,route,run){test(name,{timeout:90000},async()=>{
  const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:false,serviceWorkers:'block'});
  const errors=[],external=[];
  await context.route('**/*',r=>{if(r.request().url().startsWith(origin+'/'))return r.continue();external.push(new URL(r.request().url()).origin);return r.abort()});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  try{const response=await page.goto(origin+route,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200);await run(page,external);assert.deepEqual(errors,[],'uncaught JavaScript errors');}finally{await context.close()}
})}
const text=(p,id)=>p.locator(id).textContent();
const click=(p,id)=>p.locator(id).click();
scenario('QA-01 protected path elevates risk and requires two reviews','/?lang=en',async p=>{
 await click(p,'#btnClean');assert.match(await text(p,'#kpiRisk'),/LOW/);
 await p.locator('#chkCriticalPath').check();assert.match(await text(p,'#kpiRisk'),/HIGH/);assert.match(await text(p,'#kpiMode'),/2 approvals/i);
});
scenario('QA-02 unrefuted defeater blocks merge and remediation restores simulated gate','/?lang=en',async p=>{
 await click(p,'#btnClean');assert.match(await text(p,'#kpiMerge'),/READY TO MERGE/);
 await click(p,'#btnD2');assert.match(await text(p,'#kpiMerge'),/MERGE BLOCKED/);
 await click(p,'#btnD2');assert.match(await text(p,'#kpiMerge'),/READY TO MERGE/);
});
scenario('QA-02 attack fixtures block rather than silently pass','/?lang=en',async p=>{
 for(const id of ['#btnPromptInj','#btnSlop','#btnTestCheat','#btnMcpPoison','#btnEgsCc']){
   await click(p,id);assert.match(await text(p,'#kpiMerge'),/MERGE BLOCKED/,id)
 }
 assert.match(await p.locator('body').innerText(),/demonstration and educational purposes only/i);
});