import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Iniciar sesión y obtener token JWT' })
  @ApiResponse({
    status: 200,
    description: 'Login exitoso. Retorna el access_token JWT.',
  })
  @ApiResponse({
    status: 401,
    description: 'Credenciales inválidas o usuario inactivo.',
  })
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(
      loginDto.username,
      loginDto.password,
    );
    return this.authService.login(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('validate')
  @HttpCode(200)
  async validate(@Req() req) {
    const method = req.headers['x-original-method'];
    const path = req.headers['x-original-path'];
    
    await this.authService.validateRoles(path, method, req.user.roles);
    return {
      userId: req.user.userId,
      username: req.user.username,
      roles: req.user.roles,
    };
  }

  @ApiOperation({ summary: 'Obtener la clave pública para la verificación de JWT' })
  @ApiResponse({
    status: 200,
    description: 'Retorna la clave pública en formato PEM para la verificación de JWT.',
    example: {
      alg: 'RS256',
      kty: 'RSA',
      use: 'sig',
      pem: '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA7V1Z5...IDAQAB\n-----END PUBLIC KEY-----'
    }
  })
  @Get('jwks')
  async getJwks() {
    return this.authService.returnPublicKey();
  }
}
