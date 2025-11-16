export class Person {
  constructor(name, energy, attackPower, defensePower) {
    this.name = name;
    this.energy = energy;
    this.attackPower = attackPower;
    this.defensePower = defensePower;
  }
  atttackTarget(target) {
    const damage = this.attackPower - target.defensePower;
    target.energy -= damage > 0 ? damage : 0;
    console.log(
      `${this.name} atacou o alvo ${target.name} causando ${
        damage > 0 ? damage : 0
      } de dano!!`
    );
  }
}
