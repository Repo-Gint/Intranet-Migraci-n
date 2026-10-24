<?php

namespace App\Http\Controllers\Auth\Usuarios;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UsuariosController extends Controller
{
    protected UsuariosService $usuariosService;

    public function __contrcut(
        UsuariosService $UsuariosService
    ) {
        $this->usuariosService = UsuariosService;
    }

    public function login (Request $request) 
    {
        try {
            return $this->usuariosService->login($request->all());
        } catch (\Throamble)
    }
}
