<?php
use App\Http\Middleware\AuthTokenMiddleware;
use Illuminate\Support\Facades\Route;

// =========================================================================
// 1. (LOGIN)
// =========================================================================
Route::post('/usuarios/login', [UsuariosController::class, 'login']);
Route::get('/ordenes/calificar-solucion',                                                 [OrdenesController::class, 'calificarSolucionOrden']); 
// =========================================================================
// 2. RUTAS PROTEGIDAS 
// =========================================================================
Route::middleware([AuthTokenMiddleware::class])->group(function () {
    
});