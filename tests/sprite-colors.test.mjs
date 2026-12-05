import {test} from 'node:test';
import assert from 'node:assert/strict';
import {luma,midtoneWeight,remapPixel} from '../src/engine/sprite-colors-110.js';
const from=[103,64,54],to=[35,80,170];
test('contornos e brilhos extremos permanecem intactos',()=>{for(const p of [[22,18,28],[242,235,225],[40,40,42]])assert.deepEqual(remapPixel(p,from,to,'hair'),p)});
test('a paleta original não sofre qualquer transformação',()=>{const p=[120,81,75];assert.deepEqual(remapPixel(p,from,from,'skin'),p)});
test('meios tons recebem transferência mais forte que sombras e luzes',()=>{assert.equal(midtoneWeight(20),0);assert.equal(midtoneWeight(240),0);assert.ok(midtoneWeight(120)>midtoneWeight(50));assert.ok(midtoneWeight(120)>midtoneWeight(210))});
test('recolor moderado conserva diferenças de luminância e não satura canais',()=>{for(const region of ['skin','hair','robe','iris','background']){const p=[125,98,86],q=remapPixel(p,from,to,region);assert.notDeepEqual(p,q);assert.ok(q.every(n=>Number.isInteger(n)&&n>=0&&n<=255));assert.ok(Math.abs(luma(p)-luma(q))<25);assert.deepEqual(p,[125,98,86])}});
test('pixels sem região reconhecida não mudam',()=>{assert.deepEqual(remapPixel([140,80,90],from,to,'unknown'),[140,80,90])});
