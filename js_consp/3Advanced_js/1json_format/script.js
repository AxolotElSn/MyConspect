// json формат передачи данных, глубокое клонирование объектов

'use strict';

const persone = {
    name: 'Alex',
    tel: '+77777777777',
    parents: {
        mom: 'Ann',
        dad: 'Bob'
    }
};

const json_format = JSON.stringify(persone);
console.log(json_format); // {"name":"Alex","tel":"+77777777777"} stringify - свойство объекта JSON. Преобразует объект в json формат

const base_format = JSON.parse(json_format);
console.log(base_format); // { name: 'Alex', tel: '+77777777777' } parse - также свойство объекта JSON. Преобразует json формат, обратно в обычный объект

const clone = JSON.parse(JSON.stringify(persone));
console.log(clone); // {name: 'Alex', tel: '+77777777777', parents: { mom: 'Ann', dad: 'Bob' }} Такой операцией можно сделать глубокое копирование объекта. Тоесть вложенные объекты тоже копируются нормально, а не {object}
