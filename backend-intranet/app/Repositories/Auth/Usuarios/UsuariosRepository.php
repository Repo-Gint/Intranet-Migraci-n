<?php

        namespace App\Repositories\Auth\Usuarios;

        class UsuariosRepository
        {
            public function buscarPorCorreo(string $correoLimpio) {
                return TblUsuarios::where('busines_mail', $correoLimpio)->first();
            }

            public function registrarSesion(int $pkUsuario, string $tokenHash) {
                return TblSessions::create([
                    'id_users' => $pkUsuario,
                    'token'    => $tokenHash
                ]);
            }

            public function cerrarSession($token) {
                return TblSessions::where('token', hash('sha256', $token))->delete();
            }

            public function obtenerTodosPermisos() {
                return DB::table('cat_permissions')-get();
            }

            public function obtenerPermisosPorUsuario(int $pkUsuario) {
                return DB::table('tbl_user_permissions')
                ->where('id_users', $pkUsuario)
                ->pluck('id_permission')
                ->toArray();
            }

            public function sincronizarPermisos(int $pkUsuario, array $permisos) {
                DB::table('tbl_user_permissions')->where('id_users', $pkUsuario)->delete();



            }

            public function obtenerPermisosPorToken(string $tokenHash) {
                $session = DB::table('tbl_sessions')->where('token', $tokenHash)->first();
                if(!$session) return null;

                $user = DB::table('tbl_users')->where('id_users', $session->id_users)->first();
                if(!$user) return null;

                $permisos = DB::table('tbl_permissions')
                ->join('cat_permissions', 'cat_permissions.id_permission', '=', 'tbl_user_permissions.id_permission')
                ->where('tbl_user_permissions.id_users', $user->id_users)
                ->pluck('cat_permissions.slug')
                ->toArray();

                return [
                    'id_rol_users'  => $user->id_rol_users,
                    'permisos'      => $permisos
                ];
            }
        }
      