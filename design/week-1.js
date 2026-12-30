const P=[
['01-sat-2-jan-one-system','','Every lead.<br>One system.','Leads from all your channels land in one place, ready for your team to call.',
`<div class="grid" style="grid-template-columns:1fr 1fr">${['Facebook ads','Google ads','Website','WhatsApp','SMS','IVR calls'].map(x=>`<div class="chip">${x}</div>`).join('')}</div>
<svg width="912" height="74" style="display:block"><path d="M456 8V60M436 42l20 20 20-20" stroke="#2fe3c0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="card teal" style="text-align:center;font:700 44px Sora">Your lead management system</div>`],
['02-sun-3-jan-slow-website','p','Is your website<br>too slow?','Slow pages lose visitors. We take care of speed, fixes, security and backups.',
`<div class="card" style="padding:0;overflow:hidden"><div style="background:#e6e0f7;padding:22px 28px;display:flex;gap:12px">${'<i style="width:20px;height:20px;border-radius:50%;background:#a996da"></i>'.repeat(3)}</div>
<div style="padding:48px 40px 52px"><div style="font:700 46px Sora">Loading...</div><div style="height:26px;border-radius:13px;background:#e6e0f7;margin:28px 0 36px"><div style="width:34%;height:26px;border-radius:13px;background:#5b36a8"></div></div>
<div style="height:24px;width:82%;background:#eeeaf8;border-radius:12px"></div><div style="height:24px;width:60%;background:#eeeaf8;border-radius:12px;margin-top:20px"></div></div></div>`],
['03-mon-4-jan-follow-ups','','Never forget a <span class="t">follow-up</span> again','Your team gets an automatic reminder before each follow-up is due.',
`<div class="grid">${[['11:00 AM','Call back: website enquiry','Due now',1],['12:30 PM','Follow up: Facebook lead','Upcoming',0],['4:00 PM','Reply: WhatsApp lead','Upcoming',0]].map(a=>`<div class="card row ${a[3]?'teal':''}"><span style="font:700 34px Sora;width:200px">${a[0]}</span><span>${a[1]}</span><span class="r" style="font-size:27px">${a[2]}</span></div>`).join('')}</div>`],
['04-tue-5-jan-press-1','p','Customer presses 1. Your manager calls.','How an IVR campaign becomes a live conversation.',
`<div class="grid">${['Customers who opted in get your IVR call','They press 1 to show interest','The lead is created automatically','The assigned manager calls right away'].map((x,i)=>`<div class="row ${i==3?'card teal':'card'}" style="padding:24px 30px"><b style="font:700 46px Sora;width:44px">${i+1}</b>${x}</div>`).join('')}</div>`],
['05-wed-6-jan-120-users','','One dialer for your whole calling team','Dialer and lead management together, with setup and support included.',
`<div style="display:flex;align-items:flex-end;gap:44px"><div><div style="font-size:38px;font-weight:600">Up to</div><div class="t" style="font:800 270px/.95 Sora;letter-spacing:-.05em">120</div><div style="font-size:44px;font-weight:600;margin-top:14px">users</div></div>
<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:12px;flex:1">${Array.from({length:120},()=>`<i style="aspect-ratio:1;border-radius:50%;background:#7d56c1"></i>`).join('').replace(/#7d56c1/,'#2fe3c0')}</div></div>`],
['06-thu-7-jan-premium-leads','p','Call your best leads <span class="t">first</span>','We analyse your lead data and mark the ones most likely to convert.',
`<div class="grid">${[['Asked for a callback','Premium',1],['Replied on WhatsApp','Premium',1],['Opened the website','Normal',0],['No response yet','Later',0]].map(a=>`<div class="card row" style="${a[2]?'':'background:#ffffff24;color:#fff'}">${a[0]}<span class="r" style="border-radius:40px;padding:10px 26px;font-size:28px;${a[2]?'background:#2fe3c0;color:#120b3d':'background:#ffffff22'}">${a[1]}</span></div>`).join('')}</div>`],
['07-fri-8-jan-one-plan','','Three jobs.<br><span class="t">One team.</span>','Stop juggling three vendors. Get one monthly plan, shaped around your business.',
`<div class="grid">${[['Website','Maintenance, speed and security'],['Marketing','SEO, social media and ads'],['Calling','Dialer, lead management and IVR']].map(a=>`<div class="card"><span style="font:700 42px Sora">${a[0]}</span><small style="font-size:31px">${a[1]}</small></div>`).join('')}</div>`]];
require('./render')(P);
