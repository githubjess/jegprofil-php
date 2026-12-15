$ErrorActionPreference = 'Stop'

$node = Get-Command node.exe -CommandType Application -ErrorAction SilentlyContinue
if (-not $node) {
    throw 'Install Node.js and ensure node.exe is on PATH, then retry.'
}

$vsix = & $node.Source (Join-Path $PSScriptRoot 'tools/vscode-dev-controls/package.cjs')
if ($LASTEXITCODE -ne 0 -or -not $vsix -or -not (Test-Path -LiteralPath $vsix -PathType Leaf)) {
    throw 'Could not package the Development Controls extension.'
}

$cli = (Get-Command code.cmd -CommandType Application -ErrorAction SilentlyContinue).Source
if (-not $cli) {
    $cli = @(
        "$env:LOCALAPPDATA\Programs\Microsoft VS Code\bin\code.cmd"
        "$env:ProgramFiles\Microsoft VS Code\bin\code.cmd"
    ) | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
}
if (-not $cli) {
    throw "VS Code CLI unavailable. In VS Code, choose Extensions: Install from VSIX... and select $vsix"
}

& $cli --install-extension $vsix
if ($LASTEXITCODE -ne 0) {
    throw "Extension installation failed. Retry with Extensions: Install from VSIX... using $vsix"
}
Write-Host 'Open the trusted jegprofil-php folder in VS Code. Reload the window if the buttons are missing.'
