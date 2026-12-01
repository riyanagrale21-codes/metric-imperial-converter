function ConvertHandler() {
  const galToL = 3.78541;
  const lbsToKg = 0.453592;
  const miToKm = 1.60934;

  const unitInfo = {
    gal: { returnUnit: 'L', spelled: 'gallons', factor: galToL },
    L: { returnUnit: 'gal', spelled: 'liters', factor: 1 / galToL },
    mi: { returnUnit: 'km', spelled: 'miles', factor: miToKm },
    km: { returnUnit: 'mi', spelled: 'kilometers', factor: 1 / miToKm },
    lbs: { returnUnit: 'kg', spelled: 'pounds', factor: lbsToKg },
    kg: { returnUnit: 'lbs', spelled: 'kilograms', factor: 1 / lbsToKg },
  };

  this.getNum = function (input) {
    const idx = input.search(/[a-zA-Z]/);
    const numStr = idx === -1 ? input : input.slice(0, idx);

    if (numStr === '') return 1;

    const numRegex = /^(\d+\.?\d*|\.\d+)(\/(\d+\.?\d*|\.\d+))?$/;
    if (!numRegex.test(numStr)) return 'invalid number';

    const parts = numStr.split('/');
    const result =
      parts.length === 2
        ? parseFloat(parts[0]) / parseFloat(parts[1])
        : parseFloat(parts[0]);

    if (!isFinite(result)) return 'invalid number';
    return result;
  };

  this.getUnit = function (input) {
    const idx = input.search(/[a-zA-Z]/);
    if (idx === -1) return 'invalid unit';

    let unit = input.slice(idx).toLowerCase();
    if (unit === 'l') unit = 'L';

    return unitInfo[unit] ? unit : 'invalid unit';
  };

  this.getReturnUnit = function (initUnit) {
    return unitInfo[initUnit] ? unitInfo[initUnit].returnUnit : 'invalid unit';
  };

  this.spellOutUnit = function (unit) {
    return unitInfo[unit] ? unitInfo[unit].spelled : 'invalid unit';
  };

  this.convert = function (initNum, initUnit) {
    if (!unitInfo[initUnit]) return 'invalid unit';
    return parseFloat((initNum * unitInfo[initUnit].factor).toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
}

module.exports = ConvertHandler;