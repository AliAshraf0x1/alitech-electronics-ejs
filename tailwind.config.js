module.exports={
content:["./src/views/**/*.ejs","./public/js/**/*.js"],
theme:{extend:{
colors:{brand:{dark:'#050A15',card:'#0A1428',primary:'#00A8E8',metal:'#E0E5EC',muted:'#8B9BB4',danger:'#ff4d4d',success:'#28a745',warning:'#ffc107'}},
fontFamily:{sans:['Cairo','sans-serif']},
lineHeight:{none:'1',tight:'1.5',snug:'1.65',normal:'1.85',relaxed:'1.95',loose:'2.1'},
boxShadow:{glow:'0 0 15px rgba(0,168,232,0.4)',glass:'0 8px 32px 0 rgba(0,0,0,0.37)'},
keyframes:{fadeIn:{'0%':{opacity:'0',transform:'translateY(10px)'},'100%':{opacity:'1',transform:'translateY(0)'}},pulseBadge:{'0%,100%':{transform:'scale(1)'},'50%':{transform:'scale(1.15)'}}},
animation:{fadeIn:'fadeIn 0.3s ease-out',pulseBadge:'pulseBadge 1.5s infinite'}
}},plugins:[]};