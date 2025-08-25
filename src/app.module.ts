import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; 
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path'; // Importe o 'join' do 'path'
import { AppResolver } from './app.resolver';

@Module({
  imports: [
    ConfigModule.forRoot({ // 2. Adicione o módulo
      isGlobal: true, // Torna as variáveis de ambiente disponíveis globalmente
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
    }),
  ],
  controllers: [],
  providers: [AppResolver],
})
export class AppModule {}
