<?php

        namespace App\Services\Auth\Usuarios;

        class UsuariosService
        {
            protected  UsuariosRepository $usuariosRepository;

            public function __construct(
                UsuariosRepository $UsuariosRepository
            ) {
                $this->usuariosRepository = UsuariosRepository;
            }

            public function login(array $usuario)
            {
                $correoLimpio = strtolower(trim($usuario['busines_mail']));
                $usuarioEncontrado = $this->usuariosRepository->buscarPorCorreo($correoLimpio);    

                if (!$usuarioEncontrado) {
                    return response()->json([
                        'success' => 204,
                        'title'   => 'Usuario no encontrado',
                        'mensaje' => 'El usuario no existe o las credenciales son incorrectas'
                    ]);
                }    

                if (!password_verify($usuario['password'], $usuarioEncontrado->password)) { 
                    return response()->json([
                        'success' => 204,
                        'title'   => 'Credenciales Incorrectas',
                        'mensaje' => 'Las credenciales son incorrectas'
                    ]);
                }    

                $token = Str::random(60);    
                $this->usuariosRepository->registrarSesion($usuarioEncontrado->id_users, hash('sha256', $token)); // Hashing en Service

                $permisos = $this->usuariosRepository->obtenerPermisosPorUsuario($usuarioEncontrado->id_users);

                return response()->json([
                    'usuarios' => $usuarioEncontrado,
                    'permisos' => $permisos,
                    'token'    => $token,
                    'mensaje'  => 'Inicio de sesión correctamente'
                ]);
            }

            public function cerrarSesion($request)
            {
                $header = $request->header('Authorization');

                if (!$header || !str_starts_with($header, 'Bearer ')) {
                    return response()->json([
                        'success' => false,
                        'mensaje' => 'Token no proporcionado'
                    ], 401);
                }

                $token = str_replace('Bearer ', '', $header);
                $tokenHash = hash('sha256', $token); 

                $eliminado = $this->usuariosRepository->cerrarSesion($tokenHash);

                return response()->json([
                    'success' => (bool) $eliminado,
                    'mensaje' => $eliminado ? 'Sesión cerrada con éxito' : 'No se encontró la sesión'
                ]);
            }

            public function obtenerPermisosUsuarioActual($request) 
            {
                $header = $request->header('Authorization');
                if (!$header || !str_starts_with($header, 'Bearer ')) {
                    return response()->json(['mensaje' => 'Token no proporcionado'], 401);
                }

                $token = str_replace('Bearer ', '', $header);
                $tokenHash = hash('sha256', $token); 

                $datos = $this->usuariosRepository->obtenerPermisosPorToken($tokenHash);

                if (!$datos) {
                    return response()->json(['mensaje' => 'Sesión no válida'], 401);
                }

                return response()->json($datos);
            }

        }
    