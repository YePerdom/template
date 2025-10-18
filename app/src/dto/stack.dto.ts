import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  Min,
  IsString,
} from "class-validator";

/**
 * DTO for creating a stock record (POST /stocks)
 */
export class CreateStockDto {
  @IsNotEmpty({ message: "Storehouse ID is required." })
  @IsInt({ message: "Storehouse ID must be an integer." })
  @Min(1, { message: "Storehouse ID must be greater than 0." })
  storehouse_id!: number;

  @IsNotEmpty({ message: "Product ID is required." })
  @IsInt({ message: "Product ID must be an integer." })
  @Min(1, { message: "Product ID must be greater than 0." })
  product_id!: number;

  @IsNotEmpty({ message: "Quantity is required." })
  @IsInt({ message: "Quantity must be an integer." })
  @Min(0, { message: "Quantity cannot be negative." })
  quantity!: number;
}

/**
 * DTO for updating stock (PUT /stocks/:id)
 */
export class UpdateStockDto {
  @IsOptional()
  @IsInt({ message: "Quantity must be an integer." })
  @Min(0, { message: "Quantity cannot be negative." })
  quantity?: number;
}

/**
 * DTO for capturing route parameters (e.g., /stocks/:id)
 */
export class GetStockParamsDto {
  @IsNotEmpty({ message: "Stock ID is required." })
  @IsString({ message: "Stock ID must be a string." })
  id!: string;
}

/**
 * DTO for capturing query parameters (GET /stocks?storehouse_id=1&product_id=2)
 */
export class GetStockQueryDto {
  @IsOptional()
  @IsInt({ message: "Storehouse ID must be an integer." })
  @Min(1, { message: "Storehouse ID must be greater than 0." })
  storehouse_id?: number;

  @IsOptional()
  @IsInt({ message: "Product ID must be an integer." })
  @Min(1, { message: "Product ID must be greater than 0." })
  product_id?: number;
}

/**
 * Standard response DTO (uniform API format)
 */
export class StockResponseDto {
  id_stock!: number;
  storehouse_id!: number;
  product_id!: number;
  quantity!: number;
  createdAt!: Date;
  updatedAt!: Date;
}

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateStockDto:
 *       type: object
 *       required:
 *         - storehouse_id
 *         - product_id
 *         - quantity
 *       properties:
 *         storehouse_id:
 *           type: integer
 *           example: 1
 *           description: ID of the storehouse where the stock is located.
 *         product_id:
 *           type: integer
 *           example: 2
 *           description: ID of the product being stocked.
 *         quantity:
 *           type: integer
 *           example: 50
 *           description: Quantity of the product in stock.
 *
 *     UpdateStockDto:
 *       type: object
 *       properties:
 *         quantity:
 *           type: integer
 *           example: 75
 *           description: Updated quantity of the product in stock.
 *
 *     GetStockParamsDto:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: string
 *           example: "10"
 *           description: Unique stock record identifier from the URL path.
 *
 *     GetStockQueryDto:
 *       type: object
 *       properties:
 *         storehouse_id:
 *           type: integer
 *           example: 1
 *           description: Filter stock records by storehouse ID.
 *         product_id:
 *           type: integer
 *           example: 2
 *           description: Filter stock records by product ID.
 *
 *     StockResponseDto:
 *       type: object
 *       properties:
 *         id_stock:
 *           type: integer
 *           example: 10
 *           description: Unique identifier of the stock record.
 *         storehouse_id:
 *           type: integer
 *           example: 1
 *           description: ID of the storehouse where the stock is located.
 *         product_id:
 *           type: integer
 *           example: 2
 *           description: ID of the product in stock.
 *         quantity:
 *           type: integer
 *           example: 50
 *           description: Quantity of the product available.
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T12:00:00Z"
 *           description: Date when the stock record was created.
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T15:30:00Z"
 *           description: Date when the stock record was last updated.
 */
