import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreatePersonaDto } from 'src/personas/dto/create-persona.dto';
import { RolesService } from 'src/roles/roles.service';
import { PersonasService } from 'src/personas/personas.service';
import { RoleusersService } from 'src/roleusers/roleusers.service';
import { UsersService } from 'src/users/users.service';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Permission } from 'src/roles/entities/permission.entity';
import { RolePermission } from 'src/roles/entities/role-permission.entity';
import { CreateRoleuserDto } from 'src/roleusers/dto/create-roleuser.dto';

@Injectable()
export class SeederService implements OnApplicationBootstrap {
  constructor(
    private configService: ConfigService,
    private readonly roleService : RolesService,
    private readonly personasService : PersonasService,
    private readonly roleusersService : RoleusersService,
    private readonly usersService : UsersService,
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
    @InjectRepository(RolePermission)
    private readonly rolePermissionRepository: Repository<RolePermission>
  ) {}

  async onApplicationBootstrap() {
    await this.seedPermissionsAndRoles();
    await this.seedRootUser();
  }

  async seedPermissionsAndRoles() {
    const defaultPermissions = [
      'ZONAS_CREATE', 'ZONAS_READ', 'ZONAS_UPDATE', 'ZONAS_DELETE',
      'VEHICULOS_CREATE', 'VEHICULOS_READ', 'VEHICULOS_UPDATE', 'VEHICULOS_DELETE',
      'TICKETS_CREATE', 'TICKETS_READ', 'TICKETS_UPDATE', 'TICKETS_DELETE',
      'ASIGNACIONES_CREATE', 'ASIGNACIONES_READ', 'ASIGNACIONES_UPDATE', 'ASIGNACIONES_DELETE',
      'USUARIOS_CREATE', 'USUARIOS_READ', 'USUARIOS_UPDATE', 'USUARIOS_DELETE'
    ];

    const savedPermissions: Permission[] = [];
    for (const permName of defaultPermissions) {
      let perm = await this.permissionRepository.findOne({ where: { name: permName } });
      if (!perm) {
        perm = this.permissionRepository.create({ name: permName, description: `Permiso para ${permName}` });
        await this.permissionRepository.save(perm);
      }
      savedPermissions.push(perm);
    }

    const roleName = 'ROOT';
    let rootRole;
    try {
      rootRole = await this.roleService.findByName(roleName);
    } catch (error) {
      console.log(`Sembrando rol ${roleName}...`);
      rootRole = await this.roleService.create({
        name: roleName,
        description: `Rol ${roleName} con acceso total`,
      });
      console.log(`Rol ${roleName} creado`);
    }

    // Asignar todos los permisos al rol ROOT
    for (const perm of savedPermissions) {
      const exists = await this.rolePermissionRepository.findOne({
        where: { id_role: rootRole.id, id_permission: perm.id }
      });
      if (!exists) {
        const rp = this.rolePermissionRepository.create({
          id_role: rootRole.id,
          id_permission: perm.id
        });
        await this.rolePermissionRepository.save(rp);
      }
    }
  }

  async seedRootUser() {
    const rootRole = await this.roleService.findByName('ROOT');
    const existingRootUser = await this.roleusersService.findByRole(rootRole!.id);

    if (existingRootUser.length === 0) {
      console.log('Sembrando usuario root...');

      const personaData: CreatePersonaDto = {
        firstName : this.configService.get('ROOT_USER_NAME')!,
        lastName: this.configService.get('ROOT_USER_LASTNAME')!,
        email: 'root@rootmail.com',
        dni: this.configService.get('ROOT_USER_DNI')!,
        phone: '0987654321',
        nationality: 'Ecuatoriano',
      };

      const persona = await this.personasService.create(personaData);
      const adminUser = await this.usersService.findOne(persona.user.id);

      const roleAssignation: CreateRoleuserDto = {
        id_user: adminUser.id,
        role_name: 'ROOT',
      };
      await this.roleusersService.create(roleAssignation);
    }
  }
}