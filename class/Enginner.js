import { Person } from './Person.js';

export class Engineer extends Person {
  constructor(name, energy, attackPower, defensePower, repairSkill) {
    super(name, energy, attackPower, defensePower);
    this.repairSkill = repairSkill;
  }

  atttackTarget(target) {
    target.energy += this.repairSkill;
    console.log(
      `${this.name} curou o alvo  ${target.name} restaurando sua energia em ${this.repairSkill} `
    );
  }
}
