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
  // Gerçek ürün fotoğrafları (scripts/photos/urun-fotolari.py)
  'urun/cerceve-1': [1220, 1627],
  'urun/cerceve-2': [1220, 1627],
  'urun/cerceve-3': [1220, 1627],
  'urun/karakovan-1': [1220, 1627],
  'urun/karakovan-2': [1220, 1627],
  'urun/karakovan-3': [1220, 1627],
  'urun/suzme-1': [1220, 1627],
  'urun/suzme-2': [1220, 1627],
  'urun/suzme-3': [1220, 1627],
  'urun/sepet-karakovan-suzme-1': [1220, 1627],
  'urun/sepet-karakovan-suzme-2': [1220, 1627],
  'urun/kestane-1': [1220, 1627],
  'urun/kestane-2': [1220, 1627],
  'urun/kestane-3': [1220, 1627],
  'urun/ari-sutu-1': [1220, 1627],
  'urun/ari-sutu-2': [1220, 1627],
  'urun/ari-sutu-3': [1220, 1627],
  'urun/propolis-1': [1220, 1627],
  'urun/propolis-2': [1220, 1627],
  'urun/polen-1': [1220, 1627],
  'urun/polen-2': [1220, 1627],
  'urun/polen-3': [1220, 1627],
  'urun/balmumu-1': [1220, 1627],
  'urun/balmumu-2': [1220, 1627],
  'urun/menengic-kahvesi-1': [1220, 1627],
  'urun/menengic-kahvesi-2': [1220, 1627],
  'urun/dibek-kahvesi-1': [1220, 1627],
  'urun/dibek-kahvesi-2': [1220, 1627],
  'urun/dibek-kahvesi-3': [1220, 1627],
  'urun/fistik-1': [1220, 1627],
  'urun/fistik-2': [1220, 1627],
  'urun/pekmez-1': [1220, 1627],
  'urun/pekmez-2': [1220, 1627],
  'urun/tahin-1': [1220, 1627],
  'urun/tahin-2': [1220, 1627],
}

export function photo(name) {
  const [width, height] = sizes[name]
  return {
    src: `/images/${name}.jpg`,
    srcSet: `/images/${name}-640.webp 640w, /images/${name}-1220.webp 1220w`,
    width,
    height,
  }
}
