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

 Запустите команду node server.mjs. В терминале будет выдано сообщение Server listening at http://localhost:3000, скопируйте http://localhost:3000 и перейдите по этой ссылке в браузере. Сразу же перед вами появится форма для регистрации на событие. Заполняете поля формы и нажимаете на кнопку submit.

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




 

 
