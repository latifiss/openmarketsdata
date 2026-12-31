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
  { slug: 'bonds', title: 'Bonds', description: 'Manage sovereign and corporate bond yields, coupons, maturities, prices, and market observations.', icon: '/assets/flags/Name=United States.svg' },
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
    { slug: 'economic-data', title: 'Economic Indicators', description: 'Manage GDP, inflation, interest rates, debt, trade, revenue, spending, and fiscal indicators.', icon: '/assets/home/economy.svg' },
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
    { slug: 'ghana-economic-observations', title: 'Ghana Economic Observations', description: 'Publish Ghana-focused observations across sectors, institutions, regions, metrics, and observatories.', icon: '/assets/forex/ghana.svg' },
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

type ThemePreference = 'system' | 'light' | 'dark'

function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(() => {
    const saved = localStorage.getItem('openmarkets-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  })

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      const resolved = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference
      document.documentElement.dataset.theme = resolved
      document.documentElement.style.colorScheme = resolved
    }
    applyTheme()
    localStorage.setItem('openmarkets-theme', preference)
    media.addEventListener('change', applyTheme)
    return () => media.removeEventListener('change', applyTheme)
  }, [preference])

  return { preference, setPreference }
}

function useFormDraftPersistence(route: string) {
  useEffect(() => {
    const key = `openmarkets-form-draft:${route}`
    let form: HTMLFormElement | null = null
    let restoreTimer = 0

    const getDraft = (): Record<string, unknown> => {
      try {
        return JSON.parse(localStorage.getItem(key) || '{}') as Record<string, unknown>
      } catch {
        return {}
      }
    }

    const saveDraft = () => {
      if (!form) return
      const draft: Record<string, unknown> = {}
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[name]').forEach((field) => {
        if (field instanceof HTMLInputElement && (field.type === 'checkbox' || field.type === 'radio')) {
          draft[field.name] = field.checked
        } else {
          draft[field.name] = field.value
        }
      })
      localStorage.setItem(key, JSON.stringify(draft))
    }

    const restoreDraft = () => {
      form = document.querySelector('.admin-form') as HTMLFormElement | null
      if (!form) return
      const draft = getDraft()
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[name]').forEach((field) => {
        const value = draft[field.name]
        if (value === undefined) return
        if (field instanceof HTMLInputElement && (field.type === 'checkbox' || field.type === 'radio')) {
          field.checked = Boolean(value)
        } else {
          field.value = String(value)
          field.dispatchEvent(new Event('change', { bubbles: true }))
        }
      })
      saveDraft()
    }

    restoreTimer = window.setTimeout(restoreDraft, 0)
    document.addEventListener('input', saveDraft, true)
    document.addEventListener('change', saveDraft, true)

    const observer = new MutationObserver(() => {
      if (document.querySelector('.admin-form .form-status--success')) {
        localStorage.removeItem(key)
      }
    })
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })

    return () => {
      window.clearTimeout(restoreTimer)
      document.removeEventListener('input', saveDraft, true)
      document.removeEventListener('change', saveDraft, true)
      observer.disconnect()
    }
  }, [route])
}

function EventsRouteRedirect({ destination = '/list/events' }: { destination?: string }) {
  useEffect(() => {
    navigate(destination)
  }, [destination])
  return null
}

function SiteFooter() {
  const { preference, setPreference } = useTheme()
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="copyright">© Copyright 2026 Open Markets Data</p>
        <p className="footer-links">Terms of use · Cookie policy · Privacy policy · Transparency statement</p>
        <p className="disclaimer">
          The use of automatic services (robots, crawler, index engine) as well as other methods for systematic
          or regular use is not permitted.
        </p>
        <div className="theme-control" aria-label="Theme preference">
          <span>Theme</span>
          <div className="theme-options">
            {(['system', 'light', 'dark'] as ThemePreference[]).map((option) => (
              <button
                type="button"
                key={option}
                className={preference === option ? 'active' : ''}
                aria-pressed={preference === option}
                onClick={() => setPreference(option)}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function BrandHeader({ back }: { back?: boolean }) {
  return (
    <header className="brand-header">
      {back && (
        <button
          className="back-button"
          type="button"
          onClick={() => window.history.length > 1 ? window.history.back() : navigate('/')}
          aria-label="Back"
        >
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
                      : category.slug === 'economic'
                        ? '/list/economic'
                        : category.slug === 'local'
                          ? '/list/local'
                          : category.slug === 'bonds'
                            ? '/bonds/terms'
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
                      : slug === 'stocks'
                        ? `/stocks/country/${item.slug}`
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
    ? (credential.startsWith('ey') || credential.split('.').length === 3
      ? { Authorization: `Bearer ${credential}` }
      : { 'X-API-Key': credential })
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
    CHF: 'Switzerland',
    NZD: 'New Zealand',
    XAF: 'IvoryCoast',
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
          const flagCode = interbank
            ? record.to_code || record.from_code
            : itemSlug === 'ghana-cedi-pairs'
              ? record.from_code
              : record.from_code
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

const economicIndicatorTypes = [
  { slug: 'gdp-growth-quarterly', title: 'GDP Growth Quarterly' },
  { slug: 'gdp-growth-annual', title: 'GDP Growth Annual' },
  { slug: 'government-gdp-value', title: 'Government GDP Value' },
  { slug: 'interest-rate', title: 'Interest Rate' },
  { slug: 'inflation-rate', title: 'Inflation Rate' },
  { slug: 'unemployment-rate', title: 'Unemployment Rate' },
  { slug: 'balance-of-trade', title: 'Balance of Trade' },
  { slug: 'government-debt-to-gdp', title: 'Government Debt to GDP' },
  { slug: 'government-debt-value', title: 'Government Debt Value' },
  { slug: 'government-budget-value', title: 'Government Budget Value' },
  { slug: 'government-revenues', title: 'Government Revenues' },
  { slug: 'fiscal-expenditure', title: 'Fiscal Expenditure' },
  { slug: 'government-spending', title: 'Government Spending' },
] as const

function EconomicTypesPage() {
  return (
    <main className="page">
      <BrandHeader back />
      <h1 className="page-title category-title">Economic Indicators</h1>
      <div className="category-grid">
        {economicIndicatorTypes.map((indicator) => (
          <button
            className="category-card"
            type="button"
            key={indicator.slug}
            onClick={() => navigate(`/list/economic/${indicator.slug}`)}
          >
            <span className="card-copy">
              <strong>{indicator.title}</strong>
              <span>Manage country values, observations, targets, and source data.</span>
              <small>API resource</small>
            </span>
          </button>
        ))}
      </div>
      <SiteFooter />
    </main>
  )
}

function EconomicResourceList({ type }: { type: string }) {
  const indicator = economicIndicatorTypes.find((item) => item.slug === type) || economicIndicatorTypes[0]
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
      try {
        const response = await fetch(`${baseUrl}/economic-indicators/${indicator.slug}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        const data = Array.isArray(result?.data) ? result.data : []
        if (active) setRecords(data)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load economic indicators.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [indicator])

  return (
    <main className="page">
      <BrandHeader back />
      <div className="list-toolbar">
        <button className="settings-button list-settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
        <button className="primary-button create-event-button" type="button" onClick={() => navigate(`/economic/create/${indicator.slug}`)}>Create record</button>
      </div>
      <h1 className="page-title category-title">{indicator.title}</h1>
      <div className="category-grid">
        {loading && <p className="market-status">Loading records…</p>}
        {!loading && error && <p className="market-status market-status--error">{error}</p>}
        {!loading && !error && records.length === 0 && <p className="market-status">No records found.</p>}
        {records.map((record) => {
          const id = String(recordValue(record, '_id') || '')
          const country = String(recordValue(record, 'country') || 'Country')
          const value = recordValue(record, 'current_value')
            || recordValue(record, 'current_balance')
            || recordValue(record, 'current_month')
            || 'Value'
          return (
            <button
              className="category-card"
              type="button"
              key={id}
              onClick={() => navigate(`/economic/edit/${indicator.slug}/${encodeURIComponent(id)}`)}
            >
              <span className="card-copy">
                <strong>{country}</strong>
                <span>{String(value)}</span>
                <small>{recordValue(record, 'year') || recordValue(record, 'quarter') || 'Economic indicator'}</small>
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

function EconomicForm({ type, record }: { type: string; record?: Record<string, unknown> | null }) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const indicator = economicIndicatorTypes.find((item) => item.slug === type) || economicIndicatorTypes[0]

  async function submit(eventForm: FormEvent<HTMLFormElement>) {
    eventForm.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }
    const formData = Object.fromEntries(new FormData(eventForm.currentTarget).entries())
    const payload: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(formData)) {
      if (value === '') continue
      const numericKeys = [
        'current_value', 'previous_value', 'forecast', 'target_min', 'target_max',
        'year', 'quarter', 'current_year', 'target_range_min', 'target_range_max',
        'target', 'current_balance', 'previous_balance', 'exports_value', 'imports_value',
        'gdp_value', 'total_debt_value', 'revenue_value', 'expenditure_value',
      ]
      payload[key] = numericKeys.includes(key) ? Number(value) : String(value)
    }
    const dateKeys = ['effective_date', 'next_meeting_date']
    for (const key of dateKeys) {
      if (payload[key]) payload[key] = new Date(String(payload[key])).toISOString()
    }

    try {
      const id = record ? String(recordValue(record, '_id')) : ''
      const path = id
        ? `/economic-indicators/${indicator.slug}/${encodeURIComponent(id)}`
        : `/economic-indicators/${indicator.slug}`
      const response = await fetch(`${baseUrl}${path}`, {
        method: id ? 'PUT' : 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      setStatus({ type: 'success', text: id ? 'Economic indicator updated.' : 'Economic indicator created.' })
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to save indicator.' })
    }
  }

  const valueFields = () => {
    if (indicator.slug === 'balance-of-trade') {
      return (
        <>
          <Field label="Current balance" name="current_balance" type="number" required defaultValue={recordValue(record || {}, 'current_balance')} />
          <Field label="Previous balance" name="previous_balance" type="number" defaultValue={recordValue(record || {}, 'previous_balance')} />
          <Field label="Exports value" name="exports_value" type="number" required defaultValue={recordValue(record || {}, 'exports_value')} />
          <Field label="Imports value" name="imports_value" type="number" required defaultValue={recordValue(record || {}, 'imports_value')} />
          <Field label="Currency" name="currency" required defaultValue={recordValue(record || {}, 'currency') || 'GHS'} />
        </>
      )
    }
    if (indicator.slug === 'government-budget-value') {
      return (
        <>
          <Field label="Current value" name="current_value" type="number" required defaultValue={recordValue(record || {}, 'current_value')} />
          <Field label="Revenue value" name="revenue_value" type="number" required defaultValue={recordValue(record || {}, 'revenue_value')} />
          <Field label="Expenditure value" name="expenditure_value" type="number" required defaultValue={recordValue(record || {}, 'expenditure_value')} />
          <Field label="Currency" name="currency" required defaultValue={recordValue(record || {}, 'currency') || 'GHS'} />
        </>
      )
    }
    if (indicator.slug === 'government-debt-to-gdp') {
      return (
        <>
          <Field label="Current value" name="current_value" type="number" required defaultValue={recordValue(record || {}, 'current_value')} />
          <Field label="GDP value" name="gdp_value" type="number" required defaultValue={recordValue(record || {}, 'gdp_value')} />
          <Field label="Total debt value" name="total_debt_value" type="number" required defaultValue={recordValue(record || {}, 'total_debt_value')} />
          <Field label="Target maximum" name="target_max" type="number" required defaultValue={recordValue(record || {}, 'target_max')} />
        </>
      )
    }
    if (indicator.slug === 'government-debt-value') {
      return (
        <>
          <Field label="Current value" name="current_value" type="number" required defaultValue={recordValue(record || {}, 'current_value')} />
          <Field label="Current month" name="current_month" defaultValue={recordValue(record || {}, 'current_month')} />
          <Field label="Current year" name="current_year" type="number" required defaultValue={recordValue(record || {}, 'current_year')} />
        </>
      )
    }
    if (indicator.slug === 'interest-rate') {
      return (
        <>
          <Field label="Current value" name="current_value" type="number" required defaultValue={recordValue(record || {}, 'current_value')} />
          <Field label="Previous value" name="previous_value" type="number" defaultValue={recordValue(record || {}, 'previous_value')} />
          <Field label="Effective date" name="effective_date" type="datetime-local" required defaultValue={datetimeLocalValue(String(recordValue(record || {}, 'effective_date') || '') || undefined)} />
          <Field label="Target minimum" name="target_range_min" type="number" required defaultValue={recordValue(record || {}, 'target_range_min')} />
          <Field label="Target maximum" name="target_range_max" type="number" required defaultValue={recordValue(record || {}, 'target_range_max')} />
        </>
      )
    }
    if (indicator.slug === 'inflation-rate') {
      return (
        <>
          <Field label="Current value" name="current_value" type="number" required defaultValue={recordValue(record || {}, 'current_value')} />
          <Field label="Previous value" name="previous_value" type="number" defaultValue={recordValue(record || {}, 'previous_value')} />
          <Field label="Month" name="month" defaultValue={recordValue(record || {}, 'month')} />
          <Field label="Year" name="year" type="number" required defaultValue={recordValue(record || {}, 'year')} />
          <Field label="Forecast" name="forecast" type="number" defaultValue={recordValue(record || {}, 'forecast')} />
          <Field label="Target minimum" name="target_range_min" type="number" required defaultValue={recordValue(record || {}, 'target_range_min')} />
          <Field label="Target maximum" name="target_range_max" type="number" required defaultValue={recordValue(record || {}, 'target_range_max')} />
        </>
      )
    }
    return (
      <>
        <Field label="Current value" name="current_value" type="number" required defaultValue={recordValue(record || {}, 'current_value')} />
        <Field label="Previous value" name="previous_value" type="number" defaultValue={recordValue(record || {}, 'previous_value')} />
        {indicator.slug.includes('government') || indicator.slug.includes('fiscal') ? (
          <>
            <Field label="Month" name="month" defaultValue={recordValue(record || {}, 'month')} />
            <Field label="Year" name="year" type="number" defaultValue={recordValue(record || {}, 'year')} />
          </>
        ) : null}
        <Field label="Currency" name="currency" defaultValue={recordValue(record || {}, 'currency')} />
      </>
    )
  }

  return (
    <form className="admin-form" onSubmit={submit}>
      <section className="form-section">
        <h2>{indicator.title}</h2>
        <div className="section-fields">
          <Field label="Country" name="country" required defaultValue={recordValue(record || {}, 'country') || 'Ghana'} />
          <Field label="Country code" name="country_code" defaultValue={recordValue(record || {}, 'country_code') || 'GH'} />
          <Field label="Region" name="region" defaultValue={recordValue(record || {}, 'region')} />
          <Field label="Source" name="source" defaultValue={recordValue(record || {}, 'source')} />
          {valueFields()}
        </div>
      </section>
      {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
      <div className="form-actions">
        <button className="secondary-button" type="button" onClick={() => navigate(`/list/economic/${type}`)}>Cancel</button>
        <button className="primary-button" type="submit">{record ? 'Update' : 'Create'} record</button>
      </div>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </form>
  )
}

function EconomicCreatePage({ type }: { type: string }) {
  const indicator = economicIndicatorTypes.find((item) => item.slug === type) || economicIndicatorTypes[0]
  return (
    <main className="page form-page">
      <BrandHeader back />
      <h1 className="page-title form-title">Create {indicator.title}</h1>
      <EconomicForm type={type} />
    </main>
  )
}

function EconomicEditPage({ type, id }: { type: string; id: string }) {
  const indicator = economicIndicatorTypes.find((item) => item.slug === type) || economicIndicatorTypes[0]
  const [record, setRecord] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        setLoading(false)
        setError('API credentials are required.')
        return
      }
      try {
        const response = await fetch(`${baseUrl}/economic-indicators/${indicator.slug}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        const records = Array.isArray(result?.data) ? result.data : []
        const found = records.find((item: Record<string, unknown>) => String(recordValue(item, '_id')) === id)
        if (active) setRecord(found || null)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load indicator.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [id, indicator])

  return (
    <main className="page form-page">
      <BrandHeader back />
      <h1 className="page-title form-title">Edit {indicator.title}</h1>
      {loading && <p className="market-status">Loading record…</p>}
      {!loading && error && <p className="market-status market-status--error">{error}</p>}
      {!loading && !error && <EconomicForm type={type} record={record} />}
    </main>
  )
}

const economicSectors = [
  'minerals-precious-metals',
  'agriculture-cash-crops',
  'energy-utilities',
  'fixed-income-fx-banking',
  'ports-trade-payments',
  'macroeconomic-inflation',
  'monetary-fiscal-external',
] as const

function LocalObservationsList() {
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
      try {
        const response = await fetch(`${baseUrl}/economic-data/observations?limit=100`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        const data = Array.isArray(result?.data) ? result.data : []
        if (active) setRecords(data)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load observations.')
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
        <button className="primary-button create-event-button" type="button" onClick={() => navigate('/local/create')}>Create observation</button>
      </div>
      <h1 className="page-title category-title">Ghana Economic Observations</h1>
      <div className="category-grid">
        {loading && <p className="market-status">Loading observations…</p>}
        {!loading && error && <p className="market-status market-status--error">{error}</p>}
        {!loading && !error && records.length === 0 && <p className="market-status">No observations found.</p>}
        {records.map((record) => {
          const id = String(recordValue(record, '_id'))
          return (
            <button
              className="category-card"
              type="button"
              key={id}
              onClick={() => navigate(`/local/edit/${encodeURIComponent(id)}`)}
            >
              <span className="card-copy">
                <strong>{String(recordValue(record, 'metric') || recordValue(record, 'indicator') || 'Observation')}</strong>
                <span>{String(recordValue(record, 'institution') || 'Institution')} · {String(recordValue(record, 'sector') || 'Sector')}</span>
                <small>{formatEventDate(typeof record.observed_at === 'string' ? record.observed_at : undefined)}</small>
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

function LocalObservationForm({ record }: { record?: Record<string, unknown> | null }) {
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
    const payload: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(formData)) {
      if (value === '') continue
      if (key === 'value') payload[key] = Number(value)
      else if (key === 'observed_at') payload[key] = new Date(String(value)).toISOString()
      else payload[key] = String(value)
    }
    try {
      const valuesText = String(formData.values || '').trim()
      if (valuesText) payload.values = JSON.parse(valuesText)
      const metadataText = String(formData.metadata || '').trim()
      if (metadataText) payload.metadata = JSON.parse(metadataText)
    } catch {
      setStatus({ type: 'error', text: 'Values and metadata must be valid JSON objects.' })
      return
    }

    try {
      const id = record ? String(recordValue(record, '_id')) : ''
      const path = id
        ? `/economic-data/observations/${encodeURIComponent(id)}`
        : '/economic-data/observations'
      const response = await fetch(`${baseUrl}${path}`, {
        method: id ? 'PATCH' : 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      setStatus({ type: 'success', text: id ? 'Observation updated.' : 'Observation created.' })
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to save observation.' })
    }
  }

  return (
    <form className="admin-form" onSubmit={submit}>
      <section className="form-section">
        <h2>Observation details</h2>
        <div className="section-fields">
          <Field label="Country" name="country" required defaultValue={recordValue(record || {}, 'country') || 'Ghana'} />
          <Field label="Country code" name="country_code" defaultValue={recordValue(record || {}, 'country_code') || 'GH'} />
          <Field label="Region" name="region" defaultValue={recordValue(record || {}, 'region')} />
          <label className="form-field">
            <span>Sector</span>
            <select name="sector" required defaultValue={String(recordValue(record || {}, 'sector') || economicSectors[0])}>
              {economicSectors.map((sector) => <option key={sector} value={sector}>{sector}</option>)}
            </select>
          </label>
          <Field label="Institution" name="institution" required defaultValue={recordValue(record || {}, 'institution')} />
          <Field label="Metric" name="metric" required defaultValue={recordValue(record || {}, 'metric')} />
          <Field label="Indicator" name="indicator" required defaultValue={recordValue(record || {}, 'indicator')} />
        </div>
      </section>
      <section className="form-section">
        <h2>Measurement</h2>
        <div className="section-fields">
          <Field label="Value" name="value" type="number" defaultValue={recordValue(record || {}, 'value')} />
          <label className="form-field"><span>Values (JSON)</span><textarea name="values" defaultValue={record?.values ? JSON.stringify(record.values, null, 2) : '{}'} /></label>
          <Field label="Unit" name="unit" defaultValue={recordValue(record || {}, 'unit')} />
          <Field label="Currency" name="currency" defaultValue={recordValue(record || {}, 'currency') || 'GHS'} />
          <Field label="Location" name="location" defaultValue={recordValue(record || {}, 'location')} />
          <Field label="Grade" name="grade" defaultValue={recordValue(record || {}, 'grade')} />
          <Field label="Period" name="period" defaultValue={recordValue(record || {}, 'period')} />
          <Field label="Frequency" name="frequency" defaultValue={recordValue(record || {}, 'frequency')} />
          <Field label="Observed at" name="observed_at" type="datetime-local" required defaultValue={datetimeLocalValue(typeof record?.observed_at === 'string' ? record.observed_at : undefined)} />
        </div>
      </section>
      <section className="form-section">
        <h2>Source and notes</h2>
        <div className="section-fields">
          <Field label="Source" name="source" defaultValue={recordValue(record || {}, 'source')} />
          <Field label="Source URL" name="source_url" type="url" defaultValue={recordValue(record || {}, 'source_url')} />
          <label className="form-field"><span>Metadata (JSON)</span><textarea name="metadata" defaultValue={record?.metadata ? JSON.stringify(record.metadata, null, 2) : '{}'} /></label>
          <label className="form-field"><span>Notes</span><textarea name="notes" defaultValue={recordValue(record || {}, 'notes')} /></label>
        </div>
      </section>
      {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
      <div className="form-actions">
        <button className="secondary-button" type="button" onClick={() => navigate('/list/local')}>Cancel</button>
        <button className="primary-button" type="submit">{record ? 'Update' : 'Create'} observation</button>
      </div>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </form>
  )
}

function LocalCreatePage() {
  return (
    <main className="page form-page">
      <BrandHeader back />
      <h1 className="page-title form-title">Create Economic Observation</h1>
      <LocalObservationForm />
    </main>
  )
}

function LocalEditPage({ id }: { id: string }) {
  const [record, setRecord] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        setLoading(false)
        setError('API credentials are required.')
        return
      }
      try {
        const response = await fetch(`${baseUrl}/economic-data/observations/${encodeURIComponent(id)}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        if (active) setRecord(result?.data || result)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load observation.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [id])

  return (
    <main className="page form-page">
      <BrandHeader back />
      <h1 className="page-title form-title">Edit Economic Observation</h1>
      {loading && <p className="market-status">Loading observation…</p>}
      {!loading && error && <p className="market-status market-status--error">{error}</p>}
      {!loading && !error && <LocalObservationForm record={record} />}
    </main>
  )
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

const bondTerms = [
  { term: '91D', title: '3 Months' },
  { term: '182D', title: '6 Months' },
  { term: '9M', title: '9 Months' },
  { term: '1Y', title: '1 Year' },
  { term: '2Y', title: '2 Years' },
  { term: '3Y', title: '3 Years' },
  { term: '5Y', title: '5 Years' },
  { term: '7Y', title: '7 Years' },
  { term: '10Y', title: '10 Years' },
  { term: '20Y', title: '20 Years' },
  { term: '30Y', title: '30 Years' },
  { term: '40Y', title: '40 Years' },
] as const

type BondRecord = Record<string, unknown> & {
  _id?: string
  code?: string
  name?: string
  country?: string
  country_code?: string
  issuer?: string
  category?: string
  yield?: number
  price?: number | null
  coupon?: number | null
  maturity_date?: string | null
  term_to_maturity?: string
}

function BondTermsPage() {
  return (
    <main className="page">
      <BrandHeader back />
      <h1 className="page-title category-title">Contribute to Bonds</h1>
      <div className="category-grid">
        {bondTerms.map((item) => (
          <button
            className="category-card market-card"
            type="button"
            key={item.term}
            onClick={() => navigate(`/bonds/terms/${encodeURIComponent(item.term)}`)}
          >
            <span className="card-copy">
              <strong>{item.title}</strong>
              <span>Manage {item.title.toLowerCase()} bond prices, yields, coupons, and maturities.</span>
              <small>Term: {item.term}</small>
            </span>
          </button>
        ))}
      </div>
      <SiteFooter />
    </main>
  )
}

function BondListPage({ term }: { term: string }) {
  const [records, setRecords] = useState<BondRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const termTitle = bondTerms.find((item) => item.term === term)?.title || term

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
        const response = await fetch(`${baseUrl}/bonds?term=${encodeURIComponent(term)}&limit=500`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        const data = Array.isArray(result?.data) ? result.data : []
        if (active) setRecords(data)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load bonds.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [term])

  return (
    <main className="page">
      <BrandHeader back />
      <div className="list-toolbar">
        <button className="settings-button list-settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
        <button className="primary-button create-event-button" type="button" onClick={() => navigate(`/bonds/create/${encodeURIComponent(term)}`)}>Create bond</button>
      </div>
      <h1 className="page-title category-title">{termTitle} Bonds</h1>
      <div className="category-grid">
        {loading && <p className="market-status">Loading bonds…</p>}
        {!loading && error && <p className="market-status market-status--error">{error}</p>}
        {!loading && !error && records.length === 0 && <p className="market-status">No bonds found for {termTitle}.</p>}
        {records.map((bond) => (
          <button
            className="category-card market-card"
            type="button"
            key={String(recordValue(bond, '_id') || recordValue(bond, 'code'))}
            onClick={() => navigate(`/bonds/edit/${encodeURIComponent(String(recordValue(bond, 'code')))}`)}
          >
            <span className="card-copy">
              <strong>{String(recordValue(bond, 'name') || recordValue(bond, 'code') || 'Bond')}</strong>
              <span>{recordValue(bond, 'issuer') || 'Issuer'} · Yield {recordValue(bond, 'yield') ?? '—'}%</span>
              <small>{recordValue(bond, 'country') || 'Country'} · {term}</small>
            </span>
            <img className="category-art category-art--flag" src="/assets/flags/Name=United States.svg" alt="" />
          </button>
        ))}
      </div>
      <SiteFooter />
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function BondForm({ term = '', code }: { term?: string; code?: string }) {
  const [record, setRecord] = useState<BondRecord | null>(null)
  const [loading, setLoading] = useState(Boolean(code))
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const effectiveTerm = term || String(recordValue(record || {}, 'term_to_maturity') || '')
  const termTitle = bondTerms.find((item) => item.term === effectiveTerm)?.title || effectiveTerm

  useEffect(() => {
    let active = true
    async function load() {
      if (!code) {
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
        const response = await fetch(`${baseUrl}/bonds/${encodeURIComponent(code)}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        if (active) setRecord(result?.data || null)
      } catch (loadError) {
        if (active) setStatus({ type: 'error', text: loadError instanceof Error ? loadError.message : 'Unable to load bond.' })
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [code])

  async function submit(eventForm: FormEvent<HTMLFormElement>) {
    eventForm.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }
    const formData = Object.fromEntries(new FormData(eventForm.currentTarget).entries())
    const payload: Record<string, unknown> = {
      code: String(formData.code),
      name: String(formData.name),
      country: String(formData.country),
      country_code: String(formData.country_code),
      issuer: String(formData.issuer),
      category: String(formData.category),
      yield: Number(formData.yield),
      term_to_maturity: code ? String(formData.term_to_maturity) : term,
      price: formData.price === '' ? null : Number(formData.price),
      coupon: formData.coupon === '' ? null : Number(formData.coupon),
      maturity_date: formData.maturity_date ? new Date(String(formData.maturity_date)).toISOString() : null,
    }

    try {
      const path = code ? `/bonds/${encodeURIComponent(code)}` : '/bonds'
      const response = await fetch(`${baseUrl}${path}`, {
        method: code ? 'PUT' : 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      setStatus({ type: 'success', text: code ? 'Bond updated successfully.' : 'Bond created successfully.' })
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to save bond.' })
    }
  }

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">{code ? 'Edit' : 'Create'} {termTitle} Bond</h1>
      {loading ? <p className="market-status">Loading bond…</p> : (
        <form className="admin-form" onSubmit={submit}>
          <section className="form-section">
            <h2>Bond details</h2>
            <div className="section-fields">
              <Field label="Code" name="code" required defaultValue={recordValue(record || {}, 'code') || `us-${term.toLowerCase()}`} />
              <Field label="Name" name="name" required defaultValue={recordValue(record || {}, 'name')} />
              <Field label="Country" name="country" required defaultValue={recordValue(record || {}, 'country') || 'United States'} />
              <Field label="Country code" name="country_code" defaultValue={recordValue(record || {}, 'country_code') || 'US'} />
              <Field label="Issuer" name="issuer" required defaultValue={recordValue(record || {}, 'issuer') || 'United States Treasury'} />
              <Field label="Category" name="category" required defaultValue={recordValue(record || {}, 'category') || 'Treasury'} />
              <Field label="Term to maturity" name="term_to_maturity" required defaultValue={recordValue(record || {}, 'term_to_maturity') || term} />
            </div>
          </section>
          <section className="form-section">
            <h2>Market data</h2>
            <div className="section-fields">
              <Field label="Yield" name="yield" type="number" required defaultValue={recordValue(record || {}, 'yield')} />
              <Field label="Price" name="price" type="number" defaultValue={recordValue(record || {}, 'price') ?? ''} />
              <Field label="Coupon" name="coupon" type="number" defaultValue={recordValue(record || {}, 'coupon') ?? ''} />
              <Field label="Maturity date" name="maturity_date" type="date" defaultValue={typeof record?.maturity_date === 'string' ? record.maturity_date.slice(0, 10) : ''} />
            </div>
          </section>
          {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => navigate(code ? '/bonds/terms' : `/bonds/terms/${encodeURIComponent(term)}`)}>Cancel</button>
            <button className="primary-button" type="submit">{code ? 'Update' : 'Create'} bond</button>
          </div>
        </form>
      )}
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

type StockRecord = Record<string, unknown> & {
  company_id?: string
  about?: Record<string, unknown>
  _id?: string
}

const stockCountries: Record<string, { title: string; code: string }> = {
  'ghana-stocks': { title: 'Ghana Stocks', code: 'GH' },
  'nigerian-stocks': { title: 'Nigerian Stocks', code: 'NG' },
  'south-african-stocks': { title: 'South African Stocks', code: 'ZA' },
  'kenyan-stocks': { title: 'Kenyan Stocks', code: 'KE' },
  'world-stocks': { title: 'World Stocks', code: 'US' },
}

function StockCountryList({ countrySlug }: { countrySlug: string }) {
  const country = stockCountries[countrySlug] || { title: 'Stocks', code: 'GH' }
  const fakeGhanaStock: StockRecord = {
    company_id: 'mtngh',
    about: {
      company_name: 'MTN Ghana',
      ticker_symbol: 'MTNGH',
      industry: 'Telecommunications',
      exchange_symbol: 'GSE',
    },
  }
  const [records, setRecords] = useState<StockRecord[]>(
    countrySlug === 'ghana-stocks' ? [fakeGhanaStock] : []
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      const { baseUrl, credential, headers } = getApiConfig()
      if (!credential) {
        if (active && countrySlug === 'ghana-stocks') setRecords([fakeGhanaStock])
        setLoading(false)
        setSettingsOpen(true)
        return
      }
      try {
        const response = await fetch(`${baseUrl}/equities/country/${encodeURIComponent(country.code)}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        let data = Array.isArray(result?.data) ? result.data : []
        if (countrySlug === 'ghana-stocks') {
          data = [fakeGhanaStock, ...data]
        }
        if (active) setRecords(data)
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load stocks.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [country.code])

  return (
    <main className="page">
      <BrandHeader back />
      <div className="list-toolbar">
        <button className="settings-button list-settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
        <button className="primary-button create-event-button" type="button" onClick={() => navigate(`/stocks/create/${countrySlug}`)}>Create stock</button>
      </div>
      <h1 className="page-title category-title">{country.title}</h1>
      <div className="category-grid">
        {loading && <p className="market-status">Loading stocks…</p>}
        {!loading && error && <p className="market-status market-status--error">{error}</p>}
        {!loading && !error && records.length === 0 && <p className="market-status">No stocks found.</p>}
        {records.map((stock) => {
          const about = typeof stock.about === 'object' && stock.about ? stock.about : {}
          const companyId = String(stock.company_id || about.unique_symbol || about.ticker_symbol || stock._id || '')
          const ticker = String(about.ticker_symbol || '')
          const name = String(about.company_name || ticker || 'Stock')
          return (
            <button
              className="category-card market-card"
              type="button"
              key={companyId}
              onClick={() => navigate(`/stocks/company/${encodeURIComponent(companyId)}/${countrySlug}`)}
            >
              <span className="card-copy">
                <strong>{name}</strong>
                <span>{ticker} · {String(about.industry || 'Listed company')}</span>
                <small>{String(about.exchange_symbol || 'Exchange')}</small>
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

function StockCreateForm({ countrySlug }: { countrySlug: string }) {
  const country = stockCountries[countrySlug] || { title: 'Stocks', code: 'GH' }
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
    const ticker = String(formData.ticker_symbol).trim().toUpperCase()
    const companyId = String(formData.company_id).trim() || ticker.toLowerCase()
    const payload = {
      company_id: companyId,
      about: {
        company_name: String(formData.company_name),
        slug: String(formData.slug || companyId),
        year_founded: String(formData.year_founded),
        industry: String(formData.industry),
        isin_symbol: String(formData.isin_symbol || '') || undefined,
        website: String(formData.website || '') || undefined,
        headquaters: String(formData.headquaters),
        exchange_symbol: String(formData.exchange_symbol),
        ticker_symbol: ticker,
        unique_symbol: String(formData.unique_symbol || ticker),
        company_description: String(formData.company_description),
        number_of_employees: String(formData.number_of_employees || '') || undefined,
        country: String(formData.country),
        country_code: String(formData.country_code).toUpperCase(),
        currency: String(formData.currency).toUpperCase(),
        chief_executive_officer: String(formData.chief_executive_officer || '') || undefined,
      },
      shares: {
        exchange_listed_name: String(formData.exchange_listed_name || '') || undefined,
        exchange_code: String(formData.exchange_code || '') || undefined,
        exchange_slug: String(formData.exchange_slug || '') || undefined,
        date_listed: String(formData.date_listed || '') || undefined,
        authorized_shares: String(formData.authorized_shares || '') || undefined,
        issued_shares: String(formData.issued_shares || '') || undefined,
      },
    }
    try {
      const response = await fetch(`${baseUrl}/equities/profiles`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      setStatus({ type: 'success', text: `${ticker} stock created successfully.` })
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to create stock.' })
    }
  }

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">Create {country.title}</h1>
      <form className="admin-form" onSubmit={submit}>
        <section className="form-section">
          <h2>Basic information</h2>
          <div className="section-fields">
            <Field label="Company ID" name="company_id" required placeholder="e.g. mtngh" />
            <Field label="Company name" name="company_name" required placeholder="MTN Ghana" />
            <Field label="Ticker symbol" name="ticker_symbol" required placeholder="MTNGH" />
            <Field label="Unique symbol" name="unique_symbol" placeholder="MTN:GSE" />
            <Field label="Slug" name="slug" placeholder="mtn-ghana" />
            <Field label="Industry" name="industry" required placeholder="Telecommunications" />
            <Field label="Country" name="country" required defaultValue={country.title.replace(' Stocks', '')} />
            <Field label="Country code" name="country_code" required defaultValue={country.code} />
            <Field label="Currency" name="currency" required defaultValue={country.code === 'GH' ? 'GHS' : country.code === 'NG' ? 'NGN' : country.code === 'ZA' ? 'ZAR' : country.code === 'KE' ? 'KES' : 'USD'} />
            <Field label="Exchange symbol" name="exchange_symbol" required defaultValue={country.code === 'GH' ? 'GSE' : country.code === 'NG' ? 'NGX' : country.code === 'ZA' ? 'JSE' : country.code === 'KE' ? 'NSE' : 'NYSE'} />
            <Field label="Headquarters" name="headquaters" required placeholder="Accra" />
            <Field label="Year founded" name="year_founded" placeholder="1996" />
            <Field label="Website" name="website" type="url" placeholder="https://example.com" />
            <Field label="CEO" name="chief_executive_officer" />
            <Field label="ISIN" name="isin_symbol" />
            <Field label="Employees" name="number_of_employees" />
          </div>
        </section>
        <section className="form-section form-section--wide">
          <h2>Description</h2>
          <textarea name="company_description" required placeholder="Describe the company." />
        </section>
        {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
        <div className="form-actions">
          <button className="secondary-button" type="button" onClick={() => navigate(`/stocks/country/${countrySlug}`)}>Cancel</button>
          <button className="primary-button" type="submit">Create stock</button>
        </div>
      </form>
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </main>
  )
}

function StockWorkspace({ companyId, countrySlug }: { companyId: string; countrySlug: string }) {
  const sections = [
    { slug: 'basic-information', title: 'Basic Information' },
    { slug: 'statistics', title: 'Statistics' },
    { slug: 'dividends', title: 'Dividends' },
    { slug: 'earnings', title: 'Earnings' },
    { slug: 'financial', title: 'Financial Statements' },
    { slug: 'holders', title: 'Holders' },
    { slug: 'price-history', title: 'Price History' },
  ]
  return (
    <main className="page">
      <BrandHeader back />
      <h1 className="page-title category-title">{companyId.toUpperCase()}</h1>
      <div className="category-grid">
        {sections.map((section) => (
          <button
            className="category-card"
            type="button"
            key={section.slug}
            onClick={() => navigate(`/stocks/company/${encodeURIComponent(companyId)}/${countrySlug}/${section.slug}`)}
          >
            <span className="card-copy">
              <strong>{section.title}</strong>
              <span>Edit the {section.title.toLowerCase()} section for this stock.</span>
              <small>Update section</small>
            </span>
          </button>
        ))}
      </div>
      <SiteFooter />
    </main>
  )
}

function StockSectionForm({ companyId, countrySlug, section }: { companyId: string; countrySlug: string; section: string }) {
  const [record, setRecord] = useState<Record<string, unknown> | null>(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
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
      const endpointBySection: Record<string, string> = {
        'basic-information': 'profile',
        statistics: 'statistics',
        dividends: 'dividends',
        earnings: 'earnings',
        financial: 'financials',
        holders: 'holders',
        'price-history': 'prices/history',
      }
      try {
        const response = await fetch(`${baseUrl}/equities/companies/${encodeURIComponent(companyId)}/${endpointBySection[section]}`, { headers })
        const result = await response.json().catch(() => null)
        if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
        if (active) setRecord(result?.data || result)
      } catch (loadError) {
        if (active) setStatus({ type: 'error', text: loadError instanceof Error ? loadError.message : 'Unable to load section.' })
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [companyId, section])

  async function submit(eventForm: FormEvent<HTMLFormElement>) {
    eventForm.preventDefault()
    setStatus(null)
    const { baseUrl, credential, headers } = getApiConfig()
    if (!credential) {
      setSettingsOpen(true)
      return
    }
    const formData = Object.fromEntries(new FormData(eventForm.currentTarget).entries())
    const payload: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(formData)) {
      if (value === '') continue
      payload[key] = ['number', 'ratio', 'price', 'change', 'yield', 'dividend', 'eps', 'volume', 'income', 'assets', 'margin', 'shares', 'outstanding', 'market', 'rate'].some((token) => key.toLowerCase().includes(token))
        ? Number(value)
        : String(value)
    }

    const endpointBySection: Record<string, string> = {
      'basic-information': 'profile',
      statistics: 'statistics',
      dividends: 'dividends',
      earnings: 'earnings',
      financial: 'financials',
      holders: 'holders',
      'price-history': 'prices/history',
    }
    try {
      let body: Record<string, unknown>
      let method = record ? 'PUT' : 'POST'
      let endpoint = `/equities/companies/${encodeURIComponent(companyId)}/${endpointBySection[section]}`
      if (section === 'basic-information') {
        body = { company_id: companyId, about: payload }
      } else if (section === 'statistics') {
        body = { company_id: companyId, key_statistics: payload }
      } else if (section === 'dividends') {
        body = { company_id: companyId, summary: { annual_dividend: payload.annual_dividend, average_yield_5yr: payload.average_yield_5yr, dividend_frequency: payload.dividend_frequency }, events: { dividend_growth: payload.dividend_growth } }
      } else if (section === 'earnings') {
        body = { company_id: companyId, events: payload }
      } else if (section === 'financial') {
        body = { company_id: companyId, financial_summary: payload }
      } else if (section === 'holders') {
        body = { company_id: companyId, ownership_summary: payload }
      } else {
        endpoint = `/equities/companies/${encodeURIComponent(companyId)}/prices/history/entries`
        method = 'POST'
        body = { date: payload.date ? new Date(String(payload.date)).toISOString() : new Date().toISOString(), price: String(payload.price) }
      }
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`)
      setStatus({ type: 'success', text: 'Stock section updated successfully.' })
    } catch (submitError) {
      setStatus({ type: 'error', text: submitError instanceof Error ? submitError.message : 'Unable to update section.' })
    }
  }

  const title = section === 'basic-information'
    ? 'Basic Information'
    : section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')

  return (
    <main className="page form-page">
      <BrandHeader back />
      <button className="settings-button" type="button" onClick={() => setSettingsOpen(true)}>API settings</button>
      <h1 className="page-title form-title">{title}</h1>
      {loading ? <p className="market-status">Loading section…</p> : (
        <form className="admin-form" onSubmit={submit}>
          {section === 'basic-information' && (
            <>
              <section className="form-section">
                <h2>Company profile</h2>
                <div className="section-fields">
                  <Field label="Company name" name="company_name" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'company_name')} />
                  <Field label="Ticker symbol" name="ticker_symbol" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'ticker_symbol')} />
                  <Field label="Industry" name="industry" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'industry')} />
                  <Field label="Exchange" name="exchange_symbol" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'exchange_symbol')} />
                  <Field label="Headquarters" name="headquaters" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'headquaters')} />
                  <Field label="Country" name="country" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'country')} />
                  <Field label="Country code" name="country_code" defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'country_code')} />
                  <Field label="Currency" name="currency" required defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'currency')} />
                  <Field label="Website" name="website" type="url" defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'website')} />
                  <Field label="CEO" name="chief_executive_officer" defaultValue={recordValue(record?.about as Record<string, unknown> || {}, 'chief_executive_officer')} />
                </div>
              </section>
            </>
          )}
          {section === 'statistics' && (
            <section className="form-section">
              <h2>Key statistics</h2>
              <div className="section-fields">
                <Field label="Current price" name="current_price" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'current_price')} />
                <Field label="Market capitalization" name="market_capitalization" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'market_capitalization')} />
                <Field label="Price earning ratio" name="price_earning_ratio" type="number" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'price_earning_ratio')} />
                <Field label="Volume" name="volume" type="number" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'volume')} />
                <Field label="Dividend yield" name="dividend_yield" type="number" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'dividend_yield')} />
                <Field label="Dividend per share" name="dividend_per_share" type="number" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'dividend_per_share')} />
                <Field label="Earnings per share" name="earnings_per_share" type="number" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'earnings_per_share')} />
                <Field label="Shares outstanding" name="shares_outstanding" defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'shares_outstanding')} />
                <Field label="Currency" name="currency" required defaultValue={recordValue(record?.key_statistics as Record<string, unknown> || {}, 'currency')} />
                <label className="form-field"><span>Status</span><select name="status" defaultValue={String(recordValue(record?.key_statistics as Record<string, unknown> || {}, 'status') || 'open')}><option value="open">Open</option><option value="closed">Closed</option><option value="suspended">Suspended</option></select></label>
              </div>
            </section>
          )}
          {section === 'dividends' && (
            <section className="form-section">
              <h2>Dividend summary</h2>
              <div className="section-fields">
                <Field label="Annual dividend" name="annual_dividend" type="number" defaultValue={recordValue(record?.summary as Record<string, unknown> || {}, 'annual_dividend')} />
                <Field label="Average 5-year yield" name="average_yield_5yr" type="number" defaultValue={recordValue(record?.summary as Record<string, unknown> || {}, 'average_yield_5yr')} />
                <Field label="Dividend growth" name="dividend_growth" defaultValue={recordValue(record?.events as Record<string, unknown> || {}, 'dividend_growth')} />
                <label className="form-field"><span>Dividend frequency</span><select name="dividend_frequency" defaultValue={String(recordValue(record?.summary as Record<string, unknown> || {}, 'dividend_frequency') || 'none')}><option value="quarterly">Quarterly</option><option value="semi-annual">Semi-annual</option><option value="annual">Annual</option><option value="monthly">Monthly</option><option value="irregular">Irregular</option><option value="none">None</option></select></label>
              </div>
            </section>
          )}
          {section === 'earnings' && (
            <section className="form-section">
              <h2>Next earnings</h2>
              <div className="section-fields">
                <Field label="Next earnings date" name="next_earnings_date" type="datetime-local" defaultValue={datetimeLocalValue(String(recordValue(record?.events as Record<string, unknown> || {}, 'next_earnings_date') || '') || undefined)} />
                <Field label="Estimated EPS" name="next_earnings_estimated_eps" type="number" defaultValue={recordValue(record?.events as Record<string, unknown> || {}, 'next_earnings_estimated_eps')} />
                <Field label="Estimated revenue" name="next_earnings_estimated_revenue" type="number" defaultValue={recordValue(record?.events as Record<string, unknown> || {}, 'next_earnings_estimated_revenue')} />
              </div>
            </section>
          )}
          {section === 'financial' && (
            <section className="form-section">
              <h2>Financial summary</h2>
              <div className="section-fields">
                <Field label="Latest revenue" name="latest_revenue" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'latest_revenue')} />
                <Field label="Latest net income" name="latest_net_income" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'latest_net_income')} />
                <Field label="Total assets" name="total_assets" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'total_assets')} />
                <Field label="Total debt" name="total_debt" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'total_debt')} />
                <Field label="Profit margin" name="profit_margin" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'profit_margin')} />
                <Field label="ROE" name="roe" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'roe')} />
                <Field label="ROA" name="roa" type="number" defaultValue={recordValue(record?.financial_summary as Record<string, unknown> || {}, 'roa')} />
              </div>
            </section>
          )}
          {section === 'holders' && (
            <section className="form-section">
              <h2>Ownership summary</h2>
              <div className="section-fields">
                <Field label="Percent institutions" name="percent_institutions" type="number" defaultValue={recordValue(record?.ownership_summary as Record<string, unknown> || {}, 'percent_institutions')} />
                <Field label="Percent insiders" name="percent_insiders" type="number" defaultValue={recordValue(record?.ownership_summary as Record<string, unknown> || {}, 'percent_insiders')} />
                <Field label="Percent public" name="percent_public" type="number" defaultValue={recordValue(record?.ownership_summary as Record<string, unknown> || {}, 'percent_public')} />
                <Field label="Shares float" name="shares_float" type="number" defaultValue={recordValue(record?.ownership_summary as Record<string, unknown> || {}, 'shares_float')} />
                <Field label="Shares outstanding" name="shares_outstanding" type="number" defaultValue={recordValue(record?.ownership_summary as Record<string, unknown> || {}, 'shares_outstanding')} />
                <Field label="Number of institutions" name="number_of_institutions" type="number" defaultValue={recordValue(record?.ownership_summary as Record<string, unknown> || {}, 'number_of_institutions')} />
              </div>
            </section>
          )}
          {section === 'price-history' && (
            <section className="form-section">
              <h2>Latest price entry</h2>
              <div className="section-fields">
                <Field label="Price" name="price" type="number" required />
                <Field label="Entry date" name="date" type="datetime-local" />
              </div>
            </section>
          )}
          {status && <div className={`form-status form-status--${status.type}`} role="alert">{status.text}</div>}
          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => navigate(`/stocks/company/${encodeURIComponent(companyId)}/${countrySlug}`)}>Cancel</button>
            <button className="primary-button" type="submit">Update {title}</button>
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
  useTheme()
  useFormDraftPersistence(path)

  useEffect(() => {
    document.body.classList.add('app-ready')
    const shell = document.getElementById('initial-shell')
    if (shell) shell.remove()
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [path])

  if (parts[0] === 'category' && parts[1] === 'events') {
    return <EventsRouteRedirect />
  }
  if (parts[0] === 'category' && ['etf', 'mutual-funds', 'pumps'].includes(parts[1])) {
    const kind = parts[1] === 'etf' ? 'etfs' : parts[1]
    return <EventsRouteRedirect destination={`/list/${kind}`} />
  }
  if (parts[0] === 'category' && parts[1] === 'economic') {
    return <EventsRouteRedirect destination="/list/economic" />
  }
  if (parts[0] === 'category' && parts[1] === 'local') {
    return <EventsRouteRedirect destination="/list/local" />
  }
  if (parts[0] === 'category' && parts[1] === 'bonds') {
    return <EventsRouteRedirect destination="/bonds/terms" />
  }
  if (parts[0] === 'category' && parts[1]) return <CategoryPage slug={parts[1]} />
  if (parts[0] === 'stocks' && parts[1] === 'country' && parts[2]) {
    return <StockCountryList countrySlug={parts[2]} />
  }
  if (parts[0] === 'stocks' && parts[1] === 'create' && parts[2]) {
    return <StockCreateForm countrySlug={parts[2]} />
  }
  if (parts[0] === 'stocks' && parts[1] === 'company' && parts[2] && parts[3] && parts[4]) {
    return (
      <StockSectionForm
        companyId={decodeURIComponent(parts[2])}
        countrySlug={parts[3]}
        section={parts[4]}
      />
    )
  }
  if (parts[0] === 'stocks' && parts[1] === 'company' && parts[2] && parts[3]) {
    return (
      <StockWorkspace
        companyId={decodeURIComponent(parts[2])}
        countrySlug={parts[3]}
      />
    )
  }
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
  if (parts[0] === 'list' && parts[1] === 'economic' && parts[2]) {
    return <EconomicResourceList type={parts[2]} />
  }
  if (parts[0] === 'list' && parts[1] === 'economic') {
    return <EconomicTypesPage />
  }
  if (parts[0] === 'economic' && parts[1] === 'create' && parts[2]) {
    return <EconomicCreatePage type={parts[2]} />
  }
  if (parts[0] === 'economic' && parts[1] === 'edit' && parts[2] && parts[3]) {
    return <EconomicEditPage type={parts[2]} id={decodeURIComponent(parts[3])} />
  }
  if (parts[0] === 'list' && parts[1] === 'local') {
    return <LocalObservationsList />
  }
  if (parts[0] === 'local' && parts[1] === 'create') {
    return <LocalCreatePage />
  }
  if (parts[0] === 'local' && parts[1] === 'edit' && parts[2]) {
    return <LocalEditPage id={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'bonds' && parts[1] === 'terms' && parts[2]) {
    return <BondListPage term={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'bonds' && parts[1] === 'terms') {
    return <BondTermsPage />
  }
  if (parts[0] === 'bonds' && parts[1] === 'create' && parts[2]) {
    return <BondForm term={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'bonds' && parts[1] === 'edit' && parts[2]) {
    return <BondForm term="" code={decodeURIComponent(parts[2])} />
  }
  if (parts[0] === 'contribute' && parts[1] && parts[2]) {
    return <ContributeForm categorySlug={parts[1]} itemSlug={parts[2]} />
  }
  return <HomePage />
}
