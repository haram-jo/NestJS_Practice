import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BoardStatus } from './board-status.enum';
import { Board } from './board.entity';
import { v1 as uuid } from 'uuid';
import { CreateBoardDto } from './dto/create-board.dto';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class BoardsService {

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
    async createBoard(createBoardDto: CreateBoardDto): Promise<Board> {
        const { title, description } = createBoardDto;
        const board = this.boardRepository.create({
            title,
            description,
            status: BoardStatus.PUBLIC
        })

        await this.boardRepository.save(board); //DB에 저장 
        return board;
    }

    //게시물 삭제 메서드
    async deleteBoard(id: number): Promise<void> {
        const result = await this.boardRepository.delete(id);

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
    async getAllBoards(): Promise<Board[]> {
        return this.boardRepository.find();

    }

}