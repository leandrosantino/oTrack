import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNumber } from "class-validator";
import { ServiceOrder } from "service-order/entities/ServiceOrder";
import { ServiceOrderStatus } from "service-order/entities/ServiceOrderStatus";

export class UpdateServiceOrderKanbanPositionRequestDto {
  @ApiProperty()
  @IsNumber()
  id: number

  @ApiProperty()
  @IsEnum(ServiceOrderStatus)
  status: ServiceOrder['status']

  @ApiProperty()
  @IsNumber()
  previousIndex?: number

  @ApiProperty()
  @IsNumber()
  postIndex?: number
}

