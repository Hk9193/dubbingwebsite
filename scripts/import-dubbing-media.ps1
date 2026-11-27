param([string]$Source = (Join-Path $HOME 'Downloads'))
$ErrorActionPreference = 'Stop'
$clips = [ordered]@{
  'horror' = 'Web_Video (2).mp4'
  'global-campaign' = 'Bearded_man_speaking_with_cigar.mp4'
  'brand-story' = 'KGM Short_Web Video 2.mov'
  'documentary' = 'Showreel_Dubbing_Web Video 1.mp4'
}
$hero = 'Golden glyphs fan from parted lips(1).png'
foreach ($name in @($hero) + @($clips.Values)) {
  if (!(Test-Path -LiteralPath (Join-Path $Source $name) -PathType Leaf)) {
    throw "Missing $name in $Source. Supply the folder using -Source."
  }
}
if (!(Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  throw 'Install FFmpeg with winget install --id Gyan.FFmpeg -e and reopen VS Code.'
}
$dest = Join-Path $PSScriptRoot '../src/assets/dubbing'
$stage = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $stage | Out-Null
function Encode([string[]]$Options) {
  & ffmpeg -hide_banner -loglevel error -nostdin @Options
  if ($LASTEXITCODE -ne 0) { throw 'FFmpeg could not convert the supplied file.' }
}
try {
  Encode @('-i',(Join-Path $Source $hero),'-frames:v','1','-quality','90',(Join-Path $stage 'hero.webp'))
  foreach ($id in $clips.Keys) {
    $video = Join-Path $stage "$id.mp4"
    Encode @('-i',(Join-Path $Source $clips[$id]),'-map','0:v:0','-map','0:a:0?','-vf',"scale=w='min(1280,iw)':h=-2,setsar=1",'-c:v','libx264','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',$video)
    Encode @('-i',$video,'-vf','thumbnail=30,scale=640:-2','-frames:v','1',(Join-Path $stage "$id.webp"))
  }
  New-Item -ItemType Directory -Force -Path $dest | Out-Null
  Copy-Item -Path (Join-Path $stage '*') -Destination $dest -Force
} finally { Remove-Item -LiteralPath $stage -Recurse -Force }
