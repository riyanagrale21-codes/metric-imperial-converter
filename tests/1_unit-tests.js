const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function () {
  test('whole number input', function () {
    assert.equal(convertHandler.getNum('32L'), 32);
  });

  test('decimal number input', function () {
    assert.equal(convertHandler.getNum('3.2L'), 3.2);
  });

  test('fractional input', function () {
    assert.equal(convertHandler.getNum('1/2L'), 0.5);
  });

  test('fractional input with a decimal', function () {
    assert.equal(convertHandler.getNum('5.4/3L'), 1.8);
  });

  test('error on double-fraction', function () {
    assert.equal(convertHandler.getNum('3/2/3L'), 'invalid number');
  });

  test('default to 1 when no numerical input', function () {
    assert.equal(convertHandler.getNum('kg'), 1);
  });

  test('read each valid input unit', function () {
    const input = ['gal', 'l', 'mi', 'km', 'lbs', 'kg', 'GAL', 'L', 'MI', 'KM', 'LBS', 'KG'];
    const expected = ['gal', 'L', 'mi', 'km', 'lbs', 'kg', 'gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    input.forEach((u, i) => {
      assert.equal(convertHandler.getUnit('3' + u), expected[i]);
    });
  });

  test('error for invalid input unit', function () {
    assert.equal(convertHandler.getUnit('32g'), 'invalid unit');
  });

  test('correct return unit for each valid input unit', function () {
    const input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const expected = ['L', 'gal', 'km', 'mi', 'kg', 'lbs'];
    input.forEach((u, i) => {
      assert.equal(convertHandler.getReturnUnit(u), expected[i]);
    });
  });

  test('spelled-out string unit for each valid input unit', function () {
    const input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const expected = ['gallons', 'liters', 'miles', 'kilometers', 'pounds', 'kilograms'];
    input.forEach((u, i) => {
      assert.equal(convertHandler.spellOutUnit(u), expected[i]);
    });
  });

  test('convert gal to L', function () {
    assert.approximately(convertHandler.convert(5, 'gal'), 18.9271, 0.1);
  });

  test('convert L to gal', function () {
    assert.approximately(convertHandler.convert(5, 'L'), 1.32086, 0.1);
  });

  test('convert mi to km', function () {
    assert.approximately(convertHandler.convert(5, 'mi'), 8.0467, 0.1);
  });

  test('convert km to mi', function () {
    assert.approximately(convertHandler.convert(5, 'km'), 3.10686, 0.1);
  });

  test('convert lbs to kg', function () {
    assert.approximately(convertHandler.convert(5, 'lbs'), 2.26796, 0.1);
  });

  test('convert kg to lbs', function () {
    assert.approximately(convertHandler.convert(5, 'kg'), 11.02312, 0.1);
  });
});