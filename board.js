const BOARD_END=39;
const zoneColors=['#3f95ac','#6f78c2','#ce8653','#a55c8c','#39987c','#c5a141'];
const campusNames=[['Приёмная','Конкурс','Документы','Открытый день','Вступительные','Зачисление'],['Аудитория','Библиотека','Деканат','Лаборатория','Аттестация','Учебный офис'],['Заселение','Личная жизнь','Комендант','Комната','Правила','Соседский совет'],['Дискуссия','Свобода слова','Студсовет','Инициатива','Клуб','Организаторы'],['Первая смена','Договор','Трудовая помощь','Стажировка','Охрана труда','Расчёт'],['Выбор пути','Собеседование','Центр карьеры','Целевой договор','Вакансия','Выпуск']];
let routeIndex=0;
const boardSpaces=Array.from({length:40},(_,pos)=>{
 if(pos===0)return {pos,title:'СТАРТ',type:'start',symbol:'⚑',color:'#173e35'};
 if(pos===10)return {pos,title:'СВОБОДНЫЙ ВЫБОР',type:'free',zone:1,symbol:'✦',color:'#e8b74a',description:'Выбери навык и получи карточку об учёбе.'};
 if(pos===20)return {pos,title:'СТУДСОВЕТ',type:'council',zone:3,symbol:'◇',color:'#a55c8c',description:'Разбери карточку поддержки: найди, к кому обратиться.'};
 if(pos===30)return {pos,title:'ПРАКТИКА',type:'event',zone:4,symbol:'✧',color:'#39987c',description:'Неожиданная рабочая ситуация. Выбери способ действия.'};
 const index=routeIndex++,zone=Math.min(5,Math.floor(index/6)),offset=index%6,kind=offset%3;
 return {pos,title:pos===39?'ВЫПУСК':campusNames[zone][offset],type:pos===39?'finish':['choice','knowledge','support'][kind],zone,kind,cell:zone*3+kind,symbol:pos===39?'⚑':['?','▤','◇'][kind],color:zoneColors[zone]};
});
function boardCoordinates(pos){if(pos<=10)return {row:11,col:11-pos};if(pos<=20)return {row:21-pos,col:1};if(pos<=30)return {row:1,col:pos-19};return {row:pos-29,col:11};}
function migrateBoard(s){if(s.boardVersion===2)return s;if(s.phase==='card'||s.phase==='answered')s.cardId=Number.isInteger(s.cardId)?s.cardId:s.players[s.active].pos-1;s.players.forEach(p=>p.pos=Math.round(p.pos/18*BOARD_END));s.boardVersion=2;return s;}
