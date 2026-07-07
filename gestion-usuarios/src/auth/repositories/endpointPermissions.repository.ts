import { RoleName } from '../../roles/enums/role-name.enum';
import { endpointPermission } from '../entities/endpointPermission.entity';

export class EndpointPermissionRepository {
  private readonly permissions: endpointPermission[] = [
    // Autenticación y registro (Aunque Kong las omita, las definimos con su path original)
    { path: '/api/usuarios/auth/login', method: 'POST', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN, RoleName.ROOT, RoleName.RECAUDADOR] },
    { path: '/api/usuarios/auth/refresh', method: 'POST', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN, RoleName.ROOT, RoleName.RECAUDADOR] },
    { path: '/api/usuarios/personas', method: 'POST', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN, RoleName.ROOT, RoleName.RECAUDADOR] },

    // Zonas y espacios
    { path: '/api/v1/zonas', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/v1/zonas/desocupadas', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/zonas/tipo/:tipo', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/zonas', method: 'POST', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/zonas/:idZona', method: 'PUT', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/zonas/:idZona', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },

    { path: '/api/v1/espacios/', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/v1/espacios/estado', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/zona-estado', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/tipo/:tipo', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/zona/:idZona/tipo/:tipo', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/zona/:idZona', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/', method: 'POST', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/:idEspacio', method: 'PUT', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/:idEspacio', method: 'DELETE', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/v1/espacios/:idEspacio', method: 'POST', allowedRoles: [RoleName.ADMIN] },

    // Gestión de vehículos
    { path: '/api/vehiculos', method: 'POST', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos/:id', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos/placa/:placa', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos/propietario/:idPropietario', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos/:id', method: 'PATCH', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos/:id/reactivar', method: 'PATCH', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/vehiculos/:id', method: 'DELETE', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },

    // Personas / datos del usuario
    { path: '/api/usuarios/personas', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/personas/:id', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/usuarios/personas/dni/:dni', method: 'GET', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/usuarios/personas/:id', method: 'PATCH', allowedRoles: [RoleName.CLIENTE, RoleName.ADMIN] },
    { path: '/api/usuarios/personas/activate/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/personas/deactivate/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },

    // Roles y usuarios
    { path: '/api/usuarios/roles', method: 'POST', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/available', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/:id', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/name/:name', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/activate/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/deactivate/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roles/:id', method: 'DELETE', allowedRoles: [RoleName.ADMIN] },

    { path: '/api/usuarios/users', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/users/:id', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/users/username/:username', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/users/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/users/activate/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/users/deactivate/:id', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },

    // Asignaciones de roles
    { path: '/api/usuarios/roleusers', method: 'POST', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers/user/:id_user', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers/role/:role_name', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers/:id_user/:id_role', method: 'GET', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers/activate/:id_user/:id_role', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers/deactivate/:id_user/:id_role', method: 'PATCH', allowedRoles: [RoleName.ADMIN] },
    { path: '/api/usuarios/roleusers/:id_user/:id_role', method: 'DELETE', allowedRoles: [RoleName.ADMIN] },

    // Recaudador y tickets
    { path: '/api/v1/tickets/', method: 'POST', allowedRoles: [RoleName.RECAUDADOR, RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/v1/tickets/:id', method: 'GET', allowedRoles: [RoleName.RECAUDADOR, RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/v1/tickets/:id/salida', method: 'PATCH', allowedRoles: [RoleName.RECAUDADOR, RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/v1/tickets/:id/anular', method: 'PATCH', allowedRoles: [RoleName.RECAUDADOR, RoleName.ADMIN, RoleName.ROOT] },

    // Root
    { path: '/api/usuarios/roles/:id', method: 'DELETE', allowedRoles: [RoleName.ROOT] },
    { path: '/api/usuarios/users/:id', method: 'DELETE', allowedRoles: [RoleName.ROOT] },
    { path: '/api/usuarios/roleusers/:id_user/:id_role', method: 'DELETE', allowedRoles: [RoleName.ROOT] },

    // Asignaciones y Auditoría
    { path: '/api/asignaciones', method: 'POST', allowedRoles: [RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/asignaciones', method: 'GET', allowedRoles: [RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/asignaciones/propietario/:userId', method: 'GET', allowedRoles: [RoleName.ADMIN, RoleName.ROOT, RoleName.CLIENTE] },
    { path: '/api/asignaciones/:userId/:vehicleId', method: 'GET', allowedRoles: [RoleName.ADMIN, RoleName.ROOT, RoleName.CLIENTE] },
    { path: '/api/asignaciones/:userId/:vehicleId', method: 'PATCH', allowedRoles: [RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/asignaciones/:userId/:vehicleId', method: 'DELETE', allowedRoles: [RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/auditoria', method: 'GET', allowedRoles: [RoleName.ADMIN, RoleName.ROOT] },
    { path: '/api/auditoria/:userId/:vehicleId', method: 'GET', allowedRoles: [RoleName.ADMIN, RoleName.ROOT] },
  ];

  async find(options: { where: { path: string; method: string } }): Promise<endpointPermission | undefined> {
    const requestedPath = this.normalizePath(options.where.path);
    const requestedMethod = options.where.method.toUpperCase();

    return this.permissions.find((permission) => {
      const permissionMethod = permission.method.toUpperCase();
      return permissionMethod === requestedMethod && this.matchesPath(permission.path, requestedPath);
    });
  }

  private matchesPath(permissionPath: string, requestedPath: string): boolean {
    const left = this.normalizePath(permissionPath).split('/');
    const right = this.normalizePath(requestedPath).split('/');

    if (left.length !== right.length) {
      return false;
    }

    return left.every((segment, index) => {
      if (!segment) {
        return true;
      }

      if (segment.startsWith(':') || (segment.startsWith('{') && segment.endsWith('}'))) {
        return true;
      }

      return segment === right[index];
    });
  }

  private normalizePath(path: string): string {
    const withoutQuery = path.split('?')[0];
    const trimmed = withoutQuery.trim();
    return trimmed === '' ? '/' : trimmed.replace(/\/+$/, '');
  }
}
