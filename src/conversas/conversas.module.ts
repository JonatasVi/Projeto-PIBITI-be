import { Module } from '@nestjs/common';

import { ConversasController } from './conversas.controller';
import { ConversasService } from './conversas.service';

import { PrismaService } from 'src/database/prisma.service';

import { UsuariosModule } from 'src/usuarios/usuarios.module';

@Module({
  imports: [UsuariosModule],
  controllers: [ConversasController],
  providers: [
    ConversasService,
    PrismaService,
  ],
  exports: [ConversasService],
})
export class ConversasModule {}