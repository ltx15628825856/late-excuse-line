import{writeFileSync as wr}from'node:fs';
const outDir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const line='Sorry I am late: my alarm clock unionized overnight and demanded weekends, so we spent the morning in mediation.';
wr(outDir+'/entry.txt',line+'\n');
