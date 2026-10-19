$clientId = "01ab8ac9400c4e429b23"
$deviceCode = "934e1e66dba0e0e8d811a91a588b3e3f58e5e3a0"
$grantType = "urn:ietf:params:oauth:grant-type:device_code"
$token = $null

Write-Output "Waiting for authorization on https://github.com/login/device with code: 3CF3-DE97"

for ($i = 0; $i -lt 180; $i++) {
    Start-Sleep -Seconds 5
    $body = @{
        client_id = $clientId
        device_code = $deviceCode
        grant_type = $grantType
    }
    try {
        $res = Invoke-RestMethod -Method Post -Uri "https://github.com/login/oauth/access_token" -Body $body -Headers @{"Accept"="application/json"}
        if ($res.access_token) {
            $token = $res.access_token
            Write-Output "Authorization successful!"
            break
        } elseif ($res.error -ne "authorization_pending") {
            Write-Output "Error: $($res.error)"
            break
        }
    } catch {
        Write-Output "Exception: $($_.Exception.Message)"
    }
}

if ($token) {
    Write-Output "Pushing to GitHub..."
    cd "C:\vishvendra"
    $pushUrl = "https://${token}@github.com/vishvendrapartapsinghkachwaha-alt/Digital-growth.git"
    & "C:\vishvendra\git\cmd\git.exe" push -f $pushUrl main
    if ($LASTEXITCODE -eq 0) {
        Write-Output "PUSH_SUCCESS"
        [System.IO.File]::WriteAllText("C:\vishvendra\push_status.txt", "SUCCESS")
    } else {
        Write-Output "PUSH_FAILED"
        [System.IO.File]::WriteAllText("C:\vishvendra\push_status.txt", "FAILED")
    }
}
