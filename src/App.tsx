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
    { slug: 'macroeconomic-releases', title: 'Macroeconomic Data Releases', description: 'Tracks scheduled statistical reports and economic health indicators published by national statistical agencies and ministries.', icon: '/assets/home/events.svg' },
    { slug: 'monetary-policy', title: 'Monetary Policy & Central Banks', description: 'Covers interest rate decisions, committee meetings, official communications, and liquidity operations.', icon: '/assets/home/events.svg' },
    { slug: 'corporate-equity-events', title: 'Corporate & Equity Events', description: 'Covers company-specific financial disclosures, shareholding changes, capital raises, dividends, and restructuring events.', icon: '/assets/home/events.svg' },
  ],
  crypto: [
    { slug: 'digital-assets', title: 'Digital Assets', description: 'Manage digital asset tokens, blockchain networks, circulating supply metrics, and exchange mappings.', icon: '/assets/home/crypto.svg' },
  ],
  commodities: [
    { slug: 'agriculture', title: 'Agriculture & Cash Crops', description: 'Manage cocoa farm-gate producer prices, supply chain margins, port arrivals, and commodity exchange receipts.', icon: '/assets/home/futures.svg' },
    { slug: 'metals', title: 'Minerals & Precious Metals', description: 'Tracks official gold pricing, ore mining allocations, assay purity schedules, and industrial export valuations.', icon: '/assets/home/futures.svg' },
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

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="copyright">© Copyright 2026 Ghanaopoliton</p>
        <p className="footer-links">Terms of use · Cookie policy · Privacy policy · Transparency statement</p>
        <p className="disclaimer">
          The use of automatic services (robots, crawler, index engine) as well as other methods for systematic
          or regular use is not permitted.
        </p>
        <div className="follow">
          <strong>Follow us</strong>
          <div className="social-links" aria-label="Social links">
            <a href="#" aria-label="TikTok">♪</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="X">𝕏</a>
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
          <button className="contribution-card" type="button" key={category.slug} onClick={() => navigate(`/category/${category.slug}`)}>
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
            onClick={() => navigate(`/contribute/${slug}/${item.slug}`)}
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
}: {
  label: string
  name: string
  placeholder?: string
  type?: string
  required?: boolean
  options?: string[]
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
      <input name={name} type={type} placeholder={placeholder} required={required} />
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
            <Field label="Change" name="change" placeholder="e.g. 12.40" />
            <Field label="Change (%)" name="change_percent" placeholder="e.g. 1.25" />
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

  if (parts[0] === 'category' && parts[1]) return <CategoryPage slug={parts[1]} />
  if (parts[0] === 'contribute' && parts[1] && parts[2]) {
    return <ContributeForm categorySlug={parts[1]} itemSlug={parts[2]} />
  }
  return <HomePage />
}
