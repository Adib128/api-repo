import { createZodDto } from "nestjs-zod";
import z from "zod";

export const CreateVehicleSchema = z.object({
    make: z.string().min(2, "Make is too short"),
    model: z.string().min(3, "Model is too short"),
    year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
    vin: z.number().int().min(100000).max(999999)
});

export const UpdateVehicleSchema = CreateVehicleSchema.partial();

export class CreateVehicleDto extends createZodDto(CreateVehicleSchema){}

export class UpdateVehicleDto extends createZodDto(UpdateVehicleSchema){}