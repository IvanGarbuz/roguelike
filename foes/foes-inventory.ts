import { FoeArmor, naked, rags, rustyArmor, tailcoat } from "../foe-items/foe-armors";
import { bow, claws, fangs, FoeWeapon, jaws, tentacles } from "../foe-items/foe-weapons";

export type FoeInventory = {
    armor: FoeArmor;
    weapon: FoeWeapon[] | FoeWeapon;
};

export const skeletonInventory: FoeInventory = {
    armor: rustyArmor,
    weapon: bow,
};

export const zombieInventory: FoeInventory = {
    armor: rags,
    weapon: [claws, jaws],
};

export const slimeInventory: FoeInventory = {
    armor: naked,
    weapon: tentacles,
};

export const vampireInventory: FoeInventory = {
    armor: tailcoat,
    weapon: [fangs, claws],
};
