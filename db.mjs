"use strict"

import {Client} from 'pg'

const event_db = "events";
const bookings_db = "bookings";
const event_db_object = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'events' };
const bookings_db_object = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'bookings' };
const event_table = "event_table";
const event_table_query = '( id SERIAL PRIMARY KEY, name VARCHAR NOT NULL, total_seats VARCHAR NULL);';

class database
{
	#defaultDbArgs = {user : 'postgres', password : 'db1996', host : 'localhost', port : 5432, database : 'postgres' };
	#defaultClient;
	#queries;
	#newClient;
	#buildMap()
	{
		this.#queries.set('create', 'CREATE DATABASE ');
		this.#queries.set('check_db_exsistence', 'SELECT datname FROM pg_catalog.pg_database WHERE datname=');
		this.#queries.set('find_user', 'SELECT * FROM my_table WHERE name = ');
		this.#queries.set('create_table', 'CREATE TABLE ');
	}
	async #init()
	{
                try
                {
                        await this.#defaultClient.connect();
                }
                catch (error)
                {
                        console.error("ERROR: init() failed to connect to a postgres database", error);
                }		
	}
	constructor()
	{
                this.#defaultClient = new Client({
                        user: this.#defaultDbArgs.user,
                        password: this.#defaultDbArgs.password,
                        host: this.#defaultDbArgs.host,
                        port: this.#defaultDbArgs.port,
                        database: this.#defaultDbArgs.database,
                });
		this.#iinit();
		this.#queries = new Map();
		this.#buildMap();
	}
	async createDB(name)
	{
		try
		{
			const res = await this.#defaultClient.query(this.#queries.get('check_db_exsistence') + `'${name}'`);
			if (res.rows.length === 0)
				await this.#defaultClient.query(this.#queries.get('create') + `${name}` + ` WITH OWNER='postgres' ENCODING='UTF-8'`);
		}
		catch (error)
		{
			console.error(`ERROR: createDB(name) failed to create a database ${name}`, error);
		}
		finally
		{
			await this.#defaultClient.end();
		}
	}
	async connectToDb(dbInfo)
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
			await this.#newClient.connect();
		}
		catch(error)
		{
			console.error(`ERROR: asyn connectToDB(dbInfo) failed to connect to a database` + `${dbInfo.database}`, error);
		}
	}
	async createTable(tableName, query)
	{
                try
                {
			await this.#newClient.query(this.#queries.get('create_table') + `${tableName}` + ` ${query} `);
                }
                catch (error)
                {
                        console.error(`ERROR: createTable(tableName) failed to create a table ${tableName}`, error);
                }
                finally
                {
                        await this.#defaultClient.end();
                }		
	}
};

const db_events = new database();
db_events.createDB(event_db);
const db_bookings = new database();
db_bookings.createDB(bookings_db);

db_events.connectToDb(event_db_object);
db_bookings.connectToDb(bookings_db_object);

db_events.createTable(event_table, event_table_query);
