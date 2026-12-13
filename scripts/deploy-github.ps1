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

$secureToken = Read-Host "Enter your GitHub Personal Access Token (input hidden)" -AsSecureString
$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
$token = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
[System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)

if ([string]::IsNullOrWhiteSpace($token)) {
    throw "GitHub token cannot be empty."
}
$token = $token.Trim()
$basicAuth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("x-access-token:$token"))

try {
    Write-Host "2. Pushing full source code to 'source' branch..." -ForegroundColor Cyan
    git -c "http.extraheader=AUTHORIZATION: basic $basicAuth" push $repoUrl HEAD:refs/heads/source --force
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to push source branch."
    }

    Write-Host "3. Preparing static dist folder for 'main' branch..." -ForegroundColor Cyan
    $tempDir = Join-Path ([System.IO.Path]::GetTempPath()) ("lawglitch-dist-" + [guid]::NewGuid().ToString("N"))
    New-Item -ItemType Directory -Path $tempDir -Force | Out-Null
    Copy-Item -Path "$distDir\*" -Destination $tempDir -Recurse -Force

    Push-Location $tempDir
    try {
        git init | Out-Null
        git checkout -b main | Out-Null
        git add -A | Out-Null
        git commit -m "deploy: static dist build" | Out-Null
        git -c "http.extraheader=AUTHORIZATION: basic $basicAuth" push $repoUrl main --force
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
