import { useLayoutEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { buildSeo, headTags, resolvePageKey } from '../config/seo.js';
import { useLocation } from 'react-router-dom';

/**
 * <SEO page="home" />            -> uses data from src/config/seoPages.js
 * <SEO title=".." description=".." image=".." canonical=".." keywords={[]} />  -> custom (blog posts etc.)
 * All URLs are built from SITE_URL in src/config/site.js.
 */
export default function SEO({ page, type, ...rest }) {
  const input = useMemo(
    () => (page ? { page, ...rest } : { ...rest, ogType: type || rest.ogType }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [page, type, JSON.stringify(rest)]
  );
  const seo = useMemo(() => buildSeo(input), [input]);
  const tags = useMemo(() => headTags(seo), [seo]);

  // Remove the pre-rendered (static HTML) tags once React/Helmet takes over, so nothing is duplicated.
  useLayoutEffect(() => {
    document.querySelectorAll('[data-seo-static]').forEach((n) => n.remove());
  }, []);

  return (
    <Helmet>
      {tags.map((t, i) => {
        if (t.tag === 'title') return <title key={i}>{t.text}</title>;
        if (t.tag === 'script') return <script key={i} {...t.attrs}>{t.text}</script>;
        if (t.tag === 'link') return <link key={i} {...t.attrs} />;
        return <meta key={i} {...t.attrs} />;
      })}
    </Helmet>
  );
}

/** Picks the right SEO data for the current route. Place once in App.jsx. */
export function RouteSEO() {
  const { pathname } = useLocation();
  // blog article pages render their own <SEO/> (data comes from the API)
  if (/^\/blog\/[^/]+\/?$/.test(pathname)) return null;
  return <SEO page={resolvePageKey(pathname)} />;
}
