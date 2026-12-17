// Fetch API

'use strict';

// fetch - метод производства запроса проще чем если бы мы использовали xmlhttprequest

fetch('https://jsonplaceholder.typicode.com/comments/1') // fetch использует промисы. В скобки вставляем url куда отправляем запрос. Если оставить только url, то получится обычный гет запрос
        .then(response => response.json()) // response - ответ. Можем с ним сделать что угодно. В данном случае мы трансформируем его в обычный объект
        .then(json => console.log(json)); // response.json() - возвращает промимис, поэтому чтоб дальше предпринемать действия, надо иди по then



fetch('https://jsonplaceholder.typicode.com/posts', { // Если у нас например пост запрос, то его надо настроить. Поэтому после запятой мы указываем настройки запроса
    method: "POST", // первые 2 обязательные. Это тип запроса и то что мы отправляем
    body: JSON.stringify({name: 'Alex'}),
    headers: { // тут еще можно указать заголовки запроса
        'Content-type': 'application/json'
    }
})
        .then(response => response.json())
        .then(json => console.log(json)); // {name: 'Alex', id: 101}