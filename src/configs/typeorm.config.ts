

/*타입 ORM 설정 파일
  pgAdmin에 만들어놓은 DB 정보 입력해줌
  만들고 난뒤 app.module에 등록시켜줘야 함*/

import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import config from 'config';

export const typeORMConfig: TypeOrmModuleOptions = {
    type: 'postgres',
    host: 'localhost',
    port: 5433,
    username: 'postgres',
    password: '1234',
    database: 'board.app',
    autoLoadEntities: true, // 이 줄을 추가하세요!
    synchronize: true
}