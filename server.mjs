import {default_db, my_database, my_database_object, tables, queries, database} from './dbs.mjs';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const success_msg = `<h1>Спасибо за регестрацию</h1>`;
const err_msg = '<h1>Вы не можете дважды зарегестрироваться на одно и тоже мероприятие</h1>';

const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const db = new database(default_db, my_database, my_database_object, tables, queries);

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/submit-form', (req, res) => {
    const event_name = req.body.event_name;
    const num_of_seats = req.body.num_of_seats;
    const user_id = req.body.user_id;
    console.log(`Received input: Event_name - ${event_name}`);	
    console.log(`Received input: num_of_seats - ${num_of_seats}`);
    console.log(`Received input : user_id - ${user_id}`);
    const result = db.storeData([event_name, num_of_seats], [" ", user_id, new Date().toLocaleString()], my_database_object, "events", "bookings", ` (name, total_seats) VALUES($1, $2);`, ` (event_id, user_id, created_at) VALUES($1, $2, $3);`, event_name);
//    res.send(`<h1>Thank you, ${event_name}!<\h1>`);
    res.send(result === 0 ? success_msg : err_msg );
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
