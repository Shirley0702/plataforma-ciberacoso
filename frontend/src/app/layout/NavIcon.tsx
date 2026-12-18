import type { ReactNode } from 'react'

const PATHS: Record<string, ReactNode> = {
  home: <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5" />,
  assessment: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 12l2 2 4-4" /></>,
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
  course: <><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z" /><path d="M4 20a2 2 0 0 0 2 2h13v-4M9 8h6" /></>,
  guidance: <><path d="M4 5h16v11H9l-5 4z" /><path d="M12 8v4M12 14h.01" /></>,
  resources: <><path d="M12 3 5 6v5c0 4.6 2.6 8 7 10 4.4-2 7-5.4 7-10V6z" /><path d="M12 9v6M9 12h6" /></>,
  logout: <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
}

export function NavIcon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg className="nav-svg" aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
      {PATHS[name]}
    </svg>
  )
}
