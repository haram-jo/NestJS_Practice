import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserRepository } from './user.repository';
import { User } from './user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({

  //다른 곳에서 사용하기 위한 것들 등록
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: 'Secret1234', // 토큰 만들때 이용하는 Secret 텍스트 (아무거나 넣어줘도 됨)
      signOptions: {
        expiresIn: 3600 * 3600, // 유효시간
      }
    }),
    TypeOrmModule.forFeature([User]) //엔티티 등록

  ],
  controllers: [AuthController],
  providers: [AuthService, UserRepository, JwtStrategy], // 현재 모듈에서 사용하기 위해
  exports: [JwtStrategy, PassportModule] //다른 모듈에서 사용하기 위해
})
export class AuthModule { }
