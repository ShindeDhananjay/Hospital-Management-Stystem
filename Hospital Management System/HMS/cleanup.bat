@echo off
echo Deleting unnecessary DMS files...

del "view_dak.html"
del "settings.html"
del "reports.html"
del "assets\js\viewDak.js"
del "assets\js\settings.js"
del "assets\js\reports.js"
del "assets\js\filter.js"
del "assets\js\print.js"
del "assets\css\reset.css"
del "assets\css\theme.css"
del "assets\css\layout.css"
del "assets\css\responsive.css"

echo Cleanup complete.
pause