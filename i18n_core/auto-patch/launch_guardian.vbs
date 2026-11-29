Set sh = CreateObject("WScript.Shell")
userProf = sh.ExpandEnvironmentStrings("%USERPROFILE%")
psPath = userProf & "\.gemini\config\auto-patch\agy_patch_guardian.ps1"
sh.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & psPath & """", 0, False
