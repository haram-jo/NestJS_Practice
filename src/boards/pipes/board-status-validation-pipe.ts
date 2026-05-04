/*커스텀 파이프를 이용한 
유효성 체크 파일 */

/*클라이언트가 보낸 status 값이
우리가 정의한 BoardStatus 타입에 실제로 맞는 값인지
검사하겠다는 뜻
*/

import { BadRequestException, PipeTransform } from "@nestjs/common";
import { BoardStatus } from "../board-status.enum"

export class BoardStatusValidationPipe implements PipeTransform {
    readonly StatusOptions = [
        BoardStatus.PRIVATE,
        BoardStatus.PUBLIC
    ]

    transform(value: any) {
        value = value.toUpperCase();

        if (!this.isStatusValid(value)) {
            throw new BadRequestException(`${value} isn't in the status`)
        }
        return value;
    }

    private isStatusValid(status: any) { //value값이 옵션안에 들어있는지 체크
        const index = this.StatusOptions.indexOf(status);
        return index !== -1; // -1과 같지않다는 리스트 어딘가에 존재한단는 의미이기 때문에 true를 반환함
    }
}

