# Trip Tales: install, set up the database and start both servers.
#
#   .\start.ps1             uses MySQL, with the details in backend\.env
#   .\start.ps1 -Sqlite     uses a local SQLite file, so MySQL is not needed
#   add -SetupOnly          to prepare everything without starting the servers
param(
    [switch]$Sqlite,
    [switch]$SetupOnly
)

$ErrorActionPreference = 'Stop'
$backend = Join-Path $PSScriptRoot 'backend'
$frontend = Join-Path $PSScriptRoot 'frontend'
# The virtual environment is kept outside the project so OneDrive doesn't sync it.
$venv = Join-Path $env:USERPROFILE '.venvs\trip-tales'
$python = Join-Path $venv 'Scripts\python.exe'

function Assert-Success($step) {
    if ($LASTEXITCODE -ne 0) { throw "$step failed. See the message above." }
}

if (-not (Test-Path $python)) {
    py -3.12 -m venv $venv
    Assert-Success 'Creating the Python environment'
}
& $python -m pip install --quiet --disable-pip-version-check -r (Join-Path $backend 'requirements.txt')
Assert-Success 'Installing Python packages'

$envFile = Join-Path $backend '.env'
if (-not (Test-Path $envFile)) {
    $key = & $python -c "import secrets; print(secrets.token_urlsafe(50))"
    $demo = & $python -c "import secrets; print(secrets.token_urlsafe(9))"
    (Get-Content (Join-Path $backend '.env.example')) `
        -replace '^DJANGO_SECRET_KEY=.*', "DJANGO_SECRET_KEY=$key" `
        -replace '^DEMO_PASSWORD=.*', "DEMO_PASSWORD=$demo" |
        Set-Content $envFile -Encoding ascii
    Write-Host 'Created backend\.env. For MySQL, put your database password in it.'
}

if ($Sqlite) {
    $env:DB_ENGINE = 'sqlite'
    $env:DB_NAME = Join-Path $backend 'db.sqlite3'
}

$manage = Join-Path $backend 'manage.py'
& $python $manage migrate
if ($LASTEXITCODE -ne 0) {
    throw 'Database setup failed. Check the DB_ settings in backend\.env, or run: .\start.ps1 -Sqlite'
}
& $python $manage seed_demo
Assert-Success 'Adding the sample data'

Push-Location $frontend
try {
    if (-not (Test-Path 'node_modules')) {
        npm ci
        Assert-Success 'Installing frontend packages'
    }
    if ($SetupOnly) {
        Write-Host 'Setup finished.'
        return
    }
    Start-Process powershell -WorkingDirectory $backend -ArgumentList '-NoExit', '-Command', "& '$python' manage.py runserver"
    Write-Host ''
    Write-Host 'Website: http://localhost:5173      Admin: http://localhost:5173/admin'
    Write-Host 'Demo logins: admin@triptales.test and traveler@triptales.test'
    Write-Host 'Their password is DEMO_PASSWORD in backend\.env.'
    npm run dev
}
finally {
    Pop-Location
}
