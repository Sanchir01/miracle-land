// Everything product-specific lives here. Leave a value empty/null and the page uses neutral wording.
export const site = {
  name: 'Miracle VPN',
  /** Public origin. Also replace it in index.html, public/robots.txt and public/sitemap.xml. */
  url: 'https://miracle-vpn.example',
  supportEmail: 'support@miracle-vpn.example',
  /** Empty string hides the link. */
  docsUrl: '#faq',
  privacyUrl: '',
  /** Devices per account, e.g. 5. null: "depends on your plan". */
  deviceLimit: null as number | null,
  /** e.g. ['WireGuard', 'VLESS']. Empty: the protocols aren't named on the page. */
  protocols: ['VLESS + REALITY', 'AmneziaWG'] as string[],
} as const

export const nav = [
  { href: '#features', label: 'Возможности' },
  { href: '#download', label: 'Скачать' },
  { href: '#how-it-works', label: 'Как подключиться' },
  { href: '#faq', label: 'Вопросы' },
] as const
