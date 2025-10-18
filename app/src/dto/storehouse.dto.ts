import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

/**
 * DTO for creating a storehouse (POST /storehouses)
 */
export class CreateStorehouseDto {
  @IsNotEmpty({ message: "Storehouse name is required." })
  @IsString({ message: "Name must be a string." })
  @Length(3, 100, { message: "Name must be between 3 and 100 characters long." })
  name!: string;

  @IsNotEmpty({ message: "Storehouse address is required." })
  @IsString({ message: "Address must be a string." })
  @Length(5, 255, { message: "Address must be between 5 and 255 characters long." })
  address!: string;
}

/**
 * DTO for updating a storehouse (PUT /storehouses/:id)
 */
export class UpdateStorehouseDto {
  @IsOptional()
  @IsString({ message: "Name must be a string." })
  @Length(3, 100, { message: "Name must be between 3 and 100 characters long." })
  name?: string;

  @IsOptional()
  @IsString({ message: "Address must be a string." })
  @Length(5, 255, { message: "Address must be between 5 and 255 characters long." })
  address?: string;

  @IsOptional()
  @IsBoolean({ message: "The field 'is_active' must be a boolean value." })
  is_active?: boolean;
}

/**
 * DTO for capturing route parameters (e.g. /storehouses/:id)
 */
export class GetStorehouseParamsDto {
  @IsNotEmpty({ message: "Storehouse ID is required." })
  @IsString({ message: "Storehouse ID must be a string." })
  id!: string;
}

/**
 * DTO for capturing query parameters (GET /storehouses?is_active=true)
 */
export class GetStorehouseQueryDto {
  @IsOptional()
  @IsBoolean({ message: "The field 'is_active' must be a boolean value." })
  is_active?: boolean;

  @IsOptional()
  @IsString({ message: "Name must be a string." })
  name?: string;
}

/**
 * Standard response DTO (API uniform response format)
 */
export class StorehouseResponseDto {
  id_storehouse!: number;
  name!: string;
  address!: string;
  is_active!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateStorehouseDto:
 *       type: object
 *       required:
 *         - name
 *         - address
 *       properties:
 *         name:
 *           type: string
 *           example: "Central Warehouse"
 *           description: Name of the storehouse.
 *         address:
 *           type: string
 *           example: "Calle 45 #12-34, Bogotá"
 *           description: Physical location of the storehouse.
 *
 *     UpdateStorehouseDto:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "North Distribution Center"
 *           description: Updated storehouse name.
 *         address:
 *           type: string
 *           example: "Avenida 68 #45-90, Medellín"
 *           description: Updated storehouse address.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the storehouse is active.
 *
 *     GetStorehouseParamsDto:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: string
 *           example: "5"
 *           description: Unique identifier of the storehouse provided in the URL path.
 *
 *     GetStorehouseQueryDto:
 *       type: object
 *       properties:
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Filter storehouses by active status.
 *         name:
 *           type: string
 *           example: "Central"
 *           description: Filter storehouses by partial name match.
 *
 *     StorehouseResponseDto:
 *       type: object
 *       properties:
 *         id_storehouse:
 *           type: integer
 *           example: 1
 *           description: Unique identifier of the storehouse.
 *         name:
 *           type: string
 *           example: "Central Warehouse"
 *           description: Name of the storehouse.
 *         address:
 *           type: string
 *           example: "Calle 45 #12-34, Bogotá"
 *           description: Address of the storehouse.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the storehouse is active.
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T14:52:00Z"
 *           description: Date when the storehouse was created.
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T18:00:00Z"
 *           description: Date when the storehouse was last updated.
 */
