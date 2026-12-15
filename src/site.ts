import {REPO} from './data/config'

export const SITE_URL = new URL('https://koven-lang.github.io/koven-site/')
export const BASE = SITE_URL.pathname

export const specPath = (file: string) => `/spec/${encodeURIComponent(file.replace(/\.md$/, ''))}/`
export const apiPath = (id: string) => `/api/${id.split('/').map(encodeURIComponent).join('/')}/`
export const tourPath = (id: string, mode: 'design' | 'practice') =>
    mode === 'design' && id === 'overview' ? '/tour/' : `/tour/${mode === 'practice' ? 'practice/' : ''}${encodeURIComponent(id)}/`

export function pageMetadata(path: string, title: string, description: string) {
    return {title, description, url: new URL(path.slice(1), SITE_URL).href}
}

export function pageSchema(seo: ReturnType<typeof pageMetadata>) {
    if (seo.url !== SITE_URL.href) {
        return {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: seo.title,
            description: seo.description,
            url: seo.url,
            inLanguage: 'zh-CN',
            isPartOf: {'@type': 'WebSite', name: 'Koven', url: SITE_URL.href},
        }
    }
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {'@type': 'WebSite', name: 'Koven', alternateName: 'Koven Programming Language', url: SITE_URL.href},
            {
                '@type': 'SoftwareSourceCode',
                name: 'Koven',
                url: SITE_URL.href,
                codeRepository: REPO,
                license: ['LICENSE-MIT', 'LICENSE-APACHE'].map(file => `${REPO}/blob/main/${file}`),
            },
        ],
    }
}
