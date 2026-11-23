<?php

$title = "Nocturne in E-flat";
$composer = "Chopin";

echo strlen($title) . PHP_EOL;
echo strtoupper($title) . PHP_EOL;
var_dump(str_contains($title, "Nocturne"));
echo substr($title, 0, 8) . PHP_EOL;
print_r(explode(" ", $title)) . PHP_EOL;
echo "$composer - $title" . PHP_EOL;
echo strlen("Élan") . PHP_EOL;

$word = "Bach";
$word[0] = "b";
echo $word . PHP_EOL;
