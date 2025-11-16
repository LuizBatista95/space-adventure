import { Person } from './Person.js';

export class Medic extends Person {
  constructor(name, energy, attackPower, defensePower, medicSkill) {
    super(name, energy, attackPower, defensePower);
    this.medicSkill = medicSkill;
  }

  atttackTarget(target) {
    target.energy += this.medicSkill;
    console.log(
      `${this.name} curou o alvo  ${target.name} restaurando sua energia em ${this.medicSkill} `
    );
  }
}
