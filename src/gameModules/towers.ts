import Projectile from './projectiles';
import { BasicEnemy } from './enemies';
import { baseTower } from './towerConfig';

export default class Tower {
    x: number;
    y: number;
    range: number;
    fireRate: number;
    fireTimer: number;
    context: CanvasRenderingContext2D;
    enemies: BasicEnemy[];
    damage: number;
    size: number;
    colour: string;
    currentTarget: BasicEnemy | null = null;

    constructor(
        x: number,
        y: number,
        context: CanvasRenderingContext2D,
        enemies: BasicEnemy[],
    ) {
        this.x = x;
        this.y = y;
        this.range = baseTower.range;
        this.damage = baseTower.damage;
        this.fireRate = baseTower.fireRate;
        this.fireTimer = 0;
        this.size = baseTower.size;
        this.colour = baseTower.colour;
        this.context = context;
        this.enemies = enemies;
    }

    update(projectiles: Projectile[]): void {
        if (this.fireTimer <= 0) {
            const targetEnemy = this.getEnemyClosestToExit();
            if (targetEnemy) {
                projectiles.push(
                    new Projectile(
                        this.x,
                        this.y,
                        targetEnemy,
                        this.damage,
                        this.context
                    )
                );
                this.fireTimer = this.fireRate;
            }
        } else {
            this.fireTimer--;
        }
    }

    render(): void {
        this.context.fillStyle = this.colour;
        this.context.fillRect(
            this.x - this.size / 2,
            this.y - this.size / 2,
            this.size,
            this.size
        );
    }

    getNearestEnemy(): BasicEnemy | null {
        let nearest: BasicEnemy | null = null;
        let minDistance = this.range;

        for (let enemy of this.enemies) {
            const dx = enemy.position.x - this.x;
            const dy = enemy.position.y - this.y;
            const distance = Math.hypot(dx, dy);

            if (distance < minDistance) {
                minDistance = distance;
                nearest = enemy;
            }
        }

        return nearest;
    }

    getEnemyWithMostHealth(): BasicEnemy | null {
        let target: BasicEnemy | null = null;
        let maxHealth = -Infinity;

        for (let enemy of this.enemies) {
            const dx = enemy.position.x - this.x;
            const dy = enemy.position.y - this.y;
            const distance = Math.hypot(dx, dy);

            if (distance <= this.range && enemy.health > maxHealth) {
                maxHealth = enemy.health;
                target = enemy;
            }
        }

        return target;
    }

    getEnemyWithLeastHealth(): BasicEnemy | null {
        let target: BasicEnemy | null = null;
        let minHealth = Infinity;

        for (let enemy of this.enemies) {
            const dx = enemy.position.x - this.x;
            const dy = enemy.position.y - this.y;
            const distance = Math.hypot(dx, dy);

            if (distance <= this.range && enemy.health < minHealth) {
                minHealth = enemy.health;
                target = enemy;
            }
        }

        return target;
    }

    getEnemyClosestToExit(): BasicEnemy | null {
        // Check if the current target is still valid (in range and alive)
        if (this.currentTarget) {
            const dx = this.currentTarget.position.x - this.x;
            const dy = this.currentTarget.position.y - this.y;
            const distance = Math.hypot(dx, dy);

            if (distance <= this.range && !this.currentTarget.isDefeated) {
                return this.currentTarget; // Keep the current target
            } else {
                this.currentTarget = null; // Reset target if out of range or dead
            }
        }

        // Find the closest new target if no valid current target
        let closestEnemy: BasicEnemy | null = null;
        let closestDistance = Infinity;

        for (let enemy of this.enemies) {
            const dx = enemy.position.x - this.x;
            const dy = enemy.position.y - this.y;
            const distance = Math.hypot(dx, dy);

            if (distance <= this.range && distance < closestDistance && !enemy.isDefeated) {
                closestDistance = distance;
                closestEnemy = enemy;
            }
        }

        this.currentTarget = closestEnemy; // Update target to the closest in range
        return this.currentTarget;
    }
}
