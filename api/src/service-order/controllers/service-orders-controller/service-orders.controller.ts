import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Protected } from 'lib/decorators/Protected';
import { CreateServiceOrderRequestDto } from 'service-order/dto/CreateServiceOrderRequestDto';
import { UpdateServiceOrderKanbanPositionRequestDto } from 'service-order/dto/UpdateServiceOrderKanbanPositionRequestDto';
import { CreateServiceOrder } from 'service-order/usecases/create-service-order/CreateServiceOrder';
import { ListServiceOrders } from 'service-order/usecases/list-service-orders/ListServiceOrders';
import { UpdateServiceOrderKanbanPosition } from 'service-order/usecases/update-service-order-kanban-position/UpdateServiceOrderKanbanPosition';
import { Role } from 'user/entities/Role';

@ApiTags('Service Orders')
@Controller('service-order')
export class ServiceOrdersController {

  constructor(
    private readonly listServiceOrders: ListServiceOrders,
    private readonly updateServiceOrderKanbanPosition: UpdateServiceOrderKanbanPosition,
    @Inject('CreateServiceOrder') private readonly createServiceOrder: CreateServiceOrder
  ) { }

  @Get()
  // @Protected([Role.ADMIN])
  async getAll() {
    const serviceOrders = await this.listServiceOrders.execute()
    return serviceOrders
  }

  @Post()
  @Protected([Role.ADMIN])
  async create(@Body() body: CreateServiceOrderRequestDto) {
    const createdServiceOrder = await this.createServiceOrder.execute(body)
    return createdServiceOrder
  }

  @Post('/update-kanban-position')
  async updateKanbanposition(@Body() body: UpdateServiceOrderKanbanPositionRequestDto) {
    console.log(body)
    return JSON.parse(`
      {
        "id": 6,
        "description": "Correção de vazamento hidráulico no setor B",
        "date": "2025-06-03T00:00:00.000Z",
        "userId": 2,
        "status": "done",
        "type": "scheduled",
        "index": 7175
      }
    `)
    // return await this.updateServiceOrderKanbanPosition.execute(body)
  }

}
