import { NestFactory } from '@nestjs/core';
import { Module, Controller, Get } from '@nestjs/common';

@Controller()
class AppController {
  @Get() root() { return { service: 'ex-fixture-nestjs', ok: true }; }
  @Get('health') health() { return 'healthy'; }
}

@Module({ controllers: [AppController] })
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(Number(process.env.PORT ?? 8080));
}
bootstrap();
