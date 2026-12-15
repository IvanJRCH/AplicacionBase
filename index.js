// AplicacionBase: IvanJRCH
// Licencia MIT

import os from 'os';
import sdl from '@kmamal/sdl';
import { createCanvas } from '@napi-rs/canvas';
import { servidor } from './servidor';

let port = 7070;

function getLocalIP() {
	const nets = os.networkInterfaces();
	for (const name of Object.keys(nets)) {
		for (const net of nets[name] || []) {
			if (net.family === 'IPv4' && !net.internal) return net.address;
		}
	}
	return '127.0.0.1';
}

const localIP = getLocalIP();
servidor(localIP, port);

function openBrowser(url) {
	try {
		if (process.platform === 'win32') {
			Bun.spawn(['cmd', '/c', 'start', '', url], { stdout: 'ignore', stderr: 'ignore' });
		} else if (process.platform === 'darwin') {
			Bun.spawn(['open', url], { stdout: 'ignore', stderr: 'ignore' });
		} else {
			Bun.spawn(['xdg-open', url], { stdout: 'ignore', stderr: 'ignore' });
		}
	} catch (error) {
		console.warn('No se pudo abrir el navegador:', error.message);
	}
}

let w = 400;
let h = 150;
let hover = false;

let window = sdl.video.createWindow({ 
    title: "AplicacionBase",
	width: w,
	height: h,
	resizable: false
});

let pixelWidth = window.pixelWidth || w;
let pixelHeight = window.pixelHeight || h;
let canvas = createCanvas(pixelWidth, pixelHeight);
let ctx = canvas.getContext('2d');

function render () {

    ctx.fillStyle = 'rgb(245,245,245)';
    ctx.fillRect(0, 0, pixelWidth, pixelHeight);

    const W = pixelWidth;
	const H = pixelHeight;
    const background = ctx.createLinearGradient(0, 0, W, H);
	background.addColorStop(0, 'rgb(255,255,255)');
	background.addColorStop(0.6, 'rgb(245,245,245)');
	background.addColorStop(1, 'rgb(240,240,240)');
	ctx.fillStyle = background;
	ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'left';
	ctx.fillStyle = '#444444';
	ctx.font = `700 ${14}px sans-serif`;
	ctx.fillText('Al cerrar esta ventana se apaga el servidor.', 45, 25);

    if( hover == false ) {
     ctx.fillStyle = 'rgba(245, 187, 39, 0.8)';
    }else{
     ctx.fillStyle = 'rgba(245, 187, 39, 0.5)';
    }
    ctx.fillRect( 30, 50, 330, 50 );

    ctx.textAlign = 'left';
	ctx.fillStyle = '#444444';
	ctx.font = `700 ${18}px sans-serif`;
	ctx.fillText('Abrir App', 150, 80);

    ctx.textAlign = 'left';
	ctx.fillStyle = '#444444';
	ctx.font = `700 ${14}px sans-serif`;
	ctx.fillText(`Servidor activo en http://${localIP}:${port}`, 57, 120);

    const buffer = Buffer.from(ctx.getImageData(0, 0, pixelWidth, pixelHeight).data);
    window.render(pixelWidth, pixelHeight, pixelWidth * 4, 'rgba32', buffer);

}

// eventos ----------

function boundingbox(event, x,y,w,h) {
	const px = event.x;
	const py = event.y;
	return px >= x && px <= x + w && py >= y && py <= y + h;
}

async function cerrar () {
    if(!window.destroyed) window.destroy();
	process.exit(0);
}

window.on('close',cerrar);
process.on('SIGINT', cerrar);
process.on('SIGTERM', cerrar);
window.on('expose', render); // repintar la ventana, si otra la tapo

window.on('mouseMove', (event) => {
    render();
    hover = boundingbox(event, 30, 50, 330, 50);
});

window.on('mouseButtonUp', (event) => {
    if( hover == true ) openBrowser(`http://127.0.0.1:${port}`);
});

// iniciar -----------

render();
