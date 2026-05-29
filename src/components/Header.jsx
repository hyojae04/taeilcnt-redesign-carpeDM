import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { assets } from '../data/homeContent.js';
import { navItems } from '../data/navigation.js';
import { ChevronRightIcon, CloseIcon, MenuIcon } from './icons.jsx';

export default function Header({ variant = 'overlay' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [expandedMobileNav, setExpandedMobileNav] = useState({});
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const megaCloseTimer = useRef();
  const headerClassName = [
    'site-header',
    `site-header-${variant}`,
    isScrolled ? 'site-header-scrolled' : '',
    isMegaOpen ? 'site-header-mega-open' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const handleNavigationClick = (event) => {
    event.currentTarget.blur();
    setIsMegaOpen(false);
    setIsOpen(false);
  };
  const openMegaMenu = () => {
    if (!window.matchMedia('(min-width: 901px)').matches) {
      setIsMegaOpen(false);
      return;
    }

    window.clearTimeout(megaCloseTimer.current);
    setIsMegaOpen(true);
  };
  const scheduleMegaMenuClose = () => {
    window.clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = window.setTimeout(() => setIsMegaOpen(false), 180);
  };
  const toggleMobileNav = (label) => {
    setExpandedMobileNav((current) => ({
      ...current,
      [label]: !current[label],
    }));
  };

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('mobile-menu-active', isOpen);
    if (!isOpen) {
      setExpandedMobileNav({});
    }
    return () => document.body.classList.remove('mobile-menu-active');
  }, [isOpen]);

  useEffect(() => () => window.clearTimeout(megaCloseTimer.current), []);

  return (
    <header className={headerClassName}>
      <a className="brand-link" href="#top" aria-label="태일씨앤티 홈" onClick={handleNavigationClick}>
        <img className="brand-logo brand-logo-white" src={assets.logoWhite} alt="태일씨앤티" />
        <img className="brand-logo brand-logo-primary" src={assets.logoPrimary} alt="" aria-hidden="true" />
      </a>

      <nav
        className="desktop-nav"
        aria-label="주요 메뉴"
        onMouseEnter={openMegaMenu}
        onMouseLeave={scheduleMegaMenuClose}
      >
        {navItems.map((item) => (
          <div className="nav-item" key={item.label}>
            <a className="nav-link" href={item.href} onClick={handleNavigationClick}>
              {item.label}
            </a>
          </div>
        ))}
      </nav>

      <div
        className="mega-menu"
        aria-label="전체 메뉴"
        onMouseEnter={openMegaMenu}
        onMouseLeave={scheduleMegaMenuClose}
      >
        <div className="mega-menu-inner">
          <div className="mega-menu-content">
            {navItems.map((item) => {
              const links = item.children?.length ? item.children : [{ label: item.label, href: item.href }];

              return (
                <div className="mega-column" key={item.label}>
                  {links.map((child) =>
                    child.children?.length ? (
                      <div className="mega-link-group" key={child.label}>
                        <a className="mega-parent-link" href={child.href} onClick={handleNavigationClick}>
                          {child.label}
                        </a>
                        <div className="mega-subnav">
                          {child.children.map((subItem) => (
                            <a key={subItem.label} href={subItem.href} onClick={handleNavigationClick}>
                              {subItem.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <a key={child.label} href={child.href} onClick={handleNavigationClick}>
                        {child.label}
                      </a>
                    ),
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="header-actions">
        <button
          className="menu-button"
          type="button"
          aria-label="메뉴 열기"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <MenuIcon />
        </button>
      </div>

      {/* PC 버전 풀스크린 사이트맵 패널 */}
      {mounted
        ? createPortal(
            <div className={`desktop-sitemap-panel ${isOpen ? 'sitemap-open' : ''}`}>
              <div className="sitemap-inner">
                <button className="sitemap-close-btn" type="button" aria-label="메뉴 닫기" onClick={() => setIsOpen(false)}>
                  <CloseIcon />
                </button>
                <div className="sitemap-grid">
                  {navItems.map((item) => (
                    <div className="sitemap-column" key={item.label}>
                      <a className="sitemap-main-link" href={item.href} onClick={handleNavigationClick}>
                        {item.label}
                      </a>
                      {item.children?.length ? (
                        <div className="sitemap-subnav">
                          {item.children.map((child) => (
                            <div className="sitemap-subnav-group" key={child.label}>
                              <a className="sitemap-sub-link" href={child.href} onClick={handleNavigationClick}>
                                {child.label}
                              </a>
                              {child.children?.length ? (
                                <div className="sitemap-depth-nav">
                                  {child.children.map((subItem) => (
                                    <a
                                      className="sitemap-depth-link"
                                      key={subItem.label}
                                      href={subItem.href}
                                      onClick={handleNavigationClick}
                                    >
                                      {subItem.label}
                                    </a>
                                  ))}
                                </div>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}

      {mounted
        ? createPortal(
            <div className={`mobile-panel ${isOpen ? 'mobile-panel-open' : ''}`}>
              <button className="mobile-panel-close" type="button" aria-label="메뉴 닫기" onClick={() => setIsOpen(false)}>
                <CloseIcon />
              </button>
              {navItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = Boolean(expandedMobileNav[item.label]);

                return (
                  <div className="mobile-nav-group" key={item.label}>
                    <div className="mobile-nav-heading">
                      <a href={item.href} onClick={handleNavigationClick}>
                        {item.label}
                      </a>
                      {hasChildren ? (
                        <button
                          className="mobile-nav-toggle"
                          type="button"
                          aria-label={`${item.label} 하위 메뉴 ${isExpanded ? '닫기' : '열기'}`}
                          aria-expanded={isExpanded}
                          onClick={() => toggleMobileNav(item.label)}
                        >
                          <ChevronRightIcon />
                        </button>
                      ) : null}
                    </div>
                    {item.children?.length ? (
                      <div className={`mobile-subnav ${isExpanded ? 'mobile-subnav-open' : ''}`} aria-hidden={!isExpanded}>
                        {item.children.map((child) =>
                          child.children?.length ? (
                            <div className="mobile-subnav-group" key={child.label}>
                              <a href={child.href} onClick={handleNavigationClick}>
                                {child.label}
                              </a>
                              {child.children.map((subItem) => (
                                <a
                                  className="mobile-depth-link"
                                  key={subItem.label}
                                  href={subItem.href}
                                  onClick={handleNavigationClick}
                                >
                                  {subItem.label}
                                </a>
                              ))}
                            </div>
                          ) : (
                            <a key={child.label} href={child.href} onClick={handleNavigationClick}>
                              {child.label}
                            </a>
                          ),
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>,
            document.body
          )
        : null}
    </header>
  );
}
