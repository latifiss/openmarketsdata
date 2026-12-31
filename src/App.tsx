import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

type Category = {
  slug: string
  title: string
  description: string
  icon: string
}

type SubCategory = {
  slug: string
  title: string
  description: string
  flag?: string
  icon?: string
}

const categories: Category[] = [
  { slug: 'forex', title: 'Forex', description: 'Add or update currency pairs, base/quote configurations, pip decimal precisions, and central bank reference rates.', icon: '/assets/home/forex.svg' },
  { slug: 'stocks', title: 'Stocks & Equities', description: 'Manage listed company profiles, ticker symbols, exchanges, sectors, market cap figures, and corporate actions.', icon: '/assets/home/stock.svg' },
  { slug: 'crypto', title: 'Cryptocurrencies', description: 'Configure digital asset tokens, blockchain networks, circulating supply metrics, and exchange pair mappings.', icon: '/assets/home/crypto.svg' },
  { slug: 'indices', title: 'Indices', description: 'Maintain benchmark market indices (e.g., S&P 500, FTSE 100), constituent weightings, calculation methodologies, and index values.', icon: '/assets/home/indice.svg' },
  { slug: 'commodities', title: 'Commodities', description: 'Manage physical and futures contracts for agriculture, including contract sizes, tick values, and expiration dates.', icon: '/assets/home/futures.svg' },
  { slug: 'events', title: 'Events Calendar', description: 'Schedule upcoming data releases, with release timestamps, consensus forecasts, previous values, and real-time actual figures.', icon: '/assets/home/events.svg' },
  { slug: 'economic', title: 'Economic', description: 'Manage master indicator definitions (e.g., CPI, GDP), then pipeline reporting frequencies, adjustment flags, and seasonal data.', icon: '/assets/home/economy.svg' },
  { slug: 'local', title: 'Local', description: 'Manage and publish Ghana-focused economic observations across sectors, institutions, regions, and observatories.', icon: '/assets/forex/ghana.svg' },
  { slug: 'etf', title: 'ETFs', description: 'Add or update core fund details, including ticker symbols, ISINs, asset class focus, investment strategies, and capital dates.', icon: '/assets/home/etf.svg' },
  { slug: 'mutual-funds', title: 'Mutual Funds', description: 'Mutual fund profiles identified by country and code with NAV performance over time.', icon: '/assets/home/mutual.svg' },
  { slug: 'pumps', title: 'Pumps', description: 'Fuel station and diesel prices per litre in GHS, premium grade changes, and historical pricing trends.', icon: '/assets/home/pump.svg' },
]

const categoryItems: Record<string, SubCategory[]> = {
  indices: [
    { slug: 'ghana-stock-exchange', title: 'Ghana Stock Exchange', description: 'Manage Ghana Stock Exchange (GSE) equity listings, daily share prices, market indices (GSE-CI), and historical performance.', flag: '/assets/flags/Name=Ghana.svg' },
    { slug: 'gse-financial-stock', title: 'GSE Financial Stock', description: 'Edit GSE Financial Stock Index values, daily changes, and historical trend data.', flag: '/assets/flags/Name=Ghana.svg' },
    { slug: 'nigerian-stock-exchange', title: 'Nigerian Stock Exchange', description: 'Edit listed NGX equities, share prices in NGN, trading volumes, and historical market data.', flag: '/assets/flags/Name=Nigeria.svg' },
    { slug: 'johannesburg-stock-exchange', title: 'Johannesburg Exchange', description: 'Edit listed JSE equities, share prices in ZAR, trading volumes, indices, and historical data.', flag: '/assets/flags/Name=South Africa.svg' },
    { slug: 'nairobi-stock-exchange', title: 'Nairobi Stock Exchange', description: 'Edit listed NSE equities, share prices in KES, trading volumes, and historical data.', flag: '/assets/flags/Name=Kenya.svg' },
    { slug: 'tanzania-stock-exchange', title: 'Tanzania Stock Exchange', description: 'Manage Dar es Salaam Stock Exchange (DSE) listings, daily share prices, volumes, and indices.', flag: '/assets/flags/Name=Tanzania.svg' },
  ],
  stocks: [
    { slug: 'ghana-stocks', title: 'Ghana stocks', description: 'Manage Ghana Stock Exchange (GSE) equity listings, daily share prices, trading volumes, and historical performance.', flag: '/assets/flags/Name=Ghana.svg' },
    { slug: 'nigerian-stocks', title: 'Nigerian Stocks', description: 'Manage Nigerian Exchange (NGX) equity listings, daily share prices, trading volumes, and historical performance.', flag: '/assets/flags/Name=Nigeria.svg' },
    { slug: 'south-african-stocks', title: 'South African Stocks', description: 'Manage Johannesburg Stock Exchange (JSE) equity listings, daily share prices, indices, and historical market data.', flag: '/assets/flags/Name=South Africa.svg' },
    { slug: 'kenyan-stocks', title: 'Kenyan Stocks', description: 'Manage Nairobi Securities Exchange (NSE) equity listings, daily share prices, trading volumes, and historical data.', flag: '/assets/flags/Name=Kenya.svg' },
    { slug: 'world-stocks', title: 'World Stocks', description: 'Manage global equity listings, major international market indices, daily share prices, trading volumes, and history.', flag: '/assets/flags/Name=United States.svg' },
  ],
  forex: [
    { slug: 'international-pairs', title: 'International Forex Pairs', description: 'Manage global, major, minor, and exotic currency pairs (e.g., EUR/USD, USD/JPY and spot market quotes).', icon: '/assets/forex/world.svg' },
    { slug: 'ghana-cedi-pairs', title: 'Ghana Cedi (GHS) Market Pairs', description: 'Add or update Ghana Cedi pairings against major and West African regional currencies (e.g., USD/GHS, GBP/GHS).', flag: '/assets/flags/Name=Ghana.svg' },
    { slug: 'bog-interbank-rates', title: 'BoG Interbank Rates', description: 'Input and maintain official daily buying, selling, and mid-rates published by the Bank of Ghana.', icon: '/assets/forex/bog.svg' },
  ],
  economic: [
    { slug: 'macroeconomic-inflation', title: 'Macroeconomic & Inflation', description: 'Captures national GDP growth, sectoral output shares, headline and real Consumer Price Index figures.', icon: '/assets/home/economy.svg' },
    { slug: 'monetary-fiscal-external', title: 'Monetary, Fiscal & External', description: 'Tracks central bank monetary policy rates, money supply aggregates, banking sector stability ratios, and public debt flows.', icon: '/assets/home/economy.svg' },
    { slug: 'ports-trade-payments', title: 'Ports, Trade & Payments', description: 'Monitors maritime port efficiency, container dwell times, customs import/export trade flows, and mobile money transaction volumes.', icon: '/assets/home/economy.svg' },
  ],
  events: [
    { slug: 'events-calendar', title: 'Events Calendar', description: 'Schedule and manage market, economic, earnings, dividend, IPO, and treasury events.', icon: '/assets/home/events.svg' },
  ],
  crypto: [
    { slug: 'digital-assets', title: 'Digital Assets', description: 'Manage digital asset tokens, blockchain networks, circulating supply metrics, and exchange mappings.', icon: '/assets/home/crypto.svg' },
  ],
  commodities: [
    { slug: 'commodities', title: 'Commodities', description: 'Manage commodity prices, units, categories, and market observations.', icon: '/assets/home/futures.svg' },
  ],
  local: [
    { slug: 'ghana-local-data', title: 'Ghana Local Data', description: 'Publish Ghana-focused economic observations across sectors, institutions, regions, and observatories.', icon: '/assets/forex/ghana.svg' },
  ],
  etf: [
    { slug: 'core-funds', title: 'Core Fund Details', description: 'Manage ETF profiles, ticker symbols, ISINs, asset class focus, investment strategies, and capital dates.', icon: '/assets/home/etf.svg' },
  ],
  'mutual-funds': [
    { slug: 'mutual-fund-profiles', title: 'Mutual Fund Profiles', description: 'Manage mutual fund profiles identified by country and code with performance and NAV data over time.', icon: '/assets/home/mutual.svg' },
  ],
  pumps: [
    { slug: 'pump-prices', title: 'Fuel & Pump Prices', description: 'Manage fuel station and diesel prices per litre in GHS, with historical trends and station details.', icon: '/assets/home/pump.svg' },
  ],
}

function logo() {
  return <img className="logo-mark" src="/assets/logo/logo.svg" alt="" />
}

function navigate(path: string) {
  window.location.hash = path
}

function useHashPath() {
  const read = () => window.location.hash.replace(/^#/, '') || '/'
  const [path, setPath] = useState(read)
  useEffect(() => {
    const onChange = () => setPath(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}

function EventsRouteRedirect({ destination = '/list/events' }: { destination?: string }) {
  useEffect(() => {
    navigate(destination)
  }, [destination])
  return null
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="copyright">© Copyright 2026 Open Markets Data</p>
        <p className="footer-links">Terms of use · Cookie policy · Privacy policy · Transparency statement</p>
        <p className="disclaimer">
          The use of automatic services (robots, crawler, index engine) as well as other methods for systematic
          or regular use is not permitted.
        </p>
      </div>
    </footer>
  )
}

function BrandHeader({ back }: { back?: boolean }) {
  return (
    <header className="brand-header">
      {back && (
        <button className="back-button" type="button" onClick={() => navigate('/')} aria-label="Back">
          ‹
        </button>
      )}
      <button className="brand" type="button" onClick={() => navigate('/')}>
        {logo()}
        <span>OpenMarketsData</span>
      </button>
    </header>
  )
}

function HomePage() {
  return (
    <main className="page page-home">
      <BrandHeader />
      <h1 className="page-title home-title">Contribute</h1>
      <div className="contribution-grid">
        {categories.map((category) => (
          <button
            className="contribution-card"
            type="button"
            key={category.slug}
            onClick={() => navigate(
              category.slug === 'events'
                ? '/list/events'
                : category.slug === 'etf'
                  ? '/list/etfs'
                  : category.slug === 'mutual-funds'
                    ? '/list/mutual-funds'
                    : category.slug === 'pumps'
                      ? '/list/pumps'
                : `/category/${category.slug}`
            )}
          >
            <span className="card-copy">
              <strong>{category.title}</strong>
              <span>{category.description}</span>
              <small>Last Edited: 28th July</small>
            </span>
            <img className="card-icon" src={category.icon} alt="" />
          </button>
        ))}
      </div>
      <SiteFooter />
    </main>
  )
}

function CategoryPage({ slug }: { slug: string }) {
  const category = categories.find((item) => item.slug === slug)
  const items = categoryItems[slug] || []
  if (!category) return <HomePage />

  return (
    <main className="page">
      <BrandHeader back />
      <h1 className="page-title category-title">Contribute to {category.title}</h1>
      <div className="category-grid">
        {items.map((item) => (
          <button
            className="category-card"
            type="button"
            key={item.slug}
            onClick={() => navigate(
              slug === 'forex'
                ? `/list/forex/${item.slug}`
                : slug === 'crypto'
                  ? '/list/crypto'
                  : slug === 'commodities'
                    ? '/list/commodities'
                    : slug === 'events'
                      ? '/list/events'
                      : `/contribute/${slug}/${item.slug}`
            )}
          >
            <span className="card-copy">
              <strong>{item.title}</strong>
              <span>{item.description}</span>
              <small>Last Edited: 28th July</small>
            </span>
            {item.flag ? <img className="category-art category-art--flag" src={item.flag} alt="" /> : null}
            {item.icon ? <img className="category-art" src={item.icon} alt="" /> : null}
          </button>
        ))}
      </div>
      <SiteFooter />
    </main>
  )
}

function Field({
  label,
  name,
  placeholder,
  type = 'text',
  required = false,
  options,
  defaultValue,
}: {
  label: string
  name: string
  placeholder?: string
  type?: string
  required?: boolean
  options?: string[]
  defaultValue?: string | number
}) {
  if (options) {
    return (
      <label className="form-field">
        <span>{label}</span>
        <select name={name} required={required} defaultValue="">
          <option value="" disabled>Select an option</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
    )
  }
  return (
    <label className="form-field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
      />
    </label>
  )
}

function SettingsPanel({ onClose }: { onClose: () => void }) {
  const [apiUrl, setApiUrl] = useState(localStorage.getItem('marketsApiUrl') || import.meta.env.VITE_API_BASE_URL || 'https://28-markets-api.onrender.com/api/v1')
  const [credential, setCredential] = useState(localStorage.getItem('marketsApiKey') || '')

  function save(event: FormEvent) {
    event.preventDefault()
    localStorage.setItem('marketsApiUrl', apiUrl.trim().replace(/\/$/, ''))
    localStorage.setItem('marketsApiKey', credential.trim())
    onClose()
  }

  return (
    <div className="settings-backdrop" role="dialog" aria-modal="true" aria-label="API settings">
      <form className="settings-panel" onSubmit={save}>
        <button className="settings-close" type="button" onClick={onClose} aria-label="Close">×</button>
        <h2>API connection</h2>
        <label className="form-field">
          <span>API base URL</span>
          <input value={apiUrl} onChange={(event) => setApiUrl(event.target.value)} required />
        </label>
        <label className="form-field">
          <span>Admin API key or JWT</span>
          <input type="password" value={credential} onChange={(event) => setCredential(event.target.value)} required />
        </label>
        <button className="primary-button" type="submit">Save connection</button>
      </form>
    </div>
  )
}

type ForexRecord = {
  _id?: string
  code?: string
  name?: string
  from_currency?: string
  from_code?: string
  to_currency?: string
  to_code?: string
  currentPrice?: number
  percentage_change?: number
  monthly_change?: number
  yearly_change?: number
  bankName?: string
  bankCode?: string
  buying_price?: number
  selling_price?: number
  midrate_price?: number
  buying_percentage_change?: number
  selling_percentage_change?: number
  midrate_percentage_change?: number
}

function getApiConfig() {
  const baseUrl = (localStorage.getItem('marketsApiUrl') || import.meta.env.VITE_API_BASE_URL || 'https://28-markets-api.onrender.com/api/v1').replace(/\/$/, '')
  const credential = localStorage.getItem('marketsApiKey')?.trim() || ''
  const headers: Record<string, string> = credential
    ? (credential.startsWith('ey') ? { Authorization: `Bearer ${credential}` } : { 'X-API-Key': credential })
    : {}
  return { baseUrl, credential, headers }
}

function forexFlag(code?: string) {
  const map: Record<string, string> = {
    USD: 'United States',
    GBP: 'United Kingdom',
    EUR: 'Europe',
    NGN: 'Nigeria',
    ZAR: 'South Africa',
    CAD: 'Canada',
    AUD: 'Australia',
    KES: 'Kenya',
    CNY: 'China',
    JPY: 'Japan',
    GHS: 'Ghana',
  }
  const country = map[(code || '').toUpperCase()]
  return country ? `/assets/flags/Name=${country}.svg` : '/assets/forex/world.svg'
}

const internationalForexPairs: ForexRecord[] = [
  { code: 'EURUSD', name: 'Euro to US Dollar', from_currency: 'Euro', from_code: 'EUR', to_currency: 'US Dollar', to_code: 'USD' },
  { code: 'GBPUSD', name: 'Pound Sterling to US Dollar', from_currency: 'Pound Sterling', from_code: 'GBP', to_currency: 'US Dollar', to_code: 'USD' },
  { code: 'USDJPY', name: 'US Dollar to Japanese Yen', from_currency: 'US Dollar', from_code: 'USD', to_currency: 'Japanese Yen', to_code: 'JPY' },
  { code: 'AUDUSD', name: 'Australian Dollar to US Dollar', from_currency: 'Australian Dollar', from_code: 'AUD', to_currency: 'US Dollar', to_code: 'USD' },
  { code: 'USDCAD', name: 'US Dollar to Canadian Dollar', from_currency: 'US Dollar', from_code: 'USD', to_currency: 'Canadian Dollar', to_code: 'CAD' },
  { code: 'NZDUSD', name: 'New Zealand Dollar to US Dollar', from_currency: 'New Zealand Dollar', from_code: 'NZD', to_currency: 'US Dollar', to_code: 'USD' },
  { code: 'USDCHF', name: 'US Dollar to Swiss Franc', from_currency: 'US Dollar', from_code: 'USD', to_currency: 'Swiss Franc', to_code: 'CHF' },
]

const ghanaCediForexPairs: ForexRecord[] = [
  { code: 'USDGHS', name: 'US Dollar to Ghana Cedi', from_currency: 'US Dollar', from_code: 'USD', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'GBPGHS', name: 'Pounds Sterling to Ghana Cedi', from_currency: 'Pounds Sterling', from_code: 'GBP', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'EURGHS', name: 'Euro to Ghana Cedi', from_currency: 'Euro', from_code: 'EUR', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'NGNGHS', name: 'Nigerian Naira to Ghana Cedi', from_currency: 'Nigerian Naira', from_code: 'NGN', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'ZARGHS', name: 'South African Rand to Ghana Cedi', from_currency: 'South African Rand', from_code: 'ZAR', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'CADGHS', name: 'Canadian Dollar to Ghana Cedi', from_currency: 'Canadian Dollar', from_code: 'CAD', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'AUDGHS', name: 'Australian Dollar to Ghana Cedi', from_currency: 'Australian Dollar', from_code: 'AUD', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'KESGHS', name: 'Kenyan Shilling to Ghana Cedi', from_currency: 'Kenyan Shilling', from_code: 'KES', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'CNYGHS', name: 'Chinese Yuan to Ghana Cedi', from_currency: 'Chinese Yuan', from_code: 'CNY', to_currency: 'Ghana Cedi', to_code: 'GHS' },
  { code: 'JPGHS', name: 'Japanese Yen to Ghana Cedi', from_currency: 'Japanese Yen', from_code: 'JPY', to_currency: 'Ghana Cedi', to_code: 'GHS' },
]

const bogInterbankPairs: ForexRecord[] = [
  { code: 'USDGHS', name: 'Cedi to US Dollar', bankName: 'Bank of Ghana', bankCode: 'BOG-USDGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'US Dollar', to_code: 'USD' },
  { code: 'GBPGHS', name: 'Cedi to Pounds Sterling', bankName: 'Bank of Ghana', bankCode: 'BOG-GBPGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Pound Sterling', to_code: 'GBP' },
  { code: 'EURGHS', name: 'Cedi to Euro', bankName: 'Bank of Ghana', bankCode: 'BOG-EURGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Euro', to_code: 'EUR' },
  { code: 'NGNGHS', name: 'Cedi to Naira', bankName: 'Bank of Ghana', bankCode: 'BOG-NGNGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Nigerian Naira', to_code: 'NGN' },
  { code: 'ZARGHS', name: 'Cedi to Rand', bankName: 'Bank of Ghana', bankCode: 'BOG-ZARGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'South African Rand', to_code: 'ZAR' },
  { code: 'CADGHS', name: 'Cedi to Canadian Dollar', bankName: 'Bank of Ghana', bankCode: 'BOG-CADGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Canadian Dollar', to_code: 'CAD' },
  { code: 'AUDGHS', name: 'Cedi to Australian Dollar', bankName: 'Bank of Ghana', bankCode: 'BOG-AUDGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Australian Dollar', to_code: 'AUD' },
  { code: 'KESGHS', name: 'Cedi to Kenyan Shilling', bankName: 'Bank of Ghana', bankCode: 'BOG-KESGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Kenyan Shilling', to_code: 'KES' },
  { code: 'CNYGHS', name: 'Cedi to Yuan', bankName: 'Bank of Ghana', bankCode: 'BOG-CNYGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Chinese Yuan', to_code: 'CNY' },
  { code: 'CEFAGHS', name: 'Cedi to CEFA', bankName: 'Bank of Ghana', bankCode: 'BOG-CEFAGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'CFA Franc', to_code: 'XAF' },
  { code: 'JPYGHS', name: 'Cedi to Yen', bankName: 'Bank of Ghana', bankCode: 'BOG-JPYGHS', from_currency: 'Ghana Cedi', from_code: 'GHS', to_currency: 'Japanese Yen', to_code: 'JPY' },
]

function ForexListPage({ itemSlug }: { itemSlug: string }) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const records = itemSlug === 'bog-interbank-rates'
    ? bogInterbankPairs
    : itemSlug === 'ghana-cedi-pairs'
      ? ghanaCediForexPairs
      : internationalForexPairs

  const title = itemSlug === 'international-pairs'
    ? 'International Forex Pairs'
    : itemSlug === 'ghana-cedi-pairs'
      ? 'Ghana Cedi Market Pairs'
      : 'BoG Interbank Forex'

  return (
    <main className="page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title category-title">Contribute to {title}</h1>
      <div className="category-grid">
        {records.map((record) => {
          const interbank = itemSlug === 'bog-interbank-rates'
          const pairCode = interbank ? record.code : record.code
          const pairName = interbank ? record.name || record.bankName : record.name
          const flagCode = interbank ? record.to_code || record.from_code : record.to_code || record.from_code
          const description = interbank
            ? `Buying ${record.buying_price ?? '—'} · Selling ${record.selling_price ?? '—'} · Midrate ${record.midrate_price ?? '—'}`
            : `Latest ${record.currentPrice ?? '—'} · ${record.percentage_change ?? 0}%`
          const id = interbank
            ? (record.code || record.bankCode || record._id)
            : record.code
          return (
            <button
              className="category-card market-card"
              type="button"
              key={record._id || record.code || record.bankCode}
              onClick={() => navigate(`/update/forex/${itemSlug}/${encodeURIComponent(id || '')}`)}
            >
              <span className="card-copy">
                <strong>{pairName || pairCode || 'Forex pair'}</strong>
                <span>{description}</span>
                <small>Last Edited: 28th July</small>
              </span>
              {flagCode && <img className="category-art category-art--flag" src={forexFlag(flagCode)} alt="" />}
            </button>
          )
        })}
      </div>
      <SiteFooter />
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function ForexUpdateForm({ itemSlug, identifier }: { itemSlug: string; identifier: string }) {
  const interbank = itemSlug === 'bog-interbank-rates'
  const staticPair = interbank
    ? bogInterbankPairs.find((pair) => pair.code === identifier)
    : itemSlug === 'ghana-cedi-pairs'
      ? ghanaCediForexPairs.find((pair) => pair.code === identifier)
      : internationalForexPairs.find((pair) => pair.code === identifier)
  const [record, setRecord] = useState<ForexRecord | null>(staticPair || null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    setRecord(staticPair || null)
  }, [identifier, interbank, staticPair])

  async function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }
    const formData = Object.fromEntries(new FormData(event.currentTarget).entries())
    const payload: Record<string, string | number> = {}
    for (const [key, value] of Object.entries(formData)) {
      if (value !== '') payload[key] = ['buying_price', 'selling_price', 'midrate_price', 'currentPrice'].includes(key)
        ? Number(value)
        : String(value)
    }
    try {
      const path = interbank
        ? `/forex/interbank-pairs/${encodeURIComponent(record?._id || identifier)}`
        : `/forex/pairs/${encodeURIComponent(record?.code || identifier)}`
      const response = await fetch(`${baseUrl}${path}`, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || `Update failed (${response.status})`)
      setStatus({ type: 'success', text: 'Forex data updated successfully.' })
    } catch (updateError) {
      setStatus({ type: 'error', text: updateError instanceof Error ? updateError.message : 'Unable to update data.' })
    }
  }

  const title = interbank ? 'BoG Interbank Forex' : record?.name || 'Forex Pair'

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">{title}</h1>
      <form className="admin-form" onSubmit={update}>
          {interbank ? (
            <>
              <section className="form-section">
                <h2>Details</h2>
                <div className="section-fields">
                  <Field label="Bank name" name="bankName" placeholder="Bank name" required defaultValue={record?.bankName} />
                  <Field label="From currency" name="from_currency" placeholder="Ghana Cedi" defaultValue={record?.from_currency} />
                  <Field label="From code" name="from_code" placeholder="GHS" defaultValue={record?.from_code} />
                  <Field label="To currency" name="to_currency" placeholder="US Dollar" defaultValue={record?.to_currency} />
                  <Field label="To code" name="to_code" placeholder="USD" defaultValue={record?.to_code} />
                </div>
              </section>
              <section className="form-section">
                <h2>Rates</h2>
                <div className="section-fields">
                  <Field label="Buying price" name="buying_price" type="number" required defaultValue={record?.buying_price} />
                  <Field label="Selling price" name="selling_price" type="number" required defaultValue={record?.selling_price} />
                  <Field label="Midrate price" name="midrate_price" type="number" required defaultValue={record?.midrate_price} />
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="form-section">
                <h2>Details</h2>
                <div className="section-fields">
                  <Field label="Pair name" name="name" placeholder="US Dollar to Ghana Cedi" required defaultValue={record?.name} />
                  <Field label="From currency" name="from_currency" placeholder="US Dollar" defaultValue={record?.from_currency} />
                  <Field label="From code" name="from_code" placeholder="USD" defaultValue={record?.from_code} />
                  <Field label="To currency" name="to_currency" placeholder="Ghana Cedi" defaultValue={record?.to_currency} />
                  <Field label="To code" name="to_code" placeholder="GHS" defaultValue={record?.to_code} />
                </div>
              </section>
              <section className="form-section">
                <h2>Market data</h2>
                <div className="section-fields">
                  <Field label="Current price" name="currentPrice" type="number" required defaultValue={record?.currentPrice} />
                </div>
              </section>
            </>
          )}
          {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => navigate(`/list/forex/${itemSlug}`)}>Cancel</button>
            <button className="primary-button" type="submit">Update data</button>
          </div>
        </form>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

type CryptoRecord = {
  code: string
  id: string
  name: string
  symbol: string
  image: string
  price?: number
  price_ngn?: number
  price_ghs?: number
  price_kes?: number
  market_cap?: number
  market_cap_rank?: number
  fully_diluted_valuation?: number
  total_volume?: number
  circulating_supply?: number
  total_supply?: number
  max_supply?: number
  ath?: number
  atl?: number
}

const cryptoRecords: CryptoRecord[] = [
  { code: 'bitcoin', id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', image: 'https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png' },
  { code: 'bnb', id: 'binancecoin', name: 'BNB', symbol: 'BNB', image: 'https://coin-images.coingecko.com/coins/images/825/large/bnb-icon2_2x.png' },
  { code: 'dogecoin', id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE', image: 'https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png' },
  { code: 'ethereum', id: 'ethereum', name: 'Ethereum', symbol: 'ETH', image: 'https://coin-images.coingecko.com/coins/images/279/large/ethereum.png' },
  { code: 'solana', id: 'solana', name: 'Solana', symbol: 'SOL', image: 'https://coin-images.coingecko.com/coins/images/4128/large/solana.png' },
  { code: 'tether', id: 'tether', name: 'Tether', symbol: 'USDT', image: 'https://coin-images.coingecko.com/coins/images/325/large/Tether.png' },
  { code: 'xrp', id: 'ripple', name: 'XRP', symbol: 'XRP', image: 'https://coin-images.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png' },
  { code: 'usdcoin', id: 'usd-coin', name: 'USDC', symbol: 'USDC', image: 'https://coin-images.coingecko.com/coins/images/6319/large/USDC.png' },
]

function CryptoListPage() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <main className="page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title category-title">Contribute to Cryptocurrencies</h1>
      <div className="category-grid crypto-grid">
        {cryptoRecords.map((coin) => (
          <button
            className="category-card market-card"
            type="button"
            key={coin.code}
            onClick={() => navigate(`/update/crypto/${encodeURIComponent(coin.symbol)}`)}
          >
            <span className="card-copy">
              <strong>{coin.name}</strong>
              <span>Manage {coin.name} ({coin.symbol}) price, supply, market capitalisation, and regional prices.</span>
              <small>Last Edited: 28th July</small>
            </span>
            <img className="category-art crypto-art" src={coin.image} alt="" />
          </button>
        ))}
      </div>
      <SiteFooter />
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function CryptoUpdateForm({ symbol }: { symbol: string }) {
  const coin = cryptoRecords.find((item) => item.symbol === symbol) || cryptoRecords[0]
  const [record, setRecord] = useState<CryptoRecord>(coin)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    setRecord(coin)
  }, [coin])

  async function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }

    const formData = Object.fromEntries(new FormData(event.currentTarget).entries())
    const numericFields = new Set([
      'price', 'current_price', 'price_ngn', 'price_ghs', 'price_kes',
      'price_ugx', 'price_xof', 'price_xaf', 'price_zar',
      'market_cap', 'market_cap_rank', 'fully_diluted_valuation', 'total_volume',
      'circulating_supply', 'total_supply', 'max_supply', 'ath', 'atl',
    ])
    const payload: Record<string, string | number> = { image: coin.image }
    for (const [key, value] of Object.entries(formData)) {
      if (value !== '') {
        payload[key] = numericFields.has(key) ? Number(value) : String(value)
      }
    }
    if (payload.price !== undefined) {
      payload.current_price = payload.price
    }

    try {
      const response = await fetch(`${baseUrl}/crypto/symbols/${encodeURIComponent(coin.symbol)}`, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || `Update failed (${response.status})`)
      setStatus({ type: 'success', text: `${coin.name} updated successfully.` })
    } catch (updateError) {
      setStatus({ type: 'error', text: updateError instanceof Error ? updateError.message : 'Unable to update crypto data.' })
    }
  }

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <div className="crypto-form-heading">
        <img src={coin.image} alt="" />
        <h1 className="page-title form-title">{coin.name}</h1>
      </div>
      <form className="admin-form" onSubmit={update}>
        <section className="form-section">
          <h2>Price</h2>
          <div className="section-fields">
            <Field label="USD price" name="price" type="number" required defaultValue={record.price} placeholder="e.g. 50000" />
          </div>
        </section>

        <section className="form-section">
          <h2>Regional prices</h2>
          <div className="section-fields">
            <Field label="NGN price" name="price_ngn" type="number" defaultValue={record.price_ngn} />
            <Field label="GHS price" name="price_ghs" type="number" defaultValue={record.price_ghs} />
            <Field label="KES price" name="price_kes" type="number" defaultValue={record.price_kes} />
            <Field label="UGX price" name="price_ugx" type="number" />
            <Field label="XOF price" name="price_xof" type="number" />
            <Field label="XAF price" name="price_xaf" type="number" />
            <Field label="ZAR price" name="price_zar" type="number" />
          </div>
        </section>

        <section className="form-section">
          <h2>Market</h2>
          <div className="section-fields">
            <Field label="Market cap" name="market_cap" type="number" defaultValue={record.market_cap} />
            <Field label="Market cap rank" name="market_cap_rank" type="number" defaultValue={record.market_cap_rank} />
            <Field label="Fully diluted valuation" name="fully_diluted_valuation" type="number" defaultValue={record.fully_diluted_valuation} />
            <Field label="Total volume" name="total_volume" type="number" defaultValue={record.total_volume} />
          </div>
        </section>

        <section className="form-section">
          <h2>Supply</h2>
          <div className="section-fields">
            <Field label="Circulating supply" name="circulating_supply" type="number" defaultValue={record.circulating_supply} />
            <Field label="Total supply" name="total_supply" type="number" defaultValue={record.total_supply} />
            <Field label="Max supply" name="max_supply" type="number" defaultValue={record.max_supply} />
          </div>
        </section>

        <section className="form-section">
          <h2>Historical prices</h2>
          <div className="section-fields">
            <Field label="All-time high" name="ath" type="number" defaultValue={record.ath} />
            <Field label="All-time low" name="atl" type="number" defaultValue={record.atl} />
          </div>
        </section>

        {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={() => navigate('/list/crypto')}>Cancel</button>
          <button className="primary-button" type="submit">Update {coin.symbol}</button>
        </div>
      </form>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

type CommodityRecord = {
  code: string
  name: string
  unit: string
  category: string
  price?: number
}

const commodityFiles = [
  'bitumen', 'brent', 'butter', 'coal', 'cobalt', 'cocoa', 'coffee', 'copper',
  'corn', 'cotton', 'crude-oil', 'ethanol', 'gasoline', 'gold', 'heating-oil',
  'index', 'iron-ore-cny', 'iron-ore', 'lead', 'lithium', 'magnesium', 'manganese',
  'natural-gas', 'nickel', 'palm-oil', 'platinum', 'rice', 'rubber',
  'scrap-aluminium', 'silver', 'soda-ash', 'soybeans', 'steel', 'sugar', 'sulfur',
  'sunflower-oil', 'tin', 'uranium', 'urea', 'wheat', 'zinc',
] as const

const commodityNames: Record<string, string> = {
  'crude-oil': 'Crude Oil',
  'heating-oil': 'Heating Oil',
  'iron-ore-cny': 'Iron Ore CNY',
  'iron-ore': 'Iron Ore',
  'natural-gas': 'Natural Gas',
  'palm-oil': 'Palm Oil',
  'scrap-aluminium': 'Scrap Aluminium',
  'soda-ash': 'Soda Ash',
  'sunflower-oil': 'Sunflower Oil',
}

const commodityRecords: CommodityRecord[] = commodityFiles.map((code) => ({
  code,
  name: commodityNames[code] || code.charAt(0).toUpperCase() + code.slice(1).replace(/-/g, ' '),
  unit: 'USD',
  category: 'commodity',
}))

function CommodityListPage() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <main className="page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title category-title">Contribute to Commodities</h1>
      <div className="category-grid">
        {commodityRecords.map((commodity) => (
          <button
            className="category-card"
            type="button"
            key={commodity.code}
            onClick={() => navigate(`/update/commodity/${encodeURIComponent(commodity.code)}`)}
          >
            <span className="card-copy">
              <strong>{commodity.name}</strong>
              <span>Update {commodity.name} price and commodity details.</span>
              <small>Last Edited: 28th July</small>
            </span>
          </button>
        ))}
      </div>
      <SiteFooter />
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function CommodityUpdateForm({ code }: { code: string }) {
  const commodity = commodityRecords.find((item) => item.code === code) || commodityRecords[0]
  const [record, setRecord] = useState<CommodityRecord>(commodity)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    setRecord(commodity)
  }, [commodity])

  async function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }

    const formData = Object.fromEntries(new FormData(event.currentTarget).entries())
    const payload: Record<string, string | number> = {
      code: String(formData.code),
      name: String(formData.name),
      unit: String(formData.unit),
      category: String(formData.category).toLowerCase(),
      price: Number(formData.price),
    }

    try {
      const response = await fetch(`${baseUrl}/commodities/${encodeURIComponent(commodity.code)}`, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || `Update failed (${response.status})`)
      setStatus({ type: 'success', text: `${commodity.name} updated successfully.` })
    } catch (updateError) {
      setStatus({ type: 'error', text: updateError instanceof Error ? updateError.message : 'Unable to update commodity data.' })
    }
  }

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">{commodity.name}</h1>
      <form className="admin-form" onSubmit={update}>
        <section className="form-section">
          <h2>Details</h2>
          <div className="section-fields">
            <Field label="Commodity code" name="code" required defaultValue={record.code} />
            <Field label="Name" name="name" required defaultValue={record.name} />
            <Field label="Unit" name="unit" required defaultValue={record.unit} />
            <Field label="Category" name="category" required defaultValue={record.category} />
          </div>
        </section>

        <section className="form-section">
          <h2>Market data</h2>
          <div className="section-fields">
            <Field label="Price" name="price" type="number" required defaultValue={record.price} />
          </div>
        </section>

        {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={() => navigate('/list/commodities')}>Cancel</button>
          <button className="primary-button" type="submit">Update {commodity.name}</button>
        </div>
      </form>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

type EventRecord = {
  _id?: string
  code: string
  title: string
  type: 'economic' | 'earnings' | 'dividend' | 'ipo' | 'treasury'
  actual?: string
  forecast?: string
  previous?: string
  date: string
  state?: string
}

const eventStateOptions: Record<EventRecord['type'], string[]> = {
  treasury: ['oversubscribed', 'undersubscribed', 'suspended'],
  economic: ['beat', 'missed', 'met'],
  earnings: ['beat', 'missed', 'met'],
  ipo: ['priced', 'withdrawn', 'delayed', 'completed'],
  dividend: ['announced', 'increased', 'decreased', 'suspended'],
}

function formatEventDate(value?: string) {
  if (!value) return 'Date unavailable'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function datetimeLocalValue(value?: string) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 16)
}

function EventForm({
  event,
  onSaved,
}: {
  event?: EventRecord | null
  onSaved: () => void
}) {
  const [type, setType] = useState<EventRecord['type']>(event?.type || 'economic')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  async function submit(eventForm: FormEvent<HTMLFormElement>) {
    eventForm.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }

    const formData = Object.fromEntries(new FormData(eventForm.currentTarget).entries())
    const payload: Record<string, string> = {
      code: String(formData.code).trim(),
      title: String(formData.title).trim(),
      type,
      date: new Date(String(formData.date)).toISOString(),
    }
    for (const key of ['actual', 'forecast', 'previous', 'state'] as const) {
      const value = String(formData[key] || '').trim()
      if (value) payload[key] = value
    }

    try {
      const url = event
        ? `${baseUrl}/events/codes/${encodeURIComponent(event.code)}`
        : `${baseUrl}/events`
      const response = await fetch(url, {
        method: event ? 'PUT' : 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      }
      setStatus({ type: 'success', text: event ? 'Event updated successfully.' : 'Event created successfully.' })
      onSaved()
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to save event.' })
    }
  }

  return (
    <form className="admin-form" onSubmit={submit}>
      <section className="form-section">
        <h2>Event details</h2>
        <div className="section-fields">
          <Field label="Event code" name="code" required defaultValue={event?.code} placeholder="e.g. GH-CPI-2026" />
          <Field label="Title" name="title" required defaultValue={event?.title} placeholder="e.g. Ghana Consumer Price Index" />
          <label className="form-field">
            <span>Type</span>
            <select name="type" value={type} onChange={(change) => setType(change.target.value as EventRecord['type'])}>
              <option value="economic">Economic</option>
              <option value="earnings">Earnings</option>
              <option value="dividend">Dividend</option>
              <option value="ipo">IPO</option>
              <option value="treasury">Treasury</option>
            </select>
          </label>
          <Field label="Date" name="date" type="datetime-local" required defaultValue={datetimeLocalValue(event?.date)} />
          <label className="form-field">
            <span>State</span>
            <select name="state" defaultValue={event?.state || ''}>
              <option value="">No state</option>
              {eventStateOptions[type].map((state) => (
                <option key={state} value={state}>{state.charAt(0).toUpperCase() + state.slice(1)}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="form-section">
        <h2>Values</h2>
        <div className="section-fields">
          <Field label="Actual" name="actual" defaultValue={event?.actual} placeholder="Actual value" />
          <Field label="Forecast" name="forecast" defaultValue={event?.forecast} placeholder="Forecast value" />
          <Field label="Previous" name="previous" defaultValue={event?.previous} placeholder="Previous value" />
        </div>
      </section>

      {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
      <div className="form-actions">
        <button className="secondary-button" type="button" onClick={() => navigate('/list/events')}>Cancel</button>
        <button className="primary-button" type="submit">{event ? 'Update event' : 'Create event'}</button>
      </div>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </form>
  )
}

function EventsListPage() {
  const [events, setEvents] = useState<EventRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        setLoading(false)
        setSettingsOpen(true)
        return
      }
      try {
        const response = await fetch(`${baseUrl}/events?limit=100&sortBy=date&sort=asc`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) {
          throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        }
        const records = Array.isArray(result?.events)
          ? result.events
          : Array.isArray(result?.data)
            ? result.data
            : []
        if (active) setEvents(records)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load events.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  return (
    <main className="page">
      <BrandHeader back />
      <div className="list-toolbar">
        <button className="settings-button list-settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
        <button className="primary-button create-event-button" type="button" onClick={() => navigate('/event/create')}>Create event</button>
      </div>
      <h1 className="page-title category-title">Events Calendar</h1>
      <div className="category-grid">
        {loading && <p className="market-status">Loading events…</p>}
        {!loading && error && <p className="market-status market-status--error">{error}</p>}
        {!loading && !error && events.length === 0 && <p className="market-status">No events found.</p>}
        {events.map((event) => (
          <button
            className="category-card"
            type="button"
            key={event._id || event.code}
            onClick={() => navigate(`/event/edit/${encodeURIComponent(event.code)}`)}
          >
            <span className="card-copy">
              <strong>{event.title}</strong>
              <span>{event.type.charAt(0).toUpperCase() + event.type.slice(1)} · {event.state || 'No state'}</span>
              <small>{formatEventDate(event.date)}</small>
            </span>
          </button>
        ))}
      </div>
      <SiteFooter />
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function EventCreatePage() {
  return (
    <main className="page form-page">
      <BrandHeader back />
      <h1 className="page-title form-title">Create Event</h1>
      <EventForm onSaved={() => navigate('/list/events')} />
    </main>
  )
}

function EventEditPage({ code }: { code: string }) {
  const [event, setEvent] = useState<EventRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        setLoading(false)
        setSettingsOpen(true)
        return
      }
      try {
        const response = await fetch(`${baseUrl}/events/codes/${encodeURIComponent(code)}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        if (active) setEvent(result?.data || result)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load event.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [code])

  return (
    <main className="page form-page">
      <BrandHeader back />
      <h1 className="page-title form-title">Edit Event</h1>
      {loading && <p className="market-status">Loading event…</p>}
      {!loading && error && <p className="market-status market-status--error">{error}</p>}
      {!loading && !error && event && (
        <EventForm event={event} onSaved={() => navigate('/list/events')} />
      )}
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function recordValue(record: Record<string, unknown>, key: string) {
  const value = record[key]
  return typeof value === 'string' || typeof value === 'number' ? value : ''
}

function ApiResourceList({
  kind,
}: {
  kind: 'etfs' | 'mutual-funds' | 'pumps'
}) {
  const [records, setRecords] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        setLoading(false)
        setSettingsOpen(true)
        return
      }
      const path = kind === 'etfs'
        ? '/etfs'
        : kind === 'mutual-funds'
          ? '/mutual-funds'
          : '/pumps'
      try {
        const response = await fetch(`${baseUrl}${path}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        const data = Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result?.etfs)
            ? result.etfs
            : Array.isArray(result?.funds)
              ? result.funds
              : Array.isArray(result?.pumps)
                ? result.pumps
                : []
        if (active) setRecords(data)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load records.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [kind])

  const title = kind === 'etfs' ? 'ETFs' : kind === 'mutual-funds' ? 'Mutual Funds' : 'Pumps'

  return (
    <main className="page">
      <BrandHeader back />
      <div className="list-toolbar">
        <button className="settings-button list-settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
        <button className="primary-button create-event-button" type="button" onClick={() => navigate(`/create/${kind}`)}>Create {kind === 'pumps' ? 'pump brand' : kind === 'etfs' ? 'ETF' : 'mutual fund'}</button>
      </div>
      <h1 className="page-title category-title">{title}</h1>
      <div className="category-grid">
        {loading && <p className="market-status">Loading {title.toLowerCase()}…</p>}
        {!loading && error && <p className="market-status market-status--error">{error}</p>}
        {!loading && !error && records.length === 0 && <p className="market-status">No records found.</p>}
        {records.map((record) => {
          const name = kind === 'pumps'
            ? String(recordValue(record, 'brand') || 'Pump brand')
            : String(recordValue(record, 'name') || recordValue(record, 'code') || title)
          const detail = kind === 'etfs'
            ? `${recordValue(record, 'country') || 'Country'} · ${recordValue(record, 'category') || 'ETF'}`
            : kind === 'mutual-funds'
              ? `${recordValue(record, 'country') || 'Country'} · ${recordValue(record, 'category') || 'Fund'}`
              : `${recordValue(record, 'petrol_price') || '—'} GHS petrol · ${recordValue(record, 'diesel_price') || '—'} GHS diesel`
          const identifier = kind === 'pumps'
            ? recordValue(record, 'brand_code')
            : `${recordValue(record, 'country')}/${recordValue(record, 'code')}`
          return (
            <button
              className="category-card market-card"
              type="button"
              key={String(record._id || identifier)}
              onClick={() => navigate(`/edit/${kind}/${encodeURIComponent(String(identifier))}`)}
            >
              <span className="card-copy">
                <strong>{name}</strong>
                <span>{detail}</span>
                <small>Last Edited: 28th July</small>
              </span>
            </button>
          )
        })}
      </div>
      <SiteFooter />
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}
function FundPumpForm({ kind, identifier }: { kind: 'etfs' | 'mutual-funds' | 'pumps'; identifier?: string }) {
  const [record, setRecord] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(Boolean(identifier))
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    let active = true
    async function load() {
      if (!identifier) {
        setLoading(false)
        return
      }
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        setLoading(false)
        setSettingsOpen(true)
        return
      }
      try {
        let path = ''
        if (kind === 'pumps') path = `/pumps/${encodeURIComponent(identifier)}`
        else {
          const [country, code] = identifier.split('/')
          path = `/${kind}/${encodeURIComponent(country)}/${encodeURIComponent(code)}`
        }
        const response = await fetch(`${baseUrl}${path}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        if (active) setRecord(result?.data || result)
      } catch (loadError) {
        if (active) setStatus({ type: 'error', text: loadError instanceof Error ? loadError.message : 'Unable to load record.' })
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [identifier, kind])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }
    const formData = Object.fromEntries(new FormData(event.currentTarget).entries())
    const payload: Record<string, unknown> = {}
    const numericKeys = new Set([
      'price', 'nav', 'expense_ratio', 'assets_under_management', 'average_daily_volume',
      'shares_outstanding', 'bid_price', 'ask_price', 'distribution_yield',
      'management_fee', 'minimum_investment',
      'petrol_price', 'diesel_price',
    ])
    for (const [key, value] of Object.entries(formData)) {
      if (value !== '') payload[key] = numericKeys.has(key) ? Number(value) : String(value)
    }
    if (kind !== 'pumps') {
      if (kind === 'etfs') {
        payload.price_date = new Date(String(payload.price_date)).toISOString()
        if (payload.inception_date) payload.inception_date = new Date(String(payload.inception_date)).toISOString()
      } else {
        payload.nav_date = new Date(String(payload.nav_date)).toISOString()
        if (payload.inception_date) payload.inception_date = new Date(String(payload.inception_date)).toISOString()
      }
      payload.status = payload.status || 'active'
    } else {
      payload.petrol_code = String(payload.petrol_code || 'PMS').toUpperCase()
      payload.diesel_code = String(payload.diesel_code || 'AGO').toUpperCase()
      payload.petrol_unit = String(payload.petrol_unit || 'litre').toLowerCase()
      payload.diesel_unit = String(payload.diesel_unit || 'litre').toLowerCase()
      payload.currency = String(payload.currency || 'GHS').toUpperCase()
      payload.country = String(payload.country || 'Ghana')
      payload.country_code = String(payload.country_code || 'GH').toUpperCase()
    }

    try {
      let path = ''
      let method = 'POST'
      if (kind === 'pumps') {
        path = identifier ? `/pumps/${encodeURIComponent(identifier)}` : '/pumps'
        method = identifier ? 'PUT' : 'POST'
      } else {
        path = identifier
          ? `/${kind}/${encodeURIComponent(String(payload.country))}/${encodeURIComponent(String(payload.code))}`
          : `/${kind}`
        method = identifier ? 'PUT' : 'POST'
      }
      const response = await fetch(`${baseUrl}${path}`, {
        method,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      setStatus({ type: 'success', text: 'Record saved successfully.' })
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to save record.' })
    }
  }

  const title = kind === 'etfs' ? 'ETF' : kind === 'mutual-funds' ? 'Mutual Fund' : 'Pump Brand'
  const dateValue = (value: unknown) => datetimeLocalValue(typeof value === 'string' ? value : undefined)

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">{identifier ? `Edit ${title}` : `Create ${title}`}</h1>
      {loading ? <p className="market-status">Loading record…</p> : (
        <form className="admin-form" onSubmit={submit}>
          {kind === 'etfs' && (
            <>
              <section className="form-section">
                <h2>ETF details</h2>
                <div className="section-fields">
                  <Field label="Code" name="code" required defaultValue={recordValue(record || {}, 'code')} />
                  <Field label="Name" name="name" required defaultValue={recordValue(record || {}, 'name')} />
                  <Field label="Country" name="country" required defaultValue={recordValue(record || {}, 'country')} />
                  <Field label="Country code" name="country_code" defaultValue={recordValue(record || {}, 'country_code')} />
                  <Field label="Issuer" name="issuer" required defaultValue={recordValue(record || {}, 'issuer')} />
                  <Field label="Category" name="category" required defaultValue={recordValue(record || {}, 'category')} />
                  <Field label="Currency" name="currency" required defaultValue={recordValue(record || {}, 'currency')} />
                  <Field label="Exchange" name="exchange" defaultValue={recordValue(record || {}, 'exchange')} />
                  <Field label="Tracking index" name="tracking_index" defaultValue={recordValue(record || {}, 'tracking_index')} />
                  <label className="form-field"><span>Status</span><select name="status" defaultValue={String(recordValue(record || {}, 'status') || 'active')}><option value="active">Active</option><option value="closed">Closed</option><option value="suspended">Suspended</option></select></label>
                </div>
              </section>
              <section className="form-section">
                <h2>Market data</h2>
                <div className="section-fields">
                  <Field label="Price" name="price" type="number" required defaultValue={recordValue(record || {}, 'price')} />
                  <Field label="NAV" name="nav" type="number" defaultValue={recordValue(record || {}, 'nav')} />
                  <Field label="Price date" name="price_date" type="datetime-local" required defaultValue={dateValue(record?.price_date)} />
                  <Field label="Expense ratio" name="expense_ratio" type="number" defaultValue={recordValue(record || {}, 'expense_ratio')} />
                  <Field label="Assets under management" name="assets_under_management" type="number" defaultValue={recordValue(record || {}, 'assets_under_management')} />
                  <Field label="Average daily volume" name="average_daily_volume" type="number" defaultValue={recordValue(record || {}, 'average_daily_volume')} />
                  <Field label="Shares outstanding" name="shares_outstanding" type="number" defaultValue={recordValue(record || {}, 'shares_outstanding')} />
                </div>
              </section>
            </>
          )}
          {kind === 'mutual-funds' && (
            <>
              <section className="form-section">
                <h2>Fund details</h2>
                <div className="section-fields">
                  <Field label="Code" name="code" required defaultValue={recordValue(record || {}, 'code')} />
                  <Field label="Name" name="name" required defaultValue={recordValue(record || {}, 'name')} />
                  <Field label="Country" name="country" required defaultValue={recordValue(record || {}, 'country')} />
                  <Field label="Country code" name="country_code" defaultValue={recordValue(record || {}, 'country_code')} />
                  <Field label="Provider" name="provider" required defaultValue={recordValue(record || {}, 'provider')} />
                  <Field label="Category" name="category" required defaultValue={recordValue(record || {}, 'category')} />
                  <Field label="Fund type" name="fund_type" defaultValue={recordValue(record || {}, 'fund_type')} />
                  <Field label="Currency" name="currency" required defaultValue={recordValue(record || {}, 'currency')} />
                  <label className="form-field"><span>Status</span><select name="status" defaultValue={String(recordValue(record || {}, 'status') || 'active')}><option value="active">Active</option><option value="closed">Closed</option><option value="suspended">Suspended</option></select></label>
                </div>
              </section>
              <section className="form-section">
                <h2>Fund data</h2>
                <div className="section-fields">
                  <Field label="NAV" name="nav" type="number" required defaultValue={recordValue(record || {}, 'nav')} />
                  <Field label="NAV date" name="nav_date" type="datetime-local" required defaultValue={dateValue(record?.nav_date)} />
                  <Field label="Expense ratio" name="expense_ratio" type="number" defaultValue={recordValue(record || {}, 'expense_ratio')} />
                  <Field label="Management fee" name="management_fee" type="number" defaultValue={recordValue(record || {}, 'management_fee')} />
                  <Field label="Assets under management" name="assets_under_management" type="number" defaultValue={recordValue(record || {}, 'assets_under_management')} />
                  <Field label="Minimum investment" name="minimum_investment" type="number" defaultValue={recordValue(record || {}, 'minimum_investment')} />
                </div>
              </section>
            </>
          )}
          {kind === 'pumps' && (
            <>
              <section className="form-section">
                <h2>Pump details</h2>
                <div className="section-fields">
                  <Field label="Code" name="code" required defaultValue={recordValue(record || {}, 'code')} />
                  <Field label="Brand code" name="brand_code" required defaultValue={recordValue(record || {}, 'brand_code')} />
                  <Field label="Brand" name="brand" required defaultValue={recordValue(record || {}, 'brand')} />
                  <Field label="Country" name="country" defaultValue={recordValue(record || {}, 'country') || 'Ghana'} />
                  <Field label="Country code" name="country_code" defaultValue={recordValue(record || {}, 'country_code') || 'GH'} />
                  <Field label="Region" name="region" defaultValue={recordValue(record || {}, 'region')} />
                  <Field label="Currency" name="currency" required defaultValue={recordValue(record || {}, 'currency') || 'GHS'} />
                </div>
              </section>
              <section className="form-section">
                <h2>Fuel prices</h2>
                <div className="section-fields">
                  <Field label="Petrol code" name="petrol_code" required defaultValue={recordValue(record || {}, 'petrol_code') || 'PMS'} />
                  <Field label="Petrol price" name="petrol_price" type="number" required defaultValue={recordValue(record || {}, 'petrol_price')} />
                  <Field label="Petrol unit" name="petrol_unit" required defaultValue={recordValue(record || {}, 'petrol_unit') || 'litre'} />
                  <Field label="Diesel code" name="diesel_code" required defaultValue={recordValue(record || {}, 'diesel_code') || 'AGO'} />
                  <Field label="Diesel price" name="diesel_price" type="number" required defaultValue={recordValue(record || {}, 'diesel_price')} />
                  <Field label="Diesel unit" name="diesel_unit" required defaultValue={recordValue(record || {}, 'diesel_unit') || 'litre'} />
                </div>
              </section>
            </>
          )}
          {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => navigate(`/list/${kind}`)}>Cancel</button>
            <button className="primary-button" type="submit">{identifier ? 'Update' : 'Create'} {title}</button>
          </div>
        </form>
      )}
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function ContributeForm({ categorySlug, itemSlug }: { categorySlug: string; itemSlug: string }) {
  const category = categories.find((item) => item.slug === categorySlug)
  const item = categoryItems[categorySlug]?.find((entry) => entry.slug === itemSlug)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    const form = event.currentTarget
    const credentials = localStorage.getItem('marketsApiKey')?.trim()
    if (!credentials) {
      setStatus({ type: 'error', text: 'Add an admin API key or JWT before publishing.' })
      setSettingsOpen(true)
      return
    }

    const data = Object.fromEntries(new FormData(form).entries())
    const endpointMap: Record<string, string> = {
      forex: '/forex/pairs',
      stocks: '/equities',
      crypto: '/crypto',
      indices: '/indices',
      commodities: '/commodities',
      events: '/events',
      economic: '/economic-indicators',
      local: '/economic-data',
      etf: '/etfs',
      'mutual-funds': '/mutual-funds',
      pumps: '/pumps',
    }
    const baseUrl = (localStorage.getItem('marketsApiUrl') || import.meta.env.VITE_API_BASE_URL || 'https://28-markets-api.onrender.com/api/v1').replace(/\/$/, '')
    const endpoint = `${baseUrl}${endpointMap[categorySlug] || `/${categorySlug}`}`

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': credentials,
        },
        body: JSON.stringify({
          ...data,
          category: categorySlug,
          category_item: itemSlug,
        }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      }
      setStatus({ type: 'success', text: 'Data published successfully.' })
      form.reset()
    } catch (error) {
      setStatus({ type: 'error', text: error instanceof Error ? error.message : 'Unable to publish data.' })
    }
  }

  if (!category || !item) return <HomePage />

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">{item.title}</h1>

      <form className="admin-form" onSubmit={submit}>
        <section className="form-section">
          <h2>Details</h2>
          <div className="section-fields">
            <Field label="Title" name="title" placeholder="Enter a clear market title" required />
            <Field label="Code / Symbol" name="symbol" placeholder="e.g. GSE-CI or USDGHS" required />
            <Field label="Country" name="country" placeholder="e.g. Ghana" />
            <Field label="Currency" name="currency" placeholder="e.g. GHS" />
            <Field label="Category" name="category_name" options={[category.title]} required />
          </div>
        </section>

        <section className="form-section">
          <h2>Market data</h2>
          <div className="section-fields">
            <Field label="Value" name="value" placeholder="e.g. 2,450.35" />
            {categorySlug !== 'indices' && (
              <Field label="Change" name="change" placeholder="e.g. 12.40" />
            )}
            {categorySlug !== 'indices' && (
              <Field label="Change (%)" name="change_percent" placeholder="e.g. 1.25" />
            )}
            <Field label="Unit" name="unit" placeholder="e.g. GHS, points, index" />
            <Field label="Observation date" name="observed_at" type="date" required />
            <Field label="Source" name="source" placeholder="e.g. Bank of Ghana" required />
          </div>
        </section>

        <section className="form-section form-section--wide">
          <h2>Description</h2>
          <textarea name="description" placeholder="Describe the data point, methodology, and context." />
        </section>

        <section className="form-section form-section--wide">
          <h2>Reference</h2>
          <div className="section-fields section-fields--one">
            <Field label="Source URL" name="source_url" type="url" placeholder="https://example.com/reference" />
            <label className="form-field">
              <span>Notes</span>
              <textarea name="notes" placeholder="Add any publication or verification notes." />
            </label>
          </div>
        </section>

        <section className="form-section form-section--feature">
          <h2>Publish</h2>
          <div className="publish-options">
            <label><input type="checkbox" name="featured" value="true" /> <span>Featured market data</span></label>
            <label><input type="checkbox" name="publish_immediately" value="true" defaultChecked /> <span>Publish immediately</span></label>
          </div>
        </section>

        {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={() => navigate(`/category/${categorySlug}`)}>Cancel</button>
          <button className="primary-button" type="submit">Publish data</button>
        </div>
      </form>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

export default function App() {
  const path = useHashPath()
  const parts = path.split('/').filter(Boolean)

  if (parts[0] === 'category' && parts[1] === 'events') {
    return <EventsRouteRedirect />
  }
  if (parts[0] === 'category' && ['etf', 'mutual-funds', 'pumps'].includes(parts[1])) {
    const kind = parts[1] === 'etf' ? 'etfs' : parts[1]
    return <EventsRouteRedirect destination={`/list/${kind}`} />
  }
  if (parts[0] === 'category' && parts[1]) return <CategoryPage slug={parts[1]} />
  if (parts[0] === 'list' && parts[1] === 'forex' && parts[2]) {
    return <ForexListPage itemSlug={parts[2]} />
  }
  if (parts[0] === 'update' && parts[1] === 'forex' && parts[2] && parts[3]) {
    return <ForexUpdateForm itemSlug={parts[2]} identifier={decodeURIComponent(parts[3])} />
  }
  if (parts[0] === 'list' && parts[1] === 'crypto') {
    return <CryptoListPage />
  }
  if (parts[0] === 'update' && parts[1] === 'crypto' && parts[2]) {
    return <CryptoUpdateForm symbol={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'list' && parts[1] === 'commodities') {
    return <CommodityListPage />
  }
  if (parts[0] === 'update' && parts[1] === 'commodity' && parts[2]) {
    return <CommodityUpdateForm code={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'list' && parts[1] === 'events') {
    return <EventsListPage />
  }
  if (parts[0] === 'event' && parts[1] === 'create') {
    return <EventCreatePage />
  }
  if (parts[0] === 'event' && parts[1] === 'edit' && parts[2]) {
    return <EventEditPage code={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'list' && ['etfs', 'mutual-funds', 'pumps'].includes(parts[1])) {
    return <ApiResourceList kind={parts[1] as 'etfs' | 'mutual-funds' | 'pumps'} />
  }
  if (parts[0] === 'create' && ['etfs', 'mutual-funds', 'pumps'].includes(parts[1])) {
    return <FundPumpForm kind={parts[1] as 'etfs' | 'mutual-funds' | 'pumps'} />
  }
  if (parts[0] === 'edit' && ['etfs', 'mutual-funds', 'pumps'].includes(parts[1]) && parts[2]) {
    return <FundPumpForm kind={parts[1] as 'etfs' | 'mutual-funds' | 'pumps'} identifier={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'contribute' && parts[1] && parts[2]) {
    return <ContributeForm categorySlug={parts[1]} itemSlug={parts[2]} />
  }
  return <HomePage />
}
