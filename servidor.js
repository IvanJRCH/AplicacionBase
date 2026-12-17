// AplicacionBase: IvanJRCH
// Licencia MIT

import express from 'express';
import { Database } from "bun:sqlite";
import SQLiteStore from "bun-sqlite-session-store";
import session from 'express-session';
import path from 'path';
import indexHtml from './gui/build/index.html' with { type: 'file' };
import { file } from 'bun';
let app = express();
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use('/resources', express.static(path.join(path.dirname(process.execPath), 'resources')));

const expira = 1000 * 60 * 60 * 24;
const sessionDb = new Database("./app.db");
const storePersistente = new SQLiteStore({
  db: sessionDb,
  ttl: expira / 1000, // 24 horas en segundos
});
setInterval(() => storePersistente.prune(), 60 * 60 * 1000); // borra sesiones expiradas cada hora
app.use(
  session({
    secret: 'keyboard cat', // cambiar en produccion
    resave: false,
    saveUninitialized: true,
    store: storePersistente,
    cookie: {
      httpOnly: true,
      maxAge: expira, // 24 horas en milisegundos
    },
  })
);

// database
import { configureBunny, Model } from "@bunnykit/orm";
import config from "./bunny.config";
import User from "./database/models/User";

// conectar
const db = configureBunny(config);
const connection = Model.getConnection();


// contraseñas
import bcrypt from "bcryptjs";


// numeros
import { 
    sumar,
    restar,
    multiplicar,
    dividir,
    modulo,
    a_es_igual_que_b,
    a_es_mayor_que_b,
    a_es_mayor_o_igual_que_b,
    a_es_menor_que_b,
    a_es_menor_o_igual_que_b,
    porcentaje_de,
    sumar_porcentaje
} from './numeros.js';

// ejemplos para trabajar con numeros grandes se puede combinar con la libreria currecy.js para mostrar monedas
// 
// documentacion: https://currency.js.org/
// instalar:      yarn add currency.js 
//
// ejemplo:
//
// import currency from "currency.js";
// currency("1241.45", { symbol: "$", precision: 2, separator: ",", pattern: "# !" }).format()
//
console.log( "sumar", sumar('10000000000000000000000000000000.000000000000000000000000000000000000', '00000000000000000000000000000000.000000000000000000000000000000000001') );
console.log( "restar", restar('10000000000000000000000000000000.000000000000000000000000000000000000', '00000000000000000000000000000000.000000000000000000000000000000000001') );
console.log( "multiplicar", multiplicar('2.000000000000000000000000000000000002', '2.000000000000000000000000000000000002') );
console.log( "dividir", dividir('2.000000000000000000000000000000000002', '2.000000000000000000000000000000000002') );
console.log( "modulo", modulo('4.000000000000000000000000000000000000', '2.000000000000000000000000000000000000') );
console.log( "es igual: ", a_es_igual_que_b("2.00000000000000000000000025","2.00000000000000000000000025") );
console.log( "es mayor: ", a_es_mayor_que_b("4.00000000000000000000000025","3.00000000000000000000000025") );
console.log( "es mayor o igual: ", a_es_mayor_o_igual_que_b("3.00000000000000000000000026","3.00000000000000000000000025") );
console.log( "es menor: ", a_es_menor_que_b("1","2") );
console.log( "es menor o igual: ", a_es_menor_o_igual_que_b("1","2") );


console.log( "porcentaje_de: ", porcentaje_de("1","20") );
console.log( "sumar_porcentaje: ", sumar_porcentaje("1","20") );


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


// api
import {
    isAuth,
    login_usuario,
    logout_usuario,
    crear_usuario
} from './api/usuarios_api.js';


// en produccion quitar await db.migrate(); y usar directamente la base de datos sqlite ya migrada
async function ejemplo_crear_database () {
    // https://github.com/bunnykit/orm/blob/main/docs/quickstart.md

    // crear tablas
    await db.migrate();

    // crear si no existe y consultar
    let usuario = await User.find(1);    
    if( usuario ) {
        console.log("user: ", usuario.name);
    } else {

        let salt = await bcrypt.genSalt(10);
        let hash = await bcrypt.hash("12345678", salt);

        let admin = await User.create({
            name: "admin",
            email: "admin@admin.com",
            password: hash,
        });

        console.log("user: ", admin.name);
    }

    return db;
}

export async function servidor (ip,puerto) {

    await ejemplo_crear_database();

    app.get('/', async (req, res) => {
        const html = await file(indexHtml).text();
        res.type('html').send(html);
    });

    app.post('/api/checkAuth',  async (request, response) => {
        if (request.session.user) {
            let usuario = await User.find(request.session.user);
            if(usuario) { 
                let json = {...usuario};
                return response.status(200).json({res: true,msg: "ok",user:{
                    id: json.id,
                    name: json.name,
                    email: json.email
                }});
            } else {
                return response.status(403).json({res: false,msg: "prohibido"});
            }
        } else {
            return response.status(403).json({res: false,msg: "prohibido"});
        }
    });

    // ejemplos de api
    app.post('/api/crear-usuario', async (request, response) => {
        return await crear_usuario (connection, request, response);
    });

    app.get('/api/api-privada', isAuth,  async (request, response) => {
        return response.status(200).json({    
            res: true,
            msg: "ok"
        });
    });

    app.post('/api/login', express.urlencoded({ extended: false }),  async (request, response, next) => {
        return await login_usuario (connection, request, response, next);
    });

    app.get('/api/logout',  async (request, response, next) => {
        return await logout_usuario (connection, request, response, next);
    });

    app.listen(puerto, () => {
        console.log(`Servidor escuchando en http://${ip}:${puerto}`);
    });

}
