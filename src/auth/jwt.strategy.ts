import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { UserRepository } from "./user.repository";
import { User } from "./user.entity";


@Injectable() //어디서나 주입해서 사용할 수 있게 하기 위해 
export class JwtStrategy extends PassportStrategy(Strategy) {

    //직접 주입
    constructor(
        private userRepository: UserRepository
    ) {
        super({
            secretOrKey: 'Secret1234',
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken()
        })
    } //토큰유효성 검사

    async validate(payload) { //user 값 꺼내서 DB에서 찾기
        const { username } = payload;
        const user = await this.userRepository.findOneBy({ username });

        if (!user) {
            throw new UnauthorizedException();
        }
        return user;
    }
}