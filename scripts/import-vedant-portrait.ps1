param([string]$ImagePath)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
if (!$ImagePath) {
  Add-Type -AssemblyName System.Windows.Forms
  $picker = New-Object System.Windows.Forms.OpenFileDialog
  $picker.Title = "Select the supplied Vedant Shimpi profile card"
  $picker.Filter = "PNG images (*.png)|*.png"
  if ($picker.ShowDialog() -ne 'OK') { return }
  $ImagePath = $picker.FileName
}
$image = [Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $ImagePath).Path)
try {
  $w = $image.Width
  $h = $image.Height
  if ([Math]::Abs($w / $h - 417 / 838) -gt 0.03) { throw "Select the full vertical Vedant profile card shown in the request." }
  $rect = [Drawing.Rectangle]::new([int]($w * 0.029), [int]($h * 0.005), [int]($w * 0.86), [int]($h * 0.36))
  $portrait = $image.Clone($rect, $image.PixelFormat)
  try {
    $portrait.Save((Join-Path $PSScriptRoot '../src/assets/studio/vedant-shimpi.webp'), [Drawing.Imaging.ImageFormat]::Webp)
  } finally { $portrait.Dispose() }
} finally { $image.Dispose() }
