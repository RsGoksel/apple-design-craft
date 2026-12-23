const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
(async()=>{
  const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE_PATH ? {executablePath:process.env.CHROMIUM_EXECUTABLE_PATH} : {})});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
    const originals = ['reference','render'].map(name=>fs.readFileSync(path.join(root,name+'.png')).toString('base64'));
    const result = await page.evaluate(async images=>{
      const canvases=await Promise.all(images.map(async source=>{
        const img = new Image(); img.src='data:image/png;base64,'+source; await img.decode();
        const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;canvas.getContext('2d').drawImage(img,0,0);return canvas;
      }));
      const data=canvases.map(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data);
      const colors=data.map(pixels=>{
        const map=new Map();for(let i=0;i<pixels.length;i+=4){const key=[pixels[i],pixels[i+1],pixels[i+2]].join(',');map.set(key,(map.get(key)||0)+1);}return [...map].sort((a,b)=>b[1]-a[1]).slice(0,12);
      });
      const runs=(pixels,axis,fixed)=>{
        const max=axis==='x'?1280:800;let last='',start=0,items=[];
        for(let k=0;k<=max;k++){
          const i=(axis==='x'?(fixed*1280+k):(k*1280+fixed))*4;
          const color=k===max?'end':[pixels[i],pixels[i+1],pixels[i+2]].join(',');
          if(color!==last){if(k-start>=10)items.push({from:start,to:k-1,color:last});start=k;last=color;}
        }return items;
      };
      const probes={}; for(const x of [0,1,224,225,263,300,500,768,769,1200,1241])probes['x'+x]=data.map(p=>runs(p,'y',x));
      const regions = {header:[0,0,1280,62],sidebar:[0,62,225,800],heading:[225,62,1280,159],form:[225,159,1280,413],versions:[225,413,1280,617],footer:[225,617,1280,800]};
      const differences={};
      for(const [name,[x1,y1,x2,y2]]of Object.entries(regions)){
        let count=0,totalChannelDifference=0;const rows=[];
        for(let y=y1;y<y2;y++){let rowCount=0;for(let x=x1;x<x2;x++){let diff=0;let i=(y*1280+x)*4;for(let c=0;c<3;c++)diff+=Math.abs(data[0][i+c]-data[1][i+c]);if(diff){rowCount++;count++;totalChannelDifference+=diff;}}if(rowCount)rows.push([y,rowCount]);}
        differences[name]={differentPixels:count,totalChannelDifference,rows};
      }
      const overlay=document.createElement('canvas');overlay.width=1280;overlay.height=800;const ctx=overlay.getContext('2d');ctx.drawImage(canvases[0],0,0);ctx.globalAlpha=.5;ctx.drawImage(canvases[1],0,0);
      const diffCanvas=document.createElement('canvas');diffCanvas.width=1280;diffCanvas.height=800;const diffCtx=diffCanvas.getContext('2d');const diffData=diffCtx.createImageData(1280,800);
      for(let i=0;i<data[0].length;i+=4){const same=data[0][i]===data[1][i]&&data[0][i+1]===data[1][i+1]&&data[0][i+2]===data[1][i+2];diffData.data[i]=same?255:220;diffData.data[i+1]=same?255:30;diffData.data[i+2]=same?255:80;diffData.data[i+3]=255;}diffCtx.putImageData(diffData,0,0);
      return {dimensions:canvases.map(c=>[c.width,c.height]),colors,probes,differences,overlay:overlay.toDataURL().split(',')[1],diff:diffCanvas.toDataURL().split(',')[1]};
    },originals);
    fs.writeFileSync(path.join(root,'overlay.png'),Buffer.from(result.overlay,'base64'));
    fs.writeFileSync(path.join(root,'diff.png'),Buffer.from(result.diff,'base64'));
    delete result.overlay;delete result.diff;
    fs.writeFileSync(path.join(root,'comparison.json'),JSON.stringify(result,null,2));
    console.log(JSON.stringify({dimensions:result.dimensions,colors:result.colors,differences:Object.fromEntries(Object.entries(result.differences).map(([name,r])=>[name,{differentPixels:r.differentPixels,totalChannelDifference:r.totalChannelDifference,rows:r.rows.map(row=>row[0])}]))},null,2));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
