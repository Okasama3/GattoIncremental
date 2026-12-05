import Decimal from 'break_infinity.js';
export {Decimal};
export function formatNumber(value:Decimal):string {return value.lt(1e6)?value.toFixed(0):value.toExponential(2);}