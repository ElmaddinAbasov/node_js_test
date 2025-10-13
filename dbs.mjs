"use strict"

import {Client} from 'pg'

export const default_db = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'postgres' };
export const my_database = "my_database";
export const my_database_object = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : my_database };
export const tables = {tb1 : "events", tb2 : "bookings"};
export const queries = {query1 : '( id SERIAL PRIMARY KEY, name VARCHAR NOT NULL, total_seats VARCHAR NULL);', query2 : `( id SERIAL PRIMARY KEY, event_id INT, CONSTRAINT fk_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE, user_id VARCHAR NOT NULL, created_at TIMESTAMP);`};

export class database
{
	#defaultDbArgs;
	#defaultClient;
	#queries;
	#newClient;
	#buildMap()
	{
		this.#queries.set('create', 'CREATE DATABASE ');
		this.#queries.set('check_db_exsistence', 'SELECT datname FROM pg_catalog.pg_database WHERE datname=');
		this.#queries.set('find_user', 'SELECT * FROM my_table WHERE name = ');
		this.#queries.set('create_table', 'CREATE TABLE IF NOT EXISTS ');
		this.#queries.set('insert', 'INSERT INTO ');
	}
	async #init(name, dbInfo, tableName, query)
	{
                this.#newClient = new Client({
                        user: dbInfo.user,
                        password: dbInfo.password,
                        host: dbInfo.host,
                        port: dbInfo.port,
                        database: dbInfo.database,
                });		
                try
                {
                        await this.#defaultClient.connect();
			const res = await this.#defaultClient.query(this.#queries.get('check_db_exsistence') + `'${name}'`);
			if (res.rows.length === 0)
                                await this.#defaultClient.query(this.#queries.get('create') + `${name}` + ` WITH OWNER='postgres' ENCODING='UTF-8'`);
			await this.#newClient.connect();
			await this.#newClient.query(this.#queries.get('create_table') + `${tableName.tb1}` + ` ${query.query1} `);
			await this.#newClient.query(this.#queries.get('create_table') + `${tableName.tb2}` + ` ${query.query2} `);
                }
                catch (error)
                {
                        console.error("ERROR: ", error);
                }	
		finally
		{
			await this.#defaultClient.end();
			await this.#newClient.end();
		}
	}
	constructor(defaultDB, dbName, dbInfo, tableName, query)
	{
		this.#defaultDbArgs = defaultDB;
                this.#defaultClient = new Client({
                        user: this.#defaultDbArgs.user,
                        password: this.#defaultDbArgs.password,
                        host: this.#defaultDbArgs.host,
                        port: this.#defaultDbArgs.port,
                        database: this.#defaultDbArgs.database,
                });
		this.#queries = new Map();
		this.#buildMap();
		this.#init(dbName, dbInfo, tableName, query);
	}
	async storeData(data1, data2, db, tableName1, tableName2, query1, query2, name)
	{
                const client = new Client({
                        user: db.user,
                        password: db.password,
                        host: db.host,
                        port: db.port,
                        database: db.database,
                });		
		let res;
		try
		{
			await client.connect();
			const res1 = await client.query(`SELECT event_id, user_id FROM bookings WHERE user_id='${data2[1]}'`);
			if (res1.rows.length !== 0)
			{
				console.log("RES1", res1.rows);
				const res2 = await client.query(`SELECT id, name from events WHERE name='${data1[0]}'`);
				console.log("RES2", res2.rows);
				if (res2.rows.length !== 0)
				{
					for (let i = 0; i < res1.rows.length; i++)
					{
						if (res1.rows[i].event_id === res2.rows[0].id)
                                		{
                                                	console.log('Пользователь с user_id ' + `${data2[1]}` + ` уже зарегестрирован на мероприятие ` + `${data1[0]}`);
							await client.end();
							return 1;
                                		}
					}
				}
			}
			await client.query(this.#queries.get('insert') + `${tableName1}` + query1, data1);
			const res = await client.query('SELECT id FROM events WHERE ID = (SELECT MAX(ID) FROM events)');
			data2[0] = res.rows[0].id;
			console.log(data2);
			await client.query(this.#queries.get('insert') + `${tableName2}` + query2, data2);//error here
		}
		catch(error)
		{
			console.error("ERROR async storeData(data, db) : ", error);
		}
		finally
		{
			await client.end();
		}
		return 0;
	}
};

