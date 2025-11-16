import { Warrior } from './class/Warrior.js';
import { Pilot } from './class/Pilot.js';
import { Medic } from './class/Medic.js';
import { Engineer } from './class/Enginner.js';

const soldado = new Warrior('Gerald', 100, 10, 10, 10);
const piloto = new Pilot('Steven', 100, 10, 10, 10);
const medico = new Medic('Dexter', 100, 10, 10, 15);
const engenheiro = new Engineer('Lester', 100, 10, 10, 15);

soldado.atttackTarget(piloto);
medico.atttackTarget(piloto);

console.log(piloto.energy);
