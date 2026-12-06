<?php

namespace App\Repositories\Auth\Usuarios;

use App\Models\TblSessions;
use App\Models\TblUsuarios;
use Illuminate\Support\Facades\DB;

class UsuariosRepository
{
    public function buscarPorCorreo(string $correoLimpio)
    {
        return TblUsuarios::where('busines_mail', $correoLimpio)->first();
    }

    public function registrarSesion(int $pkUsuario, string $tokenHash)
    {
        return TblSessions::create([
            'id_users' => $pkUsuario,
            'token'    => $tokenHash
        ]);
    }

    public function cerrarSesion(string $tokenHash): int
    {
        return TblSessions::where('token', $tokenHash)->delete();
    }

    public function obtenerTodosPermisos()
    {
        // Corregido: ->get() en lugar de -get()
        return DB::table('cat_permissions')->get();
    }

    public function obtenerPermisosPorUsuario(int $pkUsuario): array
    {
        return DB::table('tbl_user_permissions')
            ->where('id_users', $pkUsuario)
            ->pluck('id_permission')
            ->toArray();
    }

    public function sincronizarPermisos(int $pkUsuario, array $permisos): void
    {
        DB::table('tbl_user_permissions')->where('id_users', $pkUsuario)->delete();

        if (!empty($permisos)) {
            $registros = array_map(fn($idPermiso) => [
                'id_users'      => $pkUsuario,
                'id_permission' => $idPermiso,
            ], $permisos);

            DB::table('tbl_user_permissions')->insert($registros);
        }
    }

    public function obtenerPermisosPorToken(string $tokenHash): ?array
    {
        $session = DB::table('tbl_sessions')->where('token', $tokenHash)->first();
        if (!$session) {
            return null;
        }

        $user = DB::table('tbl_users')->where('id_users', $session->id_users)->first();
        if (!$user) {
            return null;
        }

        // Corregido: la tabla base es 'tbl_user_permissions', no 'tbl_permissions'
        $permisos = DB::table('tbl_user_permissions')
            ->join('cat_permissions', 'cat_permissions.id_permission', '=', 'tbl_user_permissions.id_permission')
            ->where('tbl_user_permissions.id_users', $user->id_users)
            ->pluck('cat_permissions.slug')
            ->toArray();

        return [
            'id_rol_users' => $user->id_rol_users,
            'permisos'     => $permisos
        ];
    }
}