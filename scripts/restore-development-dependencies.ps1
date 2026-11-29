$ErrorActionPreference='Stop'
$recordRoot='C:\Users\golde\GitHub\feelgood-app\output\c-restore-nuvia-planner-20261129'
$jobs=@(
  @{Destination='C:\Users\golde\.codex\worktrees\nuvia-monthly-growth-qa\nuvia';Source='G:\C_Archive_20261128\IdleDevelopment\nuvia-monthly-growth-qa\nuvia';Modules='C:\Users\golde\AppData\Local\Temp\nuvia-storyboard-release-candidate-20261127\node_modules'},
  @{Destination='C:\Users\golde\.codex\worktrees\planner-activity-writing-fix\nuvia-top5';Source='G:\C_Archive_20261128\IdleDevelopment\planner-activity-writing-fix\nuvia-top5';Modules='G:\C_Archive_20261128\PreviousDevelopmentArtifacts\FinalVerified\.report-stage\nuvia-top5\node_modules'}
)
foreach($job in $jobs){
  $pairs=@(@{Source=$job.Modules;Destination="$($job.Destination)\node_modules"})
  foreach($group in @('apps','packages')){
    foreach($directory in Get-ChildItem -LiteralPath "$($job.Source)\$group" -Directory){
      if(Test-Path -LiteralPath "$($directory.FullName)\node_modules"){
        $pairs+=@{Source="$($directory.FullName)\node_modules";Destination="$($job.Destination)\$group\$($directory.Name)\node_modules"}
      }
    }
  }
  foreach($pair in $pairs){
    & robocopy $pair.Source $pair.Destination /E /XJ /MT:16 /R:1 /W:1 /NFL /NDL /NP /NJH | Out-File "$recordRoot\dependencies-copy.log" -Append -Encoding utf8
    if($LASTEXITCODE -ge 8){throw "Dependency copy failed: $($pair.Source)"}
  }
  foreach($group in @('apps','packages')){
    foreach($directory in Get-ChildItem -LiteralPath "$($job.Destination)\$group" -Directory){
      $manifest=Join-Path $directory.FullName 'package.json'
      if(Test-Path -LiteralPath $manifest){
        $package=Get-Content -LiteralPath $manifest -Raw | ConvertFrom-Json
        if($package.name){
          $link=Join-Path "$($job.Destination)\node_modules" $package.name
          if(-not(Test-Path -LiteralPath $link)){
            New-Item -ItemType Directory -Path (Split-Path $link) -Force | Out-Null
            New-Item -ItemType Junction -Path $link -Target $directory.FullName | Out-Null
          }
        }
      }
    }
  }
  Write-Output "DEPENDENCIES_RESTORED $($job.Destination)"
}
