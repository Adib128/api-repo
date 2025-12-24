import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateVehicleDto, UpdateVehicleDto } from './dto/vehicle.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Vehicle } from '@prisma/client';

@Injectable()
export class VehicleService {
  constructor(
    private readonly prisma: PrismaService
  ) { }

  async create(createVehicleDto: CreateVehicleDto): Promise<Vehicle> {
    return await this.prisma.vehicle.create({
      data: createVehicleDto
    })
  }

  async findAll() {
    return await this.prisma.vehicle.findMany();
  }

  async findOne(id: number): Promise<Vehicle> {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: {id}
    });
    if(!vehicle){
      throw new NotFoundException(`Vehicle with id: ${id} is not found`);
    }
    return vehicle;
  }

  async update(id: number, updateVehicleDto: UpdateVehicleDto): Promise<Vehicle> {
    return await this.prisma.vehicle.update({
      where: {id},
      data: updateVehicleDto
    });
  }

  async remove(id: number) {
    return await this.prisma.vehicle.delete({
      where: {id}
    })
  }
}
