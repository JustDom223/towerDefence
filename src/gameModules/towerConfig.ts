export const baseTower = {
    size: 100,
    weapon: 'arrow',
    colour: 'blue',
    range: 150,
    damage: 25,
    fireRate: 65,
    fireTimer: 0,
};

export const lightningTower = {
    ...baseTower,
    colour: 'orange',
    weapon: 'lightning',
    size: baseTower.size * 0.5,
};
