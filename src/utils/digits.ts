const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export function toPersianDigits(value: number) {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)])
}
