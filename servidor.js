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

// numeros
import Big from 'big.js';

// fechas
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc);
dayjs.extend(timezone);

function fecha (data) {
    return dayjs.utc(data).tz("America/Caracas").format("DD/MM/YYYY hh:mm:ss A");
}

console.log("fecha", fecha(new Date().getTime()));

let app = express();
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use('/resources', express.static(path.join(path.dirname(process.execPath), 'resources')));

Big.NE = -100; // exponente negativo
Big.PE = 100; // exponente positivo

// 1 + 1
function sumar(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.plus( yb ).toString();
}

// 1 - 1
function restar(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.minus( yb ).toString();
}

// 1 * 1
function multiplicar(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.mul( yb ).toString();
}

// 1 / 1
function dividir(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.div( yb ).toString();
}

// 2 % 2
function modulo(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.mod( yb ).toString();
}

// 1 == 1
function a_es_igual_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.eq( yb );
}

// 1 > 1
function a_es_mayor_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.gt( yb );
}

// 1 >= 1
function a_es_mayor_o_igual_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.gte( yb );
}

// 1 < 1
function a_es_menor_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.lt( yb );
}

// 1 <= 1
function a_es_menor_o_igual_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.lte( yb );
}

// sumar
console.log( "sumar", sumar('10000000000000000000000000000000.000000000000000000000000000000000000', '00000000000000000000000000000000.000000000000000000000000000000000001') );

// restar
console.log( "restar", restar('10000000000000000000000000000000.000000000000000000000000000000000000', '00000000000000000000000000000000.000000000000000000000000000000000001') );

// multiplicar
console.log( "multiplicar", multiplicar('2.000000000000000000000000000000000002', '2.000000000000000000000000000000000002') );

// dividir
console.log( "dividir", dividir('2.000000000000000000000000000000000002', '2.000000000000000000000000000000000002') );

// modulo
console.log( "modulo", modulo('4.000000000000000000000000000000000000', '2.000000000000000000000000000000000000') );

console.log( "es igual: ", a_es_igual_que_b("2.00000000000000000000000025","2.00000000000000000000000025") );

console.log( "es mayor: ", a_es_mayor_que_b("4.00000000000000000000000025","3.00000000000000000000000025") );

console.log( "es mayor o igual: ", a_es_mayor_o_igual_que_b("3.00000000000000000000000026","3.00000000000000000000000025") );

console.log( "es menor: ", a_es_menor_que_b("1","2") );

console.log( "es menor o igual: ", a_es_menor_o_igual_que_b("1","2") );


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
