
import { Entity,  Column , PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
import {PedidosStatus} from './pedidos-status.enum';
@Entity()
export class Pedidos{
@PrimaryGeneratedColumn()
id: number;

@Column({ default: true })
domicilio: boolean;

 @Column()
customer_name: string;

@Column()
adress: string;

@Column()
order: string; 
@Column()
number: string; 

@Column({ default: 0 })
total: number;

@Column({
    type: 'enum',
    enum:PedidosStatus,
    default: PedidosStatus.EN_PROCESO
})
status: PedidosStatus;

@CreateDateColumn()
created_at: Date;


}