export function isEmail(email: string): boolean {
  const regex = /\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}/;
  return regex.test(email);
}

export function isNumber(value: any): boolean {
  const numRegex = /^-?\d+(\.\d+)?$/;
  return numRegex.test(value);
}
