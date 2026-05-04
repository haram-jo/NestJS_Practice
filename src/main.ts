import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/* main.ts가 프로젝트의 시작점이다
   AppMoudle 기준으로 NestJS 서버 켜라, AppModule부터 읽어라, 3000번 포트로 실행해라.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000); //3000번 포트에서 NestJS를 실행한다.
}
bootstrap();
