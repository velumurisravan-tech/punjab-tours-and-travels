param(
  [Parameter(Mandatory = $true)]
  [string]$BucketName,

  [Parameter(Mandatory = $true)]
  [string]$DistributionId
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$AwsCommand = Get-Command aws -ErrorAction SilentlyContinue

if (-not $AwsCommand -and (Test-Path "C:\Program Files\Amazon\AWSCLIV2\aws.exe")) {
  $AwsCommand = "C:\Program Files\Amazon\AWSCLIV2\aws.exe"
}

if (-not $AwsCommand) {
  throw "AWS CLI was not found. Install AWS CLI v2, then open a new terminal and try again."
}

& $AwsCommand s3 sync $ProjectRoot "s3://$BucketName" `
  --delete `
  --exclude ".git/*" `
  --exclude "infrastructure/*" `
  --exclude "scripts/*" `
  --exclude "README.md"

& $AwsCommand cloudfront create-invalidation `
  --distribution-id $DistributionId `
  --paths "/*"

Write-Host "Deployment uploaded and CloudFront invalidation created."
