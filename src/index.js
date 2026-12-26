function escapeCell(value){return String(value??'').replace(/\|/g,'\\|').replace(/\n/g,'<br>');}
function markdownTable(rows,options={}){if(!rows?.length)return'';const columns=options.columns||[...new Set(rows.flatMap(r=>Object.keys(r)))];const align=options.align||{};const sep=columns.map(c=>align[c]==='right'?'---:':align[c]==='center'?':---:':'---');return[`| ${columns.map(escapeCell).join(' | ')} |`,`| ${sep.join(' | ')} |`,...rows.map(r=>`| ${columns.map(c=>escapeCell(r[c])).join(' | ')} |`)].join('\n');}
module.exports={markdownTable};
