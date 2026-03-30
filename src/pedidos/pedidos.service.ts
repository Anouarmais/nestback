import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Pedidos } from './pedidos.entity';
import { Repository } from 'typeorm';
import { PedidosGateway } from './pedidos.gateway';
import { PedidosStatus } from './pedidos-status.enum';
import { NotFoundException } from '@nestjs/common';
@Injectable()
export class PedidosService {

    constructor(
        @InjectRepository(Pedidos)
        private pedidosRepository: Repository<Pedidos>,
        private pedidosgate: PedidosGateway
    ) { }


    async create(orderData: Partial<Pedidos>): Promise<Pedidos> {
        const order = this.pedidosRepository.create(orderData);

        const savedOrder = await this.pedidosRepository.save(order);
        this.pedidosgate.emitirPedido(savedOrder);
        return savedOrder;
    }
    async listarPedidos(): Promise<Pedidos[]> {
        return this.pedidosRepository.find();
    }

    async modificarEstado(id: number, status: PedidosStatus) {
        const pedido = await this.pedidosRepository.findOneBy({ id });
        if (!pedido) {
            throw new NotFoundException('Pedido no encontrado');
        }
        await this.pedidosRepository.update(id, { status });

        const pedidoActualizado = await this.pedidosRepository.findOneBy({ id });

        this.pedidosgate.emitirPedidoActualizado(pedidoActualizado);
        return pedidoActualizado;

    }
    async modificarTotal(id: number, total:number){
        const pedido = await this.pedidosRepository.findOneBy({ id });
        if (!pedido) {
            throw new NotFoundException('Pedido no encontrado');
        }
        await this.pedidosRepository.update(id, { total });
        const pedidoActualizado = await this.pedidosRepository.findOneBy({ id });
        this.pedidosgate.emitirPedidoActualizado(pedidoActualizado);
        return pedidoActualizado;
    }

    async pedidoHecho(id: number){
        return this.pedidosRepository.findOneBy({ id });
    }

}
