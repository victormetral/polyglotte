function withIfElse(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (seconds < 10) {
    return `${minutes}:0${seconds}`;
  }
  return `${minutes}:${seconds}`;
}

function withTernary(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return seconds < 10 ? `${minutes}:0${seconds}` : `${minutes}:${seconds}`;
}

function withPadStart(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function withSlice(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = ("0" + (total % 60)).slice(-2);
  return `${minutes}:${seconds}`;
}

function withDate(total: number): string {
  return new Date(total * 1000).toISOString().slice(14, 19);
}

console.log(withIfElse(185), withTernary(185), withPadStart(185), withSlice(185), withDate(185));
console.log(withIfElse(3725), withDate(3725));
