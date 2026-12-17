// Edit everything here. Local files go in /public and are referenced as '/name.jpg' or '/name.mp4'.
const ph = (s) => `https://picsum.photos/seed/${s}/1600/1000`
export const contact = { email: 'warlynbagongon13@gmail.com', phone: '+63 919 808 5372', location: 'Philippines,\nSan Jose Del Monte Bulacan' }
export const footer = {
  Community: { Discord: 'https://discord.gg/gpuRvjjaz' },
  'Social Media': { Facebook: 'https://www.facebook.com/warlyn.bagongon', Instagram: 'https://www.instagram.com/prothemio', LinkedIn: 'https://ph.linkedin.com/in/warlyn-bagongon-25a98b3aa?trk=people-guest_people_search-card' },
  About: { Email: `mailto:${contact.email}` },
}
export const heroImage = ph('tulips')
// Selected Works covers: the file named 00 in each folder
const covers = import.meta.glob('../assets/**/00.{jpg,jpeg,png,webp,mp4,webm,JPG,JPEG,PNG,MP4,WEBM}', { eager: true, query: '?url', import: 'default' })
const cover = (dir) => covers[Object.keys(covers).find((k) => k.startsWith(`../assets/${dir}/00.`))] || ph(dir.replace('/', ''))
export const categories = [
  { title: 'Kinetic Typography', path: '/kinetic-typography', preview: cover('videos/kinetic') },
  { title: 'Motion Graphics', path: '/motion-graphics', preview: cover('videos/motion') },
  { title: 'Graphic Designs', path: '/graphic-designs', preview: cover('graphics') },
  { title: 'Websites', path: '/websites', preview: cover('websites') },
  { title: 'Interior Designs', path: '/interior-designs', preview: cover('interior') },
]

const list = (files) => Object.keys(files).filter((k) => !k.includes('/00.')).sort().map((k) => files[k])
const kineticFiles = list(import.meta.glob('../assets/videos/kinetic/*.{mp4,webm,MP4,WEBM}', { eager: true, query: '?url', import: 'default' }))
const motionFiles = list(import.meta.glob('../assets/videos/motion/*.{mp4,webm,MP4,WEBM}', { eager: true, query: '?url', import: 'default' }))
const graphicFiles = list(import.meta.glob('../assets/graphics/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' }))
const roomFiles = import.meta.glob('../assets/interior/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' })

const videos = (files) => {
  const rest = files.length > 1 ? files.slice(1) : files
  const row1 = rest.filter((_, i) => i % 2 === 0)
  const row2 = rest.filter((_, i) => i % 2 === 1)
  const wrap = (r) => (r.length ? r.map((src) => ({ src })) : [{ src: '' }, { src: '' }, { src: '' }])
  return { featured: files[0] || '', row1: wrap(row1), row2: wrap(row2.length ? row2 : row1) }
}
export const showcases = {
  kinetic: { title: 'Kinetic Typography', caption: 'Brand Identity & Product Storytelling in Kinetic Type.', ...videos(kineticFiles), next: ['Motion Graphics', '/motion-graphics'] },
  motion: { title: 'Motion Graphics', caption: 'Motion, Depth & Visuals.', ...videos(motionFiles), next: ['Graphic Designs', '/graphic-designs'] },
}
export const graphics = graphicFiles.length ? graphicFiles : [1, 2, 3, 4, 5].map((n) => ph('design' + n))

const projectLinks = { 'Project 1': '#', 'Project 2': '#' }
const folder = (path) => path.split('/').slice(-2)[0]
const names = [...new Set([...Object.keys(projectLinks), ...Object.keys(roomFiles).map(folder)])]
export const interiors = names.map((name) => {
  const own = Object.keys(roomFiles).filter((p) => folder(p) === name).sort().map((p) => roomFiles[p])
  return { name, link: projectLinks[name] || '#', images: own.length ? own : [1, 2, 3, 4, 5, 6].map((n) => ph(name.replace(' ', '') + n)) }
})  
export const websites = [1, 2, 3, 4, 5, 6].map((n) => ({ title: `Project ${n}`, info: 'Short description of the site, what it does and how it was built.', url: 'https://example.com', preview: ph('site' + n) }))
// Put your logo PNGs in src/assets/logos/tools. The file name becomes the tool name; "01-" style prefixes set the order.
const logos = import.meta.glob('../assets/logos/tools/*.{png,PNG}', { eager: true, query: '?url', import: 'default' })
export const tools = Object.keys(logos).sort().map((path) => ({
  name: path.split('/').pop().replace(/\.png$/i, '').replace(/^\d+[-_ ]*/, ''),
  icon: logos[path],
}))

