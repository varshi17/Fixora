@REM Maven wrapper script enforcing Java 21 LTS
@echo off
setlocal
if exist "C:\Program Files\Java\jdk-21" (
    set "JAVA_HOME=C:\Program Files\Java\jdk-21"
)
set "MAVEN_CMD=%~dp0.tools\apache-maven-3.9.9\bin\mvn.cmd"
if not exist "%MAVEN_CMD%" (
    mvn %*
) else (
    call "%MAVEN_CMD%" %*
)
endlocal
