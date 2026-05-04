import { BaseEntity, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Column } from "typeorm";
import { BoardStatus } from "./board-status.enum";

@Entity()
export class Board extends BaseEntity {

    @PrimaryGeneratedColumn() // 기본키 데코레이션
    id!: number;

    @Column()
    title!: string;

    @Column()
    description!: string;

    @Column()
    status!: BoardStatus;
}

