'use client'

import { useEffect, useState } from 'react'

type ConsentChoice = 'all' | 'necessary' | 'analytics'

const consentCookie = 'nest-cookie-consent'

function readConsent(): ConsentChoice | null {
  const entry = document.cookie.split(';').map(cookie => cookie.trim()).find(cookie => cookie.startsWith(`${consentCookie}=`))
  const value = entry?.slice(consentCookie.length + 1)
  return value === 'all' || value === 'necessary' || value === 'analytics' ? value : null
}

export function SiteCompliance() {
  const [visible, setVisible] = useState(false)
  const [customizing, setCustomizing] = useState(false)
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false)
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    const choice = readConsent()
    setVisible(choice === null)
    setAnalyticsAllowed(choice === 'all' || choice === 'analytics')

    function openPreferences() {
      const currentChoice = readConsent()
      setAnalyticsAllowed(currentChoice === 'all' || currentChoice === 'analytics')
      setCustomizing(true)
      setVisible(true)
    }

    window.addEventListener('open-cookie-preferences', openPreferences)
    return () => window.removeEventListener('open-cookie-preferences', openPreferences)
  }, [])

  function saveConsent(choice: ConsentChoice) {
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${consentCookie}=${choice}; max-age=15552000; path=/; SameSite=Lax${secure}`
    if (readConsent() !== choice) {
      setSaveError(true)
      return
    }
    setSaveError(false)
    setVisible(false)
  }

  function openPreferences() {
    window.dispatchEvent(new Event('open-cookie-preferences'))
  }

  return <>
    <div className="site-compliance-footer">
      <span>This website is protected by TK Mbax Systems.</span>
      <button type="button" onClick={openPreferences}>Cookie preferences</button>
    </div>
    {visible && <section className="cookie-consent" aria-labelledby="cookie-consent-title">
      <div className="cookie-consent-copy">
        <h2 id="cookie-consent-title">Your cookie choices</h2>
        <p>We use an essential cookie to remember your choice. Optional analytics cookies are not currently active on this website.</p>
        {customizing && <label className="cookie-analytics-option">
          <input type="checkbox" checked={analyticsAllowed} onChange={event => setAnalyticsAllowed(event.target.checked)} />
          Allow optional analytics cookies if enabled in the future
        </label>}
        {saveError && <p className="cookie-save-error" role="alert">We couldn’t save your choice. Please check your browser’s cookie settings and try again.</p>}
      </div>
      <div className="cookie-consent-actions">
        {customizing
          ? <button type="button" className="cookie-primary" onClick={() => saveConsent(analyticsAllowed ? 'analytics' : 'necessary')}>Save my choice</button>
          : <button type="button" className="cookie-primary" onClick={() => saveConsent('all')}>Accept all</button>}
        {!customizing && <button type="button" onClick={() => saveConsent('necessary')}>Reject optional</button>}
        <button type="button" onClick={() => {
          setCustomizing(true)
          const currentChoice = readConsent()
          setAnalyticsAllowed(currentChoice === 'all' || currentChoice === 'analytics')
        }}>Customize</button>
      </div>
    </section>}
  </>
}
