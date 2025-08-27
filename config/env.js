import {config} from "dotenv";

/*Here we read our env vars*/

config({path:`.env.${process.env.NODE_ENV || 'development'}.local`})

export const {PORT,NODE_ENV} = process.env;