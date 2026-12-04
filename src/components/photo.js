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
  // Gerçek ürün fotoğrafları (stüdyo: scripts/photos/studio.py) ve dükkân galerisi
  'urun/fistik-1': [1220, 1220],
  'urun/ari-sutu-1': [1220, 1220],
  'urun/ari-urunleri-karisimi-1': [1220, 1220],
  'urun/bal-pekmezi-1': [1220, 1220],
  'urun/balmumu-1': [1220, 1220],
  'urun/dibek-kahvesi-1': [1220, 1220],
  'urun/ince-kabuklu-ceviz-1': [1220, 1220],
  'urun/karakovan-1': [1220, 1220],
  'urun/karakovan-2': [1220, 1220],
  'urun/kaya-bali-1': [1220, 1220],
  'urun/krem-1': [1220, 1220],
  'urun/kurt-kahvesi-1': [1220, 1220],
  'urun/cerceve-1': [1220, 1220],
  'urun/polen-1': [1220, 1220],
  'urun/polenli-pergali-bal-1': [1220, 1220],
  'urun/propolis-1': [1220, 1220],
  'urun/sepet-karakovan-1': [1220, 1220],
  'urun/kaya-bali-suzme-1': [1220, 1220],
  'urun/kestane-1': [1220, 1220],
  'urun/cam-bali-1': [1220, 1220],
  'urun/sepet-karakovan-suzme-1': [1220, 1220],
  'urun/suzme-yayla-1': [1220, 1220],
  'urun/suzme-1': [1220, 1220],
  'urun/sivi-menengic-1': [1220, 1220],
  'urun/menengic-kahvesi-1': [1220, 1220],
  'urun/ceviz-1': [1220, 1220],
  'urun/tahin-1': [1220, 1220],
  'urun/cember-bal-1': [1220, 1220],
  'urun/pekmez-1': [1220, 1220],
  'galeri/dukkan-1': [1220, 1627],
  'galeri/dukkan-2': [1220, 1627],
  'galeri/dukkan-3': [1220, 1627],
  'galeri/dukkan-4': [1220, 1627],
  'galeri/dukkan-5': [1220, 1627],
  'galeri/dukkan-6': [1220, 1627],
  'galeri/dukkan-7': [1220, 1627],
  'galeri/dukkan-8': [1220, 1627],
  'galeri/dukkan-9': [1220, 1627],
  'galeri/dukkan-10': [1220, 915],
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
