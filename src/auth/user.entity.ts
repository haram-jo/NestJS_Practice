import { Board } from "src/boards/board.entity";
import { BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['username'])
export class User extends BaseEntity {

  /*TypeScript의 엄격한 속성 초기화 
    클래스의 속성이 선언될때 값이 할당되거나, 생성자에서 초기화되기를 기대
    But TypeORM 엔티티 경우, 값이 데이터베이스나 ORM에 의해 나중에 주입되기 때문에
    TypeScript 입장에서는 값이 언제 초기화되는지 모르고 비어있을 수도 있겠다며
    에러를 띄워주는 것임
  */

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  username!: string;

  @Column()
  password!: string;

  @OneToMany(type => Board, board => board.user, { eager: true })
  boards !: Board[]
}