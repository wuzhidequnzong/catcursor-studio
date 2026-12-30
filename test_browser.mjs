import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/home/ubuntu/.local/bin/google-chrome',args:['--no-sandbox']});
try{
  for(const [name,width,height] of [['desktop',1440,900],['mobile',375,844]]){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.env.CATCURSOR_URL||'http://127.0.0.1:8001/',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
    const state=await page.evaluate(()=>{const rect=document.querySelector('.toy-dock').getBoundingClientRect();const stage=document.querySelector('#playground').getBoundingClientRect();const canvas=document.querySelector('#petCanvas');const c=canvas.getContext('2d');const pixels=c.getImageData(0,0,canvas.width,canvas.height).data;let painted=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>0)painted++;return {scrollWidth:document.documentElement.scrollWidth,width:innerWidth,dockBottom:rect.bottom,dockTop:rect.top,stageTop:stage.top,painted,yarnActive:document.querySelector('[data-toy=yarn]').getAttribute('aria-pressed'),font:getComputedStyle(document.querySelector('h1')).fontFamily,headerHeight:document.querySelector('header').getBoundingClientRect().height}});
    assert.equal(state.scrollWidth,width,`${name} horizontal overflow: ${JSON.stringify(state)}`);assert.ok(state.dockBottom<=height-(name==='desktop'?15:12),`${name} dock below fold: ${JSON.stringify(state)}`);assert.ok(state.dockTop>state.stageTop+135,`${name} pet has no stage room: ${JSON.stringify(state)}`);assert.ok(state.painted>1000,`${name} cat/yarn not painted`);assert.equal(state.yarnActive,'true');assert.ok(state.font.includes('Nunito'));assert.equal(state.headerHeight,name==='desktop'?68:58);
    await page.screenshot({path:`/tmp/catcursor-v2-${name}.png`});
    await page.locator('[data-toy=laser]').click();for(let i=0;i<15;i++){await page.mouse.move(125+i*9,210+i*3);await page.waitForTimeout(30)}await page.waitForTimeout(600);assert.deepEqual(errors,[],`${name} runtime errors`);
    await page.locator('#spawnButton').click();assert.match(await page.locator('#counter').textContent(),/2\/10/);await page.locator('#clearButton').click();assert.match(await page.locator('#counter').textContent(),/1\/10/);
    await page.locator('[data-open=custom]').click();await page.locator('#petUpload').setInputFiles(new URL('./extension/icons/icon128.png',import.meta.url).pathname);await page.locator('#spawnCustom').waitFor({state:'visible'});await page.waitForFunction(()=>!document.querySelector('#spawnCustom').disabled);await page.locator('#spawnCustom').click();assert.match(await page.locator('#counter').textContent(),/2\/10/);await page.locator('[data-open=extension]').click();assert.equal(await page.locator('.modal-download[href$="cat-cursor-extension.zip"]').getAttribute('download'),'');await page.locator('#extensionModal .modal-close').click();assert.deepEqual(errors,[],`${name} runtime errors after upload`);
    console.log(`PASS ${name} ${width}×${height}: dock ${Math.round(state.dockBottom)}px, canvas ${state.painted} pixels, no errors`);await page.close();
  }
}finally{await browser.close()}
