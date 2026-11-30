import { whatsapp } from './data.js'

export const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`

export const waUrl = () =>
  `https://wa.me/${whatsapp.parts.join('')}?text=${encodeURIComponent(whatsapp.message)}`
