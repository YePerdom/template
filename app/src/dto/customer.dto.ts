import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from "class-validator";

/**
 * DTO for creating a customer (POST /customers)
 */
export class CreateCustomerDto {
  @IsNotEmpty({ message: "Identification is required." })
  @IsString({ message: "Identification must be a string." })
  @Length(6, 20, { message: "Identification must be between 6 and 20 characters." })
  identification!: string;

  @IsNotEmpty({ message: "Name is required." })
  @IsString({ message: "Name must be a string." })
  @Length(3, 50, { message: "Name must be between 3 and 50 characters." })
  name!: string;

  @IsEmail({}, { message: "A valid email is required." })
  email!: string;
}

/**
 * DTO for updating a customer (PUT /customers/:id)
 */
export class UpdateCustomerDto {
  @IsOptional()
  @IsString({ message: "Name must be a string." })
  @Length(3, 50, { message: "Name must be between 3 and 50 characters." })
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: "A valid email is required." })
  email?: string;

  @IsOptional()
  @IsBoolean({ message: "The field 'is_active' must be a boolean value." })
  is_active?: boolean;
}

/**
 * DTO for capturing route parameters (e.g. /customers/:id)
 */
export class GetCustomerParamsDto {
  @IsNotEmpty({ message: "Customer ID is required." })
  @IsString({ message: "Customer ID must be a string." })
  id!: string;
}

/**
 * DTO for capturing query parameters (GET /customers?is_active=true)
 */
export class GetCustomerQueryDto {
  @IsOptional()
  @IsBoolean({ message: "The field 'is_active' must be a boolean value." })
  is_active?: boolean;

  @IsOptional()
  @IsString({ message: "Name must be a string." })
  name?: string;
}

/**
 * Standard response DTO (format returned by the API)
 */
export class CustomerResponseDto {
  id_customer!: number;
  identification!: string;
  name!: string;
  email!: string;
  is_active!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateCustomerDto:
 *       type: object
 *       required:
 *         - identification
 *         - name
 *         - email
 *       properties:
 *         identification:
 *           type: string
 *           example: "123456789"
 *           description: Unique identification number of the customer.
 *         name:
 *           type: string
 *           example: "Jane Doe"
 *           description: Full name of the customer.
 *         email:
 *           type: string
 *           example: "jane.doe@example.com"
 *           description: Valid email address of the customer.
 *
 *     UpdateCustomerDto:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Jane Smith"
 *           description: Updated name of the customer.
 *         email:
 *           type: string
 *           example: "jane.smith@example.com"
 *           description: Updated email address.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates whether the customer is active.
 *
 *     GetCustomerParamsDto:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: string
 *           example: "42"
 *           description: Unique customer ID provided in the URL path.
 *
 *     GetCustomerQueryDto:
 *       type: object
 *       properties:
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Filter customers by active status.
 *         name:
 *           type: string
 *           example: "Jane"
 *           description: Filter customers by name.
 *
 *     CustomerResponseDto:
 *       type: object
 *       properties:
 *         id_customer:
 *           type: integer
 *           example: 1
 *           description: Unique customer identifier.
 *         identification:
 *           type: string
 *           example: "987654321"
 *           description: Customer’s identification number.
 *         name:
 *           type: string
 *           example: "Jane Doe"
 *           description: Full name of the customer.
 *         email:
 *           type: string
 *           example: "jane.doe@example.com"
 *           description: Customer’s email address.
 *         is_active:
 *           type: boolean
 *           example: true
 *           description: Indicates if the customer account is active.
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T14:52:00Z"
 *           description: Date when the customer was created.
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-17T18:00:00Z"
 *           description: Date when the customer record was last updated.
 */
