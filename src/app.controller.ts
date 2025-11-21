import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { ContenidoDto } from './dto/contenido.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { ArchivoDto } from './dto/archivo.dto';

@Controller("archivo")
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post("writeFile")
  async writeFile(@Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.writeFile(dto);
  }

  @Post("writeFileConDirectorio")
  async writeFileConDirectorio(@Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.writeFileConDirectorio(dto);
  }

  @Post("appendFile")
  async appendFile(@Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.appendFile(dto);
  }

  @Post("openFile")
  async openFile(@Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.openFile(dto);
  }

  @Get("readFile/:path")
  async readFile(@Param("path") ruta: string ): Promise<ContenidoDto> {
    return await this.appService.readFile(ruta);
  }

  @Patch("renameFile/:path")
  async renameFile(@Param("path") ruta: string, @Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.renameFile(ruta, dto.ruta);
  }

  @Patch("copyFile/:path")
  async copyFile(@Param("path") ruta: string, @Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.copyFile(ruta, dto.ruta);
  }

  @Delete("deleteFile/:path")
  async deleteFile(@Param("path") ruta: string): Promise<ContenidoDto> {
    return await this.appService.deleteFile(ruta);
  }


  @Post("mkdir")
  async mkdir(@Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.mkdir(dto);
  }

  @Delete("rmDirectory/:path")
  async rm(@Param("path") ruta: string): Promise<ContenidoDto> {
    return await this.appService.rmDirectory(ruta);
  }

  @Patch("chown/:idUsuario/:idGrupo")
  async chown(@Param("idUsuario", ParseIntPipe) idUsuario: number, @Param("idGrupo", ParseIntPipe) idGrupo: number, @Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.chown(dto.ruta, idUsuario, idGrupo);
  }

  @Patch("chmod/:permisoU/:permisoG/:permisoO")
  async chmod(@Param("permisoU", ParseIntPipe) permisoU: number, @Param("permisoG", ParseIntPipe) permisoG: number, @Param("permisoO", ParseIntPipe) permisoO: number, @Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.chmod(dto.ruta, permisoU, permisoG, permisoO);
  }

  @Post("imagenBase64")
  async imagenBase64(@Body() dto: ContenidoDto ): Promise<ContenidoDto> {
    return await this.appService.imagenBase64(dto);
  }

  @Post("imagenBinario")
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: ArchivoDto })
  @UseInterceptors(FileInterceptor('campoArchivo'))
  async imagenBinario(@UploadedFile() campoArchivo: Express.Multer.File, @Body() body): Promise<ContenidoDto> {
    console.log("body", body);
    console.log("campoArchivo", campoArchivo);
    return await this.appService.imagenBinario(campoArchivo);
  }


}
