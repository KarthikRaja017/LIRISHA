'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSettings } from '@/context/SettingsContext';
import { ServiceCategory } from '@/types/content';
import { getServices } from '@/lib/api/content';

export const SiteNavbar: React.FC = () => {
  const { getSettingValue } = useSettings();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState<string>('');
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);
  const [services, setServices] = useState<ServiceCategory[]>([]);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const rawLogo = getSettingValue('site_logo', '');
  const logoUrl =
    rawLogo && !rawLogo.includes('camera-logo')
      ? rawLogo
      : '/images/lirisha-logo-header.png';
  const siteName = getSettingValue('site_name', 'One Nine');

  const isHome = pathname === '/';
  const isTransparentTop = isHome && !isScrolled && activeDropdown === null && !isOpen;

  // Track scroll position for dynamic glassmorphic elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch dynamic CMS services directly from backend database
  useEffect(() => {
    let isMounted = true;
    const fetchServices = () => {
      getServices()
        .then((data) => {
          if (isMounted && Array.isArray(data)) {
            setServices(data);
            if (data.length > 0) {
              setActiveServiceTab((prev) =>
                prev && data.some((s) => s.id === prev || s.slug === prev)
                  ? prev
                  : data[0].id
              );
            }
          }
        })
        .catch(() => {});
    };

    fetchServices();

    const handleCmsUpdate = (e: any) => {
      if (!e.detail || e.detail.type === 'services') {
        fetchServices();
      }
    };

    window.addEventListener('lirisha_cms_update', handleCmsUpdate);
    window.addEventListener('storage', fetchServices);

    return () => {
      isMounted = false;
      window.removeEventListener('lirisha_cms_update', handleCmsUpdate);
      window.removeEventListener('storage', fetchServices);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileExpandedCat(null);
  }, [pathname]);

  const handleMouseEnter = (name: 'services') => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const closeMobileMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileExpandedCat(null);
  };

  return (
    <header
      className={`${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-50 w-full !p-0 !m-0 transition-all duration-300 ${
        isScrolled || activeDropdown !== null || isOpen
          ? '!bg-white/95 backdrop-blur-xl !border-b !border-slate-200/80 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.08)]'
          : isHome
          ? '!bg-gradient-to-b from-slate-950/70 via-slate-950/30 to-transparent !border-b !border-white/10 shadow-none'
          : '!bg-transparent !border-b !border-transparent shadow-none'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] h-[76px] sm:h-[84px] gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center shrink-0 lg:justify-self-start">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="flex items-center group transition-transform duration-200 hover:scale-[1.02]"
              aria-label={`${siteName} Homepage`}>
              <img
                src={isTransparentTop ? '/images/logo-white.png' : logoUrl}
                alt={siteName}
                className="h-12 sm:h-14 lg:h-[60px] w-auto max-w-[220px] sm:max-w-[260px] object-contain transition-all duration-300"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== '/images/lirisha-logo-header.png') {
                    target.src = '/images/lirisha-logo-header.png';
                  }
                }}
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center justify-center lg:justify-self-center gap-0.5 xl:gap-1.5 !border-0 transition-all duration-300"
            aria-label="Primary Navigation">
            {/* Services Mega-Menu Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('services')}
              onMouseLeave={handleMouseLeave}>
              <button
                type="button"
                className={`relative inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 text-[15.5px] xl:text-[16.5px] font-bold tracking-[0.01em] rounded-full transition-all duration-200 outline-none focus:outline-none focus:ring-0 select-none whitespace-nowrap ${
                  activeDropdown === 'services' ||
                  pathname.startsWith('/services') ||
                  pathname.startsWith('/real-estate') ||
                  pathname.startsWith('/ecommerce') ||
                  pathname.startsWith('/image-clipping') ||
                  pathname.startsWith('/portrait') ||
                  pathname.startsWith('/wedding')
                    ? isTransparentTop
                      ? 'text-white bg-white/15 backdrop-blur-sm after:content-[""] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-5 after:h-0.5 after:rounded-full after:bg-cyan-400'
                      : 'text-blue-600 bg-blue-50/90'
                    : isTransparentTop
                    ? 'text-white/95 hover:text-white hover:bg-white/10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]'
                    : 'text-slate-800 hover:text-blue-600 hover:bg-slate-100/80'
                }`}
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === 'services' ? null : 'services',
                  )
                }
                aria-expanded={activeDropdown === 'services'}>
                <span>Services</span>
                <i
                  className={`fa-solid fa-chevron-down text-[11px] transition-transform duration-200 ${
                    activeDropdown === 'services'
                      ? 'rotate-180 text-blue-600'
                      : isTransparentTop
                      ? 'text-white/80'
                      : 'text-slate-500'
                  }`}
                />
              </button>

              {/* Mega-Flyout Panel */}
              {activeDropdown === 'services' && (
                <div
                  className="absolute top-full -left-24 xl:-left-44 pt-3.5 w-[min(920px,calc(100vw-2rem))] xl:w-[960px] animate-in fade-in-50 zoom-in-95 duration-150 z-50"
                  onMouseEnter={() => handleMouseEnter('services')}
                  onMouseLeave={handleMouseLeave}>
                  <div
                    className="bg-white rounded-2xl shadow-[0_25px_60px_-15px_rgba(15,23,42,0.25),0_0_1px_1px_rgba(15,23,42,0.08)] border border-slate-200/90 p-5 overflow-hidden"
                    style={{ backgroundColor: '#ffffff' }}>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs shadow-xs">
                          <i className="fa-solid fa-layer-group" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 leading-none">
                            Professional Photo Editing Services
                          </h3>
                          <p className="text-[11.5px] text-slate-500 mt-1">
                            High-volume studio outsourcing • 12–24h rush
                            delivery • ISO 9001 certified
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 bg-slate-100/80 hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-slate-200/60 hover:border-blue-200 transition-all duration-150 whitespace-nowrap">
                        <span>All Services Hub</span>
                        <i className="fa-solid fa-arrow-right text-[10px]" />
                      </Link>
                    </div>

                    {/* Interactive 2-Panel Layout: Category Tabs on Left, Full Sub-services on Right */}
                    <div className="grid grid-cols-12 gap-4">
                      {/* Left Navigation Tabs (All services dynamically rendered) */}
                      <div className="col-span-4 space-y-1 border-r border-slate-100 pr-3 max-h-[460px] overflow-y-auto">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-2.5 py-1">
                          All Services ({services.length})
                        </div>

                        {services.map((srv) => {
                          const isSelected =
                            activeServiceTab === srv.id ||
                            activeServiceTab === srv.slug;
                          const targetLink =
                            srv.id === 'wedding' ||
                            srv.slug === 'wedding-photo-post-processing'
                              ? '/wedding-photo-post-processing'
                              : srv.slug?.startsWith('/')
                              ? srv.slug
                              : `/${srv.slug || srv.id}`;
                          const subCount = srv.subServices?.length || 0;

                          return (
                            <div
                              key={srv.id}
                              onMouseEnter={() => setActiveServiceTab(srv.id)}
                              className={`group p-2 rounded-xl cursor-pointer transition-all border ${
                                isSelected
                                  ? 'bg-blue-50/90 border-blue-200 shadow-xs'
                                  : 'bg-white hover:bg-slate-50 border-transparent'
                              }`}>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div
                                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 transition-colors ${
                                      isSelected
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-blue-50 text-blue-600 group-hover:bg-blue-100'
                                    }`}>
                                    <i
                                      className={
                                        srv.iconClass ||
                                        'fa-solid fa-wand-magic-sparkles'
                                      }
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <Link
                                      href={targetLink}
                                      onClick={() => setActiveDropdown(null)}
                                      className={`text-[12.5px] font-bold block truncate ${
                                        isSelected
                                          ? 'text-blue-700'
                                          : 'text-slate-800 group-hover:text-blue-600'
                                      }`}>
                                      {srv.name}
                                    </Link>
                                    <span className="text-[10.5px] text-slate-500 block truncate">
                                      {subCount > 0
                                        ? `${subCount} Sub-services`
                                        : srv.tagline || 'Dedicated Page'}
                                    </span>
                                  </div>
                                </div>
                                <i
                                  className={`fa-solid fa-chevron-right text-[10px] shrink-0 transition-transform ${
                                    isSelected
                                      ? 'text-blue-600 translate-x-0.5'
                                      : 'text-slate-300'
                                  }`}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Right Detail Pane: Strictly driven by backend ServiceCategory */}
                      <div className="col-span-8 pl-1">
                        {(() => {
                          const selectedSrv =
                            services.find(
                              (s) =>
                                s.id === activeServiceTab ||
                                s.slug === activeServiceTab
                            ) || services[0];
                          if (!selectedSrv) {
                            return (
                              <div className="p-6 text-xs text-slate-400">
                                Loading services from database...
                              </div>
                            );
                          }

                          const targetLink =
                            selectedSrv.id === 'wedding' ||
                            selectedSrv.slug === 'wedding-photo-post-processing'
                              ? '/wedding-photo-post-processing'
                              : selectedSrv.slug?.startsWith('/')
                              ? selectedSrv.slug
                              : `/${selectedSrv.slug || selectedSrv.id}`;
                          const subList = selectedSrv.subServices || [];

                          return (
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                                    {selectedSrv.name}
                                  </span>
                                  {selectedSrv.turnaroundTime && (
                                    <span className="text-[10px] font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                                      {selectedSrv.turnaroundTime}
                                    </span>
                                  )}
                                </div>
                                <Link
                                  href={targetLink}
                                  onClick={() => setActiveDropdown(null)}
                                  className="text-xs font-semibold text-blue-600 hover:underline">
                                  View {selectedSrv.name} &rarr;
                                </Link>
                              </div>

                              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-50/80 to-slate-50 border border-blue-100 space-y-3">
                                <div className="flex items-start gap-3.5">
                                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-base shrink-0 shadow-sm">
                                    <i
                                      className={
                                        selectedSrv.iconClass ||
                                        'fa-solid fa-wand-magic-sparkles'
                                      }
                                    />
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-bold text-slate-900">
                                      {selectedSrv.tagline || selectedSrv.name}
                                    </h4>
                                    {(selectedSrv.shortDesc || selectedSrv.fullDesc) && (
                                      <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                                        {selectedSrv.shortDesc || selectedSrv.fullDesc}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {subList.length > 0 && (
                                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-2 border-t border-blue-100/80 max-h-[220px] overflow-y-auto">
                                    {subList.map((sub: any, sIdx: number) => {
                                      const subTitle =
                                        typeof sub === 'string'
                                          ? sub
                                          : sub.name || sub.title;
                                      const rawSubLink =
                                        typeof sub === 'object' && sub.link
                                          ? sub.link.replace(/\.php$/, '')
                                          : typeof sub === 'object' && (sub.slug || sub.id)
                                          ? `${targetLink}/${sub.slug || sub.id}`
                                          : targetLink;
                                      return (
                                        <Link
                                          key={sIdx}
                                          href={rawSubLink}
                                          onClick={() => setActiveDropdown(null)}
                                          className="text-xs text-slate-700 hover:text-blue-600 flex items-center gap-2 py-1 px-1.5 rounded-lg hover:bg-white/80 truncate transition-colors">
                                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                          <span className="truncate font-medium">{subTitle}</span>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                )}

                                {selectedSrv.deliverables &&
                                  selectedSrv.deliverables.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                      {selectedSrv.deliverables.map(
                                        (del: string, dIdx: number) => (
                                          <span
                                            key={dIdx}
                                            className="text-[10.5px] font-semibold bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                                            ✓ {del}
                                          </span>
                                        ),
                                      )}
                                    </div>
                                  )}

                                <div className="pt-2">
                                  <Link
                                    href={targetLink}
                                    onClick={() => setActiveDropdown(null)}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs">
                                    <span>Open {selectedSrv.name}</span>
                                    <i className="fa-solid fa-arrow-right text-[10px]" />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>

                    {/* Highlight Footer Banner */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/80 -mx-5 -mb-5 px-5 py-3 rounded-b-2xl">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span className="font-semibold text-slate-900">
                          Try Before You Commit:
                        </span>
                        <span className="text-slate-500 hidden sm:inline">
                          Test our speed &amp; quality with up to 5 free trial
                          images.
                        </span>
                      </div>
                      <Link
                        href="/contact-us"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 px-4 py-1.5 rounded-full shadow-xs hover:shadow transition-all duration-150 whitespace-nowrap">
                        <span>Claim 5 Free Edits</span>
                        <i className="fa-solid fa-arrow-right text-[10px]" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {[
              { href: '/sample-images', label: 'Portfolio' },
              { href: '/about-us', label: 'About Us' },
              { href: '/pricing', label: 'Pricing' },
              { href: '/contact-us', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 xl:px-3.5 py-2 text-[15.5px] xl:text-[16.5px] font-bold tracking-[0.01em] rounded-full transition-all duration-200 whitespace-nowrap outline-none focus:outline-none ${
                  pathname === item.href
                    ? isTransparentTop
                      ? 'text-white bg-white/15 backdrop-blur-sm after:content-[""] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-5 after:h-0.5 after:rounded-full after:bg-cyan-400'
                      : 'text-blue-600 bg-blue-50/90'
                    : isTransparentTop
                    ? 'text-white/95 hover:text-white hover:bg-white/10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]'
                    : 'text-slate-800 hover:text-blue-600 hover:bg-slate-100/80'
                }`}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center justify-end lg:justify-self-end shrink-0">
            <Link
              href="/contact-us"
              className={`group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-semibold leading-none tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 whitespace-nowrap ${
                isTransparentTop
                  ? 'bg-white/15 hover:bg-white text-white hover:text-slate-950 border border-white/35 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.18)]'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-500/30'
              }`}>
              <span>Get Free Quote</span>
              <i className="fa-solid fa-arrow-right text-[10px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              href="/contact-us"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 shadow-md shadow-blue-600/20 whitespace-nowrap">
              <span>Free Quote</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors focus:outline-none ${
                isTransparentTop
                  ? 'bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}>
              {isOpen ? (
                <i className="fa-solid fa-xmark text-xl" />
              ) : (
                <i className="fa-solid fa-bars text-xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Accordion Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white shadow-2xl animate-in slide-in-from-top-2 duration-200 max-h-[calc(100dvh-80px)] overflow-y-auto pb-28">
          <div className="px-4 py-6 space-y-4">
            <div className="space-y-1">
              {/* Services Mobile Category */}
              <div className="flex items-center justify-between px-3 py-1">
                <span className="font-bold text-xs uppercase tracking-wider text-blue-600">
                  Services
                </span>
                <Link
                  href="/services"
                  onClick={closeMobileMenu}
                  className="text-[11px] font-bold text-blue-600 hover:underline">
                  All Services Hub &rarr;
                </Link>
              </div>

              {/* Backend Services Mobile Accordions */}
              {services.map((srv) => {
                const targetLink =
                  srv.id === 'wedding' || srv.slug === 'wedding-photo-post-processing'
                    ? '/wedding-photo-post-processing'
                    : srv.slug?.startsWith('/')
                    ? srv.slug
                    : `/${srv.slug || srv.id}`;
                const subList = srv.subServices || [];
                const isExpanded = mobileExpandedCat === srv.id;

                return (
                  <div key={srv.id}>
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl font-bold text-slate-900 hover:bg-slate-50">
                      <Link
                        href={targetLink}
                        onClick={closeMobileMenu}
                        className="flex items-center gap-2 text-slate-900 flex-1 min-w-0">
                        <i
                          className={`${
                            srv.iconClass || 'fa-solid fa-wand-magic-sparkles'
                          } text-blue-600 text-sm shrink-0`}
                        />
                        <span className="truncate">{srv.name}</span>
                      </Link>
                      {subList.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpandedCat(isExpanded ? null : srv.id)
                          }
                          className="p-1 text-slate-400 hover:text-slate-600 shrink-0">
                          <i
                            className={`fa-solid fa-chevron-down text-xs transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {isExpanded && subList.length > 0 && (
                      <div className="pl-6 py-1 space-y-1 bg-slate-50/70 rounded-xl my-1 border-l-2 border-blue-200">
                        {subList.map((sub: any, sIdx: number) => {
                          const subTitle =
                            typeof sub === 'string'
                              ? sub
                              : sub.name || sub.title;
                          const rawSubLink =
                            typeof sub === 'object' && sub.link
                              ? sub.link.replace(/\.php$/, '')
                              : typeof sub === 'object' && (sub.slug || sub.id)
                              ? `${targetLink}/${sub.slug || sub.id}`
                              : targetLink;
                          return (
                            <Link
                              key={sIdx}
                              href={rawSubLink}
                              onClick={closeMobileMenu}
                              className="block py-1 text-xs text-slate-700 hover:text-blue-600 truncate">
                              {subTitle}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

              {/* Standard Links */}
              <div className="pt-2 border-t border-slate-100">
                <Link
                  href="/sample-images"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                  <span>Portfolio</span>
                  <i className="fa-solid fa-chevron-right text-xs text-slate-400" />
                </Link>

                <Link
                  href="/pricing"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                  <span>Pricing</span>
                  <i className="fa-solid fa-chevron-right text-xs text-slate-400" />
                </Link>

                <Link
                  href="/about-us"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                  <span>About Us</span>
                  <i className="fa-solid fa-chevron-right text-xs text-slate-400" />
                </Link>

                <Link
                  href="/contact-us"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between px-3 py-2 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                  <span>Contact Us</span>
                  <i className="fa-solid fa-chevron-right text-xs text-slate-400" />
                </Link>
              </div>

            {/* Mobile Contact & Actions */}
            <div className="pt-4 border-t border-slate-200/80 space-y-3">
              <Link
                href="/contact-us"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-500/25">
                <span>Get Free Quote &amp; 5 Free Edits</span>
                <i className="fa-solid fa-arrow-right text-xs" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteNavbar;
