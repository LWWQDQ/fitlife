Add-Type -AssemblyName System.Drawing

function New-Icon {
  param(
    [int]$Size,
    [string]$OutputPath,
    [bool]$Maskable = $false
  )

  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

  $backgroundColor = [System.Drawing.ColorTranslator]::FromHtml("#17362f")
  $graphics.Clear($backgroundColor)

  $scale = $Size / 512.0
  if ($Maskable) {
    $scale *= 0.78
  }
  $offset = ($Size - (512 * $scale)) / 2

  function Get-ScaledRect([double]$X, [double]$Y, [double]$Width, [double]$Height) {
    return New-Object System.Drawing.RectangleF(
      [single]($offset + $X * $scale),
      [single]($offset + $Y * $scale),
      [single]($Width * $scale),
      [single]($Height * $scale)
    )
  }

  $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#f7faf7"))
  $accentBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#ff8a4c"))
  $accentPen = New-Object System.Drawing.Pen($backgroundColor, [single](14 * $scale))
  $accentPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $accentPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

  $graphics.FillRectangle($whiteBrush, (Get-ScaledRect 124 130 86 252))
  $graphics.FillRectangle($whiteBrush, (Get-ScaledRect 124 130 264 70))
  $graphics.FillRectangle($whiteBrush, (Get-ScaledRect 124 220 154 68))

  $circleRect = Get-ScaledRect 336 336 92 92
  $graphics.FillEllipse($accentBrush, $circleRect)
  $centerX = $circleRect.X + $circleRect.Width / 2
  $centerY = $circleRect.Y + $circleRect.Height / 2
  $plusHalf = 20 * $scale
  $graphics.DrawLine($accentPen, [single]($centerX - $plusHalf), [single]$centerY, [single]($centerX + $plusHalf), [single]$centerY)
  $graphics.DrawLine($accentPen, [single]$centerX, [single]($centerY - $plusHalf), [single]$centerX, [single]($centerY + $plusHalf))

  $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $accentPen.Dispose()
  $accentBrush.Dispose()
  $whiteBrush.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

$assets = Join-Path $PSScriptRoot "..\assets"
New-Icon -Size 192 -OutputPath (Join-Path $assets "icon-192.png")
New-Icon -Size 512 -OutputPath (Join-Path $assets "icon-512.png")
New-Icon -Size 512 -OutputPath (Join-Path $assets "icon-maskable-512.png") -Maskable $true

Write-Host "FitLife PNG icons generated."
