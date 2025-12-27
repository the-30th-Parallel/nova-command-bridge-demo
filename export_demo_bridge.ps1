# =====================================================
# Nova Command Bridge — Demo Export (Windows / Local)
# =====================================================

param(
    [switch]$Cinematic,
    [switch]$BlurSensitive
)

# ---- CONFIG ----
$SOURCE = "$PSScriptRoot\_source_bridge"
$OUTPUT = "$PSScriptRoot\demo"
$DATE   = Get-Date -Format "yyyy-MM-dd HH:mm"

Write-Host "🚀 Nova Demo Export Starting..."

# ---- CLEAN OUTPUT ----
if (Test-Path $OUTPUT) {
    Remove-Item $OUTPUT -Recurse -Force
}
New-Item -ItemType Directory -Path $OUTPUT | Out-Null

# ---- COPY FILES ----
Copy-Item "$SOURCE\*" $OUTPUT -Recurse -Force

# ---- STRIP PHP ----
Get-ChildItem $OUTPUT -Recurse -Include *.php | ForEach-Object {
    $html = $_.FullName -replace '\.php$', '.html'
    (Get-Content $_.FullName | Where-Object {$_ -notmatch '<\?php'}) |
        Set-Content $html
    Remove-Item $_.FullName
}

# ---- INJECT DEMO BANNER ----
$index = "$OUTPUT\index.html"
(Get-Content $index) -replace '<body>',
"<body>
<div class='demo-banner'>READ-ONLY DEMO • Generated $DATE</div>" |
Set-Content $index

# ---- APPEND DEMO CSS ----
$css = "$OUTPUT\bridge-demo.css"
Add-Content $css "`n/* ===== DEMO MODE ===== */"
Add-Content $css "* { pointer-events: none; }"
Add-Content $css ".demo-banner { background:#332200; color:#ffcc66; padding:8px; text-align:center; font-size:12px; }"

if ($Cinematic) {
    Add-Content $css "body { animation: fadeIn 1.2s ease-out; }"
    Add-Content $css "@keyframes fadeIn { from {opacity:0;} to {opacity:1;} }"
    Write-Host "🎬 Cinematic mode enabled"
}

if ($BlurSensitive) {
    Add-Content $css ".sensitive { filter: blur(6px); }"
    Write-Host "🫥 Blur-sensitive mode enabled"
}

# ---- README ----
@"
Nova Command Bridge — Demo Export

• Static HTML/CSS only
• No backend
• No live data
• Generated: $DATE
"@ | Set-Content "$OUTPUT\README.txt"

Write-Host "Demo export complete"
Write-Host "Output folder: demo"
