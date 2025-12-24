import { Module } from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { VehicleController } from './vehicle.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [VehicleController],
  providers: [VehicleService]
})
export class VehicleModule {}
