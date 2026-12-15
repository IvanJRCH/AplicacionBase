// AplicacionBase: IvanJRCH
// Licencia MIT

import express from 'express';
import path from 'path';
import indexHtml from './gui/build/index.html' with { type: 'file' };
import { file } from 'bun';

let app = express();
app.use('/resources', express.static(path.join(path.dirname(process.execPath), 'resources')));

export async function servidor (puerto) {

    app.get('/', async (req, res) => {
        const html = await file(indexHtml).text();
        res.type('html').send(html);
    });

    app.listen(puerto, () => {
        console.log(`Servidor escuchando en http://0.0.0.0:${puerto}`);
    });

}
