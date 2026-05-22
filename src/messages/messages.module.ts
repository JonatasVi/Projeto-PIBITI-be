import { Module } from '@nestjs/common';

import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';

import { PrismaService } from 'src/database/prisma.service';

import { UsuariosModule } from 'src/usuarios/usuarios.module';
import { ConversasModule } from 'src/conversas/conversas.module';

@Module({
  imports: [
    UsuariosModule,
    ConversasModule,
  ],
  controllers: [MessagesController],
  providers: [
    MessagesService,
    PrismaService,
  ],
})
export class MessagesModule {}