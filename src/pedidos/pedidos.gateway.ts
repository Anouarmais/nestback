import { WebSocketGateway, WebSocketServer, OnGatewayInit } from '@nestjs/websockets';

import { Server } from "socket.io"
@WebSocketGateway({
  cors: {
    origin: "https://www.kebabguadiaro.es",
    methods: ["GET", "POST"]
  }
})

export class PedidosGateway implements OnGatewayInit{
    @WebSocketServer()
    server: Server;

    afterInit(){ 
      console.log('WebSocket Gateway initialized');
    }
 
    emitirPedido(pedidos: any){
      this.server.emit('nuevoPedido', pedidos);
    }

    emitirPedidoActualizado(pedidos: any){
      this.server.emit('pedidoActualizado', pedidos);
    }
}