import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spriteModels,spritePreset,spriteFor,artRecipe,randomSpriteVisual} from '../src/engine/sprite-models-109.js';
import {validVisual,presetVisual} from '../src/engine/portraits.js';
test('nove sprites rasterizados com receita v1 e mapeamento unívoco',()=>{assert.equal(spriteModels.length,9);for(const m of spriteModels){const p=spritePreset(m.id);assert.ok(validVisual(p));assert.equal(spriteFor(p).id,m.id)}});
test('receitas antigas permanecem válidas e a visualização não altera o salvo',()=>{const v=presetVisual('Menino');v.hair='Calvo';const w=artRecipe(v);assert.equal(v.hair,'Calvo');assert.ok(validVisual(w));assert.equal(spriteFor(w).id,'m01')});
test('seed reproduzível e variações sem deformar a arte',()=>{const a=spritePreset('m09'),b=randomSpriteVisual('seed',a,true,true);assert.deepEqual(b,randomSpriteVisual('seed',a,true,true));assert.equal(spriteFor(b).id,'m09');assert.equal(b.skin,a.skin);assert.equal(b.eyes,a.eyes);assert.ok(validVisual(b))});
test('óculos, barba e silhueta do idoso são parte da base',()=>{const a=spritePreset('m07'),b=randomSpriteVisual('seed',a,true,true);assert.equal(b.glasses,'Redondos');assert.equal(b.beard,'Longa');assert.equal(spriteFor(b).id,'m07')});
