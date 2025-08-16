// src/lib/FireworkSystem.ts
import * as THREE from 'three';
import { ParticleSystem } from './ParticleSystem';

export class FireworkSystem {
  private particleSystem: ParticleSystem;
  private explosions: FireworkExplosion[] = [];
  private scene: THREE.Scene;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.particleSystem = new ParticleSystem(scene, {
      maxParticles: 10000,
      particleSize: 4,
      colors: [
        new THREE.Color(0xff4444),
        new THREE.Color(0x44ff44),
        new THREE.Color(0x4444ff),
        new THREE.Color(0xffff44),
        new THREE.Color(0xff44ff),
        new THREE.Color(0x44ffff),
        new THREE.Color(0xff8844),
        new THREE.Color(0x8844ff)
      ],
      emissionRate: 50,
      particleLife: 3,
      gravity: 9.8,
      windForce: new THREE.Vector3(0.1, 0, 0.05)
    });
  }

  public launch(startPosition: THREE.Vector3, targetPosition: THREE.Vector3) {
    const explosion = new FireworkExplosion(startPosition, targetPosition);
    this.explosions.push(explosion);
  }

  public update(deltaTime: number) {
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const explosion = this.explosions[i];
      explosion.update(deltaTime);

      if (explosion.shouldExplode()) {
        this.explode(explosion.getCurrentPosition(), explosion.getColor());
        this.explosions.splice(i, 1);
      } else if (explosion.isFinished()) {
        this.explosions.splice(i, 1);
      } else {
        const trailColor = explosion.getColor().clone().multiplyScalar(0.7);
        this.particleSystem.emit(
          explosion.getCurrentPosition(),
          new THREE.Vector3(
            (Math.random() - 0.5) * 2,
            -Math.random() * 5,
            (Math.random() - 0.5) * 2
          ),
          trailColor
        );
      }
    }

    this.particleSystem.update(deltaTime);
  }

  private explode(position: THREE.Vector3, color: THREE.Color) {
    const patterns = ['burst', 'ring', 'willow', 'chrysanthemum'];
    const pattern = patterns[Math.floor(Math.random() * patterns.length)];
    const particleCount = 100 + Math.random() * 200;

    switch (pattern) {
      case 'burst':
        this.createBurst(position, color, particleCount);
        break;
      case 'ring':
        this.createRing(position, color, particleCount);
        break;
      case 'willow':
        this.createWillow(position, color, particleCount);
        break;
      case 'chrysanthemum':
        this.createChrysanthemum(position, color, particleCount);
        break;
    }
  }

  private createBurst(position: THREE.Vector3, color: THREE.Color, count: number) {
    for (let i = 0; i < count; i++) {
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 40,
        Math.random() * 20,
        (Math.random() - 0.5) * 40
      );
      this.particleSystem.emit(position, velocity, color);
    }
  }

  private createRing(position: THREE.Vector3, color: THREE.Color, count: number) {
    const radius = 20;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const velocity = new THREE.Vector3(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius
      );
      this.particleSystem.emit(position, velocity, color);
    }
  }

  private createWillow(position: THREE.Vector3, color: THREE.Color, count: number) {
    for (let i = 0; i < count; i++) {
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        Math.random() * 30 + 10,
        (Math.random() - 0.5) * 20
      );
      velocity.y *= 1.5;
      this.particleSystem.emit(position, velocity, color);
    }
  }

  private createChrysanthemum(position: THREE.Vector3, color: THREE.Color, count: number) {
    const branches = 12;
    const particlesPerBranch = Math.floor(count / branches);
    for (let branch = 0; branch < branches; branch++) {
      const angle = (branch / branches) * Math.PI * 2;
      for (let i = 0; i < particlesPerBranch; i++) {
        const speed = Math.random() * 20 + 10;
        const velocity = new THREE.
Vector3(
          Math.cos(angle) * speed,
          Math.random() * 10,
          Math.sin(angle) * speed
        );
        this.particleSystem.emit(position, velocity, color);
      }
    }
  }
}

class FireworkExplosion {
  private start: THREE.Vector3;
  private target: THREE.Vector3;
  private position: THREE.Vector3;
  private color: THREE.Color;
  private speed: number;
  private life: number;
  private maxLife: number;

  constructor(start: THREE.Vector3, target: THREE.Vector3) {
    this.start = start;
    this.target = target;
    this.position = start.clone();
    this.color = new THREE.Color(Math.random(), Math.random(), Math.random());
    this.speed = 50 + Math.random() * 50;
    this.life = 0;
    this.maxLife = start.distanceTo(target) / this.speed;
  }

  public update(deltaTime: number) {
    const direction = this.target.clone().sub(this.start).normalize();
    this.position.add(direction.multiplyScalar(this.speed * deltaTime));
    this.life += deltaTime;
  }

  public getCurrentPosition() {
    return this.position.clone();
  }

  public getColor() {
    return this.color;
  }

  public shouldExplode(): boolean {
    return this.life >= this.maxLife;
  }

  public isFinished(): boolean {
    return this.life >= this.maxLife + 2;
  }
}