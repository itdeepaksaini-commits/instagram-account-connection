const tick=`<svg width="46" height="46" viewBox="0 0 46 46" style="flex:none"><circle cx="23" cy="23" r="23" fill="#2fe3c0"/><path d="M13 24l7 7 13-15" stroke="#120b3d" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const P=[['thu-31-dec-pending-leads','','Don’t carry missed leads <span class="t">into 2027</span>','Year-end check for BPO, loan and finance teams',
`<div class="grid">${['Call back every pending lead','Update the status of old leads','Give every follow-up an owner','Set reminders for January'].map(x=>`<div class="card row">${tick}${x}</div>`).join('')}</div>`]];
require('./render')(P);
