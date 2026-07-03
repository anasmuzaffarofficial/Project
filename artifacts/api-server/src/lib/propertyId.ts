export function generatePublicPropertyId(): string {
  const random = Math.floor(10000 + Math.random() * 90000);
  return `AM-${random}`;
}
