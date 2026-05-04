import { Module } from '@nestjs/common';
import { BoardsModule } from './boards/boards.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeORMConfig } from './configs/typeorm.config';
import { AuthModule } from './auth/auth.module';
/*우리 모듈 안에는 ~가 있어
 */
@Module({
  imports: [
    TypeOrmModule.forRoot(typeORMConfig), //TypeORM 설정 파일
    BoardsModule, AuthModule,
  ],
})
export class AppModule { }
