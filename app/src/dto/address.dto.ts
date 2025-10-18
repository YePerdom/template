import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Min,
} from "class-validator";

/**
 * Enum for address status
 */
export enum AddressStatus {
  PENDING = "pending",
  IN_TRANSIT = "in_transit",
  DELIVERED = "delivered",
}

/**
 * DTO for creating an address (POST /addresses)
 */
export class CreateAddressDto {
  @IsNotEmpty({ message: "Customer ID is required." })
  @IsInt({ message: "Customer ID must be an integer." })
  @Min(1, { message: "Customer ID must be greater than 0." })
  customer_id!: number;

  @IsNotEmpty({ message: "Address is required." })
  @IsString({ message: "Address must be a string." })
  @Length(5, 255, { message: "Address must be between 5 and 255 characters long." })
  address!: string;

  @IsNotEmpty({ message: "City is required." })
  @IsString({ message: "City must be a string." })
  @Length(2, 50, { message: "City must be between 2 and 50 characters long." })
  city!: string;
}

/**
 * DTO for updating an address (PUT /addresses/:id)
 */
export class UpdateAddressDto {
  @IsOptional()
  @IsString({ message: "Address must be a string." })
  @Length(5, 255, { message: "Address must be between 5 and 255 characters long." })
  address?: string;

  @IsOptional()
  @IsString({ message: "City must be a string." })
  @Length(2, 50, { message: "City must be between 2 and 50 characters long." })
  city?: string;

  @IsOptional()
  @IsEnum(AddressStatus, {
    message: "Status must be one of: 'pending', 'in_transit', or 'delivered'.",
  })
  status?: AddressStatus;

  @IsOptional()
  @IsBoolean({ message: "The field 'is_active' must be a boolean value." })
  is_active?: boolean;
}

/**
 * DTO for capturing route parameters (e.g. /addresses/:id)
 */
export class GetAddressParamsDto {
  @IsNotEmpty({ message: "Address ID is required." })
  @IsString({ message: "Address ID must be a string." })
  id!: string;
}

/**
 * DTO for capturing query parameters (GET /addresses?customer_id=1&city=Bogota)
 */
export class GetAddressQueryDto {
  @IsOptional()
  @IsInt({ message: "Customer ID must be an integer." })
  customer_id?: number;

  @IsOptional()
  @IsString({ message: "City must be a string." })
  city?: string;

  @IsOptional()
  @IsBoolean({ message: "The field 'is_active' must be a boolean value." })
  is_active?: boolean;
}

/**
 * Standard response DTO (format returned by the API)
 */
export class AddressResponseDto {
  id_address!: number;
  customer_id!: number;
  address!: string;
  city!: string;
  status!: AddressStatus;
  is_active!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}

/**
 * @swagger
 * components:
 *   schemas:
 *     AddressStatus:
 *       type: string
 *       enum: [pending, in_transit, delivered]
 *       description: Current delivery status of the address.
 *
 *     CreateAddressDto:
 *       type: object
 *       required:
 *         - customer_id
 *         - address
 *         - city
 *       properties:
 *         customer_id:
 *           type: integer
 *           example: 1
 *           description: Unique identifier of the customer who owns the address.
 *         address:
 *           type: string
 *           example: "123 Main Street, Apt 4B"
 *           description: Full address of the customer.
 *         city:
 *           type: string
 *           example: "Bogotá"
 *           description: City where the customer resides.
 *
 *     UpdateAddressDto:
 *       type: object
 *       properties:
 *         address:
 *           type: string
 *           example: "456 Elm Avenue, Suite 9"
 *           description: Updated address of the customer.
 *         city:
 *           type: string
 *           example: "Medellín"
 *           description: Updated city of the customer.
 *         status:
 *           $ref: '#/components/schemas/AddressStatus'
 *           example: in_transit
 *           description: Updated delivery status of the address.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the address is currently active.
 *
 *     GetAddressParamsDto:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: string
 *           example: "42"
 *           description: Unique identifier of the address provided in the URL path.
 *
 *     GetAddressQueryDto:
 *       type: object
 *       properties:
 *         customer_id:
 *           type: integer
 *           example: 1
 *           description: Filter addresses by associated customer ID.
 *         city:
 *           type: string
 *           example: "Bogotá"
 *           description: Filter addresses by city name.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Filter addresses by active status.
 *
 *     AddressResponseDto:
 *       type: object
 *       properties:
 *         id_address:
 *           type: integer
 *           example: 101
 *           description: Unique identifier of the address.
 *         customer_id:
 *           type: integer
 *           example: 1
 *           description: ID of the customer who owns the address.
 *         address:
 *           type: string
 *           example: "123 Main Street, Apt 4B"
 *           description: Full address of the customer.
 *         city:
 *           type: string
 *           example: "Bogotá"
 *           description: City where the customer resides.
 *         status:
 *           $ref: '#/components/schemas/AddressStatus'
 *           example: delivered
 *           description: Current delivery status of the address.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the address is active.
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T14:52:00Z"
 *           description: Date when the address was created.
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T18:00:00Z"
 *           description: Date when the address record was last updated.
 */
