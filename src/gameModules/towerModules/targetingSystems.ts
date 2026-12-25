// gameModules/towerModules/targetingSystems.ts

import { BasicEnemy } from '../enemies';

/**
 * TargetingStrategy Interface
 * 
 * Defines the contract for selecting a target from a list of enemies.
 */
export interface TargetingStrategy {
    /**
     * Selects a target enemy based on specific criteria.
     * 
     * @param enemies - Array of enemies in the game.
     * @param towerX - The X-coordinate of the tower.
     * @param towerY - The Y-coordinate of the tower.
     * @param range - The range within which the tower can target enemies.
     * @returns The selected enemy or null if no valid target is found.
     */
    selectTarget(enemies: BasicEnemy[], towerX: number, towerY: number, range: number): BasicEnemy | null;
}

/**
 * ClosestToExitStrategy
 * 
 * Selects the enemy closest to the exit within the tower's range.
//  */
// export class ClosestToExitStrategy implements TargetingStrategy {
//     selectTarget(enemies: BasicEnemy[], towerX: number, towerY: number, range: number): BasicEnemy | null {
//         let closestEnemy: BasicEnemy | null = null;
//         let closestDistanceToExit = Infinity;

//         for (let enemy of enemies) {
//             const dx = enemy.position.x - towerX;
//             const dy = enemy.position.y - towerY;
//             const distance = Math.hypot(dx, dy);

//             // Check if the enemy is within range and not defeated
//             if (distance <= range && !enemy.isDefeated) {
//                 if (enemy.distanceToExit < closestDistanceToExit) {
//                     closestDistanceToExit = enemy.distanceToExit;
//                     closestEnemy = enemy;
//                 }
//             }
//         }

//         return closestEnemy;
//     }
// }

/**
 * NearestEnemyStrategy
 * 
 * Selects the nearest enemy to the tower within its range.
 */
export class NearestEnemyStrategy implements TargetingStrategy {
    selectTarget(enemies: BasicEnemy[], towerX: number, towerY: number, range: number): BasicEnemy | null {
        let nearestEnemy: BasicEnemy | null = null;
        let minDistance = range;

        for (let enemy of enemies) {
            const dx = enemy.position.x - towerX;
            const dy = enemy.position.y - towerY;
            const distance = Math.hypot(dx, dy);

            // Check if the enemy is within range, closer than the current minimum, and not defeated
            if (distance <= range && distance < minDistance && !enemy.isDefeated) {
                minDistance = distance;
                nearestEnemy = enemy;
            }
        }

        return nearestEnemy;
    }
}

/**
 * MostHealthStrategy
 * 
 * Selects the enemy with the highest health within the tower's range.
 */
export class MostHealthStrategy implements TargetingStrategy {
    selectTarget(enemies: BasicEnemy[], towerX: number, towerY: number, range: number): BasicEnemy | null {
        let target: BasicEnemy | null = null;
        let maxHealth = -Infinity;

        for (let enemy of enemies) {
            const dx = enemy.position.x - towerX;
            const dy = enemy.position.y - towerY;
            const distance = Math.hypot(dx, dy);

            // Check if the enemy is within range, has higher health than the current maximum, and is not defeated
            if (distance <= range && enemy.health > maxHealth && !enemy.isDefeated) {
                maxHealth = enemy.health;
                target = enemy;
            }
        }

        return target;
    }
}
