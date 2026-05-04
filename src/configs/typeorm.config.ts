

/*타입 ORM 설정 파일
  pgAdmin에 만들어놓은 DB 정보 입력해줌
  만들고 난뒤 app.module에 등록시켜줘야 함*/

import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const typeORMConfig: TypeOrmModuleOptions = {
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'postgres',
    database: 'board.app',
    entities: [__dirname + '/../**/*.entity.{js,ts}'], //엔티티파일 알아서 긁어와
    synchronize: true
}