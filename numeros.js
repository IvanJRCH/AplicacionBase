import Big from 'big.js';

Big.NE = -100; // exponente negativo
Big.PE = 100; // exponente positivo

// 1 + 1
export function sumar(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.plus( yb ).toString();
}

// 1 - 1
export function restar(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.minus( yb ).toString();
}

// 1 * 1
export function multiplicar(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.mul( yb ).toString();
}

// 1 / 1
export function dividir(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.div( yb ).toString();
}

// 2 % 2
export function modulo(a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.mod( yb ).toString();
}

// 1 == 1
export function a_es_igual_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.eq( yb );
}

// 1 > 1
export function a_es_mayor_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.gt( yb );
}

// 1 >= 1
export function a_es_mayor_o_igual_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.gte( yb );
}

// 1 < 1
export function a_es_menor_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.lt( yb );
}

// 1 <= 1
export function a_es_menor_o_igual_que_b (a, b) {
    let ab = new Big(a);
    let yb = new Big(b);
    return ab.lte( yb );
}

// pct = 1 a 100 -> 10% de 100 
export function porcentaje_de(base, pct) {
  return new Big(base).mul(pct).div(100).toString();
}

// 100 + 10% <- pct = 1 a 100
export function sumar_porcentaje(base, pct) {
  return new Big(base).mul(new Big(100).plus(pct).div(100)).toString();
}
