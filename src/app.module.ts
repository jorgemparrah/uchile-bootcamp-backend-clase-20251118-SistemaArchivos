import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServeStaticModule } from '@nestjs/serve-static';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: '/home/jparra/Documentos/uchile/bootcamp/backend/2025/clases/20251118-SistemaArchivos/ruta-imagenes',
      serveRoot: '/ruta-imagenes'
    },{
      rootPath: '/home/jparra/Documentos/uchile/bootcamp/backend/2025/clases/20251118-SistemaArchivos/ruta-server',
      serveRoot: '/ruta-server'
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
