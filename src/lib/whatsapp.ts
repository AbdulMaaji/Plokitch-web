export const waLink = (phone: string, text?: string): string =>
  text ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/${phone}`;

export const orderPrefill = (vendorName: string, item?: string): string =>
  item
    ? `Hello Plokitch! I'd like to order from ${vendorName}: ${item}. I found them on Plokitch (plokitch.app).`
    : `Hello Plokitch! I'd like to order from ${vendorName}. I found them on Plokitch (plokitch.app).`;

export const conciergePrefill = (): string =>
  "Hello Plokitch! I'm looking for great local food nearby. Can you help me find a kitchen?";
