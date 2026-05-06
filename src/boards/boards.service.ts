import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BoardStatus } from './board-status.enum';
import { Board } from './board.entity';
import { v1 as uuid } from 'uuid';
import { CreateBoardDto } from './dto/create-board.dto';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class BoardsService {

    //최신 방식 - 직접 주입
    //constuctor
    // private(boardRepository : BoardRepository) {}

    constructor(
        @InjectRepository(Board) // 엔티티 주입
        private boardRepository: Repository<Board>, // 기본 Repository 타입을 사용
    ) { }


    // 아이디로 게시물 찾기 메서드
    async getBoardById(id: number): Promise<Board> {
        const found = await this.boardRepository.findOneBy({ id });

        if (!found) {
            throw new NotFoundException(`Can't find Board with id ${id}`);
        }

        return found;
    }

    //게시물 생성 메서드
    async createBoard(createBoardDto: CreateBoardDto, user): Promise<Board> {
        const { title, description } = createBoardDto;
        const board = this.boardRepository.create({
            title,
            description,
            status: BoardStatus.PUBLIC,
            user
        })

        await this.boardRepository.save(board); //DB에 저장 
        return board;
    }

    //게시물 삭제 메서드
    async deleteBoard(id: number, user): Promise<void> {
        const result = await this.boardRepository.delete({ id, user });

        if (result.affected == 0) {
            throw new NotFoundException(`Can't find Board with id ${id}`);
        }

        console.log('result', result);
    }

    //게시물 상태 업데이트(Public, Private)
    async updateBoardStatus(id: number, status: BoardStatus): Promise<Board> {

        const board = await this.getBoardById(id);
        board.status = status;

        await this.boardRepository.save(board);

        return board;
    }

    //모든 게시물 가져오기
    async getAllBoards(
        user
    ): Promise<Board[]> {
        const query = this.boardRepository.createQueryBuilder('board');
        query.where('board.userId = :userId', { userId: user.id }); //board table & 변수의 userId 일치 확인
        const boards = await query.getMany();

        return boards;
    }

}