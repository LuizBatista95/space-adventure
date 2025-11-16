import { Person } from './Person.js';

export class Warrior extends Person {
  constructor(name, energy, attackPower, defensePower, shieldPower) {
    super(name, energy, attackPower, defensePower);
    this.shieldPower = shieldPower;
  }

  atttackTarget(target) {
    const attackPowerWarrior = this.attackPower + this.shieldPower;
    const damage = attackPowerWarrior - target.defensePower;
    target.energy -= damage > 0 ? damage : 0;
    console.log(
      `${this.name} atacou o alvo ${target.name} causando ${
        damage > 0 ? damage : 0
      } de dano com poder de escudo!!`
    );
  }
}
