# node_js_test
# Постановка задачи

Система бронирования мест.

Реализовать API для бронирования места на мероприятие. Один пользователь не может забронировать дважды на одно событие.

POST /api/bookings/reserve

{
"event_id": 1,
"user_id": "user123"
}

# Инструменты

 **Установка инструмента pg**
 
 Запустите команду npm install pg, чтобы можно было работать с базой данных.

 **Установка node.js фреймворка epxress**
 
 Зупустите команду npm install epxress 

 **Как запустить приложение**

 Перед запуском в файле dbs.mjs в переменных default_db и my_database_object измените значения поля password на свой пароль, который вы используете для работы с PostgresSQL. Запустите команду node server.mjs. В терминале будет выдано сообщение Server listening at http://localhost:3000, скопируйте http://localhost:3000 и перейдите по этой ссылке в браузере. Сразу же перед вами появится форма для регистрации на событие. Заполняете поля формы и нажимаете на кнопку submit.

 # Модули и части проекта

 * index.html - который описывает веб-форму через которую пользователь вводит нужную информацию.
 * dbs.mjs - который описывает класс для работы с базой данных.
 * server.mjs -  который описывает работу сервера, получающего данные с формы.

 # Описание модулей

 ## Описание формы в файле index.html

 При заполнение формы происходит переход по ссылке action="/submit-form", а данные заполненые с формы отправляются на обработку сервером. 
 Поля для заполнения формы :

 * Название мероприятия - сюда вводите название мероприятия на которое хотите зарегестрироваться
 * Количество мест - вводитте сюда количество мест
 * Имя - имя человека, который хочет зарегестрироваться

### Как выглядит форма

 <img width="605" height="471" alt="Screenshot from 2025-10-10 09-23-22" src="https://github.com/user-attachments/assets/ca7e9a46-a65d-410a-b57f-fd8bfb15ff99" />

 
# Описание класса database 

Как работает класс database :

* Сначала класс подключается к дифолтной базе данных, которую предоставляет PostgreSQL. Подключение к базе данных описывает объект const default_db = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'postgres' };. Чтобы можно было подключиться в системе на которой вы будете запускать программу смените поле password на пароль который вы используете. Подключение происходит с помощью объекта типа Client, который для инициализации берет информацию из объекта default_db
  
* После этого мы содаем базу данных с именем const my_database = "my_database", которая будет содержать две таблицы const tables = {tb1 : "events", tb2 : "bookings"}, таблицы events и bookings.

 Можно увидеть созданную базу данных const my_database = "my_database"
  
  <img width="1856" height="702" alt="Screenshot from 2025-10-10 09-50-39" src="https://github.com/user-attachments/assets/2548eeff-6223-40c3-9024-c26f777eee03" />


 Можно увидеть созданные таблицы в базе данных

<img width="1860" height="432" alt="Screenshot from 2025-10-10 09-52-35" src="https://github.com/user-attachments/assets/315d558c-3a13-4db2-a477-66a9306f2af8" />


* Подключаемся к базе данных и создаем таблицы.
  
* метод storeData(data1, data2, db, tableName1, tableName2, query1, query2, name) - метод сохраняет данные полученыные через форму в таблицах базы данных

## Описание таблиц events и bookings

Описание таблицы events

* id - SERIAL PRIMARY KEY
* name - название события (VARCHAR)
* total seats - количество мест (INT)

<img width="1027" height="175" alt="Screenshot from 2025-10-10 13-33-52" src="https://github.com/user-attachments/assets/39bddd0f-0062-48fe-97cf-7b1c633a637f" />

Описание таблицы bookings

* id - SERIAL PRIMARY KEY
* event_id - INT, CONSTRAINT fk_event FOREIGN KEY (event_id) REFERENCES events(id)
* user_id - VARCHAR
* created_at - TIME STAMPS


<img width="1065" height="123" alt="Screenshot from 2025-10-10 13-35-14" src="https://github.com/user-attachments/assets/e2f46b9c-b20e-452f-bddf-b93881677079" />

# Описание server.mjs

app.post получает данные через метод POST и передает их методу storeData(data1, data2, db, tableName1, tableName2, query1, query2, name) - метод сохраняет данные полученыные через форму в табблицах базы данных.

# Пример запуска программы

Запускаем node server.mjs переходим по ссылке http://localhost:3000

Пример заполнения формы

<img width="1103" height="532" alt="Screenshot from 2025-10-10 13-55-05" src="https://github.com/user-attachments/assets/851f68a4-5009-4396-9f7d-1491ed94d5a4" />


После отправки формы с веб страницы


<img width="1834" height="724" alt="Screenshot from 2025-10-11 12-20-38" src="https://github.com/user-attachments/assets/d2f7e7db-725f-4bda-9f27-da2d383451dd" />

Логи server.mjs - выводит значение полей полученных через форму


 <img width="1837" height="450" alt="Screenshot from 2025-10-11 12-20-56" src="https://github.com/user-attachments/assets/79bb13de-956b-405f-9708-5bc72ea5a5d9" />

Подключаемся к базе данных my_database через команду /c my_database


 <img width="1828" height="101" alt="Screenshot from 2025-10-11 12-21-14" src="https://github.com/user-attachments/assets/9a98d666-9b95-4994-b6a6-cb1b4426bc20" />

 Выводим таблицу events

 
<img width="1835" height="289" alt="Screenshot from 2025-10-11 12-21-31" src="https://github.com/user-attachments/assets/c44d9815-3a66-42e7-bf79-3ab912d486eb" />

Выводи таблицу bookings

<img width="1835" height="289" alt="Screenshot from 2025-10-11 12-21-42" src="https://github.com/user-attachments/assets/43b49c83-1877-452a-8b8b-19ee300bdbcf" />

Видим что пользователь user123 зарегестрирован

# Проверка условия что один пользователь не может зарегестрироваться на одно событие два раза

Попробуем снова зарегестрироваться на событие вечернее кино с user_id user123, так как мы уже зарегестрированы то сервер в терминал вывел сообщение, что нельзя зарегестрироваться на данное событие. А на веб странице пишет что нельзя зарегестрироваться

<img width="1834" height="772" alt="Screenshot from 2025-10-11 12-28-27" src="https://github.com/user-attachments/assets/1b4c8b4f-d637-4d7f-9d4a-b70965606d4f" />

Проверим таблицы. Можно увидеть что пользователь не был зарегестрирован

<img width="1858" height="292" alt="Screenshot from 2025-10-13 09-07-50" src="https://github.com/user-attachments/assets/6ad4bbfd-a21b-4ecd-aab7-992d4493946f" />


<img width="1830" height="492" alt="Screenshot from 2025-10-11 12-30-03" src="https://github.com/user-attachments/assets/2779bd0f-c03e-471d-9961-7b5c0d879432" />


