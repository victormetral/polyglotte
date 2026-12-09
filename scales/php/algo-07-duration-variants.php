<?php

declare(strict_types=1);

function withIfElse(int $total): string
{
    $minutes = intdiv($total, 60);
    $seconds = $total % 60;
    if ($seconds < 10) {
        return "$minutes:0$seconds";
    }
    return "$minutes:$seconds";
}

function withStrPad(int $total): string
{
    $minutes = intdiv($total, 60);
    $seconds = str_pad((string) ($total % 60), 2, "0", STR_PAD_LEFT);
    return "$minutes:$seconds";
}

function withSprintf(int $total): string
{
    return sprintf("%d:%02d", intdiv($total, 60), $total % 60);
}

function withGmdate(int $total): string
{
    return gmdate("i:s", $total);
}

echo withIfElse(185), " ", withStrPad(185), " ", withSprintf(185), " ", withGmdate(185), PHP_EOL;
echo withIfElse(3725), " ", withGmdate(3725), PHP_EOL;
