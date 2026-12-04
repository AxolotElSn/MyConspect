// Promise ES6

'use strict';

// Promise (обещание) — это объект, который представляет результат асинхронной операции, который станет доступен позже. Он нужен, чтобы удобно работать с асинхронным кодом: не блокировать выполнение, но при этом не уходить в ад колбэков (callback hell).


// У Promise есть три состояния:

// Состояние	Что означает
// pending	    «Ожидание» — операция ещё не завершилась
// fulfilled	«Исполнено» — операция успешно завершилась, есть результат
// rejected	    «Отклонено» — операция завершилась ошибкой, есть причина

// Ключевое правило: состояние меняется только один раз — из pending в fulfilled или в rejected. Обратно нельзя. После смены Promise «замораживается».

console.log('Запрос данных');

const req = new Promise(function(resolve, reject) { // создаем промис
    setTimeout(() => { // асинхронная операция
        console.log('Подготовка данных...'); // через 2 секунды выполняем этот код

        const product = {
            name: 'TV',
            price: 2000
        };

        resolve(product); // Пришем при успешном выполнении кода, и передаем product в then

    }, 2000);
});

req.then((product) => { // then как раз отвечает за логику, котоую выполним в случае успешного выполнения
    return new Promise((resolve, reject) => { // создаем новый промис
        setTimeout(() => {
            product.status = 'order'; // добавляем свойство объекту product. Код выполнится через 3 секунды
            resolve(product); // Пишем если код выполнился как надо. Передаем product дальше в then
        }, 3000);
    });
}).then((data) => { // логика успешного выполнеия. Можно разделить наскоолько угодно then. Этот then выполнится первым
    data.modify = true;
    return data;
}).then((data) => { // Этот then выполнится вторым
    console.log(data);
});

/////////////////

req.then((product) => { // Такой же пример, но если код сломается. Для этого есть reject
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            product.status = 'order';
            reject(); // Вызываем блок catch, если код выполнился не так как надо, или случилось ошибка. Тогда сразу падаем в блок catch
        }, 3000);
    });
}).then((data) => {
    data.modify = true;
    return data;
}).then((data) => {
    console.log(data);
}).catch(() => { 
    console.error('Произошла ошибка...');
}).finally(() => { // finally - код который выполнится в любрм случае
    console.log('Finaly');
});

////////////

const test = function(time) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve()
        }, time);
    });
};

// test(1000).then(() => console.log('1000 sec'));
// test(2000).then(() => console.log('2000 sec'));

Promise.all([test(1000), test(2000)]).then(() => { // all - метод который ждет выполнения всех промисов. Их мы записываем в массиве
    console.log('All');
});

Promise.race([test(1000), test(2000)]).then(() => { // race - наоборот, при первом выполненом промисе сразу выполняет код
    console.log('All');
});


