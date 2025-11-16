import { Person } from './Person.js';

export class Pilot extends Person {
  constructor(name, energy, attackPower, defensePower, pilotSkill) {
    super(name, energy, attackPower, defensePower);
    this.pilotSkill = pilotSkill;
  }

  atttackTarget(target) {
    const attackPower = (this.attackPower + this.pilotSkill * 1.5).tofixed(2);
    const damage = attackPower - target.defensePower;
    target.energy -= damage > 0 ? damage : 0;
    console.log(
      `${this.name} atacou o alvo ${target.name} causando ${
        damage > 0 ? damage : 0
      } de dano!!`
    );
  }
}
