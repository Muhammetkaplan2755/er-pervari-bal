import { useId, useState } from 'react'
import { catalog } from '../data/catalog.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { navigate, productHref } from '../router.js'
import { Search } from './icons.jsx'

// Türkçe büyük/küçük harf (İ/ı) doğru eşleşsin diye 'tr' yerelinde küçültülür.
const norm = (s) => s.toLocaleLowerCase('tr').trim()

/* Başlıktaki ürün arama çubuğu: yazdıkça eşleşen ürünler altta listelenir,
   "Ara" ilk eşleşen ürünün sayfasını açar. Ürün adı her üç dilde aranır. */
export default function ProductSearch() {
  const { t, pick } = useI18n()
  const [q, setQ] = useState('')
  const listId = useId()
  const query = norm(q)
  const hits = query ? catalog.filter((p) => Object.values(p.name).some((n) => norm(n).includes(query))).slice(0, 6) : []

  function onSubmit(e) {
    e.preventDefault()
    if (!hits[0]) return
    setQ('')
    navigate(productHref(hits[0].id))
  }

  return (
    <form className="search" role="search" onSubmit={onSubmit} onKeyDown={(e) => { if (e.key === 'Escape') setQ('') }}>
      <label className="search__field">
        <Search aria-hidden="true" />
        <span className="sr-only">{t('search.label')}</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('search.placeholder')}
          autoComplete="off"
          enterKeyHint="search"
          aria-controls={listId}
        />
      </label>
      <button type="submit" className="search__go">{t('search.go')}</button>
      {query && (
        <ul className="search__hits" id={listId} aria-live="polite">
          {hits.length ? hits.map((p) => (
            <li key={p.id}><a href={productHref(p.id)} onClick={() => setQ('')}>{pick(p.name)}</a></li>
          )) : <li className="search__none">{t('search.none')}</li>}
        </ul>
      )}
    </form>
  )
}
