<?php

namespace App\Services\Auth\Usuarios;

use App\Repositories\Auth\Usuarios\UsuariosRepository;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class UsuariosService
{
    protected UsuariosRepository $usuariosRepository;

    public function __construct(UsuariosRepository $usuariosRepository)
    {
        $this->usuariosRepository = $usuariosRepository;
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
        $this->usuariosRepository->registrarSesion($usuarioEncontrado->id_users, hash('sha256', $token));

        $permisos = $this->usuariosRepository->obtenerPermisosPorUsuario($usuarioEncontrado->id_users);

        return response()->json([
            'usuarios' => $usuarioEncontrado,
            'permisos' => $permisos,
            'token'    => $token,
            'mensaje'  => 'Inicio de sesión correctamente'
        ]);
    }

    public function cerrarSesion(Request $request)
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json([
                'success' => false,
                'mensaje' => 'Token no proporcionado'
            ], 401);
        }

        $tokenHash = hash('sha256', $token);

        // Asegúrate de que este método exista en UsuariosRepository
        $eliminado = $this->usuariosRepository->cerrarSesion($tokenHash);

        return response()->json([
            'success' => (bool) $eliminado,
            'mensaje' => $eliminado ? 'Sesión cerrada con éxito' : 'No se encontró la sesión'
        ]);
    }

    public function obtenerPermisosUsuarioActual(Request $request)
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['mensaje' => 'Token no proporcionado'], 401);
        }

        $tokenHash = hash('sha256', $token);
        $datos = $this->usuariosRepository->obtenerPermisosPorToken($tokenHash);

        if (!$datos) {
            return response()->json(['mensaje' => 'Sesión no válida'], 401);
        }

        return response()->json($datos);
    }
}