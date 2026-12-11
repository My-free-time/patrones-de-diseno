export class Computer {
  constructor(
    public readonly cpu: string,
    public readonly ram: string,
    public readonly storage: string,
    public readonly gpu?: string,
  ) {}

  displayConfiguration(): void {
    console.log(`CPU: ${this.cpu}
RAM: ${this.ram}
Almacenamiento: ${this.storage}
GPU: ${this.gpu ?? "Sin tarjeta gráfica"}`);
  }
}

export class ComputerBuilder {
  private cpu = "";
  private ram = "";
  private storage = "";
  private gpu?: string;

  setCPU(cpu: string): this {
    this.cpu = cpu.trim();
    return this;
  }

  setRAM(ram: string): this {
    this.ram = ram.trim();
    return this;
  }

  setStorage(storage: string): this {
    this.storage = storage.trim();
    return this;
  }

  setGPU(gpu: string): this {
    this.gpu = gpu.trim() || undefined;
    return this;
  }

  build(): Computer {
    if (!this.cpu || !this.ram || !this.storage) {
      throw new Error("Falta indicar el CPU, la RAM o el almacenamiento.");
    }

    return new Computer(this.cpu, this.ram, this.storage, this.gpu);
  }
}
