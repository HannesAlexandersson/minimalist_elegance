type PageLinkProps = {
  title: string
  path: string
}[]

const pageLinks: PageLinkProps = [
  {
    title: 'Hem',
    path: 'http://localhost:3000/',
  },
  {
    title: 'Tjänster',
    path: '/services',
  },
  {
    title: 'Om oss',
    path: '/about',
  },
  {
    title: 'Kontakt',
    path: '/contact',
  },
]

export default pageLinks
