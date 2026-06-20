$ErrorActionPreference = "Stop"

$workspace = Split-Path -Parent $PSScriptRoot
$zipPath = Join-Path $PSScriptRoot "hpcl-sems-project.zip"
$tempRoot = Join-Path $env:TEMP ("hpcl-sems-package-" + [guid]::NewGuid().ToString())
$packageRoot = Join-Path $tempRoot "hpcl-sems"

New-Item -ItemType Directory -Path $packageRoot | Out-Null

$items = @("backend", "frontend", "database", "docs", "README.md")
foreach ($item in $items) {
  $source = Join-Path $workspace $item
  if (Test-Path $source) {
    Copy-Item -Path $source -Destination $packageRoot -Recurse -Force
  }
}

if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}

Compress-Archive -Path (Join-Path $packageRoot "*") -DestinationPath $zipPath -Force
Remove-Item $tempRoot -Recurse -Force

Write-Host "Created $zipPath"
