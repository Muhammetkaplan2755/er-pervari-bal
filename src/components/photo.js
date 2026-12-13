/* Responsive photo attributes. Each shop photo ships as name-640.webp / name-1220.webp
   (generated from public/images/name.jpg, which stays as the fallback and og:image).
   width/height are the intrinsic size so the browser reserves space before load (no layout shift). */
const sizes = {
  dukkan: [1220, 1638],
  icecek: [1220, 1520],
  'krem-bal': [1220, 1527],
  petek: [1220, 1473],
  raflar: [1220, 1518],
  suzme: [1220, 1499],
  // Ürün fotoğrafları 3:4 (scripts/photos/yeni_fotolar.py); boyutları photo() içinde varsayılan.
  'galeri/dukkan-1': [1220, 1627],
  'galeri/dukkan-2': [1220, 1627],
  'galeri/dukkan-3': [1220, 1627],
  'galeri/dukkan-4': [1220, 1627],
  'galeri/dukkan-5': [1220, 1627],
  'galeri/dukkan-6': [1220, 1626],
  'galeri/dukkan-7': [1220, 1627],
  'galeri/dukkan-8': [1220, 1626],
  'galeri/dukkan-9': [1220, 1627],
  'galeri/dukkan-10': [1220, 915],
}

export function photo(name) {
  const [width, height] = sizes[name] ?? (name.startsWith('urun/') ? [1220, 1627] : undefined)
  return {
    src: `/images/${name}.jpg`,
    srcSet: `/images/${name}-640.webp 640w, /images/${name}-1220.webp 1220w`,
    width,
    height,
  }
}
