const {crom,brush,arc,leaf}=require('./lib');const fs=require('fs');
// female profile facing right, forehead -> neck
const FACE='C128 24 141 42 143 61 C144 69 140 74 141 80 C142 88 151 98 158.5 104.5 C162 108 160 112 155 113.5 C152 114.5 149.5 115 149.5 118 C150.5 121 156 123 156.5 127 C156.5 130 152 131 150 132 C153 133.5 155.5 136 154 139.5 C152.5 143 148.5 143.5 148 147 C147.5 151 150 155 148 161 C145 170 135 171.5 127 168.5 C118 165 110 160 105 154';
const NECK='C101 168 102 184 110 197 C115 205 122 210 130 213';
const FIG=fs.readFileSync(__dirname+'/fig.path','utf8');
module.exports={FACE,NECK,FIG};
if(require.main===module){fs.writeFileSync('t.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" width="1280" height="520"><rect width="640" height="260" fill="#fff"/><path d="M104 20${FACE}${NECK}" fill="none" stroke="#a8843f" stroke-width="3" stroke-linejoin="round"/><g transform="translate(200 0)"><path d="M104 20${FACE}${NECK}L60 213C30 150 30 40 104 20Z" fill="#1d4466"/></g><g transform="translate(400 10) scale(.16)"><path d="${FIG}" fill="#1d4466" fill-rule="evenodd"/></g></svg>`)}
