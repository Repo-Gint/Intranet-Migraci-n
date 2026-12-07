<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\TblSessions;

class AuthTokenMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json([
                'success' => false,
                'mensaje' => 'Token no proporcionado o formato inválido'
            ], 401);
        }

        $session = TblSessions::where('token', hash('sha256', $token))->first();

        if (!$session) {
            return response()->json([
                'success' => false,
                'mensaje' => 'Token inválido o sesión expirada en BD'
            ], 401);
        }

        $request->merge([
            'id_users_auth' => $session->id_users
        ]);

        return $next($request);
    }
}