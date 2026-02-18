import { toPng } from 'html-to-image'

export async function exportMapAsPng(node) {
  if (!node) throw new Error('No map element')

  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
    backgroundColor: '#ffffff',
  })

  const link = document.createElement('a')
  link.download = `perceptual-map-${Date.now()}.png`
  link.href = dataUrl
  link.click()
}
