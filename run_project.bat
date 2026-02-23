@echo off
title LuminaDocs Runner

echo Starting LuminaDocs Backend...
start cmd /k "cd IntelliDocs && mvnw spring-boot:run"

echo Starting LuminaDocs Frontend...
start cmd /k "cd intellidocs-frontend && npm run dev"

echo Both services are starting!
pause