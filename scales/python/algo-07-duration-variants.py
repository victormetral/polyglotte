import time


def with_if_else(total: int) -> str:
    minutes = total // 60
    seconds = total % 60
    if seconds < 10:
        return f"{minutes}:0{seconds}"
    return f"{minutes}:{seconds}"


def with_divmod(total: int) -> str:
    minutes, seconds = divmod(total, 60)
    return f"{minutes}:{seconds:02d}"


def with_zfill(total: int) -> str:
    return f"{total // 60}:{str(total % 60).zfill(2)}"


def with_strftime(total: int) -> str:
    return time.strftime("%M:%S", time.gmtime(total))


print(with_if_else(185), with_divmod(185), with_zfill(185), with_strftime(185))
print(with_if_else(3725), with_divmod(3725), with_strftime(3725))
