import { IsNotEmpty } from "class-validator";

/* 클라이언트가 게시물을 만들려고
   처음 보낼 때 담아오는 바구니
 */
export class CreateBoardDto {

    //인수가 들어왔을때 타입 및 값 유효성 검사 해줌
    @IsNotEmpty()
    title!: string;

    //인수가 들어왔을때 타입 및 값 유효성 검사 해줌
    @IsNotEmpty()
    description!: string;

}

