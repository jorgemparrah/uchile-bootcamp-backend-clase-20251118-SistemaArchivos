import { ApiProperty } from "@nestjs/swagger";

export class ContenidoDto {

  @ApiProperty({ example:"prueba.txt" })
  ruta: string;

  @ApiProperty({ example:"abc" })
  contenido: string;

}