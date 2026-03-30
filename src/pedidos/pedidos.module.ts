import { Module } from '@nestjs/common';
import { PedidosController } from './pedidos.controller';
import { Pedidos } from './pedidos.entity';
import { PedidosService } from './pedidos.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PedidosGateway } from './pedidos.gateway';
@Module({
  imports: [TypeOrmModule.forFeature([Pedidos])],
  controllers: [PedidosController],
  providers: [PedidosService, PedidosGateway],

})
export class PedidosModule {}
