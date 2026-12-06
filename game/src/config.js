// Shared layout and story text for Mira and the Last Light.
export const W = 1280;
export const H = 720;
export const GROUND_Y = 560;
export const WALK_SPEED = 260;

export const LINES = {
  intro: [
    { who: 'Narrator', text: 'Dusk. The last ferry left an hour ago — and the great lamp has gone dark.' },
    { who: 'Mira', text: 'The lamp oil ran dry at noon. Out there, a ship is counting on my light.' },
    { who: 'Mira', text: 'Click the ground to walk. Click things to use them. Click an item, then a hotspot, to use it.' },
  ],
  telescope: [
    { who: 'Mira', text: 'There — the Aurelia, signalling: flash... flash... "keeper, we cannot see the point."' },
    { who: 'Ship', text: 'Flash. Flash. "Keeper — where is your light?"' },
  ],
  matBefore: [
    { who: 'Mira', text: 'Under the doormat, where I always hide it... the spare boathouse key!' },
  ],
  matAfter: [
    { who: 'Mira', text: 'Just grit and a very old coin under there now.' },
  ],
  flaskBefore: [
    { who: 'Mira', text: 'My oil flask — half full. That will wake the lamp up.' },
  ],
  flaskAfter: [
    { who: 'Mira', text: 'Empty shelf. The flask is in my pocket now.' },
  ],
  doorLocked: [
    { who: 'Mira', text: 'Locked tight. The boathouse key hides under the doormat, as always.' },
  ],
  doorWrongItem: [
    { who: 'Mira', text: 'The oil flask does not open locks. Funny, that.' },
  ],
  doorOpen: [
    { who: 'Mira', text: 'Click. The boathouse door swings open — nets, rope, and the spare oil tin inside.' },
    { who: 'Mira', text: 'Good. Now the lamp.' },
  ],
  doorAgain: [
    { who: 'Mira', text: 'The boathouse stands open, smelling of tar and rope.' },
  ],
  lampNoOil: [
    { who: 'Mira', text: 'Dry as a bone. She needs oil before she will burn — the flask on the porch shelf.' },
  ],
  lampWrongItem: [
    { who: 'Mira', text: 'A key will not light a lamp, however brass it is.' },
  ],
  lampLit: [
    { who: 'Mira', text: 'There she is. The last light on the point, burning bright.' },
    { who: 'Ship', text: 'Flash... flash... "Thank you, keeper. We see the point. We are safe."' },
    { who: 'Mira', text: 'Safe home, Aurelia. That is the whole job, really.' },
  ],
  miraEarly: [
    { who: 'Mira', text: 'Thirty-one years I have kept this light. The lamp never fails — I just forgot the oil.' },
  ],
  miraMid: [
    { who: 'Mira', text: 'Key in pocket, door open. One lamp to wake, and the Aurelia can find her way.' },
  ],
  miraDone: [
    { who: 'Mira', text: 'Light burning, ship safe. Time for tea — and that is the end of the day\'s adventures.' },
  ],
};
