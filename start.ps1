# PowerShell script to start the dev server
# This bypasses the execution policy issue

Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force -ErrorAction SilentlyContinue

# Try to find npm
$npmPath = "C:\Program Files\nodejs\npm.cmd"
if (Test-Path $npmPath) {
    & $npmPath start
} else {
    # Try to find npm in PATH
    $npm = Get-Command npm -ErrorAction SilentlyContinue
    if ($npm) {
        npm start
    } else {
        Write-Host "Error: npm not found. Please install Node.js or add it to your PATH." -ForegroundColor Red
        exit 1
    }
}
