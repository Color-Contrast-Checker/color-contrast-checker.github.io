import {test} from 'node:test'
import assert from 'node:assert/strict'
import {contrast,normalize,ramp} from '../src/color.js'

test('HEX inputs',()=>{
  assert.equal(normalize(' f0a '),'#FF00AA')
  assert.equal(normalize('#012abc'),'#012ABC')
  for(const s of ['#1234','xyz','#ffffff00','']) assert.equal(normalize(s),null)
})
test('WCAG limits and thresholds',()=>{
  const white = '#FFFFFF'
  assert.equal(contrast(white,white),1)
  assert.equal(contrast(white,'#000000'),21)
  for(const [fail,pass,min] of [['95','94',3],['77','76',4.5],['5A','59',7]]) {
    assert.ok(contrast(white,'#'+fail.repeat(3)) < min)
    assert.ok(contrast('#'+pass.repeat(3),white) >= min)
  }
})
test('lightness endpoints and original color',()=>{
  for(const color of ['#000000','#FFFFFF','#4935D4','#E7E3FF','#FF1245']) {
    const scale=ramp(color)
    assert.equal(scale.at(0),'#000000')
    assert.equal(scale.at(100),'#FFFFFF')
    assert.equal(scale.at(scale.light),color)
  }
})
