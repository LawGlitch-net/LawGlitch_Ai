$ErrorActionPreference = "Stop"

$repoUrl = "https://github.com/LawGlitch-net/LawGlitch_Ai.git"
$distDir = ".output/public"

Write-Host "1. Building production bundle..." -ForegroundColor Cyan
bun run build
if ($LASTEXITCODE -ne 0) {
    throw "Build failed. Aborting deploy."
}

if (-not (Test-Path $distDir)) {
    throw "Static output directory '$distDir' not found."
}
if (-not (Test-Path (Join-Path $distDir "index.html"))) {
    Write-Warning "No index.html in '$distDir'. A static host may show a 404."
}

# Use $env:GITHUB_TOKEN if set, otherwise prompt
$token = $env:GITHUB_TOKEN
if ([string]::IsNullOrWhiteSpace($token)) {
    Read-Host "Copy your GitHub token, then press Enter (do NOT paste it)" | Out-Null
    $token = Get-Clipboard -Raw
}
$token = "$token".Trim()

# Real GitHub tokens are long; a failed Ctrl+V gives a single character
if ($token -notmatch '^(ghp_|github_pat_)[A-Za-z0-9_]{30,}$') {
    throw "Invalid token format (got $($token.Length) characters). It should start with 'ghp_' or 'github_pat_'."
}

$basicAuth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("x-access-token:$token"))
$authArgs = @("-c", "credential.helper=", "-c", "http.extraheader=AUTHORIZATION: basic $basicAuth")

try {
    Write-Host "2. Pushing full source code to 'source' branch..." -ForegroundColor Cyan
    git @authArgs push $repoUrl HEAD:refs/heads/source --force
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to push source branch."
    }

    Write-Host "3. Preparing static dist folder for 'main' branch..." -ForegroundColor Cyan
    $tempDir = Join-Path ([System.IO.Path]::GetTempPath()) ("lawglitch-dist-" + [guid]::NewGuid().ToString("N"))
    New-Item -ItemType Directory -Path $tempDir -Force | Out-Null
    Copy-Item -Path "$distDir\*" -Destination $tempDir -Recurse -Force
    if (-not (Test-Path "$tempDir\index.html") -and (Test-Path "$tempDir\_shell.html")) {
        Copy-Item -Path "$tempDir\_shell.html" -Destination "$tempDir\index.html" -Force
    }

    Push-Location $tempDir
    try {
        git init --quiet
        git symbolic-ref HEAD refs/heads/main
        git -c core.autocrlf=false add -A
        git commit --quiet -m "deploy: static dist build"
        if ($LASTEXITCODE -ne 0) {
            throw "Failed to commit static dist."
        }
        git @authArgs push $repoUrl main --force
        if ($LASTEXITCODE -ne 0) {
            throw "Failed to push static dist to main branch."
        }
    }
    finally {
        Pop-Location
        Remove-Item -Path $tempDir -Recurse -Force -ErrorAction SilentlyContinue
    }

    Write-Host "Done! Source pushed to 'source' and static dist pushed to 'main'." -ForegroundColor Green
}
finally {
    $token = $null
    $basicAuth = $null
}