# Simple PowerShell HTTP Server
$Hso = New-Object Net.HttpListener
$Hso.Prefixes.Add("http://localhost:8000/")
$Hso.Start()

$BasePath = "$PSScriptRoot"
Write-Host "Server started at http://localhost:8000/"
Write-Host "Serving files from $BasePath"

Try {
    While ($Hso.IsListening) {
        $HC = $Hso.GetContext()
        $HRes = $HC.Response
        $HReq = $HC.Request
        $Path = $HReq.Url.LocalPath
        $LocalPath = "$BasePath$Path".Replace("/", "\")
        
        # Default to index.html for root requests
        if ($Path -eq "/") {
            $LocalPath = "$BasePath\index.html"
        }
        
        Write-Host "$($HReq.HttpMethod) $Path"
        
        if (Test-Path $LocalPath -PathType Leaf) {
            $ContentType = "text/plain"
            
            # Set content type based on file extension
            switch ([System.IO.Path]::GetExtension($LocalPath)) {
                ".html" { $ContentType = "text/html" }
                ".css"  { $ContentType = "text/css" }
                ".js"   { $ContentType = "application/javascript" }
                ".json" { $ContentType = "application/json" }
                ".png"  { $ContentType = "image/png" }
                ".jpg"  { $ContentType = "image/jpeg" }
                ".gif"  { $ContentType = "image/gif" }
                ".svg"  { $ContentType = "image/svg+xml" }
            }
            
            $Buffer = [System.IO.File]::ReadAllBytes($LocalPath)
            $HRes.ContentLength64 = $Buffer.Length
            $HRes.ContentType = $ContentType
            $HRes.OutputStream.Write($Buffer, 0, $Buffer.Length)
        } else {
            $HRes.StatusCode = 404
            $NotFoundMessage = "404 - File not found: $Path"
            $Buffer = [System.Text.Encoding]::UTF8.GetBytes($NotFoundMessage)
            $HRes.ContentLength64 = $Buffer.Length
            $HRes.OutputStream.Write($Buffer, 0, $Buffer.Length)
        }
        
        $HRes.Close()
    }
} Finally {
    $Hso.Stop()
}