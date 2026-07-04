import { Module } from '@nestjs/common';
import { JwtStrategy } from './strategies/jwt.strategy';
import { HttpModule } from '@nestjs/axios';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtAuthGuard } from './guards/jwt.guard';
import { RolesGuard } from './guards/roles.guard';


@Module({
    providers: [JwtStrategy, JwtAuthGuard, RolesGuard],
    exports: [AuthModule],
    imports: [HttpModule, JwtModule, PassportModule],
})
export class AuthModule {}
