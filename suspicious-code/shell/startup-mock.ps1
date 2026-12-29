# Harmless PowerShell static-analysis fixture (guarded with return).
return

# RG-MAL-011: Base64 encoded command & Invoke-Expression indicator on harmless Write-Output
$EncodedBenign = "VwByAGkAdABlAC0ATwB1AHQAcAB1AHQAIAAiAFIAZQBwAG8ARwB1AGEAcgBkACIA"
$Decoded = [System.Text.Encoding]::Unicode.GetString([System.Convert]::FromBase64String($EncodedBenign))
Invoke-Expression $Decoded
