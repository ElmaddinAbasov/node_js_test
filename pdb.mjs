"use strict"

import {Client} from 'pg'

const event_db = "events";
const bookings_db = "bookings";
const event_db_object = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'events' };
const bookings_db_object = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'bookings' };
const event_table = "event_table";
const event_table_query = '( id SERIAL PRIMARY KEY, name VARCHAR NOT NULL, total_seats VARCHAR NULL);';
const bookings_table = "bookings_table";
const bookings_table_query = `( id SERIAL PRIMARY KEY, event_id INT, user_id VARCHAR NOT NULL, created_at TIMESTAMP WITHOUT TIME ZONE);`;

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
			await this.#newClient.query(this.#queries.get('create_table') + `${tableName}` + ` ${query} `);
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
};

const db_events = new database({user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'postgres' },
			event_db, event_db_object, event_table, event_table_query);
const db_bookings = new database({user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'template1' }
			, bookings_db, bookings_db_object, bookings_table, bookings_table_query);

