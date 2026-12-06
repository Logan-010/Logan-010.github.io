import { useLocation } from 'preact-iso';

export default function Nav() {
    const { path } = useLocation();

    return (
        <header class="sticky top-0 z-20 border-b border-line bg-canvas/95 backdrop-blur-md">
            <nav aria-label="Main navigation" class="page-shell flex flex-wrap items-center justify-center gap-1 py-3 sm:justify-end sm:gap-2">
                <a
                    class="nav-link"
                    aria-current={path === '/' ? 'page' : undefined}
                    href="/"
                    rel="ugc"
                >
                    {"Home"}
                </a>
                <a
                    class="nav-link"
                    aria-current={path === '/portfolio' ? 'page' : undefined}
                    href="/portfolio"
                    rel="ugc"
                >
                    {"Portfolio"}
                </a>
                <a
                    class="nav-link"
                    aria-current={path === '/about' ? 'page' : undefined}
                    href="/about"
                    rel="ugc"
                >
                    {"About"}
                </a>
                <a
                    class="nav-link"
                    aria-current={path === '/contact' ? 'page' : undefined}
                    href="/contact"
                    rel="ugc"
                >
                    {"Contact"}
                </a>
                <a
                    class="nav-link"
                    aria-current={path === '/blog' || path.startsWith('/blob/') ? 'page' : undefined}
                    href="/blog"
                >
                    {"Blog"}
                </a>
            </nav>
        </header>
    )
}
