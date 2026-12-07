<?php

use App\Http\Controllers\Auth\Usuarios\UsuariosController;
use App\Http\Middleware\AuthTokenMiddleware;
use Illuminate\Support\Facades\Route;

// =========================================================================
// 1. RUTAS PÚBLICAS (LOGIN)
// =========================================================================
Route::post('/usuarios/login', [UsuariosController::class, 'login']);

// =========================================================================
// 2. RUTAS PROTEGIDAS
// =========================================================================
Route::middleware([AuthTokenMiddleware::class])->group(function () {
    Route::post('/usuarios/cerrarSesion', [UsuariosController::class, 'cerrarSesion']);
});