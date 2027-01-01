Add-Type -AssemblyName System.Drawing

function New-FinanceIcon {
  param(
    [int]$Size,
    [string]$OutputPath,
    [bool]$Maskable = $false
  )

  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml("#1f2a44"))

  $scale = $Size / 512.0
  if ($Maskable) { $scale *= 0.78 }
  $offset = ($Size - 512 * $scale) / 2

  function Get-Rect([double]$X, [double]$Y, [double]$Width, [double]$Height) {
    return New-Object System.Drawing.RectangleF(
      [single]($offset + $X * $scale),
      [single]($offset + $Y * $scale),
      [single]($Width * $scale),
      [single]($Height * $scale)
    )
  }

  $paper = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#f7f9fc"))
  $blue = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#2858d8"))
  $amber = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#f2a33a"))
  $linePen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#d9e1ee"), [single](22 * $scale))
  $darkPen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#1f2a44"), [single](16 * $scale))
  $darkPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $darkPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

  $paperRect = Get-Rect 102 116 308 280
  $paperRadius = [System.Drawing.SizeF]::new([single](42 * $scale), [single](42 * $scale))
  $graphics.FillRoundedRectangle($paper, $paperRect, $paperRadius)
  $graphics.DrawLine($linePen, [single]($offset + 102 * $scale), [single]($offset + 188 * $scale), [single]($offset + 410 * $scale), [single]($offset + 188 * $scale))
  $blueRadius = [System.Drawing.SizeF]::new([single](13 * $scale), [single](13 * $scale))
  $graphics.FillRoundedRectangle($blue, (Get-Rect 172 264 168 26), $blueRadius)
  $graphics.FillRoundedRectangle($blue, (Get-Rect 172 320 104 26), $blueRadius)
  $graphics.FillEllipse($amber, (Get-Rect 302 286 124 124))
  $centerX = $offset + 364 * $scale
  $centerY = $offset + 348 * $scale
  $half = 24 * $scale
  $graphics.DrawLine($darkPen, [single]($centerX - $half), [single]$centerY, [single]($centerX + $half), [single]$centerY)
  $graphics.DrawLine($darkPen, [single]$centerX, [single]($centerY - $half), [single]$centerX, [single]($centerY + $half))

  $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $darkPen.Dispose()
  $linePen.Dispose()
  $amber.Dispose()
  $blue.Dispose()
  $paper.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

$assets = Join-Path $PSScriptRoot "..\assets"
New-FinanceIcon -Size 192 -OutputPath (Join-Path $assets "icon-192.png")
New-FinanceIcon -Size 512 -OutputPath (Join-Path $assets "icon-512.png")
New-FinanceIcon -Size 512 -OutputPath (Join-Path $assets "icon-maskable-512.png") -Maskable $true
Write-Host "Finance PNG icons generated."
