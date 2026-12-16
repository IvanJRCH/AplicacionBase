// AplicacionBase: IvanJRCH
// Licencia MIT

import express from 'express';
import path from 'path';
import indexHtml from './gui/build/index.html' with { type: 'file' };
import { file } from 'bun';

// database
import { configureBunny, Model } from "@bunnykit/orm";
import config from "./bunny.config";
import User from "./database/models/User";
import { Validator, rule, ValidationError } from "@bunnykit/orm/validation";

// conectar
const db = configureBunny(config);
const connection = Model.getConnection();

// contra condiciones de carrera
import { Mutex } from "@p-vbordei/async-mutex";
const m = new Mutex();

let app = express();
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use('/resources', express.static(path.join(path.dirname(process.execPath), 'resources')));


async function crear_database () {
    // https://github.com/bunnykit/orm/blob/main/docs/quickstart.md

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

    // ejemplo de api
    app.post('/api/crear-usuario', async (request, response) => {
        // https://www.npmjs.com/package/@p-vbordei/async-mutex
        return await m.run(async () => { // evitar condiciones de carrera
            // https://github.com/bunnykit/orm/blob/main/docs/validation.md
            try {
                await Validator.make({ ... request.body }, {
                    name: rule().required().string().min(2).max(255).unique("users", "name")
                }).validate();
            } catch( e ) {
                if (e instanceof ValidationError) {
                    return response.status(400).json({
                        res: false,
                        msg: Object.values(e.errors).flat().join(", ")
                    });
                }
                return response.status(400).json({res: false,msg: "Error"});
            }

            try {
                await connection.transaction(async () => { // transaccion base de datos
                    await User.create({
                        name: request.body.name
                    });
                });

                return response.status(200).json({    
                    res: true,
                    msg: "ok"
                });
            } catch (e) {
                return response.status(500).json({    
                    res: false,
                    msg: "Error, intentalo de nuevo."
                });
            }
        });
    });

    app.listen(puerto, () => {
        console.log(`Servidor escuchando en http://${ip}:${puerto}`);
    });

}
