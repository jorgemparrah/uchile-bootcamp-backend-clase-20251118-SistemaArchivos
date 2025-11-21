import { Injectable } from '@nestjs/common';
import { ContenidoDto } from './dto/contenido.dto';
import { promises as FS } from 'fs';

@Injectable()
export class AppService {

  async writeFile(dto: ContenidoDto): Promise<ContenidoDto> {
    const resultado = await FS.writeFile(dto.ruta, dto.contenido);
    console.log(resultado)
    return dto;
  }

  async writeFileConDirectorio(dto: ContenidoDto): Promise<ContenidoDto> {
    const ultimaPosicion : number = dto.ruta.lastIndexOf("/");
    const rutaDirectorio = dto.ruta.substring(0, ultimaPosicion);
    const dtoDirectorio = new ContenidoDto();
    dtoDirectorio.ruta = rutaDirectorio;
    await this.mkdir(dtoDirectorio);
    const resultado = await FS.writeFile(dto.ruta, dto.contenido);
    console.log(resultado)
    return dto;
  }

  async appendFile(dto: ContenidoDto): Promise<ContenidoDto> {
    const resultado = await FS.appendFile(dto.ruta, dto.contenido, { flag: 'a' });
    console.log(resultado)
    return dto;
  }

  async openFile(dto: ContenidoDto): Promise<ContenidoDto> {
    const archivo = await FS.open(dto.ruta, 'a');
    await archivo.write(dto.contenido);
    await archivo.close();
    return dto;
  }

  async readFile(ruta: string): Promise<ContenidoDto> {
    const contenidoBuffer = await FS.readFile(ruta);
    const contenido = contenidoBuffer.toString();
    const dto = new ContenidoDto();
    dto.ruta = ruta;
    dto.contenido = contenido;
    return dto;
  }

  async renameFile(rutaActual: string, rutaNueva: string): Promise<ContenidoDto> {
    const resultado = await FS.rename(rutaActual, rutaNueva);
    console.log(resultado);
    const dto = new ContenidoDto();
    dto.ruta = rutaNueva;
    return dto;
  }

  async copyFile(rutaActual: string, rutaNueva: string): Promise<ContenidoDto> {
    const resultado = await FS.copyFile(rutaActual, rutaNueva);
    console.log(resultado);
    const dto = new ContenidoDto();
    dto.ruta = rutaNueva;
    return dto;
  }

  async deleteFile(rutaActual: string): Promise<ContenidoDto> {
    const resultado = await FS.unlink(rutaActual);
    console.log(resultado);
    const dto = new ContenidoDto();
    dto.ruta = rutaActual;
    return dto;
  }

  async mkdir(dto: ContenidoDto): Promise<ContenidoDto> {
    await FS.mkdir(dto.ruta, { recursive: true });
    return dto;
  }

  async rmDirectory(rutaActual: string): Promise<ContenidoDto> {
    // const resultado = await FS.rmdir(rutaActual);
    const resultado = await FS.rm(rutaActual, { recursive: true, force: true });
    const dto = new ContenidoDto();
    dto.ruta = rutaActual;
    return dto;
  }

  async chown(rutaActual: string, idUsuario: number, idGrupo: number): Promise<ContenidoDto> {
    const resultado = await FS.chown(rutaActual, idUsuario, idGrupo);
    const dto = new ContenidoDto();
    dto.ruta = rutaActual;
    return dto;
  }

  async chmod(rutaActual: string, permisoU: number, permisoG: number, permisoO: number): Promise<ContenidoDto> {
    const resultado = await FS.chmod(rutaActual, 0o750);
    const dto = new ContenidoDto();
    dto.ruta = rutaActual;
    return dto;
  }


  async imagenBase64(dto: ContenidoDto): Promise<ContenidoDto> {
    const fecha = new Date();
    const rutaDirectorio = `ruta-server/${fecha.getFullYear()}/${fecha.getMonth()}/${fecha.getDate()}/${fecha.getHours()}/${fecha.getMinutes()}`;

    const dtoDirectorio = new ContenidoDto();
    dtoDirectorio.ruta = rutaDirectorio;
    await this.mkdir(dtoDirectorio);

    const array = dto.contenido.split(",");
    dto.ruta = `${rutaDirectorio}/${dto.ruta}`;
    const resultado = await FS.writeFile(dto.ruta, array[1], { encoding: 'base64' });
    dto.ruta = `/ruta-server/${dto.ruta.substring(dto.ruta.indexOf("/"))}`
    return dto;
  }

  async imagenBinario(file: Express.Multer.File): Promise<ContenidoDto> {
    const fecha = new Date();
    const rutaDirectorio = `ruta-server/${fecha.getFullYear()}/${fecha.getMonth()}/${fecha.getDate()}/${fecha.getHours()}/${fecha.getMinutes()}`;

    const dtoDirectorio = new ContenidoDto();
    dtoDirectorio.ruta = rutaDirectorio;
    await this.mkdir(dtoDirectorio);

    dtoDirectorio.ruta = `${rutaDirectorio}/${file.originalname}`;
    
    const resultado = await FS.writeFile(dtoDirectorio.ruta, file.buffer);
    dtoDirectorio.ruta = `/ruta-server${dtoDirectorio.ruta.substring(dtoDirectorio.ruta.indexOf("/"))}`
    return dtoDirectorio;
  }

}
