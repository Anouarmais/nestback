import { Controller, Get, Param, Put } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { Body, Post } from '@nestjs/common';
import { Pedidos } from './pedidos.entity';
import { PedidosStatus } from './pedidos-status.enum';
@Controller('ordenesTrabajo')
export class PedidosController {
    constructor(private readonly pedidosService: PedidosService) { }
    @Post()
    create(@Body() body: Partial<Pedidos>) {

        return this.pedidosService.create(body);
    }


    @Get()
    async listarPedidos() {
        return this.pedidosService.listarPedidos();
    }

    @Put(':id/status')
    async modificarEstado(@Param('id') id: number, @Body('status') status: string) {
        return this.pedidosService.modificarEstado(id, status as PedidosStatus);
    }

    @Put(':id/total')
    async modificarTotal(@Param('id') id: number, @Body('total') total: number) {
        return this.pedidosService.modificarTotal(id, total);
    }

        @Get(':id')
    async pedidoHecho(@Param('id') id:number) {
        return this.pedidosService.pedidoHecho(id);
    }
}


