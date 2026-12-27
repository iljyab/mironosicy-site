Get-ChildItem -File -Filter '*.jpg' | ForEach-Object {
    .\ffmpeg.exe -n -i $_.FullName -c:v libwebp -quality 80 ([System.IO.Path]::ChangeExtension($_.FullName, '.webp'))
}