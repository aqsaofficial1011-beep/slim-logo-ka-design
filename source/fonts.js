// Converts the @fontsource .woff2 files in node_modules to .ttf in fonts/
const w=require('wawoff2'),fs=require('fs');
(async()=>{fs.mkdirSync(__dirname+'/fonts',{recursive:true});
for(const p of ['cormorant-garamond','cinzel','jost','playfair-display','marcellus'])for(const g of [400,500,600]){
 const a=`${__dirname}/node_modules/@fontsource/${p}/files/${p}-latin-${g}-normal.woff2`;
 if(fs.existsSync(a))fs.writeFileSync(`${__dirname}/fonts/${p}-${g}.ttf`,await w.decompress(fs.readFileSync(a)))}
process.exit()})()
