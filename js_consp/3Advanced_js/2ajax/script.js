// ajax и общение с сервером

'use strict';

const inputRub = document.querySelector('#rub');
const inputUsd = document.querySelector('#usd');

inputRub.addEventListener('input', () => {
    const request = new XMLHttpRequest(); // объект запросов, если можно так сказать

    // request.open(method, url, async, login, password); // open - метод который собирает настройки которые помогают сделать запрос. Принимает 5 аргументов. 1 - метод запроса(гет пост и тд), 2 - путь к серверу, 3 - асинхронность (тру / фолс), 4 и 5 - логин и пароль, для запростов требующих логин и пароль
    request.open('GET', 'current.json'); // запросы посылаем из html файла, путь выстраиваем от него

    request.setRequestHeader('Contetn-type', 'application/json; charset=utf-8') // оформляем заголовок запроса. Тут для json, см в документацию https://ru.wikipedia.org/wiki/%D0%97%D0%B0%D0%B3%D0%BE%D0%BB%D0%BE%D0%B2%D0%BA%D0%B8_HTTP

    request.send(); // отпроавляем запрос. Если гет, то аргумент не вставляесм, если пост, то в аргумент идет то что отпроавляем

    // request.addEventListener('readystatechange', () => { // событие отслеживающее статус запроса в данный момент. Тоесть оно следит за свойством readyState и срабатывает когда оно меняется
    //     if (request.readyState === 4 && request.status === 200) { // статус 200  - хорошо
    //         console.log(request.response);

    //         const data = JSON.parse(request.response);
    //         inputUsd.value = (+inputRub.value / data.current.usd).toFixed(2);
    //     } else {
    //         inputUsd.value = 'Что-то пошло не так';
    //     }
    // });

    request.addEventListener('load', () => { // событие срабатывает когда запрос отработал полностью
        if (request.status === 200) {
            const data = JSON.parse(request.response);
            inputUsd.value = (+inputRub.value / data.current.usd).toFixed(2);
        } else {
            inputUsd.value = 'Что-то пошло не так';
        }
    });
     
    // свойства объекта XMLHttpRequest. 
    // status - показывает статус запроса
    // statusText - статус запрса словом
    // response - ответ от сервера
    // readyState - содержит текущее состояние запроса. Состояний от 0 до 4. 0 UNSENT - объект XMLHttpRequest был создан. 1 OPEND - метод open вызван. 2 HEADERS_RECEIVED - метод sand был вызван, доступны заголовки. 3 LOADING - загрузка restonseText, содержит частичные данные, 4 DONE - операция завершена
});

