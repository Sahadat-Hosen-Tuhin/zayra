function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function createProductSlug(name: string, sku: string): string {
  const nameSlug = slugify(name) || "product";
  const skuSlug = slugify(sku) || "item";
  return `${nameSlug}-${skuSlug}`;
}
