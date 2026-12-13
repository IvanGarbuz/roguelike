import { FoeCharacteristics, skeletonCharacteristics, slimeCharacteristics, vampireCharacteristics, zombieCharacteristics } from "./foes-characteristics";
import { FoeInventory, skeletonInventory, slimeInventory, vampireInventory, zombieInventory } from "./foes-inventory";

type DungeonFoe = {
  name: string;
  inventory: FoeInventory
  characteristics: FoeCharacteristics;
};

const createDungeonFoe = (
  name: string,
  inventory: FoeInventory,
  characteristics: FoeCharacteristics
): DungeonFoe => {
  return {
    name,
    characteristics,
    inventory
  };
};

const skeleton = createDungeonFoe("Skeleton", skeletonInventory, skeletonCharacteristics)

const slime = createDungeonFoe("Slime", slimeInventory, slimeCharacteristics)

const vampire = createDungeonFoe("Movart", vampireInventory, vampireCharacteristics)

const zombie = createDungeonFoe("I want your brain", zombieInventory, zombieCharacteristics)
