<?php

$word = "Kayak";
$lower = mb_strtolower($word);
$reversed = implode("", array_reverse(mb_str_split($lower)));
$isPalindrome = $lower === $reversed;
echo $word . " → " . var_export($isPalindrome, true) . PHP_EOL;
