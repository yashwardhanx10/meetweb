$files = Get-ChildItem -Path . -Filter *.html
foreach ($f in $files) {
    $content = Get-Content $f.FullName -Raw
    $content = [regex]::Replace($content, '<img src="[^"]+" class="community-card-banner" alt="([^"]+)">', {
        param($match)
        $alt = $match.Groups[1].Value
        $img = "assets/cat_social.png"
        
        if ($alt -match "Tech|Startups|Design|Code|Web|Startup") { $img = "assets/cat_tech.png" }
        elseif ($alt -match "Food|Breakfast|Coffee|Baking") { $img = "assets/cat_food.png" }
        elseif ($alt -match "Outdoors|Running|Runners|Hiking|Trekking|Walks|Lake Trails") { $img = "assets/cat_outdoors.png" }
        elseif ($alt -match "Sports|Cycling|Badminton|Football") { $img = "assets/cat_sports.png" }
        elseif ($alt -match "Arts|Art|Photo|Photography|Music|Writers|History|Culture|Movies") { $img = "assets/cat_arts.png" }
        elseif ($alt -match "Books|Reading|Discussion") { $img = "assets/cat_books.png" }
        
        return "<img src=`"$img`" class=`"community-card-banner`" alt=`"$alt`">"
    })
    Set-Content -Path $f.FullName -Value $content -NoNewline
}
Write-Output "Done"
