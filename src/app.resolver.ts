import { Query, Resolver } from '@nestjs/graphql';

@Resolver()
export class AppResolver {
  @Query(() => String) // Define que a query 'hello' retorna uma String
  hello(): string {
    return 'World! Nosso servidor NestJS com GraphQL está funcionando!';
  }
}
