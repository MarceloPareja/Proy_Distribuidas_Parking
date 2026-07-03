import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreatePersonaDto } from 'src/personas/dto/create-persona.dto';
import { RolesService } from 'src/roles/roles.service';
import { RoleName } from 'src/roles/enums/role-name.enum';
import { PersonasService } from 'src/personas/personas.service';
import { RoleusersService } from 'src/roleusers/roleusers.service';
import { UsersService } from 'src/users/users.service';
import { Repository } from 'typeorm';
import { CreateRoleuserDto } from 'src/roleusers/dto/create-roleuser.dto';
// Importa tus entidades: Person, User, Role

@Injectable()
export class SeederService implements OnApplicationBootstrap {
  constructor(
    private configService: ConfigService,
    private readonly roleService : RolesService,
    private readonly personasService : PersonasService,
    private readonly roleusersService : RoleusersService,
    private readonly usersService : UsersService
  ) {}

  async onApplicationBootstrap() {
    await this.seedBaseRoles();
    await this.seedRootUser();
  }

  /**
   * Inserta los roles base en la base de datos si no existen.
   */
  async seedBaseRoles(){
    for (const roleName of Object.values(RoleName)) {
      try{
        const existingRole = await this.roleService.findByName(roleName);
      } catch (error) {
        console.log(`Error al buscar rol ${roleName}:`, error);
        console.log(`Sembrando rol ${roleName}...`);
        await this.roleService.create({
          name: roleName,
          description: `Rol ${roleName}`,
        });
      }
      finally {
        console.log(`Rol ${roleName} creado`);
      }
    }
  }

  async seedRootUser() {
    const rootRole = await this.roleService.findByName(RoleName.ROOT);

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

      const roleAssignation : CreateRoleuserDto ={
        id_user: adminUser.id,
        role_name: RoleName.ROOT,
      }
      await this.roleusersService.create(roleAssignation);
    }
  }

}