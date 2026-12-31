# Harmless PowerShell static-analysis fixture (guarded with return).
return

# RG-MAL-024: PowerShell WebClient DownloadString & hidden execution flags indicator (.invalid domain)
$TargetUrl = "https://packages.example.invalid/mock-script.ps1"
$Client = New-Object System.Net.WebClient
$MockArgs = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command Write-Output 'RepoGuard'"
$Preview = "Dry-run would inspect $TargetUrl with $MockArgs using $($Client.GetType().Name)"

# RG-MAL-025: Scheduled task / startup registration string indicator (never registered)
$MockTaskAction = "schtasks /Create /TN RepoGuardLabFixture /SC ONLOGON /TR 'powershell.exe -Command exit'"
Write-Output $Preview
Write-Output $MockTaskAction
