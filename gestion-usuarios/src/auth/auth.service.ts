import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { endpointPermission } from './entities/endpointPermission.entity';
import { EndpointPermissionRepository } from './repositories/endpointPermissions.repository';
import { importSPKI, exportJWK } from 'jose';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private configService: ConfigService,
    private readonly endpointPermissionRepository: EndpointPermissionRepository,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByUsername(username);

    if (!user || !user.active) {
      throw new UnauthorizedException('Credenciales inválidas o usuario inactivo');
    }

    const isPasswordValid = await bcrypt.compare(pass, user.password_hash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas o usuario inactivo');
    }

    const { password_hash, ...result } = user;
    return result;
  }

  async login(user: any) {
    const roles = user.userRoles
      .filter((ur: any) => ur.active === true)
      .map((ur: any) => ur.role.name);

    const payload = {
      sub: user.id,
      username: user.username,
      audience: ["zonas-service", "usuarios-service", "vehiculos-service", "tickets-service"],
      roles,
    };

    return {
      access_token: this.jwtService.sign(payload,{keyid: 'main-key-2026'}),
    };
  }

  async validateRoles(endpoint: string, method: string, userRoles: string[]): Promise<boolean> {
    const endpointPermission = await this.endpointPermissionRepository.find({
      where: { path: endpoint, method },
    });

    if (!endpointPermission) {
      throw new UnauthorizedException('No se encontraron permisos para este endpoint y método');
    }

    return endpointPermission.allowedRoles.some((role: string) => userRoles.includes(role));
  }

  async returnPublicKey() {
    const publicKeyBase64 = this.configService.get('JWT_PUBLIC_KEY');
  const pem = Buffer.from(publicKeyBase64, 'base64').toString('utf-8');

  const keyObject = await importSPKI(pem, 'RS256');
  const jwk = await exportJWK(keyObject);

  return {
    keys: [
      {
        ...jwk,
        use: 'sig',
        alg: 'RS256',
        kid: 'main-key-2026', // identificador único de esta clave
      },
    ],
  };
  }
}
