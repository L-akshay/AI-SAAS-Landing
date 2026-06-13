'use client'

import { useEffect, useRef, useState } from 'react'
import { content } from '@/lib/content'

const RESPONSIVE_WIDTH = 1024

export function Header() {
  const [collapsed, setCollapsed] = useState(true)
  const [isDark, setIsDark] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const headerItemsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('tw-dark'))
    const onResize = () => {
      const nextIsMobile = window.innerWidth < RESPONSIVE_WIDTH
      setIsMobile(nextIsMobile)
      if (nextIsMobile) setCollapsed(true)
      else setCollapsed(false)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('modal-open', !collapsed && window.innerWidth < RESPONSIVE_WIDTH)
    return () => document.body.classList.remove('modal-open')
  }, [collapsed])

  useEffect(() => {
    if (collapsed) return
    const close = (event: MouseEvent) => {
      if (!headerItemsRef.current?.contains(event.target as Node)) setCollapsed(true)
    }
    window.setTimeout(() => window.addEventListener('click', close), 1)
    return () => window.removeEventListener('click', close)
  }, [collapsed])

  const toggleMode = () => {
    document.documentElement.classList.toggle('tw-dark')
    const next = document.documentElement.classList.contains('tw-dark')
    localStorage.setItem('color-mode', next ? 'dark' : 'light')
    setIsDark(next)
  }

  const collapsedClasses = !collapsed && isMobile ? 'max-lg:!tw-opacity-100 tw-min-h-[90vh]' : ''

  return (
    <header className="lg:tw-px-4 tw-max-w-[100vw] tw-max-w-lg:tw-mr-auto max-lg:tw-top-0 tw-fixed tw-top-4 lg:tw-left-1/2 lg:tw--translate-x-1/2 tw-z-20 tw-flex tw-h-[60px] tw-w-full tw-text-gray-700 tw-bg-white dark:tw-text-gray-200 dark:tw-bg-[#17181b] tw-px-[3%] tw-rounded-md lg:tw-max-w-5xl tw-shadow-md dark:tw-shadow-gray-700 lg:tw-justify-around lg:!tw-backdrop-blur-lg lg:tw-opacity-[0.99]">
      <a className="tw-flex tw-p-[4px] tw-gap-2 tw-place-items-center" href="#">
        <div className="tw-h-[30px] tw-max-w-[100px]">
          <img src="/assets/logo/logo.png" alt="logo" className="tw-object-contain tw-h-full tw-w-full dark:tw-invert" />
        </div>
        <span className="tw-uppercase tw-text-base tw-font-medium">{content.nav.logo}</span>
      </a>
      <div
        ref={headerItemsRef}
        className={`collapsible-header animated-collapse max-lg:tw-shadow-md ${collapsedClasses}`}
        id="collapsed-header-items"
        style={{ height: !collapsed && isMobile ? '90vh' : undefined }}
      >
        <nav className="tw-relative tw-flex tw-h-full max-lg:tw-h-max tw-w-max tw-gap-5 tw-text-base max-lg:tw-mt-[30px] max-lg:tw-flex-col max-lg:tw-gap-5 lg:tw-mx-auto tw-place-items-center">
          {content.nav.links.map((link, index) => (
            <a
              key={link}
              className="header-links"
              href={index === 0 ? '#build' : '#articles'}
            >
              {link}
            </a>
          ))}
          <a className="header-links" href="#pricing">
            {content.nav.pricing}
          </a>
        </nav>
        <div className="lg:tw-mx-4 tw-flex tw-place-items-center tw-gap-[20px] tw-text-base max-md:tw-w-full max-md:tw-flex-col max-md:tw-place-content-center">
          <button type="button" onClick={toggleMode} className="header-links tw-text-gray-600 dark:tw-text-gray-300" title="toggle-theme" id="theme-toggle">
            <i className={`bi ${isDark ? 'bi-moon' : 'bi-sun'}`} id="toggle-mode-icon" />
          </button>
          <a href="#" aria-label={content.nav.playground} className="btn tw-flex tw-gap-3 tw-px-3 tw-py-2 tw-transition-transform tw-duration-[0.3s] hover:tw-translate-x-2">
            <span>{content.nav.playground}</span>
            <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
      <button
        className={`bi ${collapsed ? 'bi-list' : 'bi-x max-lg:tw-fixed'} tw-absolute tw-right-3 tw-top-3 tw-z-50 tw-text-3xl tw-text-gray-500 lg:tw-hidden`}
        onClick={() => setCollapsed((value) => !value)}
        aria-label="menu"
        id="collapse-btn"
      />
    </header>
  )
}
