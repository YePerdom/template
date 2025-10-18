import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Min,
} from "class-validator";

/**
 * DTO for creating a product (POST /products)
 */
export class CreateProductDto {
  @IsNotEmpty({ message: "Product code is required." })
  @IsString({ message: "Code must be a string." })
  @Length(2, 20, { message: "Code must be between 2 and 20 characters long." })
  code!: string;

  @IsNotEmpty({ message: "Product name is required." })
  @IsString({ message: "Name must be a string." })
  @Length(3, 100, { message: "Name must be between 3 and 100 characters long." })
  name!: string;

  @IsNotEmpty({ message: "Product description is required." })
  @IsString({ message: "Description must be a string." })
  @Length(5, 255, {
    message: "Description must be between 5 and 255 characters long.",
  })
  description!: string;

  @IsNotEmpty({ message: "Product price is required." })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: "Price must be a valid number with up to 2 decimal places." }
  )
  @Min(0.01, { message: "Price must be greater than 0." })
  price!: number;
}

/**
 * DTO for updating a product (PUT /products/:id)
 */
export class UpdateProductDto {
  @IsOptional()
  @IsString({ message: "Code must be a string." })
  @Length(2, 20)
  code?: string;

  @IsOptional()
  @IsString({ message: "Name must be a string." })
  @Length(3, 100)
  name?: string;

  @IsOptional()
  @IsString({ message: "Description must be a string." })
  @Length(5, 255)
  description?: string;

  @IsOptional()
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: "Price must be a valid number." }
  )
  @Min(0, { message: "Price cannot be negative." })
  price?: number;

  @IsOptional()
  @IsBoolean({ message: "The field is_active must be a boolean value." })
  is_active?: boolean;
}

/**
 * DTO for capturing route parameters (e.g., /products/:id)
 */
export class GetProductParamsDto {
  @IsNotEmpty({ message: "Product ID is required." })
  @IsString({ message: "ID must be a string." })
  id!: string;
}

/**
 * DTO for capturing query parameters (GET /products?name=TV)
 */
export class GetProductQueryDto {
  @IsOptional()
  @IsString({ message: "Name must be a string." })
  name?: string;

  @IsOptional()
  @IsBoolean({ message: "The field is_active must be a boolean value." })
  is_active?: boolean;
}

/**
 * Standard response DTO (uniform API format)
 */
export class ProductResponseDto {
  id_product!: number;
  code!: string;
  name!: string;
  description!: string;
  price!: number;
  is_active!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateProductDto:
 *       type: object
 *       required:
 *         - code
 *         - name
 *         - description
 *         - price
 *       properties:
 *         code:
 *           type: string
 *           example: "PRD-001"
 *           description: Unique product code.
 *         name:
 *           type: string
 *           example: "Samsung 55'' Smart TV"
 *           description: Product name.
 *         description:
 *           type: string
 *           example: "High-definition Smart TV with built-in WiFi and Bluetooth."
 *           description: Short product description.
 *         price:
 *           type: number
 *           format: float
 *           example: 1599.99
 *           description: Product price (up to 2 decimal places).
 *
 *     UpdateProductDto:
 *       type: object
 *       properties:
 *         code:
 *           type: string
 *           example: "PRD-001"
 *           description: Updated product code.
 *         name:
 *           type: string
 *           example: "LG 50'' 4K Smart TV"
 *           description: Updated product name.
 *         description:
 *           type: string
 *           example: "4K UHD Smart TV with HDR10 and integrated apps."
 *           description: Updated product description.
 *         price:
 *           type: number
 *           format: float
 *           example: 1399.50
 *           description: Updated product price.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the product is active.
 *
 *     GetProductParamsDto:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: string
 *           example: "12"
 *           description: Unique product identifier (from route parameter).
 *
 *     GetProductQueryDto:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Television"
 *           description: Filter products by name.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Filter products by active status.
 *
 *     ProductResponseDto:
 *       type: object
 *       properties:
 *         id_product:
 *           type: integer
 *           example: 1
 *           description: Unique product identifier.
 *         code:
 *           type: string
 *           example: "PRD-001"
 *           description: Product code.
 *         name:
 *           type: string
 *           example: "Samsung 55'' Smart TV"
 *           description: Product name.
 *         description:
 *           type: string
 *           example: "High-definition Smart TV with WiFi and Bluetooth."
 *           description: Product description.
 *         price:
 *           type: number
 *           format: float
 *           example: 1599.99
 *           description: Product price.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the product is active.
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T12:00:00Z"
 *           description: Date when the product was created.
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T15:30:00Z"
 *           description: Date when the product was last updated.
 */
