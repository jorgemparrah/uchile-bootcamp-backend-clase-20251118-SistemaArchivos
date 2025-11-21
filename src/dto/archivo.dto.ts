import { ApiProperty } from "@nestjs/swagger";

export class ArchivoDto {

  @ApiProperty({ example:"prueba.txt" })
  ejemplo: string;

  @ApiProperty({ format: "binary", type: "string" })
  campoArchivo: any;

}