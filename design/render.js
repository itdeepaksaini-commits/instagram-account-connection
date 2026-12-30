const {chromium}=require('playwright');const fs=require('fs');
const css=`@font-face{font-family:Sora;src:url(node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2);font-weight:100 800}
@font-face{font-family:Inter;src:url(node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;font-family:Inter;color:#fff;background:#120b3d;position:relative;overflow:hidden;padding:80px 84px}
body.p{background:#5b36a8}
.logo{width:250px;display:block;margin-left:-8px}h1{font:700 92px/1.06 Sora;letter-spacing:-.025em;margin-top:52px;text-wrap:balance}
.sub{font-size:36px;line-height:1.4;color:#d9d1f5;margin-top:28px;max-width:860px}.t{color:#2fe3c0}
.foot{position:absolute;left:84px;right:84px;bottom:68px;display:flex;justify-content:space-between;font-size:31px;font-weight:600;color:#fff}
.viz{position:absolute;left:84px;right:84px;bottom:172px}
.card{background:#fff;color:#1b1150;border-radius:26px;padding:28px 34px;font-weight:600;font-size:34px}
.row{display:flex;align-items:center;gap:26px}.grid{display:grid;gap:20px}
.chip{background:#ffffff1c;border-radius:20px;padding:24px 28px;font-size:33px;font-weight:600}
.teal{background:#2fe3c0;color:#120b3d}small{display:block;font-size:27px;font-weight:500;color:#6a6190;margin-top:6px}.r{margin-left:auto}`;
module.exports=async P=>{const b=await chromium.launch();await Promise.all(P.map(async p=>{const f=`${p[0]}.html`;
fs.writeFileSync(f,`<meta charset=utf8><style>${css}</style><body class="${p[1]}"><img class=logo src=logo.png><h1>${p[2]}</h1><p class=sub>${p[3]}</p><div class=viz>${p[4]}</div><div class=foot><span>www.softtrill.com</span><span>8860939372</span></div>`);
const g=await b.newPage({viewport:{width:1080,height:1350}});await g.goto('file://'+process.cwd()+'/'+f);await g.evaluate(()=>document.fonts.ready);
console.log(p[0],'gap',await g.evaluate(()=>Math.round(document.querySelector('.viz').getBoundingClientRect().top-document.querySelector('.sub').getBoundingClientRect().bottom)));
await g.screenshot({path:process.argv[2]+'/'+p[0]+'.png'})}));await b.close()};
