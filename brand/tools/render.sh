B="$(cd "$(dirname "$0")/.." && pwd -W)"
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
T="$(pwd -W)/r"
mkdir -p r
shot() { # svg out w h
  printf '<!doctype html><html><head><style>html,body{margin:0;background:transparent}img{display:block;width:%spx;height:%spx}</style></head><body><img src="file:///%s/%s"></body></html>' "$3" "$4" "$B" "$1" > r/p.html
  "$CH" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 --allow-file-access-from-files --window-size=$3,$4 --screenshot="$B/png/$2" "file:///$T/p.html" 2>/dev/null
}
shot kawthar-profile.svg kawthar-profile-640.png 640 640
shot kawthar-avatar.svg kawthar-avatar-512.png 512 512
shot kawthar-mark.svg kawthar-mark-512.png 512 512
shot kawthar-mark-white.svg kawthar-mark-white-512.png 512 512
shot kawthar-app-icon.svg kawthar-app-icon-1024.png 1024 1024
shot kawthar-app-icon.svg apple-touch-icon-180.png 180 180
shot kawthar-favicon.svg favicon-32.png 32 32
shot kawthar-logo.svg kawthar-logo.png 1072 336
shot kawthar-logo-dark.svg kawthar-logo-dark.png 1072 336
shot kawthar-cover.svg kawthar-cover-1640x624.png 1640 624
