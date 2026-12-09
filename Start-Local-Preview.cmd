@echo off
setlocal
cd /d "%~dp0"
title Amardeep local preview
echo Open http://127.0.0.1:3000/#solution when Next.js reports Ready.
echo Keep this window open while previewing the website.
call npm.cmd run dev -- --webpack --hostname 127.0.0.1 --port 3000
if errorlevel 1 pause
