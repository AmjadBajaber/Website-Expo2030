import * as THREE from 'three';

export interface ParticleSystemOptions {
  maxParticles: number;
  particleSize: number;
  colors: THREE.Color[];
  emissionRate: number;
  particleLife: number;
  gravity: number;
  windForce: THREE.Vector3;
}

export class ParticleSystem {
  private particles: Particle[] = [];
  private geometry: THREE.BufferGeometry;
  private material: THREE.PointsMaterial;
  private points: THREE.Points;
  private scene: THREE.Scene;
  private options: ParticleSystemOptions;

  constructor(scene: THREE.Scene, options: ParticleSystemOptions) {
    this.scene = scene;
    this.options = options;

    this.geometry = new THREE.BufferGeometry();
    this.material = new THREE.PointsMaterial({
      size: options.particleSize,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      alphaTest: 0.001
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.scene.add(this.points);

    this.initializeParticles();
  }

  private initializeParticles() {
    const positions = new Float32Array(this.options.maxParticles * 3);
    const colors = new Float32Array(this.options.maxParticles * 3);
    const sizes = new Float32Array(this.options.maxParticles);

    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  }

  public emit(position: THREE.Vector3, velocity: THREE.Vector3, color?: THREE.Color) {
    if (this.particles.length >= this.options.maxParticles) {
      this.particles.shift(); // إزالة أقدم جسيم
    }

    const particle = new Particle(
      position.clone(),
      velocity.clone(),
      color || this.getRandomColor(),
      this.options.particleLife
    );

    this.particles.push(particle);
  }

  private getRandomColor(): THREE.Color {
    return this.options.colors[Math.floor(Math.random() * this.options.colors.length)];
  }

  public update(deltaTime: number) {
    const positions = this.geometry.attributes.position.array as Float32Array;
    const colors = this.geometry.attributes.color.array as Float32Array;
    const sizes = this.geometry.attributes.size.array as Float32Array;

    for (let i = 0; i < this.particles.length; i++) {
      const particle = this.particles[i];

      // تحديث الفيزياء
      particle.velocity.y -= this.options.gravity * deltaTime;
      particle.velocity.add(this.options.windForce.clone().multiplyScalar(deltaTime));
      particle.position.add(particle.velocity.clone().multiplyScalar(deltaTime));

      particle.life -= deltaTime;
      particle.age += deltaTime;

      const alpha = Math.max(0, particle.life / particle.maxLife);

      const index = i * 3;
      positions[index] = particle.position.x;
      positions[index + 1] = particle.position.y;
      positions[index + 2] = particle.position.z;

      colors[index] = particle.color.r * alpha;
      colors[index + 1] = particle.color.g * alpha;
      colors[index + 2] = particle.color.b * alpha;

      sizes[i] = this.options.particleSize * (1 - alpha * 0.5);
    }

    this.particles = this.particles.filter(p => p.life > 0);

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.attributes.size.needsUpdate = true;
    this.geometry.setDrawRange(0, this.particles.length);
  }

  public dispose() {
    this.scene.remove(this.points);
    this.geometry.dispose();
    this.material.dispose();
  }
}

class Particle {
  constructor(
    public position: THREE.Vector3,
    public velocity: THREE.Vector3,
    public color: THREE.Color,
    public maxLife: number,
    public life: number = maxLife,
    public age: number = 0
  ) {}
}
