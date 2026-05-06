import { Body, Controller, Delete, Get, Logger, Param, ParseIntPipe, Patch, Post, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { BoardsService } from './boards.service';
import type { BoardStatus } from './board-status.enum';
import { CreateBoardDto } from './dto/create-board.dto';
import { BoardStatusValidationPipe } from './pipes/board-status-validation-pipe';
import { Board } from './board.entity';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from 'src/auth/get-user.decorator';

@Controller('boards')
@UseGuards(AuthGuard())
export class BoardsController {

    //로거 찍기위한 객체 생성
    private logger = new Logger('BoardsController');
    //생성자 주입
    constructor(private boardsService: BoardsService) { }

    //게시물 생성 메서드
    @Post()
    @UsePipes(ValidationPipe)
    createBoard(@Body() createBoardDto: CreateBoardDto,
        @GetUser() user): Promise<Board> {
        return this.boardsService.createBoard(createBoardDto, user);

    }

    //ID로 게시물 찾기 메서드
    @Get('/:id')
    getBoardById(@Param('id', ParseIntPipe) id: number): Promise<Board> {
        return this.boardsService.getBoardById(id);
    }

    //게시물 삭제 메서드
    @Delete('/:id')
    deleteBoard(@Param('id', ParseIntPipe) id: number,
        @GetUser() user): Promise<void> {
        return this.boardsService.deleteBoard(id, user);
    }

    //게시물 상태 업데이트
    @Patch('/:id/status')
    updateBoardStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body('status', BoardStatusValidationPipe) status: BoardStatus
    ) {
        return this.boardsService.updateBoardStatus(id, status);
    }

    //모든 게시물 가져오는 메서드
    @Get()
    getAllBoard(
        @GetUser() user
    ): Promise<Board[]> {
        this.logger.verbose(`User ${user.username} trying to get all boards`);
        return this.boardsService.getAllBoards(user);

    }
}

