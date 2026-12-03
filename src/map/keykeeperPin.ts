/** Draw at twice the CSS size so the key stays sharp on high-density screens. */
export function drawKeykeeperPin(): ImageData {
  const canvas = document.createElement('canvas')
  canvas.width = 88
  canvas.height = 108
  const brush = canvas.getContext('2d')!
  brush.scale(2, 2)
  brush.lineJoin = 'round'

  const pin = new Path2D('M22 51 L16 39 C6 38 2 31 4 22 C5 15 11 13 13 9 L22 3 L31 9 C33 13 39 15 40 22 C42 31 38 38 28 39 Z')
  brush.fillStyle = '#952b3c'
  brush.fill(pin)
  brush.strokeStyle = '#fff0c1'
  brush.lineWidth = 2.4
  brush.stroke(pin)

  const keyBow = new Path2D('M16 28 L13 28 C8 24 11 19 15 18 Q15 14 22 10 Q29 14 29 18 C34 20 35 25 31 28 L27 28 L27 32 L17 32 Z')
  brush.strokeStyle = '#ffda78'
  brush.lineWidth = 2.8
  brush.stroke(keyBow)
  return brush.getImageData(0, 0, canvas.width, canvas.height)
}
