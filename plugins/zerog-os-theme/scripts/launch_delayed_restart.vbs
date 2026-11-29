Set sh = CreateObject("WScript.Shell")
userProf = sh.ExpandEnvironmentStrings("%USERPROFILE%")
psPath = userProf & "\.gemini\config\plugins\zerog-os-theme\scripts\restart_apply_zerog.ps1"
sh.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & psPath & """ -DelaySeconds 10", 0, False
