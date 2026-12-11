$ErrorActionPreference = "Stop"
$outDir = Join-Path $PSScriptRoot "..\public\sites\malamahanadu"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$assets = @(
  @{ url = "https://malamahanadu.org/favicon.svg"; file = "favicon.svg" },
  @{ url = "https://malamahanadu.org/assets/logo-CcBdbuRS.png"; file = "logo.png" },
  @{ url = "https://malamahanadu.org/assets/ambedkar-DbqC31ws.png"; file = "ambedkar.png" },
  @{ url = "https://malamahanadu.org/assets/chennaiah-HXH6hPdq.jpg"; file = "chennaiah.jpg" },
  @{ url = "https://malamahanadu.org/assets/venkateswarlu-C35K75xu.jpg"; file = "venkateswarlu.jpg" },
  @{ url = "https://malamahanadu.org/assets/ranjith-kumar-Dd1jIRxe.jpg"; file = "ranjith-kumar.jpg" },
  @{ url = "https://malamahanadu.org/assets/1-ivalP4oL.jpg"; file = "gathering-1.jpg" },
  @{ url = "https://malamahanadu.org/assets/2-D2jVuAnn.jpg"; file = "gathering-2.jpg" },
  @{ url = "https://malamahanadu.org/assets/Ashoka_Chakra.svg-DElzPtgV.png"; file = "ashoka-chakra.png" },
  @{ url = "https://malamahanadu.org/assets/signature-mala-DBcie075.jpg"; file = "signature.jpg" },
  @{ url = "https://malamahanadu.org/assets/pv%20rao-BxxvSND7.jpg"; file = "pv-rao.jpg" },
  @{ url = "https://malamahanadu.org/qr.jpeg"; file = "qr.jpg" }
)

foreach ($asset in $assets) {
  $dest = Join-Path $outDir $asset.file
  $meta = curl.exe -4 -sSL --max-time 30 -o $dest -w "%{http_code} %{content_type} %{size_download}" $asset.url
  Write-Host "$($asset.file) -> $meta"
}
