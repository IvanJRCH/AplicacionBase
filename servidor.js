// AplicacionBase: IvanJRCH
// Licencia MIT

import express from 'express';
import path from 'path';
import indexHtml from './gui/build/index.html' with { type: 'file' };
import { file } from 'bun';

// database
import { configureBunny } from "@bunnykit/orm";
import config from "./bunny.config";
import User from "./database/models/User";

let app = express();
app.use('/resources', express.static(path.join(path.dirname(process.execPath), 'resources')));

async function crear_database () {
    // https://github.com/bunnykit/orm/blob/main/docs/quickstart.md
    
    // conectar
    let db = configureBunny(config);

    // crear tablas
    await db.migrate();

    // crear si no existe y consultar
    let usuario = await User.find(1);    
    if( usuario ) {
        console.log("user: ", usuario.name);
    } else {
        let admin = await User.create({
            name: "admin"
        });

        console.log("user: ", admin.name);
    }

    return db;
}

export async function servidor (ip,puerto) {

    let db = await crear_database();

    app.get('/', async (req, res) => {
        const html = await file(indexHtml).text();
        res.type('html').send(html);
    });

    app.listen(puerto, () => {
        console.log(`Servidor escuchando en http://${ip}:${puerto}`);
    });

}
