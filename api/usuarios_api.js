// database
import User from "../database/models/User";
import { Validator, rule, ValidationError } from "@bunnykit/orm/validation";

// contra condiciones de carrera
import { Mutex } from "@p-vbordei/async-mutex";
const m = new Mutex();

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