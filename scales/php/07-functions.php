<?php

declare(strict_types=1);

function formatDuration(int $totalSeconds): string
{
    $minutes = intdiv($totalSeconds, 60);
    $seconds = $totalSeconds % 60;
    return $minutes . ":" . str_pad((string) $seconds, 2, "0", STR_PAD_LEFT);
}

echo formatDuration(185) . PHP_EOL;
echo formatDuration(42) . PHP_EOL;
echo formatDuration("185") . PHP_EOL;
