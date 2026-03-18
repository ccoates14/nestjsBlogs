import { IsString, MinLength, IsOptional } from 'class-validator';

export class UpdateCommentDto {
  @IsString()
  @MinLength(1)
  @IsOptional()
  content?: string;
}