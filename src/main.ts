import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import config from 'config';

/* main.ts가 프로젝트의 시작점이다
   AppMoudle 기준으로 NestJS 서버 켜라, AppModule부터 읽어라, 3000번 포트로 실행해라.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const serverConfig = config.get<{ port: number }>('server'); // default.yml에 적어놓은 설정값 가져옴
  const port = serverConfig.port;
  await app.listen(port);
  Logger.log(`Application running on port ${port}`)
}
bootstrap();
