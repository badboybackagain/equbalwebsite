export function phasePoint(t, degrees) {
  return [320 + 220 * Math.sin(3 * t + degrees * Math.PI / 180), 208 - 145 * Math.sin(2 * t)];
}

export function phasePath(degrees) {
  return Array.from({ length: 361 }, (_, index) => {
    const [x, y] = phasePoint(index * Math.PI / 180, degrees);
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export function sineCoordinates(degrees) {
  const radians = degrees * Math.PI / 180;
  const sine = Math.sin(radians);
  return {
    x: 79 + 52 * Math.cos(radians),
    y: 88 - 52 * sine,
    waveX: 199 + 251 * degrees / 360,
    label: (Math.abs(sine) < .0005 ? 0 : sine).toFixed(2),
  };
}
