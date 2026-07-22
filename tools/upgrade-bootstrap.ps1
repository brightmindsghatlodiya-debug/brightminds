# Upgrade all HTML pages: Bootstrap + jQuery + shared layout partials
$root = "c:\Users\KICT\Downloads\Bright mind AI"
$bootstrapCss = '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">'
$scripts = @"
<script src="https://code.jquery.com/jquery-3.7.1.min.js" integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
"@

$pageMap = @{
  'index.html' = 'home'
  'about.html' = 'about'
  'courses.html' = 'courses'
  'pricing.html' = 'pricing'
  'blog.html' = 'blog'
  'faq.html' = 'faq'
  'contact.html' = 'contact'
  'enquiry.html' = 'contact'
  'admission.html' = 'contact'
  'callback.html' = 'contact'
  'thank-you.html' = ''
  'testimonials.html' = 'about'
  'gallery.html' = 'about'
  'portfolio.html' = 'courses'
  'case-studies.html' = 'about'
  'careers.html' = 'about'
  'privacy-policy.html' = ''
  'terms.html' = ''
}

Get-ChildItem -Path $root -Recurse -Filter *.html | Where-Object { $_.FullName -notmatch '\\partials\\' } | ForEach-Object {
  $rel = $_.FullName.Substring($root.Length + 1).Replace('\','/')
  $depth = ($rel -split '/').Count - 1
  $base = if ($depth -eq 0) { '' } else { ('../' * $depth) }
  $name = Split-Path $rel -Leaf
  $page = if ($pageMap.ContainsKey($name)) { $pageMap[$name] } else { 'courses' }

  $html = Get-Content -Raw -Encoding UTF8 $file

  if ($html -notmatch 'bootstrap@5\.3\.3/dist/css') {
    $html = $html -replace '(<link rel="stylesheet" href="[^"]*styles\.css">)', "$bootstrapCss`n  `$1"
  }

  if ($html -match '<body>' -and $html -notmatch 'class="bm-site"') {
    $pageAttr = if ($page) { " data-page=`"$page`"" } else { '' }
    $html = $html -replace '<body>', "<body class=`"bm-site`" data-base=`"$base`"$pageAttr>"
  }

  # Remove inline header (site-header or compact header)
  $html = $html -replace '(?s)<!-- Header -->.*?</header>\s*', ''
  $html = $html -replace '(?s)<header class="site-header.*?</header>\s*', ''

  if ($html -notmatch 'id="site-header"') {
    $html = $html -replace '(<body[^>]*>)', "`$1`n<div id=`"site-header`"></div>"
  }

  # Remove old footer block through sticky cta before scripts
  $html = $html -replace '(?s)<footer class="site-footer.*?</footer>\s*', ''
  $html = $html -replace '(?s)<!-- Footer -->.*?</footer>\s*', ''
  $html = $html -replace '(?s)<div class="floating-actions">.*?</div>\s*', ''
  $html = $html -replace '(?s)<!-- Floating Actions -->.*?</div>\s*', ''
  $html = $html -replace '(?s)<div class="sticky-cta">.*?</div>\s*', ''
  $html = $html -replace '(?s)<!-- Sticky CTA -->.*?</div>\s*', ''

  if ($html -notmatch 'id="site-footer"') {
    $html = $html -replace '(</body>)', "<div id=`"site-footer`"></div>`n<div id=`"site-floating`"></div>`n`n$scripts`n<script src=`"${base}js/main.js`"></script>`n`$1"
  } else {
    $html = $html -replace '<script src="[^"]*main\.js"></script>', "$scripts`n<script src=`"${base}js/main.js`"></script>"
  }

  # Fix duplicate script tags
  while ($html -match '(?s)(<script src="https://code.jquery.com/jquery.*?</script>\s*){2,}') {
    $html = $html -replace '(?s)<script src="https://code.jquery.com/jquery-3.7.1.min.js"[^>]*></script>\s*(?=.*<script src="https://code.jquery.com/jquery)', ''
  }

  Set-Content -Path $file -Value $html.TrimEnd() -Encoding UTF8 -NoNewline
  Write-Host "Updated: $rel"
}

Write-Host "Done."
