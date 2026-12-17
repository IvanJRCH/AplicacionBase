// database
import User from "../database/models/User";
import { Validator, rule, ValidationError } from "@bunnykit/orm/validation";

// contraseñas
import bcrypt from "bcryptjs";

// contra condiciones de carrera
import { Mutex } from "@p-vbordei/async-mutex";
const m = new Mutex();

const home = '/#/Home';

export function isAuth(req, res, next) {
  if (req.session.user) next();
  else next('route');
}

export async function login_usuario (connection, request, response, next) {
    // https://github.com/bunnykit/orm/blob/main/docs/validation.md
    try {
        await Validator.make({ ... request.body }, {
            email: rule().required().string().email(),
            password: rule().required().string().min(8),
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

        let usuario = await User.where("email","=",request.body.email).first();

        if( !usuario ) {
            return response.status(404).json({res: false,msg: "No se encuentra el usuario."});
        }

        let esCorrecta = await bcrypt.compare(request.body.password, usuario.password);
        if( esCorrecta == false ) {
            return response.status(403).json({res: false,msg: "Credenciales invalidas."});
        }

        request.session.regenerate(function (err) {
            if (err) next(err);
            request.session.user = usuario.id;
            request.session.save(function (err) {
            if (err) return next(err);
                response.redirect(home);
            });
        });
    } catch (e) {
        return response.status(500).json({    
            res: false,
            msg: "Error, intentalo de nuevo."
        });
    }
}

export async function logout_usuario (connection, request, response, next) {
  request.session.user = null;
  request.session.save(function (err) {
    if (err) next(err);
    request.session.regenerate(function (err) {
      if (err) next(err);
      response.redirect('/');
    });
  });
}

export async function crear_usuario (connection, request, response) {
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
}