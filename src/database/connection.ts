import knex from 'knex';
import path from 'path';

const config = require('../../knexfile');

const connection = knex(config.development);

export default connection;
